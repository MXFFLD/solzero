/* Läuft auch ohne Internet: erst das Netz fragen, damit Updates sofort ankommen, sonst die gemerkte Fassung nehmen */
const NAME = 'solzero', DATEIEN = ['./', 'index.html', 'three.min.js', 'sim.js', 'models.js', 'world.js', 'sound.js', 'colony.js', 'game.js', 'michroma.woff2', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then(c => c.addAll(DATEIEN))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(NAME).then(c => c.put(e.request, k))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
