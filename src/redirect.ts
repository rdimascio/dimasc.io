import { ABOUT_ROUTE, howHref, listHref, SITE_HOST, SITE_URL, WORKSHOP_ROUTE, WWW_HOST } from "./site";

const MOVED_PERMANENTLY = 301;

export const RETIRED_ROUTES: Readonly<Record<string, string>> = {
  "/services": WORKSHOP_ROUTE,
  "/services/fix-my-website": listHref(),
  "/services/new-website": WORKSHOP_ROUTE,
  "/services/online-booking": WORKSHOP_ROUTE,
  "/services/online-store": WORKSHOP_ROUTE,
  "/services/website-care": WORKSHOP_ROUTE,
  "/services/monthly-help": WORKSHOP_ROUTE,
  "/services/squarespace-wix-help": WORKSHOP_ROUTE,
  "/orange-county": "/",
  "/process": howHref(),
  "/work": ABOUT_ROUTE,
  "/work/request": ABOUT_ROUTE,
  "/work/stanford-ecorner": ABOUT_ROUTE,
  "/work/blackstone": ABOUT_ROUTE,
  "/work/holt-international": ABOUT_ROUTE,
  "/agents": "/",
  "/agents/sent": "/",
  "/agents/kit": "/",
  "/agents/teardown": "/",
};

function needsCanonicalHost(url: URL): boolean {
  const isWww = url.hostname === WWW_HOST;
  const isPlainHttpApex = url.hostname === SITE_HOST && url.protocol === "http:";
  return isWww || isPlainHttpApex;
}

function withoutTrailingSlash(pathname: string): string {
  return pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

export function retiredTarget(url: URL): string | null {
  const target = RETIRED_ROUTES[withoutTrailingSlash(url.pathname)];
  if (target === undefined) return null;
  const next = new URL(target, SITE_URL);
  next.search = url.search;
  return `${SITE_URL}${next.pathname}${next.search}${next.hash}`;
}

export function canonicalRedirect(request: Request): Response | null {
  const url = new URL(request.url);
  const retired = retiredTarget(url);
  if (retired !== null) return Response.redirect(retired, MOVED_PERMANENTLY);
  if (!needsCanonicalHost(url)) return null;
  return Response.redirect(`${SITE_URL}${url.pathname}${url.search}`, MOVED_PERMANENTLY);
}
