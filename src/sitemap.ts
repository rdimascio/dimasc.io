import { AGENTS_ROUTE, AGENTS_SENT_ROUTE } from "./agents";
import type { Article, CaseStudy } from "./content";
import { CHECK_SENT_ROUTE } from "./check";
import { articleRoutes } from "./feed";
import { ABOUT_ROUTE, PRIVACY_ROUTE, WORKSHOP_ROUTE } from "./site";
import { WORK_REQUEST_ROUTE, workRoutes } from "./work";

export const NOINDEX_ROUTES: readonly string[] = [WORK_REQUEST_ROUTE, CHECK_SENT_ROUTE, AGENTS_SENT_ROUTE];

export function siteRoutes(studies: readonly CaseStudy[], articles: readonly Article[], previewDrafts: boolean): string[] {
  return ["/", WORKSHOP_ROUTE, ABOUT_ROUTE, AGENTS_ROUTE, AGENTS_SENT_ROUTE, PRIVACY_ROUTE, CHECK_SENT_ROUTE, ...workRoutes(studies, previewDrafts), ...articleRoutes(articles)];
}

export function sitemapRoutes(studies: readonly CaseStudy[], articles: readonly Article[]): string[] {
  const published = articles.filter((article) => !article.draft);
  return siteRoutes(studies, published, false).filter((route) => !NOINDEX_ROUTES.includes(route));
}
