const CACHE = "hellenicdev-v11";
const STATIC_ASSETS = [
  "/",
  "/style.min.css",
  "/script.min.js",
  "/js/consent-analytics.js",
  "/js/winter-theme.js",
  "/css/theme.css",
  "/css/components.css",
  "/css/winter-theme.css",
  "/logo-header.webp",
  "/logo-300.webp",
  "/apple-touch-icon.png",
  "/favicon.ico",
  "/favicon.svg",
  "/404.html",
  "/offline.html",
  "/privacy-policy.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.all(
        STATIC_ASSETS.map((asset) => cache.add(asset).catch(() => {}))
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Skip non-GET and non-HTTP(S) requests
  if (!url.protocol.startsWith("http")) return;

  // Network-first for HTML pages (fresh content preferred)
  if (request.headers.get("Accept")?.includes("text/html")) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE)
              .then((cache) => cache.put(request, clone))
              .catch(() => {});
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match("/offline.html")))
    );
    return;
  }

  // Cache-first for static assets (fonts, images, CSS, JS)
  event.respondWith(
    caches.match(request).then((cached) => {
      const fetchPromise = fetch(request).then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE)
            .then((cache) => cache.put(request, clone))
            .catch(() => {});
        }
        return response;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
