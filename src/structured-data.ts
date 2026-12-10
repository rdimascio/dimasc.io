import type { Article, FaqItem, Plan } from "./content";
import {
  ABOUT_ROUTE,
  CALL_BOOKING_URL,
  CALL_MINUTES,
  CALL_PLACE,
  canonicalUrl,
  CONTACT_EMAIL,
  GITHUB_URL,
  OG_IMAGE_PATH,
  SERVICE_AREA,
  SERVICE_AREA_LABEL,
  SITE_NAME_PROPER,
  SITE_URL,
} from "./site";

export type JsonLd = Readonly<Record<string, unknown>>;

const SCHEMA_CONTEXT = "https://schema.org";
const LANGUAGE = "en-US";
const HOME_CRUMB = { name: "Home", route: "/" } as const;

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const OG_IMAGE_URL = `${SITE_URL}${OG_IMAGE_PATH}`;
const BUSINESS_DESCRIPTION = `Help for small business owners in ${SERVICE_AREA_LABEL}: a free ${CALL_MINUTES}-minute call to find what to improve and what to automate in their work, and a live workshop that teaches owners to build, launch and update their own website with ChatGPT, Claude or Gemini.`;
const CALL_OFFER_NAME = "Free workflow call";
const CALL_OFFER_DESCRIPTION = `A free ${CALL_MINUTES}-minute 1:1 call on ${CALL_PLACE}. The owner walks through how their work gets done today and hears what to improve and what to automate.`;
const FREE_PRICE = "0";
const JOB_TITLE = "Chief agent orchestrator";

const HTML_ENTITIES: Readonly<Record<string, string>> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#x27;": "'",
  "&#39;": "'",
  "&nbsp;": " ",
};

export function htmlToText(html: string): string {
  const withoutTags = html.replace(/<[^>]+>/g, " ");
  const decoded = withoutTags.replace(/&(?:amp|lt|gt|quot|#x27|#39|nbsp);/g, (entity) => HTML_ENTITIES[entity] ?? entity);
  return decoded.replace(/\s+/g, " ").trim();
}

function ref(id: string): JsonLd {
  return { "@id": id };
}

function areaServed(): JsonLd[] {
  return [
    { "@type": "AdministrativeArea", name: SERVICE_AREA_LABEL },
    ...SERVICE_AREA.cities.map((city) => ({ "@type": "City", name: `${city}, ${SERVICE_AREA.state}` })),
  ];
}

const CURRENCY = "USD";

function priceLd(plan: Plan): JsonLd {
  return plan.price === undefined ? {} : { price: String(plan.price), priceCurrency: CURRENCY };
}

function offerLd(plan: Plan): JsonLd {
  return {
    "@type": "Offer",
    name: plan.name,
    description: plan.summary,
    ...priceLd(plan),
    itemOffered: { "@type": "Service", name: plan.name, provider: ref(BUSINESS_ID) },
  };
}

function callOfferLd(): JsonLd {
  return {
    "@type": "Offer",
    name: CALL_OFFER_NAME,
    description: CALL_OFFER_DESCRIPTION,
    price: FREE_PRICE,
    priceCurrency: CURRENCY,
    url: CALL_BOOKING_URL,
    itemOffered: { "@type": "Service", name: CALL_OFFER_NAME, provider: ref(BUSINESS_ID) },
  };
}

export function businessLd(plans: readonly Plan[]): JsonLd {
  return {
    "@type": "ProfessionalService",
    "@id": BUSINESS_ID,
    name: SITE_NAME_PROPER,
    url: canonicalUrl("/"),
    email: CONTACT_EMAIL,
    image: OG_IMAGE_URL,
    logo: OG_IMAGE_URL,
    description: BUSINESS_DESCRIPTION,
    areaServed: areaServed(),
    founder: ref(PERSON_ID),
    makesOffer: [callOfferLd(), ...plans.map(offerLd)],
  };
}

export function personLd(): JsonLd {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE_NAME_PROPER,
    url: canonicalUrl(ABOUT_ROUTE),
    email: CONTACT_EMAIL,
    jobTitle: JOB_TITLE,
    sameAs: [GITHUB_URL],
    worksFor: ref(BUSINESS_ID),
  };
}

export function websiteLd(): JsonLd {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: canonicalUrl("/"),
    name: SITE_NAME_PROPER,
    inLanguage: LANGUAGE,
    publisher: ref(BUSINESS_ID),
  };
}

export interface QuestionAnswer {
  readonly question: string;
  readonly answer: string;
}

export function faqPageLd(items: readonly QuestionAnswer[]): JsonLd {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function faqLd(faq: readonly FaqItem[]): JsonLd {
  return faqPageLd(faq.map((item) => ({ question: item.question, answer: htmlToText(item.html) })));
}

export interface Crumb {
  readonly name: string;
  readonly route: string;
}

export function breadcrumbLd(trail: readonly Crumb[]): JsonLd {
  const crumbs = [HOME_CRUMB, ...trail];
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: canonicalUrl(crumb.route),
    })),
  };
}

export function articleLd(article: Article): JsonLd {
  return {
    "@type": "BlogPosting",
    headline: article.title,
    description: article.summary,
    datePublished: article.published,
    dateModified: article.updated ?? article.published,
    inLanguage: LANGUAGE,
    image: OG_IMAGE_URL,
    mainEntityOfPage: canonicalUrl(article.route),
    author: { "@type": "Person", "@id": PERSON_ID, name: SITE_NAME_PROPER, url: canonicalUrl(ABOUT_ROUTE) },
    publisher: ref(BUSINESS_ID),
    ...(article.tags.length === 0 ? {} : { keywords: article.tags.join(", ") }),
  };
}

export function homeGraph(plans: readonly Plan[]): JsonLd {
  return { "@context": SCHEMA_CONTEXT, "@graph": [businessLd(plans), personLd(), websiteLd()] };
}

export function pageGraph(...nodes: readonly JsonLd[]): JsonLd {
  return { "@context": SCHEMA_CONTEXT, "@graph": nodes };
}

export function jsonLdText(data: JsonLd): string {
  return JSON.stringify(data).replaceAll("<", "\\u003c");
}
