import type { LestoAppConfig } from "@lesto/kernel";
import { openSqlite } from "@lesto/runtime";
import type { PageMetadata } from "@lesto/web";
import { lesto } from "@lesto/web";

import { ARTICLES_ROUTE, loadAllCaseStudies, loadArticles, loadExperience, loadFaq, loadPlans, loadProcess } from "./content";
import { FEED_ROUTE } from "./feed";
import {
  AGENTS_OG_IMAGE,
  CALL_MINUTES,
  canonicalUrl,
  type OgImage,
  PRIVACY_ROUTE,
  SERVICE_AREA,
  SITE_NAME,
  SITE_NAME_PROPER,
  SITE_URL,
  STUDIO_OG_IMAGE,
  WORKSHOP_ROUTE,
} from "./site";
import { AGENTS_ROUTE, AGENTS_SENT_ROUTE } from "./agents";
import { makeAbout } from "./ui/about";
import { AGENTS_DESCRIPTION, AGENTS_SENT_HEADLINE, AGENTS_TITLE, makeAgents, makeAgentsSent } from "./ui/agents";
import { ARTICLES_LEDE, makeArticle, makeArticlesIndex } from "./ui/articles";
import { makeHome } from "./ui/home";
import { ABOUT_ROUTE, makeSiteLayout } from "./ui/layout";
import { NOINDEX_ROUTES } from "./sitemap";
import { makeWorkshop, WORKSHOP_DESCRIPTION, WORKSHOP_TITLE } from "./ui/workshop";
import { LIST_SENT_HEADLINE, LIST_SENT_TITLE, makeCheckSent } from "./ui/check";
import { makePrivacy, PRIVACY_DESCRIPTION, PRIVACY_TITLE } from "./ui/privacy";
import { CHECK_SENT_ROUTE } from "./check";
import { makeCaseStudy, makeWorkIndex, makeWorkRequest } from "./ui/work";
import { previewDraftsFromEnv } from "./preview";
import { WORK_REQUEST_ROUTE, WORK_ROUTE } from "./work";
import { loadShopAudits, shopOgImage, shopRoute } from "./shops";
import { makeShopPage, shopDescription, shopTitle } from "./ui/shop";

export { canonicalUrl, SITE_URL };

function imageMeta(image: OgImage): NonNullable<PageMetadata["meta"]> {
  const url = `${SITE_URL}${image.path}`;
  return [
    { property: "og:image", content: url },
    { property: "og:image:type", content: "image/png" },
    { property: "og:image:width", content: String(image.width) },
    { property: "og:image:height", content: String(image.height) },
    { property: "og:image:alt", content: image.alt },
    { name: "twitter:image", content: url },
    { name: "twitter:image:alt", content: image.alt },
  ];
}

export function seoMetadata(input: {
  title: string;
  description: string;
  route: string;
  type: "website" | "article";
  image?: OgImage;
}): PageMetadata {
  const url = canonicalUrl(input.route);
  const image = input.image ?? STUDIO_OG_IMAGE;
  return {
    title: input.title,
    description: input.description,
    meta: [
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:title", content: input.title },
      { property: "og:type", content: input.type },
      { property: "og:url", content: url },
      { property: "og:description", content: input.description },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: input.title },
      { name: "twitter:description", content: input.description },
      ...imageMeta(image),
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  };
}

export interface BuildOptions {
  readonly previewDrafts: boolean;
}

function withFeedLink(metadata: PageMetadata): PageMetadata {
  const feed = { rel: "alternate", href: FEED_ROUTE, type: "application/rss+xml" };
  return { ...metadata, links: [...(metadata.links ?? []), feed] };
}

const NOINDEX = { name: "robots", content: "noindex" } as const;
const NOINDEX_FOLLOW = { name: "robots", content: "noindex, follow" } as const;
const NOINDEX_NOFOLLOW = { name: "robots", content: "noindex, nofollow" } as const;

export const HOME_TITLE = `Free workflow call, ${SERVICE_AREA.county} · ${SITE_NAME_PROPER}`;
export const HOME_DESCRIPTION = `I help small business owners in ${SERVICE_AREA.county} find what to improve and what to automate in their work. It starts with one free ${CALL_MINUTES}-minute call.`;

function withMeta(metadata: PageMetadata, extra: PageMetadata["meta"]): PageMetadata {
  return { ...metadata, meta: [...(metadata.meta ?? []), ...(extra ?? [])] };
}

function routeMetadata(input: Parameters<typeof seoMetadata>[0]): PageMetadata {
  const base = seoMetadata(input);
  return NOINDEX_ROUTES.includes(input.route) ? withMeta(base, [NOINDEX_FOLLOW]) : base;
}

