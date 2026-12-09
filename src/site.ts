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

export const MAX_SUBSCRIPTION_CLIENTS: number | null = null;

export function canonicalUrl(route: string): string {
  return route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`;
}

export const WORKSHOP_ROUTE = "/workshop";
export const CHECK_SENT_ROUTE = "/check/sent";
export const GRID_ROUTES = ["/", WORKSHOP_ROUTE, CHECK_SENT_ROUTE] as const;
export const HOME_TOWN = "Anaheim Hills";
export const HOME_STATE = "California";
export const HOME_PLACE = `${HOME_TOWN}, ${HOME_STATE}`;

export const CALL_MINUTES = 30;
export const CALL_PLACE = "Zoom";
export const CALL_PRICE = "Free";
export const CALL_BOOKING_URL: string | null = null;
export const CALL_EMAIL_SUBJECT = "Free call";

export function callHref(): string {
  return CALL_BOOKING_URL ?? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(CALL_EMAIL_SUBJECT)}`;
}
export const WORKSHOP_NAME = "The workshop";
export const WORKSHOP_HOURS = 2;
export const WORKSHOP_PRICE_USD = 97;
export const WORKSHOP_PRICE_COPY = `$${WORKSHOP_PRICE_USD}`;
export const WORKSHOP_PRICE_TERMS = "per seat, paid once";
export const WORKSHOP_PRICE_LINE = `${WORKSHOP_PRICE_COPY} ${WORKSHOP_PRICE_TERMS}`;
export const DATE_NOT_SET_LINE = "The first date is not set yet. The list hears it first.";
function orList(items: readonly string[]): string {
  return `${items.slice(0, -1).join(", ")} or ${items.at(-1)}`;
}

export const AI_TOOL_NAMES = ["ChatGPT", "Claude", "Gemini"] as const;
export const AI_TOOL_NAMES_COPY = orList(AI_TOOL_NAMES);
export const AI_TOOLS_COPY = orList(AI_TOOL_NAMES.map((name) => name.toLowerCase()));
export const FIRST_AUDIENCE = "HVAC, electrical, plumbing and roofing shops";
export const LIST_CTA = "Get on the list for the first workshop";
export const PRICED_LIST_CTA = `get on the list for the ${WORKSHOP_PRICE_COPY} workshop`;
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

export const STUDIO_FONTS = ["/fonts/Geist-Variable.woff2", "/fonts/InstrumentSerif-Italic.woff2"] as const;
export const GRID_FONTS = ["/fonts/HankenGrotesk-Variable.woff2", "/fonts/DMMono-Regular.woff2"] as const;
const IMMUTABLE_PATHS = ["/fonts/*", "/media/*"] as const;
const ONE_YEAR_SECONDS = 31_536_000;

function fontPreload(font: string): string {
  return `  Link: <${font}>; rel=preload; as=font; type="font/woff2"; crossorigin`;
}

export const HEADERS_FILE = [
  "/*",
  `  Strict-Transport-Security: max-age=${ONE_YEAR_SECONDS}; includeSubDomains`,
  "  X-Content-Type-Options: nosniff",
  ...STUDIO_FONTS.map(fontPreload),
  ...GRID_ROUTES.flatMap((route) => [route, "  ! Link", ...GRID_FONTS.map(fontPreload)]),
  ...IMMUTABLE_PATHS.flatMap((path) => [path, `  Cache-Control: public, max-age=${ONE_YEAR_SECONDS}, immutable`]),
  ...[`${SHOP_ROUTE_PREFIX}/*`, `/${SHOP_ASSET_DIR}/*`].flatMap((path) => [path, `  ${SHOP_ROBOTS_HEADER}`]),
  "",
].join("\n");
