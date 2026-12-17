/* lines service worker: keeps the whole app on the phone so it works with no signal.
   The publish workflow stamps VERSION on every deploy; a new VERSION means a new cache,
   and the page shows "A new version of lines is ready" until the user taps Reload. */
const VERSION = '__APP_VERSION__';
const CACHE = 'lines-' + VERSION;
const CORE = [
  './',
  'index.html',
  'tomorrowland-thailand-2026.html',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png',
  'icons/favicon-48.png'
];

self.addEventListener('install', event => {
  // cache: 'reload' skips the HTTP cache so a new version never stores stale files
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))));
  // first install: take over at once; later versions wait for the user to tap Reload
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('lines-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Google Sheet sync, maps, artist links: straight to the network

  // Pages (one per festival): always answer from the cache (instant, works offline). Updates arrive via a new VERSION.
  if (req.mode === 'navigate') {
    event.respondWith(caches.match(req, { cacheName: CACHE, ignoreSearch: true })
      .then(r => r || caches.match('index.html', { cacheName: CACHE }))
      .then(r => r || fetch(req)));
    return;
  }
  event.respondWith(
    caches.match(req, { cacheName: CACHE, ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});
