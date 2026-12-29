const VERSION = 'stillread-v2';
const BASE = new URL('./', self.registration.scope);
const CORE = ['index.html','app.js','style.css','manifest.webmanifest'];
const OPTIONAL_VENDOR = ['vendor/mespeak.js','vendor/mespeak_config.json','vendor/en-us.json'];
const cacheName = VERSION + '-' + BASE.pathname;
const urlFor = path => new URL(path, BASE).href;
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(CORE.map(p => new Request(urlFor(p), {cache: "reload"})));
    await cache.addAll(OPTIONAL_VENDOR.map(p => new Request(urlFor(p), {cache: "reload"})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('stillread-') && key !== cacheName).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== location.origin || !requestUrl.href.startsWith(BASE.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(event.request);
    if (cached) return cached;
    try {
      const response = await fetch(event.request);
      if (response.ok && (event.request.destination === 'script' || event.request.destination === 'style' || event.request.destination === 'image' || OPTIONAL_VENDOR.some(path => requestUrl.href === urlFor(path)))) {
        cache.put(event.request, response.clone());
      }
      return response;
    } catch (error) {
      if (event.request.mode === 'navigate') return (await cache.match(urlFor('index.html'))) || Response.error();
      return Response.error();
    }
  })());
});
