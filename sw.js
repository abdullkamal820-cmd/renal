/* Mind Palace — offline shell and fast repeat visits.
   GitHub Pages serves everything with a short max-age, so a second visit used to
   re-download the whole data layer. This keeps the build's own files on the
   device and hands them back instantly.

   Safety: pages are network-first, so a new build is always seen; only the
   versioned assets (their URL carries ?v=BUILD) are cache-first, which is safe
   because a new build gives them a new URL. Nothing here touches saved progress,
   which lives in localStorage, not in this cache. */
const CACHE = 'mp-shell-v16';
const ASSET = /\.(?:css|js|webp|png|jpg|jpeg|svg|woff2?)$/i;

self.addEventListener('install', function (event) {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (/\/v\.txt$/.test(url.pathname)) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(function (res) {
        const copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) { return hit || caches.match('./index.html'); });
      })
    );
    return;
  }

  if (ASSET.test(url.pathname)) {
    event.respondWith(
      caches.match(req).then(function (hit) {
        if (hit) {
          fetch(req).then(function (res) {
            if (res && res.ok) caches.open(CACHE).then(function (c) { c.put(req, res); });
          }).catch(function () {});
          return hit;
        }
        return fetch(req).then(function (res) {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then(function (c) { c.put(req, copy); });
          }
          return res;
        });
      })
    );
    return;
  }

  event.respondWith(
    fetch(req).then(function (res) { return res; }).catch(function () { return caches.match(req); })
  );
});
