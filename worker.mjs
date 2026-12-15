// CSP script-src (CSP_SCRIPT_SRC wrangler var):
//   unset / anything else -> no script-src of either kind (the default). The
//                            enforced header still carries base-uri,
//                            object-src, frame-src, frame-ancestors and
//                            form-action on every response.
//   "enforce"             -> script-src joins the enforced header, by an
//                            explicit per-site decision.
// The default used to be Content-Security-Policy-Report-Only with no report
// endpoint: it enforced nothing, reported nowhere, and every browser logged a
// console error about it on every page, which the QA tester reported as the
// site's defect (Mashup Creator run_0a7bd2d5-2e9-infra-qa, 2026-11-14).
// Enforcing by default is not safe yet: the sites' ad and analytics tags load
// scripts the allowlist cannot foresee, and a blocked script is a broken tool
// or lost revenue that nothing on the page reports.
// The enforce allowlist comes from dist/__shipsite/csp.json (written by the
// postbuild generate-csp-manifest.mjs): per-route sha256 hashes for inline
// scripts plus the sanctioned external script hosts, with 'wasm-unsafe-eval'
// and blob: for the in-browser tools (WebAssembly decoders, blob-URL workers
// and audio worklets). A missing manifest or an unmapped route fails open: no
// script-src is sent for that response, with a console note so the gap is
// observable.
const cspManifestCache = new WeakMap();

function loadCspManifest(env, requestUrl) {
  let cached = cspManifestCache.get(env.ASSETS);
  if (!cached) {
    cached = env.ASSETS.fetch(new URL("/__shipsite/csp.json", requestUrl))
      .then(async (response) => {
        if (!response.ok) throw new Error(`status_${response.status}`);
        const manifest = await response.json();
        if (!manifest || typeof manifest !== "object" || typeof manifest.routes !== "object" || manifest.routes === null) {
          throw new Error("malformed_manifest");
        }
        return manifest;
      })
      .catch((error) => {
        console.warn(`csp-manifest-unavailable: withholding script-src (fail-open): ${error?.message ?? error}`);
        return null;
      });
    cspManifestCache.set(env.ASSETS, cached);
  }
  return cached;
}

