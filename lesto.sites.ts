import { defineSites } from "@lesto/sites";

import { loadArticles } from "./src/content";
import { previewDraftsFromEnv } from "./src/preview";
import { loadShopAudits, shopRoute } from "./src/shops";
import { siteRoutes } from "./src/sitemap";

export default defineSites([
  {
    name: "www",
    render: "static",
    basePath: "/",
    pages: async () => {
      const previewDrafts = previewDraftsFromEnv();
      const [articles, shops] = await Promise.all([loadArticles(previewDrafts), loadShopAudits()]);
      return [...siteRoutes(articles), ...shops.map((shop) => shopRoute(shop.slug))];
    },
  },
]);
