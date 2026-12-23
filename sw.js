const CACHE = 'kopikita-v1';

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.url.includes('googleapis.com/v1')) return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