// Request pathname -> manifest route key. Must stay behavior-identical to
// routeKeyForDistPath in scripts/generate-csp-manifest.mjs.
export function cspRouteKey(pathname) {
  let path = pathname;
  if (path.endsWith("/index.html")) path = path.slice(0, -"/index.html".length);
  else if (path.endsWith(".html")) path = path.slice(0, -".html".length);
  while (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  return path === "" ? "/" : path;
}

// huggingface.co answers a model download whose Referer is a *.workers.dev
// page with a 404 and no CORS header, while the same request with no Referer,
// or with a custom-domain or pages.dev Referer, gets its CDN redirect and
// Access-Control-Allow-Origin (measured 2026-11-17). Under
// strict-origin-when-cross-origin every preview's on-device model failed to
// load and the tool fell back silently (Mashup Creator HTDemucs). A page on
// workers.dev (previews, dev Workers, a site with no domain yet) therefore
// sends no Referer off its own origin; a site on its own domain keeps the
// default policy, so ad networks, partners' referral reports and API keys
// restricted by referrer still see where the visitor came from. Must stay
// behavior-identical to referrerPolicyFor in worker.backend.mjs.
export function referrerPolicyFor(requestUrl) {
  let host = "";
  try { host = new URL(requestUrl).hostname.toLowerCase(); } catch { /* unparsable: strictest */ return "same-origin"; }
  return host === "workers.dev" || host.endsWith(".workers.dev") ? "same-origin" : "strict-origin-when-cross-origin";
}

// Search hygiene the asset layer leaves out (claude-seo audit of Beat Maker,
// 2026-11-18). Must stay behavior-identical to the same functions in
// worker.backend.mjs.
// - A visitor or crawler on plain http is sent to https once, permanently.
//   HSTS only works after a first https visit, and http answered 200, so
//   every page also existed at a second, insecure URL. Local hosts
//   (wrangler dev, the local stack) keep http.
export function httpsRedirectFor(requestUrl) {
  let url;
  try { url = new URL(requestUrl); } catch { return null; }
  if (url.protocol !== "http:") return null;
  const host = url.hostname.toLowerCase();
  if (host === "localhost" || host.endsWith(".localhost") || /^[\d.]+$/.test(host) || host.startsWith("[")) return null;
  url.protocol = "https:";
  return url.toString();
}

// - A page or crawler request is moved with 301. Any other method (a
//   webhook or form POST sent to http) gets 308, because a 301 lets the
//   client resend it as a GET without its body.
export function httpsRedirectStatus(method) {
  return method === "GET" || method === "HEAD" ? 301 : 308;
}

// - The asset layer's trailing-slash redirect (/pricing -> /pricing/) is a
//   307, which says "temporary"; the slash URL is the canonical one for
//   good, so the redirect says so (308 keeps the method like 307 does).
export function permanentRedirectStatus(status) {
  return status === 307 ? 308 : status;
}

// - Next's hashed build output (/_next/static/), and the platform files
//   emit-static-assets.mjs names by their hash (/__shipsite/static/), never
//   change under their name, yet they were served max-age=0, so every page
//   view re-checked every script and stylesheet. Hashed files are cached for
//   a year, on a 304 too, since a revalidation answer replaces the cached
//   headers.
export function cacheControlFor(pathname, status) {
  return (status === 200 || status === 304) && (pathname.startsWith("/_next/static/") || pathname.startsWith("/__shipsite/static/")) ? "public, max-age=31536000, immutable" : null;
}

/* ---------------------------------------------------------------- backend */
// The site's own API routes (owner-accounts.md: "Contact form", "Events").
// Both answer JSON, keep a per-visitor rate limit, and never echo the
// visitor's own message back into a response.

// One 32-bit hash of the visitor key: djb2, xor-folded. No crypto dependency
// and no storage — a bucket key, not an identifier.
function bucketKey(value) {
  let h = 5381;
  for (let i = 0; i < value.length; i += 1) h = ((h << 5) + h + value.charCodeAt(i)) >>> 0;
  return h;
}

// A visitor's key for rate limiting: the QA header when the platform's
// browser sends it, otherwise the client's address, otherwise "anon". Never
// keyed on an email address alone (owner-accounts.md).
function visitorKey(request) {
  const qa = request.headers.get("x-shipsite-qa-visit");
  if (qa) return `qa:${qa}`.slice(0, 120);
  const ip = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "";
  return ip ? `ip:${ip}` : "anon";
}

/** How many messages this visitor stored in the last hour. */
async function recentMessages(db, visitor, sinceIso) {
  const rows = await db
    .prepare("SELECT COUNT(*) AS n FROM shipsite_contact_messages WHERE visitor = ? AND created_at >= ?")
    .bind(visitor, sinceIso)
    .all();
  return rows?.results?.[0]?.n ?? 0;
}

/** How many events this visitor pushed in the last minute. */
async function recentEvents(db, visitor, sinceIso) {
  const rows = await db
    .prepare("SELECT COUNT(*) AS n FROM shipsite_events WHERE visitor = ? AND occurred_at >= ?")
    .bind(visitor, sinceIso)
    .all();
  return rows?.results?.[0]?.n ?? 0;
}

/** Ship older event rows away: the contract keeps 90 days of them. */
async function pruneEvents(db, nowMs) {
  const cutoff = new Date(nowMs - 90 * 24 * 60 * 60 * 1000).toISOString();
  await db.prepare("DELETE FROM shipsite_events WHERE occurred_at < ?").bind(cutoff).run();
}

const EVENT_NAME = /^[a-z][a-z0-9_]{1,39}$/;
// The four payment names belong to the webhook's own code; a page never writes them.
const REFUSED_EVENTS = new Set(["purchase", "refund", "checkout_started", "checkout_completed"]);
const CONTACT_MESSAGE_MAX = 8000;
const CONTACT_NAME_MAX = 120;
const CONTACT_SUBJECT_MAX = 200;

/** JSON response with the site's own headers kept. */
function jsonResponse(body, status, extra = {}) {
  // 204 must be sent with no body at all (a JSON body on a null-body status
  // throws), and 304 likewise. The JSON body must be produced *inside* the
  // null check: computing it eagerly throws before Response is ever built,
  // which turned every successful event insert into a 500
  // (TypeError: Response with null body status cannot have a body).
  const empty = status === 204 || status === 304;
  return new Response(empty ? null : JSON.stringify(body), {
    status,
    headers: {
      ...(empty ? {} : { "Content-Type": "application/json; charset=utf-8" }),
      "Cache-Control": "no-store",
      ...extra,
    },
  });
}

async function handleContact(request, env) {
  if (!env.DB) return jsonResponse({ ok: false, error: "unavailable" }, 503);
  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: "bad_request" }, 400);
  }
  if (!payload || typeof payload !== "object") return jsonResponse({ ok: false, error: "bad_request" }, 400);

  const name = typeof payload.name === "string" ? payload.name.trim().slice(0, CONTACT_NAME_MAX) : "";
  const email = typeof payload.email === "string" ? payload.email.trim().slice(0, 254) : "";
  const subject = typeof payload.subject === "string" ? payload.subject.trim().slice(0, CONTACT_SUBJECT_MAX) : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const path = typeof payload.path === "string" && payload.path.startsWith("/") ? payload.path.slice(0, 200) : "/contact/";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return jsonResponse({ ok: false, error: "email_required" }, 400);
  if (!message || message.length > CONTACT_MESSAGE_MAX) return jsonResponse({ ok: false, error: "message_required" }, 400);

  const visitor = visitorKey(request);
  const now = new Date();
  const hourAgo = new Date(now.getTime() - 60 * 60 * 1000).toISOString();
  try {
    if ((await recentMessages(env.DB, visitor, hourAgo)) >= 5) {
      return jsonResponse({ ok: false, error: "rate_limited" }, 429, { "Retry-After": "3600" });
    }
  } catch {
    return jsonResponse({ ok: false, error: "unavailable" }, 503);
  }

  const id = `msg_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;
  const row = {
    id,
    path,
    payload: JSON.stringify({ name, email, subject, message }),
    created_at: now.toISOString(),
    name,
    email,
    message,
    subject,
    visitor,
  };
  try {
    await env.DB.prepare(
      "INSERT INTO shipsite_contact_messages (id, path, payload, created_at, name, email, message, subject, visitor) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
    )
      .bind(row.id, row.path, row.payload, row.created_at, row.name, row.email, row.message, row.subject, row.visitor)
      .run();
  } catch (error) {
    console.error(`contact-insert-failed: ${error?.message ?? error}`);
    return jsonResponse({ ok: false, error: "unavailable" }, 503);
  }
  return jsonResponse({ ok: true, id }, 200);
}

async function handleEvents(request, env) {
  if (!env.DB) return jsonResponse({ ok: false, error: "unavailable" }, 503);
  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: "bad_request" }, 400);
  }
  if (!payload || typeof payload !== "object") return jsonResponse({ ok: false, error: "bad_request" }, 400);

  const name = typeof payload.name === "string" ? payload.name : "";
  if (!EVENT_NAME.test(name)) return jsonResponse({ ok: false, error: "bad_name" }, 400);
  if (REFUSED_EVENTS.has(name)) return jsonResponse({ ok: false, error: "refused_name" }, 400);
  const path = typeof payload.path === "string" ? payload.path.slice(0, 200) : "";
  const props = payload.props && typeof payload.props === "object" ? payload.props : {};
  const sid = typeof payload.sid === "string" ? payload.sid.slice(0, 64) : "";

  const visitor = visitorKey(request);
  const now = new Date();
  const minuteAgo = new Date(now.getTime() - 60 * 1000).toISOString();
  try {
    if ((await recentEvents(env.DB, visitor, minuteAgo)) >= 60) {
      return jsonResponse({ ok: false, error: "rate_limited" }, 429, { "Retry-After": "60" });
    }
    const id = `evt_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;
    await env.DB.prepare(
      "INSERT INTO shipsite_events (id, name, path, props, occurred_at, sid, visitor) VALUES (?, ?, ?, ?, ?, ?, ?)",
    )
      .bind(id, name, path, JSON.stringify(props), now.toISOString(), sid, visitor)
      .run();
    await pruneEvents(env.DB, now.getTime());
  } catch (error) {
    console.error(`event-insert-failed: ${error?.message ?? error}`);
    return jsonResponse({ ok: false, error: "unavailable" }, 503);
  }
  return jsonResponse({ ok: true }, 204);
}

