const CACHE_VERSION = 'kyn-pwa-v8';
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;

const CACHE_FIRST_PATTERNS = [
  /\/assets\/[^/]+\.(?:js|css|woff2?|ttf)$/i,
  /\/assets\/vendor\/.*/i,
  /\/assets\/biology-audio\/.*\.(?:mp3|wav)$/i,
  /\/assets\/linewise-audio\/.*\.(?:mp3|wav)$/i,
  /\/assets\/biology-pdfs\/.*/i,
  /\/assets\/pyq-diagrams\/.*/i,
  /\/assets\/sahil-chemistry\/.*\.bin$/i,
  /\/assets\/sahil-chemistry-sol\/.*\.bin$/i,
  /\/assets\/sahil-physics\/.*\.bin$/i,
  /^https:\/\/fonts\.googleapis\.com\/.*/i,
  /^https:\/\/fonts\.gstatic\.com\/.*/i,
  /^https:\/\/www\.gstatic\.com\/firebasejs\/.*/i,
  /^https:\/\/cdn\.jsdelivr\.net\/npm\/(?:pdfjs-dist|jspdf|pdf-lib)@.*/i,
  /^https:\/\/unpkg\.com\/(?:pdfjs-dist|jspdf|pdf-lib)@.*/i,
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(RUNTIME_CACHE)
      .then((cache) => cache.add('/').catch(() => undefined))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('kyn-pwa-') && k !== RUNTIME_CACHE)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith('http')) return;

  const url = new URL(req.url);
  // Never intercept API calls, auth/proxy cookie checks, or live audio manifest JSON
  if (
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/__/') ||
    url.pathname.includes('__cookie_check') ||
    (url.pathname.startsWith('/assets/biology-audio/') && url.pathname.endsWith('.json')) ||
    (url.pathname.startsWith('/assets/linewise-audio/') && url.pathname.endsWith('.json'))
  ) {
    return;
  }

  const isCacheFirst =
    !req.headers.has('range') &&
    CACHE_FIRST_PATTERNS.some((re) => re.test(req.url) || re.test(url.pathname));
  if (isCacheFirst) {
    event.respondWith(
      caches.open(RUNTIME_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const fresh = await fetch(req);
        const contentType = (fresh.headers.get('content-type') || '').toLowerCase();
        const isNavigate = req.mode === 'navigate';
        const isHtmlFallback = !isNavigate && contentType.includes('text/html');
        const validToCache =
          fresh &&
          (fresh.status === 200 || fresh.type === 'opaque') &&
          !isHtmlFallback;
        if (validToCache) {
          cache.put(req, fresh.clone()).catch(() => undefined);
        }
        return fresh;
      }),
    );
    return;
  }

  // Navigation requests: NetworkFirst with fallback to cached root shell when offline
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            caches
              .open(RUNTIME_CACHE)
              .then((c) => c.put(req, res.clone()))
              .catch(() => undefined);
          }
          return res;
        })
        .catch(async () => {
          const cache = await caches.open(RUNTIME_CACHE);
          return (await cache.match(req)) || (await cache.match('/')) || Response.error();
        }),
    );
  }
});
