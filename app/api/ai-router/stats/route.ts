export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { getStats } from "@/ai-router/logger";
import { aiRouterConfig } from "@/ai-router/config";
import { contentFileExists } from "@/ai-router/renderer";

const IS_LOCAL = !process.env.VERCEL && process.env.NODE_ENV !== "production";

export async function GET() {
  if (!IS_LOCAL) {
    return NextResponse.json({ error: "Stats API disabled in production" }, { status: 404 });
  }

  const stats = await getStats();

  const routesSummary = await Promise.all(
    aiRouterConfig.routes.map(async (r) => ({
      ...r,
      fileAvailable: await contentFileExists(r.contentFile),
    }))
  );

  return NextResponse.json({
    enabled: aiRouterConfig.enabled,
    mode: aiRouterConfig.mode,
    routes: routesSummary,
    totalRoutes: aiRouterConfig.routes.length,
    enabledRoutes: aiRouterConfig.routes.filter((r) => r.enabled).length,
    stats,
  });
}