/** The site's API routes; null when the path is a page or asset. */
async function routeApi(request, env) {
  const url = new URL(request.url);
  if (!url.pathname.startsWith("/api/")) return null;
  if (request.method !== "POST") return jsonResponse({ ok: false, error: "not_found" }, 404);
  if (url.pathname === "/api/_site/contact") return handleContact(request, env);
  if (url.pathname === "/api/_site/events") return handleEvents(request, env);
  return jsonResponse({ ok: false, error: "not_found" }, 404);
}

/* --------------------------------------------------- public asset retention
 * Next's hashed stylesheets are immutable by name, yet a deploy that renames
 * them leaves the old URL in a page already in a browser's memory: the request
 * 404s, the page loses its styles, and only a reload recovers it. The public
 * Cache API on the same Worker holds the exact bytes a 200 of that stylesheet
 * carried, so the 404 is answered with the copy the browser asked for — only
 * there, only in production, only for the stylesheet names the build hashes.
 *
 * Every response keeps the security headers this worker sets below: the copy
 * is swapped in before those headers are applied to the returned headers.
 * Cache availability never blocks asset delivery.
 */
async function retainedStyle(request, response, env, ctx) {
  const url = new URL(request.url);
  if (
    env.SHIPSITE_ENVIRONMENT !== "production" ||
    request.method !== "GET" ||
    url.search ||
    request.headers.has("Authorization") ||
    request.headers.has("Range") ||
    !/^\/(?:_next\/static\/(?:chunks|css)|__shipsite\/static)\/(?:recipe\.)?[a-z0-9_-]{8,}\.css$/i.test(url.pathname)
  ) {
    return response;
  }
  try {
    const cache = globalThis.caches?.default;
    if (!cache) return response;
    if (response.status === 404) {
      const old = await cache.match(url.href);
      if (old?.status === 200 && old.headers.get("X-Shipsite-Style") === "1" && /^text\/css\b/i.test(old.headers.get("Content-Type"))) return old;
    }
    if (
      ctx?.waitUntil &&
      response.status === 200 &&
      /^text\/css\b/i.test(response.headers.get("Content-Type")) &&
      !response.headers.has("Set-Cookie") &&
      !/private|no-store/i.test(response.headers.get("Cache-Control"))
    ) {
      const copy = new Response(response.clone().body, {
        headers: {
          "Content-Type": "text/css; charset=utf-8",
          "Cache-Control": "public, max-age=2592000, immutable",
          "X-Shipsite-Style": "1",
        },
      });
      ctx.waitUntil(cache.put(url.href, copy).catch(() => {}));
    }
  } catch {
    /* Cache availability never blocks asset delivery. */
  }
  return response;
}

