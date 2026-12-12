// Kyun service worker: instant repeat visits, installable, and the app keeps working offline.
// - The page: the cached copy at once (instant open), refreshed behind so the next open has the latest.
// - Wikimedia photos: kept in a small capped cache (200), so recent photos show offline and on repeat visits.
// - core/shell.<hash>.json and app.<hash>.js: never change once published, so the cache answers.
// - Story files and the rest: the cached copy at once, refreshed behind for next time.
const C = "kyun-v6", IMG = "kyun-img-v1", IMG_MAX = 200;
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(["./", "./manifest.webmanifest", "./icon-192.png"]).catch(() => {}))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C && k !== IMG).map(k => caches.delete(k)))).then(() => self.clients.claim())));

const HASHED = /\/(core|shell|app)\.[0-9a-f]+\.(json|js)$/;
const put = (req, res) => { if (res && res.ok) { const copy = res.clone(); caches.open(C).then(async c => {
  const u = new URL(req.url), m = u.pathname.match(HASHED);
  if (m) { const dir = u.pathname.replace(/[^/]*$/, ""); for (const k of await c.keys()) { const p = new URL(k.url).pathname, n = p.match(HASHED);   // drop superseded copies
    if (n && n[1] === m[1] && p !== u.pathname && p.replace(/[^/]*$/, "") === dir) c.delete(k); } }
  c.put(req, copy); }); } return res; };

self.addEventListener("fetch", e => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== "GET") return;
  if (u.origin !== location.origin) {   // Wikipedia/Commons API calls go straight to the network; photos are cached
    if (req.destination === "image" && /(^|\.)wikimedia\.org$/.test(u.hostname)) e.respondWith(photo(req));
    return;
  }
  if (req.mode === "navigate" || u.pathname.endsWith("/") || u.pathname.endsWith("index.html")) {
    // the cached page at once, refreshed behind for the next open; the network only when nothing is cached
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => {
      const net = fetch(req, { cache: "no-cache" }).then(r => put(req, r));
      if (!hit) return net.catch(() => caches.match("./"));
      // a copy over a day old may name data files a newer publish removed: give the network 1.5 s first
      const age = Date.now() - (Date.parse(hit.headers.get("date")) || 0);
      if (age > 864e5) return Promise.race([net.catch(() => hit), new Promise(res => setTimeout(() => res(hit), 1500))]);
      e.waitUntil(net.catch(() => {})); return hit;
    }));
    return;
  }
  if (HASHED.test(u.pathname)) { e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => put(req, r)))); return; }
  e.respondWith(caches.match(req).then(hit => { const net = fetch(req).then(r => put(req, r)); if (hit) { net.catch(() => {}); return hit; } return net; }));
});

// Photos: cache first. Fetched with CORS (Wikimedia allows it) so the stored copy is a normal response, not an
// opaque one that counts megabytes against the quota; the oldest entries go once there are more than IMG_MAX.
async function photo(req) {
  const c = await caches.open(IMG), hit = await c.match(req.url);
  if (hit) return hit;
  let r;
  try { r = await fetch(req.url, { mode: "cors", credentials: "omit" }); } catch (er) { return fetch(req); }
  if (!r.ok) return fetch(req);
  c.put(req.url, r.clone()).then(() => c.keys()).then(ks => { for (let i = 0; i < ks.length - IMG_MAX; i++) c.delete(ks[i]); }).catch(() => {});
  return r;
}
