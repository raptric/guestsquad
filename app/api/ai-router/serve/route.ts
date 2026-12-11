export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { loadSemanticContent } from "@/ai-router/renderer";
import { logRequest } from "@/ai-router/logger";
import { aiRouterConfig } from "@/ai-router/config";
import type { RouterDecision, RequestLog } from "@/ai-router/types";

export async function GET(request: NextRequest) {
  const pathname = request.nextUrl.searchParams.get("path") ?? "";
  const ua = request.headers.get("x-ai-router-ua") ?? request.headers.get("user-agent") ?? "";
  const accept = request.headers.get("x-ai-router-accept") ?? request.headers.get("accept") ?? "";
  const decisionHeader = request.headers.get("x-ai-router-decision");
  const testRunId = request.headers.get("x-ai-router-test-run") ?? undefined;

  let decision: RouterDecision | null = null;
  let latencyMs = 0;
  try {
    if (decisionHeader) {
      const parsed = JSON.parse(decisionHeader) as RouterDecision & { routingLatencyMs?: number };
      latencyMs = parsed.routingLatencyMs ?? 0;
      decision = parsed;
    }
  } catch {
    // ignore malformed header
  }

  if (!pathname || !decision) {
    return NextResponse.redirect(new URL(pathname || "/", request.url));
  }

  const start = Date.now();
  const content = await loadSemanticContent(decision.contentFile ?? "");

  if (!content) {
    // Fallback: redirect to original page
    void logFallback(pathname, ua, accept, decision, testRunId, latencyMs);
    return NextResponse.redirect(new URL(pathname, request.url));
  }

  const totalLatency = latencyMs + (Date.now() - start);

  // Log non-blocking
  const route = aiRouterConfig.routes.find((r) => r.path === pathname);
  void logRequest({
    requestId: crypto.randomUUID(),
    testRunId,
    timestamp: new Date().toISOString(),
    environment: process.env.VERCEL ? "production" : "local",
    method: "GET",
    path: pathname,
    userAgent: ua,
    accept,
    crawlerName: decision.crawlerName,
    crawlerCategory: decision.crawlerCategory,
    verification: decision.verification,
    mappingId: decision.mappingId,
    mappingEnabled: decision.mappingEnabled,
    routerMode: aiRouterConfig.mode,
    selectedVariant: "semantic",
    routingAction: "render",
    routingReason: decision.routingReason,
    contentVersion: "v1",
    routingLatencyMs: totalLatency,
  } satisfies RequestLog);

  const isTestPage = route?.id === "test-page";

  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-AI-Router": "semantic",
      "X-AI-Router-Reason": decision.routingReason,
      "Cache-Control": "no-store",
      ...(isTestPage ? { "X-Robots-Tag": "noindex, nofollow" } : {}),
    },
  });
}

async function logFallback(
  pathname: string,
  ua: string,
  accept: string,
  decision: RouterDecision,
  testRunId: string | undefined,
  latencyMs: number
) {
  void logRequest({
    requestId: crypto.randomUUID(),
    testRunId,
    timestamp: new Date().toISOString(),
    environment: process.env.VERCEL ? "production" : "local",
    method: "GET",
    path: pathname,
    userAgent: ua,
    accept,
    crawlerName: decision.crawlerName,
    crawlerCategory: decision.crawlerCategory,
    verification: decision.verification,
    mappingId: decision.mappingId,
    mappingEnabled: decision.mappingEnabled,
    routerMode: aiRouterConfig.mode,
    selectedVariant: "original",
    routingAction: "fallback",
    routingReason: "Semantic content file not found — fallback to original",
    routingLatencyMs: latencyMs,
  } satisfies RequestLog);
}