export default {
  async fetch(request, env, ctx) {
    const secureUrl = httpsRedirectFor(request.url);
    if (secureUrl) return new Response(null, { status: httpsRedirectStatus(request.method), headers: { Location: secureUrl, "Cache-Control": "public, max-age=3600" } });
    const apiResponse = await routeApi(request, env);
    if (apiResponse) return apiResponse;
    const response = await retainedStyle(request, await env.ASSETS.fetch(request), env, ctx);
    const headers = new Headers(response.headers);
    const cacheControl = cacheControlFor(new URL(request.url).pathname, response.status);
    if (cacheControl) headers.set("Cache-Control", cacheControl);
    // The assets layer answers a miss (404) with no Content-Type header at
    // all. Paired with the nosniff header this worker always sets, firefox
    // reports any such script/style miss as `blocked due to MIME type ("")
    // mismatch` — which reads like a serving bug and buried a propagation
    // 404 behind a MIME mystery (run_2873ca24-9c0-infra, 2026-08-12). A body
    // without a declared type is served as plain text, so the block message
    // names an honest type and the 404 stays diagnosable as a 404.
    if (!headers.has("Content-Type")) headers.set("Content-Type", "text/plain; charset=utf-8");
    const preview = env.SHIPSITE_ENVIRONMENT === "preview";
    headers.set("Content-Security-Policy", `base-uri 'self'; object-src 'none'; frame-src 'self' https://www.youtube-nocookie.com; frame-ancestors ${preview ? "https://shipsite.ai https://www.shipsite.ai" : "'none'"}; form-action 'self' https://accounts.google.com https://connect.stripe.com`);
    headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
    headers.set("X-Content-Type-Options", "nosniff");
    if (!preview) headers.set("X-Frame-Options", "DENY");
    else headers.delete("X-Frame-Options");
    headers.set("Referrer-Policy", referrerPolicyFor(request.url));
    headers.set("Permissions-Policy", "camera=(), microphone=(self), geolocation=()");
    if (env.CF_VERSION_METADATA?.id) headers.set("X-Shipsite-Worker-Version", env.CF_VERSION_METADATA.id);
    const enforceScriptSrc = String(env.CSP_SCRIPT_SRC ?? "").toLowerCase() === "enforce";
    if (enforceScriptSrc && (headers.get("Content-Type") ?? "").toLowerCase().includes("text/html")) {
      const manifest = await loadCspManifest(env, request.url);
      // Unknown paths serve the exported 404 page, so its hashes are the
      // right ones for every 404 response regardless of the requested path.
      const routeKey = response.status === 404 ? "/404" : cspRouteKey(new URL(request.url).pathname);
      const hashes = manifest?.routes?.[routeKey];
      if (Array.isArray(hashes)) {
        const hosts = Array.isArray(manifest.hosts) ? manifest.hosts : [];
        const scriptSrc = ["script-src 'self' 'wasm-unsafe-eval' blob:", ...hosts, ...hashes.map((hash) => `'${hash}'`)].join(" ");
        headers.set("Content-Security-Policy", `${headers.get("Content-Security-Policy")}; ${scriptSrc}; worker-src 'self' blob:`);
      } else if (manifest) {
        console.warn(`csp-route-unmapped:${routeKey} — withholding script-src (fail-open)`);
      }
    }
    const status = permanentRedirectStatus(response.status);
    return new Response(response.body, { status, statusText: status === response.status ? response.statusText : "Permanent Redirect", headers });
  },
};
