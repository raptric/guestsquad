export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { loadSemanticContent } from "@/ai-router/renderer";
import { logRequest } from "@/ai-router/logger";
import { aiRouterConfig } from "@/ai-router/config";
import { evaluateRequest } from "@/ai-router/router";
import type { RequestLog } from "@/ai-router/types";

export async function GET(request: NextRequest) {
  // These headers are set by middleware via NextResponse.rewrite({ request: { headers } })
  // which correctly forwards them to the route handler (unlike response headers or URL params).
  const pathname = request.headers.get("x-ai-router-path") ?? "";
  const ua = request.headers.get("x-ai-router-ua") ?? request.headers.get("user-agent") ?? "";
  const accept = request.headers.get("x-ai-router-accept") ?? request.headers.get("accept") ?? "";
  const testRunId = request.headers.get("x-ai-router-test-run") ?? undefined;

  if (!pathname) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Re-evaluate routing decision using the original path/UA passed from middleware
  const start = Date.now();
  const decision = evaluateRequest(pathname, ua, accept, aiRouterConfig.mode);
  const latencyMs = Date.now() - start;

  if (decision.selectedVariant !== "semantic" || decision.routingAction !== "render") {
    // Shouldn't normally reach here, but fall back gracefully
    return NextResponse.redirect(new URL(pathname, request.url));
  }

  const contentStart = Date.now();
  const content = await loadSemanticContent(decision.contentFile ?? "");

  if (!content) {
    void logFallback(pathname, ua, accept, decision, testRunId, latencyMs);
    return NextResponse.redirect(new URL(pathname, request.url));
  }

  const totalLatency = latencyMs + (Date.now() - contentStart);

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
