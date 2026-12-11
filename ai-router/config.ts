import type { RouterConfig, RouterMode } from "./types";

function getMode(): RouterMode {
  const envMode = process.env.AI_ROUTER_MODE as RouterMode | undefined;
  if (envMode && ["off", "monitor", "test", "active"].includes(envMode)) {
    return envMode;
  }
  // Default: test on localhost, monitor on Vercel
  if (process.env.VERCEL) return "monitor";
  return "test";
}

function getEnabled(): boolean {
  if (process.env.AI_ROUTER_ENABLED === "false") return false;
  if (process.env.AI_ROUTER_ENABLED === "true") return true;
  return true;
}

export const aiRouterConfig: RouterConfig = {
  enabled: getEnabled(),
  mode: getMode(),
  logging: {
    enabled: true,
    logBrowsers: true,
    logCrawlers: true,
    localProvider: "jsonl",
    productionProvider: "console",
  },
  routes: [
    {
      id: "test-page",
      name: "Sample Test Page",
      path: "/ai-render-test",
      enabled: true,
      contentFile: "test-page.html",
      allowedCategories: ["simulation", "ai-search", "ai-retrieval"],
    },
    {
      id: "hotel-answering",
      name: "Hotel Answering Service",
      path: "/services/hotel-answering-service",
      enabled: true,
      contentFile: "hotel-answering.html",
      allowedCategories: ["ai-search", "ai-retrieval"],
    },
    {
      id: "home",
      name: "Homepage",
      path: "/",
      enabled: true,
      contentFile: "home.html",
      allowedCategories: ["ai-search", "ai-retrieval"],
    },
  ],
};
