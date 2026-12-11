// Node.js only — not for use in Edge middleware
import type { RequestLog, LogStats } from "./types";
import path from "path";

// On Vercel: use /tmp (writable, persists within warm instances, up to ~512MB)
// Locally: use .ai-router/ in project root
const LOG_DIR = process.env.VERCEL
  ? "/tmp/ai-router"
  : path.join(process.cwd(), ".ai-router");
const LOG_FILE = path.join(LOG_DIR, "requests.jsonl");

export async function logRequest(record: RequestLog): Promise<void> {
  try {
    const fs = await import("fs/promises");
    await fs.mkdir(LOG_DIR, { recursive: true });
    await fs.appendFile(LOG_FILE, JSON.stringify(record) + "\n", "utf-8");
  } catch (err) {
    console.error("[ai-router] Failed to write log:", err);
  }
}

export async function readLogs(options?: {
  limit?: number;
  offset?: number;
  path?: string;
  crawler?: string;
  variant?: string;
  simulated?: boolean;
  requestId?: string;
  dateFrom?: string;
  dateTo?: string;
}): Promise<{ records: RequestLog[]; total: number }> {
  try {
    const fs = await import("fs/promises");
    let raw: string;
    try {
      raw = await fs.readFile(LOG_FILE, "utf-8");
    } catch {
      return { records: [], total: 0 };
    }

    let records: RequestLog[] = raw
      .trim()
      .split("\n")
      .filter(Boolean)
      .map((line) => {
        try { return JSON.parse(line) as RequestLog; } catch { return null; }
      })
      .filter((r): r is RequestLog => r !== null)
      .reverse(); // newest first

    // Filters
    if (options?.path) records = records.filter((r) => r.path === options.path);
    if (options?.crawler) records = records.filter((r) => r.crawlerName === options.crawler);
    if (options?.variant) records = records.filter((r) => r.selectedVariant === options.variant);
    if (options?.simulated !== undefined) {
      records = records.filter((r) => options.simulated ? r.verification === "simulation" : r.verification !== "simulation");
    }
    if (options?.requestId) records = records.filter((r) => r.requestId === options.requestId);
    if (options?.dateFrom) {
      const from = new Date(options.dateFrom).getTime();
      records = records.filter((r) => new Date(r.timestamp).getTime() >= from);
    }
    if (options?.dateTo) {
      const to = new Date(options.dateTo).getTime();
      records = records.filter((r) => new Date(r.timestamp).getTime() <= to);
    }

    const total = records.length;
    const offset = options?.offset ?? 0;
    const limit = options?.limit ?? 100;
    return { records: records.slice(offset, offset + limit), total };
  } catch (err) {
    console.error("[ai-router] Failed to read logs:", err);
    return { records: [], total: 0 };
  }
}

export async function getStats(): Promise<LogStats> {
  const { records } = await readLogs({ limit: 10000 });

  const byCategory: Record<string, number> = {};
  const byVariant: Record<string, number> = {};
  const byCrawler: Record<string, number> = {};
  const byPath: Record<string, number> = {};
  const byHourMap: Record<string, number> = {};
  const byDayMap: Record<string, { semantic: number; browser: number }> = {};
  let fallbacks = 0;
  let simulated = 0;

  for (const r of records) {
    byCategory[r.crawlerCategory] = (byCategory[r.crawlerCategory] ?? 0) + 1;
    byVariant[r.selectedVariant] = (byVariant[r.selectedVariant] ?? 0) + 1;
    const crawlerKey = r.crawlerName ?? "Unknown";
    byCrawler[crawlerKey] = (byCrawler[crawlerKey] ?? 0) + 1;
    byPath[r.path] = (byPath[r.path] ?? 0) + 1;
    if (r.routingAction === "fallback") fallbacks++;
    if (r.verification === "simulation") simulated++;

    const ts = new Date(r.timestamp);
    const hourKey = `${ts.toISOString().slice(0, 13)}:00`;
    byHourMap[hourKey] = (byHourMap[hourKey] ?? 0) + 1;

    // Daily breakdown: semantic vs browser — last 30 days
    const dayKey = ts.toISOString().slice(0, 10);
    if (!byDayMap[dayKey]) byDayMap[dayKey] = { semantic: 0, browser: 0 };
    if (r.selectedVariant === "semantic") byDayMap[dayKey].semantic++;
    else if (r.crawlerCategory === "browser") byDayMap[dayKey].browser++;
  }

  const byHour = Object.entries(byHourMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-24)
    .map(([hour, count]) => ({ hour, count }));

  // Fill in every day for last 30 days so chart has no gaps
  const byDay = Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (29 - i));
    const date = d.toISOString().slice(0, 10);
    return { date, ...(byDayMap[date] ?? { semantic: 0, browser: 0 }) };
  });

  return {
    total: records.length,
    byCategory,
    byVariant,
    byCrawler,
    byPath,
    byHour,
    byDay,
    fallbacks,
    simulated,
  };
}
