/**
 * Rules for the daily page-load count. Pure functions only (no database), so they
 * can be tested. The counting itself is in server/middleware/page-count.ts.
 *
 * What is counted: a full page load (a GET for an HTML page of this site) on the
 * public host. What is stored: the page path, the Sydney date and a number. The
 * browser name sent with the request is read only to leave out known robots. It
 * is never stored. Moving between pages after the first load happens in the
 * browser and is not counted.
 */

/** Page-load counts are deleted after this many months. */
export const PAGE_COUNT_RETENTION_MONTHS = 13;

/**
 * Counts wait in memory and are saved in one write, so the database is not woken
 * on every page load (Neon's free plan has a monthly compute allowance). Counts
 * still in memory when a server instance stops are lost, so totals are a lower bound.
 */
export const FLUSH_AFTER_HITS = 20;
export const FLUSH_AFTER_MS = 15 * 60 * 1000;

const ROBOT =
  /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|monitor|uptime|curl|wget|python|httpclient|okhttp|go-http|java\/|headless|lighthouse|pagespeed|vercel/i;

/** True for an empty browser name or one that names a known robot or tool. */
export function isLikelyRobot(userAgent: string | null | undefined): boolean {
  return !userAgent || ROBOT.test(userAgent);
}

/** The date in Sydney as YYYY-MM-DD. */
export function sydneyDay(now: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Australia/Sydney",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** "/guides/delays/" becomes "/guides/delays"; "/" stays "/". */
export function normalisePath(path: string): string {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

export interface CountableRequest {
  method: string;
  path: string;
  host: string;
  userAgent: string | null;
  /** The Sec-Purpose or Purpose header; browsers send "prefetch" for pages fetched in advance. */
  purpose: string | null;
  accept: string | null;
}

/** Whether this request is a full page load that should be counted. */
export function shouldCount(
  req: CountableRequest,
  knownPaths: ReadonlySet<string>,
  allowedHost: (host: string) => boolean,
): boolean {
  if (req.method !== "GET") return false;
  if (!allowedHost(req.host)) return false;
  if (req.purpose && /prefetch|prerender/i.test(req.purpose)) return false;
  if (req.accept && !req.accept.includes("text/html")) return false;
  if (!knownPaths.has(normalisePath(req.path))) return false;
  if (isLikelyRobot(req.userAgent)) return false;
  return true;
}
