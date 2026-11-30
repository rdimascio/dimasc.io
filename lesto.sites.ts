import { defineSites } from "@lesto/sites";

import { loadAllCaseStudies, loadArticles } from "./src/content";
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
      const [studies, articles, shops] = await Promise.all([loadAllCaseStudies(), loadArticles(previewDrafts), loadShopAudits()]);
      return [...siteRoutes(studies, articles, previewDrafts), ...shops.map((shop) => shopRoute(shop.slug))];
    },
  },
]);
