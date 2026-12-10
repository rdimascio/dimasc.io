import { type EventEnv, recordCallClick } from "./measure";
import { CALL_BOOKING_URL, CALL_ROUTE } from "./site";

const FOUND = 302;
const CALL_PATHS: readonly string[] = [CALL_ROUTE, `${CALL_ROUTE}/`];

export function isCallRoute(pathname: string): boolean {
  return CALL_PATHS.includes(pathname);
}

export function handleCall(request: Request, env: EventEnv): Response {
  recordCallClick(env, request);
  return new Response(null, {
    status: FOUND,
    headers: { location: CALL_BOOKING_URL, "cache-control": "no-store", "x-robots-tag": "noindex" },
  });
}
