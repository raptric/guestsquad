export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { logRequest } from "@/ai-router/logger";
import type { CrawlerCategory } from "@/ai-router/types";

export async function POST(request: NextRequest) {
  try {
    const { path, ua, category, reason } = await request.json() as {
      path: string; ua: string; category: string; reason: string;
    };

    if (!path) return NextResponse.json({ ok: false }, { status: 400 });

    void logRequest({
      requestId: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      environment: process.env.VERCEL ? "production" : "local",
      method: "GET",
      path,
      userAgent: ua,
      crawlerName: null,
      crawlerCategory: category as CrawlerCategory,
      selectedVariant: "original",
      routingAction: "passthrough",
      routingReason: reason,
      httpStatus: 200,
      latencyMs: 0,
      isSimulated: false,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
