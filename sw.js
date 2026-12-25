const CACHE = "callejero-v307";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./ex.json", "./cn.json", "./fc.json", "./lk.json", "./dr.json"];
const DATAFILES = ["./data/mapa.db96acb29a.js", "./data/areas.a275c11354.js", "./data/giros.25db565fbe.js", "./data/senales.ef6ad871d8.js"];
const KEEP = ["cdn.jsdelivr.net", "fonts.googleapis.com", "fonts.gstatic.com"];
self.addEventListener("install", e => { e.waitUntil(Promise.all([caches.open(CACHE).then(c => c.addAll(FILES)),
  caches.open("callejero-datos").then(c => Promise.all(DATAFILES.map(f => c.match(f).then(r => r || c.add(f)))))]).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== "callejero-datos").map(k => caches.delete(k))))
  .then(() => caches.open("callejero-datos")).then(c => c.keys().then(rs => Promise.all(rs.filter(r => !DATAFILES.some(f => r.url.endsWith(f.slice(1)))).map(r => c.delete(r)))))
  .then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  const same = u.origin === location.origin;
  if (!same && !KEEP.includes(u.hostname)) return;
  /* datos con huella en el nombre: no cambian nunca, se sirven de la caché (y se guardan entre versiones) */
  if (same && /\/data\/[a-z]+\.[0-9a-f]{10}\.js$/.test(u.pathname)) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(r2 => { if (r2.ok) { const cp = r2.clone(); caches.open("callejero-datos").then(c => c.put(e.request, cp)); } return r2; })));
    return;
  }
  e.respondWith(
    fetch(e.request).then(r => { if (r.ok || r.type === "opaque") { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: same }).then(r => r || (same ? caches.match("./index.html") : Response.error())))
  );
});
