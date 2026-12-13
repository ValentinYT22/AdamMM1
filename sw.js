const CACHE = 'adammm-v1';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.add('./')).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// Internet întâi, cache doar ca rezervă. Audio și video trec direct.
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || r.headers.has('range') ||
      ['audio', 'video'].includes(r.destination) ||
      new URL(r.url).origin !== location.origin) return;

  e.respondWith(
    fetch(r).then(res => {
      if (res.status === 200) {
        const copy = res.clone();
        e.waitUntil(caches.open(CACHE).then(c => c.put(r, copy)));
      }
      return res;
    }).catch(() => caches.match(r).then(m => m || Response.error()))
  );
});
