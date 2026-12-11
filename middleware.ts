import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { aiRouterConfig } from "./ai-router/config";
import { evaluateRequest } from "./ai-router/router";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // --- Existing 410 routes (unchanged) ---
  if (pathname === "/resources/insights" || pathname.startsWith("/resources/insights/")) {
    return new NextResponse(null, { status: 410 });
  }
  if (pathname === "/pricing" || pathname === "/pilot") {
    return new NextResponse(null, { status: 410 });
  }

  // --- AI Router ---
  // Only intercept GET requests to configured paths
  if (request.method !== "GET") return NextResponse.next();

  const mappedRoute = aiRouterConfig.routes.find((r) => r.path === pathname);
  if (!mappedRoute) return NextResponse.next();

  const ua = request.headers.get("user-agent") ?? "";
  const accept = request.headers.get("accept") ?? "";
  const mode = aiRouterConfig.mode;

  const startTime = Date.now();
  const decision = evaluateRequest(pathname, ua, accept, mode);
  const latencyMs = Date.now() - startTime;

  // Attach decision metadata to all matched requests (for logging in serve route)
  const decisionWithLatency = { ...decision, routingLatencyMs: latencyMs };

  if (decision.selectedVariant === "semantic" && decision.routingAction === "render") {
    const url = request.nextUrl.clone();
    url.pathname = "/api/ai-router/serve";
    url.searchParams.set("path", pathname);

    const rewritten = NextResponse.rewrite(url);
    rewritten.headers.set("x-ai-router-ua", ua.slice(0, 500));
    rewritten.headers.set("x-ai-router-accept", accept.slice(0, 200));
    rewritten.headers.set("x-ai-router-decision", JSON.stringify(decisionWithLatency));
    return rewritten;
  }

  // Pass through — but attach headers so the serve route (if hit directly) can still log
  const response = NextResponse.next();
  response.headers.set("x-ai-router-decision", JSON.stringify(decisionWithLatency));
  response.headers.set("x-ai-router-ua", ua.slice(0, 500));
  return response;
}

export const config = {
  matcher: [
    "/resources/insights",
    "/resources/insights/:path*",
    "/pricing",
    "/pilot",
    "/ai-render-test",
    "/services/hotel-answering-service",
  ],
};
