const CACHE_NAME = "expenseflow-shell-v149";
const APP_SHELL = ["./", "./index.html", "./manifest.json", "./plus-theme-swatch.png", "./expenseflow-icon-180-v2.png", "./expenseflow-icon-192-v2.png", "./expenseflow-free-logo-reference.png", "./expenseflow-icon-512-v2.png", "./expenseflow-icon-180-v5.png", "./expenseflow-icon-192-v5.png", "./expenseflow-icon-512-v5.png", "./whimsy-pixel-heart-rupee.png", "./whimsy-pixel-heart.png", "./whimsy-strawberry.png", "./whimsy-bow-cutout.png"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put("./index.html", copy));
          return response;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }))
  );
});
