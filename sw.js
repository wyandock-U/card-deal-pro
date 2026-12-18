// Static PWA shell: versioned per deployment path. No runtime card data is cached.
const SCOPE = self.registration.scope;
const CACHE_PREFIX = 'card-deal-pro-shell:' + SCOPE + ':';
const CACHE = CACHE_PREFIX + '1.8.1';
const ASSETS = ['./', './index.html', './app.js', './deal-engine.js', './manifest.json', './icon-192.png', './icon-512.png']
  .map(path => new URL(path, SCOPE).href);
const ASSET_SET = new Set(ASSETS);
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // A failed install never activates a partially downloaded new shell.
    await cache.addAll(ASSETS.map(url => new Request(url, {cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== new URL(SCOPE).origin) return;
  // Ignore other GitHub Pages projects, and never cache API/search traffic.
  const clean = new URL(url.pathname, url.origin).href;
  const isShellNavigation = event.request.mode === 'navigate' &&
    (clean === new URL('./', SCOPE).href || clean === new URL('./index.html', SCOPE).href);
  if (!isShellNavigation && !ASSET_SET.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const match = await cache.match(isShellNavigation ? new URL('./index.html', SCOPE).href : event.request);
    return match || fetch(event.request);
  })());
});
