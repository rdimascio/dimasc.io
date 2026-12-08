import type { Article } from "./content";
import { CHECK_SENT_ROUTE } from "./check";
import { articleRoutes } from "./feed";
import { ABOUT_ROUTE, PRIVACY_ROUTE, WORKSHOP_ROUTE } from "./site";

export const NOINDEX_ROUTES: readonly string[] = [CHECK_SENT_ROUTE];

export function siteRoutes(articles: readonly Article[]): string[] {
  return ["/", WORKSHOP_ROUTE, ABOUT_ROUTE, PRIVACY_ROUTE, CHECK_SENT_ROUTE, ...articleRoutes(articles)];
}

export function sitemapRoutes(articles: readonly Article[]): string[] {
  const published = articles.filter((article) => !article.draft);
  return siteRoutes(published).filter((route) => !NOINDEX_ROUTES.includes(route));
}