export async function buildAppConfig(
  options: BuildOptions = { previewDrafts: previewDraftsFromEnv() },
): Promise<LestoAppConfig> {
  const { db } = await openSqlite(":memory:");
  const [studies, steps, plans, faq, experience, articles, shops] = await Promise.all([
    loadAllCaseStudies(),
    loadProcess(),
    loadPlans(),
    loadFaq(),
    loadExperience(),
    loadArticles(options.previewDrafts),
    loadShopAudits(),
  ]);

  let app = lesto()
    .styles("/styles.css")
    .page(AGENTS_ROUTE, {
      static: true,
      component: makeAgents(),
      metadata: () =>
        seoMetadata({ title: AGENTS_TITLE, description: AGENTS_DESCRIPTION, route: AGENTS_ROUTE, type: "website", image: AGENTS_OG_IMAGE }),
    })
    .page(AGENTS_SENT_ROUTE, {
      static: true,
      component: makeAgentsSent(),
      metadata: () => routeMetadata({ title: `got it · ${SITE_NAME}`, description: AGENTS_SENT_HEADLINE, route: AGENTS_SENT_ROUTE, type: "website" }),
    });

  for (const shop of shops) {
    const route = shopRoute(shop.slug);
    app = app.page(route, {
      static: true,
      component: makeShopPage(shop),
      metadata: () =>
        withMeta(
          seoMetadata({ title: shopTitle(shop), description: shopDescription(shop), route, type: "website", image: shopOgImage(shop) }),
          [NOINDEX_NOFOLLOW],
        ),
    });
  }

  app = app
    .page("/", {
      static: true,
      component: makeHome({ plans, articles }),
      metadata: () =>
        seoMetadata({
          title: HOME_TITLE,
          description: HOME_DESCRIPTION,
          route: "/",
          type: "website",
        }),
    })
    .page(WORKSHOP_ROUTE, {
      static: true,
      component: makeWorkshop({ steps, plans, faq }),
      metadata: () =>
        seoMetadata({ title: `${WORKSHOP_TITLE} · ${SITE_NAME_PROPER}`, description: WORKSHOP_DESCRIPTION, route: WORKSHOP_ROUTE, type: "website" }),
    })
    .page(CHECK_SENT_ROUTE, {
      static: true,
      component: makeCheckSent(),
      metadata: () =>
        routeMetadata({
          title: `${LIST_SENT_TITLE} · ${SITE_NAME_PROPER}`,
          description: LIST_SENT_HEADLINE,
          route: CHECK_SENT_ROUTE,
          type: "website",
        }),
    })
    .layout(makeSiteLayout({ work: studies.length > 0, articles: articles.length > 0 }))
    .page(ABOUT_ROUTE, {
      static: true,
      component: makeAbout(experience),
      metadata: () =>
        seoMetadata({
          title: `about · ${SITE_NAME}`,
          description: "senior software engineer since 2017. now i teach small business owners to run their own websites w/ ai.",
          route: ABOUT_ROUTE,
          type: "website",
        }),
    });

  app = app.page(PRIVACY_ROUTE, {
    static: true,
    component: makePrivacy(),
    metadata: () => seoMetadata({ title: `${PRIVACY_TITLE} · ${SITE_NAME}`, description: PRIVACY_DESCRIPTION, route: PRIVACY_ROUTE, type: "website" }),
  });

  if (studies.length > 0) {
    app = app
      .page(WORK_ROUTE, {
        static: true,
        component: makeWorkIndex(studies),
        metadata: () =>
          seoMetadata({
            title: `past work · ${SITE_NAME}`,
            description: "websites i've worked on, for stanford, blackstone and holt international.",
            route: WORK_ROUTE,
            type: "website",
          }),
      })
      .page(WORK_REQUEST_ROUTE, {
        static: true,
        component: makeWorkRequest(studies),
        metadata: () =>
          routeMetadata({
            title: `ask about a project · ${SITE_NAME}`,
            description: "want to hear more about one of these? email me and i'll walk you through it.",
            route: WORK_REQUEST_ROUTE,
            type: "website",
          }),
      });
  }

  if (articles.length > 0) {
    const allDrafts = articles.every((article) => article.draft);
    app = app.page(ARTICLES_ROUTE, {
      static: true,
      component: makeArticlesIndex(articles),
      metadata: () =>
        withMeta(
          withFeedLink(
            seoMetadata({
              title: `articles · ${SITE_NAME}`,
              description: ARTICLES_LEDE,
              route: ARTICLES_ROUTE,
              type: "website",
            }),
          ),
          allDrafts ? [NOINDEX] : [],
        ),
    });
  }

  for (const article of articles) {
    app = app.page(article.route, {
      static: true,
      component: makeArticle(article),
      metadata: () => {
        const base = withFeedLink(
          seoMetadata({ title: `${article.title} · ${SITE_NAME}`, description: article.summary, route: article.route, type: "article" }),
        );
        const published = { property: "article:published_time", content: article.published };
        return withMeta(base, [published, ...(article.draft ? [NOINDEX] : [])]);
      },
    });
  }

  const fullStudies = options.previewDrafts ? studies : [];
  for (const study of fullStudies) {
    app = app.page(study.route, {
      static: true,
      component: makeCaseStudy(study),
      metadata: () => {
        const base = seoMetadata({
          title: `${study.title} · ${SITE_NAME}`,
          description: study.summary,
          route: study.route,
          type: "article",
        });
        return withMeta(base, [NOINDEX]);
      },
    });
  }

  return {
    db,
    app,
    migrations: "skip",
    ui: { dialect: "react", css: "app/styles/app.css", cssScanRoot: "src" },
  };
}
