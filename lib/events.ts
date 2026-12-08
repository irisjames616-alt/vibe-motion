/**
 * The site's one event helper (owner-accounts.md, "Events"). Every event goes
 * three ways:
 *   1. pushed to window.__shipsiteEvents (preview and production),
 *   2. sent to the analytics platforms the page loads — this site loads none
 *      (runtimePrivacy.analytics is "aggregate"), so there is nothing to call,
 *   3. POSTed to the site's own Worker at /api/_site/events, preferring
 *      navigator.sendBeacon.
 *
 * Aggregate mode: no sid, no storage, no identifier beyond the event itself.
 * The four payment names are refused here as well as in the Worker: only the
 * Worker's own code may write them.
 */

export type EventProps = Record<string, string | number | boolean | undefined>;

const REFUSED = new Set(["purchase", "refund", "checkout_started", "checkout_completed"]);

/** Short scalars only: what a visitor typed or uploaded never rides along. */
function cleanProps(props?: EventProps): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {};
  if (!props) return out;
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === null) continue;
    if (typeof value === "string") {
      if (value.length > 0) out[key] = value.slice(0, 200);
    } else if (typeof value === "number" && Number.isFinite(value)) {
      out[key] = value;
    } else if (typeof value === "boolean") {
      out[key] = value;
    }
  }
  return out;
}

/** Report one event: memory, then the Worker. Safe to call during render. */
export function track(name: string, props?: EventProps): void {
  if (typeof window === "undefined") return;
  if (!/^[a-z][a-z0-9_]{1,39}$/.test(name) || REFUSED.has(name)) return;
  const path = window.location.pathname;
  const at = new Date().toISOString();
  const w = window as unknown as { __shipsiteEvents?: unknown[] };
  (w.__shipsiteEvents ??= []).push({ name, path, at });
  const body = JSON.stringify({ name, path, props: cleanProps(props) });
  try {
    const blob = new Blob([body], { type: "application/json" });
    if (typeof navigator.sendBeacon === "function" && navigator.sendBeacon("/api/_site/events", blob)) return;
    void fetch("/api/_site/events", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
      keepalive: true,
    });
  } catch {
    /* the visit's own record above still stands */
  }
}

/**
 * page_view's props: the referrer host and utm_source when present, and
 * entrance true when the visit starts here (empty or foreign referrer, and
 * the navigation is not a reload).
 */
export function entranceProps(): EventProps {
  const props: EventProps = {};
  if (typeof window === "undefined" || typeof document === "undefined") return props;
  const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  const reload = nav ? nav.type === "reload" : false;
  const ref = document.referrer;
  let host = "";
  if (ref) {
    try {
      host = new URL(ref).host;
    } catch {
      host = "";
    }
  }
  if (!reload && (!ref || (host !== "" && host !== document.location.host))) props.entrance = true;
  if (host !== "") props.referrer_host = host;
  const utm = new URLSearchParams(document.location.search).get("utm_source");
  if (utm) props.utm_source = utm.slice(0, 60);
  return props;
}
