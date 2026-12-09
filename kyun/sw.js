// Kyun service worker: instant repeat visits, installable, and the app keeps working offline.
// - The page: a copy fetched today (India time) at once; an older copy only if the network is slower than 0.4 s. Always refreshed behind.
// - core.<hash>.json: never changes once published, so the cache answers.
// - Story files and the rest: the cached copy at once, refreshed behind for next time.
const C = "kyun-v2";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(["./", "./manifest.webmanifest", "./icon-192.png"]).catch(() => {}))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));

const put = (req, res) => { if (res && res.ok) { const copy = res.clone(); caches.open(C).then(async c => {
  const u = new URL(req.url);
  if (/\/core\.[0-9a-f]+\.json$/.test(u.pathname)) { const dir = u.pathname.replace(/[^/]*$/, ""); for (const k of await c.keys()) { const p = new URL(k.url).pathname; if (p !== u.pathname && p.startsWith(dir) && /\/core\.[0-9a-f]+\.json$/.test(p) && p.replace(/[^/]*$/, "") === dir) c.delete(k); } }
  c.put(req, copy); }); } return res; };

self.addEventListener("fetch", e => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== "GET" || u.origin !== location.origin) return;   // photos and Wikipedia go straight to the network
  if (req.mode === "navigate" || u.pathname.endsWith("/") || u.pathname.endsWith("index.html")) {
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => {
      const net = fetch(req).then(r => put(req, r));
      if (!hit) return net.catch(() => caches.match("./"));
      // A new story is published at midnight India time: a copy fetched today (India time) is current, so show it at once.
      const ist = (t) => new Date(t + 5.5 * 36e5).toISOString().slice(0, 10), got = Date.parse(hit.headers.get("date") || "");
      if (got && ist(got) === ist(Date.now())) { net.catch(() => {}); return hit; }
      return Promise.race([net.catch(() => hit), new Promise(res => setTimeout(() => res(hit), 400))]);
    }));
    return;
  }
  if (/\/core\.[0-9a-f]+\.json$/.test(u.pathname)) { e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => put(req, r)))); return; }
  e.respondWith(caches.match(req).then(hit => { const net = fetch(req).then(r => put(req, r)); if (hit) { net.catch(() => {}); return hit; } return net; }));
});
