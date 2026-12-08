import { SHOP_ASSET_DIR, SHOP_ROBOTS_HEADER, SHOP_ROUTE_PREFIX } from "./shops";

export const SITE_HOST = "dimasc.io";
export const SITE_URL = `https://${SITE_HOST}`;
export const WWW_HOST = `www.${SITE_HOST}`;

export const SERVICE_AREA = { county: "Orange County", state: "CA", cities: ["Tustin", "Corona"] } as const;
export const SERVICE_AREA_LABEL = `${SERVICE_AREA.county}, ${SERVICE_AREA.state}`;
export const SERVICE_AREA_COPY = SERVICE_AREA_LABEL.toLowerCase();
export const SERVICE_AREA_SHORT = SERVICE_AREA.county.toLowerCase();
export const SITE_NAME = "ryan dimascio";
export const SITE_NAME_PROPER = "Ryan DiMascio";
export const SITE_TAGLINE = "learn to run your own website w/ ai";
export const PERSONA_TITLE = "chief agent orchestrator @ dimasc.io";
export const CONTACT_EMAIL = "ryan@dimasc.io";
export const GITHUB_URL = "https://github.com/rdimascio";
export const ABOUT_ROUTE = "/about";
export const PRIVACY_ROUTE = "/privacy";

export const BOOKING_URL: string | null = "https://macro.com/app/book/fff6724e-3451-531c-89d4-a4cf94ba2161/quick-call";
export const MAX_SUBSCRIPTION_CLIENTS: number | null = null;

const INTRO_EMAIL_BODY = ["your business + website:", "", "what's broken or slowing you down:", "", "anything w/ a deadline:", ""].join(
  "\n",
);

export function canonicalUrl(route: string): string {
  return route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`;
}

function mailto(subject: string, body = INTRO_EMAIL_BODY): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function introCallHref(): string {
  return BOOKING_URL ?? mailto("quick call");
}

export function introCallLabel(): string {
  return BOOKING_URL === null ? "email me to set up a call" : "book a 15-min call";
}

export const WORKSHOP_ROUTE = "/workshop";
export const WORKSHOP_NAME = "the workshop";
export const WORKSHOP_HOURS = 2;
export const AI_TOOLS = ["chatgpt", "claude", "gemini"] as const;
export const AI_TOOLS_COPY = `${AI_TOOLS.slice(0, -1).join(", ")} or ${AI_TOOLS.at(-1)}`;
export const FIRST_AUDIENCE = "hvac, electrical, plumbing + roofing shops";
export const LIST_CTA = "get on the list for the first workshop";
export const LIST_CTA_SHORT = "get on the list";
export const LIST_ANCHOR = "list";
export const HOW_ANCHOR = "how";

export function listHref(): string {
  return `${WORKSHOP_ROUTE}#${LIST_ANCHOR}`;
}

export function howHref(): string {
  return `${WORKSHOP_ROUTE}#${HOW_ANCHOR}`;
}

export const OG_IMAGE_PATH = "/og.png";
export const OG_IMAGE_SOURCE = "assets/og.png";
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_ALT = "Ryan DiMascio. Run your own website with AI.";

export interface OgImage {
  readonly path: string;
  readonly source: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

export const STUDIO_OG_IMAGE: OgImage = {
  path: OG_IMAGE_PATH,
  source: OG_IMAGE_SOURCE,
  width: OG_IMAGE_WIDTH,
  height: OG_IMAGE_HEIGHT,
  alt: OG_IMAGE_ALT,
};

export const AGENTS_OG_IMAGE_SCALE = 2;
export const AGENTS_OG_IMAGE_MAX_BYTES = 1024 * 1024;

export const AGENTS_OG_IMAGE: OgImage = {
  path: "/og-agents.png",
  source: "assets/og-agents.png",
  width: 1200 * AGENTS_OG_IMAGE_SCALE,
  height: 627 * AGENTS_OG_IMAGE_SCALE,
  alt: "Your senior engineer. For apps with paying users, by subscription.",
};

export const OG_IMAGES: readonly OgImage[] = [STUDIO_OG_IMAGE, AGENTS_OG_IMAGE];

const PRELOADED_FONTS = ["/fonts/Geist-Variable.woff2", "/fonts/InstrumentSerif-Italic.woff2"] as const;
const IMMUTABLE_PATHS = ["/fonts/*", "/media/*"] as const;
const ONE_YEAR_SECONDS = 31_536_000;

export const HEADERS_FILE = [
  "/*",
  `  Strict-Transport-Security: max-age=${ONE_YEAR_SECONDS}; includeSubDomains`,
  "  X-Content-Type-Options: nosniff",
  ...PRELOADED_FONTS.map((font) => `  Link: <${font}>; rel=preload; as=font; type="font/woff2"; crossorigin`),
  ...IMMUTABLE_PATHS.flatMap((path) => [path, `  Cache-Control: public, max-age=${ONE_YEAR_SECONDS}, immutable`]),
  ...[`${SHOP_ROUTE_PREFIX}/*`, `/${SHOP_ASSET_DIR}/*`].flatMap((path) => [path, `  ${SHOP_ROBOTS_HEADER}`]),
  "",
].join("\n");
