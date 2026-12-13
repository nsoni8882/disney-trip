// Offline: the app keeps working with no signal in the parks.
// Our own files: network first (so updates arrive), the saved copy when offline or after 4 seconds of nothing.
// Leaflet and fonts: saved copy first, they never change. Disney photos are not saved (opaque images eat the storage quota; offline shows the ride's icon tile). Live data (waits, weather, ticks, map tiles) always goes to the network.
const C = 'trip-v1', LIBS = /^https:\/\/(unpkg\.com|fonts\.(googleapis|gstatic)\.com)\//;
self.addEventListener('install', e => e.waitUntil((async () => { // save the app now, not on the second visit
  const c = await caches.open(C), html = await (await fetch('./', { cache: 'reload' })).text();
  await c.put('./', new Response(html, { headers: { 'content-type': 'text/html' } }));
  await Promise.all([...html.matchAll(/(?:src|href)="([^"#]+\.(?:js|css)[^"]*)"/g)].map(m => c.add(m[1]).catch(() => {})));
  self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
async function keep(req, res) { // one copy per file: a new ?v= replaces the old one
  if (!res.ok && res.type !== 'opaque') return res;
  const c = await caches.open(C), u = new URL(req.url || req, location.href); // req is './' for the page itself
  if (u.origin === location.origin) await c.delete(req, { ignoreSearch: true });
  await c.put(req, res.clone()); return res;
}
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (LIBS.test(r.url)) return e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => keep(r, res))));
  if (u.origin !== location.origin) return;
  const nav = r.mode === 'navigate', key = nav ? './' : r;
  e.respondWith((async () => {
    const net = fetch(nav ? new Request(r.url, { cache: 'no-cache' }) : r).then(res => keep(key, res)); // the page itself always asks the server (a 304 when nothing changed)
    const late = new Promise(ok => setTimeout(ok, 4000)).then(() => caches.match(key, nav ? { ignoreSearch: true } : {}));
    try { return await Promise.race([net, late.then(x => x || net)]); }
    catch { return (await caches.match(key, nav ? { ignoreSearch: true } : {})) || Response.error(); }
  })());
});
