// Lưu bản trang vào máy để mở lại được khi mất mạng
const C = 'quan-ly-cho-v3';
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(C).then(function (c) { return c.addAll(['./', './index.html', './manifest.webmanifest', './icon-192.png']); }).catch(function () {}));
  self.skipWaiting();
});
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.slice(-5) === '/exec' || u.search.indexOf('action=') >= 0) return;
  e.respondWith(
    fetch(e.request).then(function (r) {
      const copy = r.clone();
      caches.open(C).then(function (c) { c.put(e.request, copy); });
      return r;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: true }).then(function (m) {
        return m || caches.match('./index.html') || caches.match('./');
      });
    })
  );
});
