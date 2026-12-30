// 오프라인: 앱 파일은 미리 저장, 지도 그림은 OpenStreetMap 규정상 따로 저장하지 않는다. 날씨·길찾기·동기화도 항상 인터넷으로
const V = 'fk2-g11design', CDN = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/';
const FILES = ['./', 'index.html', 'app.css', 'config.js', 'data.js', 'poi.js', 'poiko.js', 'core.js', 'sync.js', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'icon-180.png', 'img/airport.jpg', 'img/anpan.jpg', 'img/ashiyu.jpg', 'img/canal.jpg', 'img/castle.jpg', 'img/kego.jpg', 'img/kinrin.jpg', 'img/kushida.jpg', 'img/motsunabe.jpg', 'img/nakasu.jpg', 'img/ohori.jpg', 'img/ramen.jpg', 'img/suikyo.jpg', 'img/sushi.jpg', 'img/tenjin.jpg', 'img/tenso.jpg', 'img/tonkatsu.jpg', 'img/tower.jpg', 'img/yakiniku.jpg', 'img/yufuin.jpg', CDN + 'leaflet.min.css', CDN + 'leaflet.min.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('fk2-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  if (u.origin !== location.origin && !u.href.startsWith(CDN)) return;
  // 새 판이 있으면 새 판을, 느리거나 끊기면 저장한 것을
  e.respondWith((async () => {
    const c = await caches.open(V), hit = await c.match(e.request, { ignoreSearch: true });
    if (u.href.startsWith(CDN) && hit) return hit;
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r });
    if (!hit) return net.catch(() => c.match('index.html'));
    return Promise.race([net.catch(() => hit), new Promise(r => setTimeout(() => r(hit), 2500))]);
  })());
});
