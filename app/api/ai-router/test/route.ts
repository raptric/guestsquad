export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { aiRouterConfig } from "@/ai-router/config";

const IS_LOCAL = !process.env.VERCEL && process.env.NODE_ENV !== "production";

const ALLOWED_PATHS = new Set(aiRouterConfig.routes.map((r) => r.path));

function sanitizeUserAgent(ua: string): string {
  // Limit length and strip control characters
  return ua.slice(0, 500).replace(/[\x00-\x1f\x7f]/g, "");
}

function extractMetadata(html: string) {
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? null;
  const canonical = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1] ?? null;
  const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length;
  const h2Count = (html.match(/<h2[\s>]/gi) ?? []).length;
  const h3Count = (html.match(/<h3[\s>]/gi) ?? []).length;
  const scriptCount = (html.match(/<script[\s>]/gi) ?? []).length;

  // Approximate visible text word count (strip tags)
  const textContent = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const wordCount = textContent.split(" ").filter(Boolean).length;

  return { title, canonical, h1Count, h2Count, h3Count, scriptCount, wordCount };
}

export async function POST(request: NextRequest) {
  if (!IS_LOCAL) {
    return NextResponse.json({ error: "Testing API disabled in production" }, { status: 404 });
  }

  let body: { path?: string; userAgent?: string; accept?: string; testRunId?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { path: reqPath, userAgent = "Mozilla/5.0", accept = "text/html", testRunId } = body;

  if (!reqPath || !ALLOWED_PATHS.has(reqPath)) {
    return NextResponse.json({ error: "Path not in registered route list" }, { status: 400 });
  }

  const cleanUA = sanitizeUserAgent(userAgent);
  const runId = testRunId ?? crypto.randomUUID();

  // Build URL using the request's own host (always localhost in dev)
  const host = request.headers.get("host") ?? "localhost:3000";
  const protocol = host.startsWith("localhost") ? "http" : "https";
  const targetUrl = `${protocol}://${host}${reqPath}`;

  const requestHeaders: Record<string, string> = {
    "User-Agent": cleanUA,
    "Accept": accept,
    "x-ai-router-test-run": runId,
  };

  const start = Date.now();
  let response: Response;
  let redirected = false;
  let finalUrl = targetUrl;

  try {
    response = await fetch(targetUrl, {
      headers: requestHeaders,
      redirect: "follow",
    });
    redirected = response.redirected;
    finalUrl = response.url;
  } catch (err) {
    return NextResponse.json({ error: `Request failed: ${String(err)}` }, { status: 502 });
  }

  const duration = Date.now() - start;
  const responseBody = await response.text();
  const bodySize = Buffer.byteLength(responseBody, "utf-8");

  const responseHeaders: Record<string, string> = {};
  response.headers.forEach((value, key) => { responseHeaders[key] = value; });

  const meta = extractMetadata(responseBody);
  const selectedVariant = responseHeaders["x-ai-router"] === "semantic" ? "semantic" : "original";
  const routerReason = responseHeaders["x-ai-router-reason"] ?? null;
  const contentType = response.headers.get("content-type") ?? null;

  return NextResponse.json({
    testRunId: runId,
    crawlerProfile: cleanUA,
    requestHeaders,
    requestedUrl: targetUrl,
    finalUrl,
    httpStatus: response.status,
    responseHeaders,
    contentType,
    selectedVariant,
    routerDecisionReason: routerReason,
    durationMs: duration,
    bodySizeBytes: bodySize,
    redirected,
    ...meta,
    rawBody: responseBody.slice(0, 50000), // cap at 50KB
  });
}
