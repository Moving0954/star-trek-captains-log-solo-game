const CACHE_NAME = "sta-captains-log-v6";
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon.svg",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isIcon = url.pathname.includes("/icons/");
  if (isIcon) {
    event.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      }))
    );
    return;
  }

  // Network-first with 2s timeout fallback to cache so updates apply promptly without stalling weak mobile links
  const netPromise = fetch(req).then((res) => {
    if (res && res.ok) {
      const copy = res.clone();
      caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
    }
    return res;
  });
  event.waitUntil(netPromise.catch(() => {}));

  event.respondWith(
    caches.match(req)
      .then((cached) => cached || (req.mode === "navigate" ? caches.match("./index.html") : undefined))
      .then((cached) => {
        if (!cached) {
          return netPromise.catch(() => (req.mode === "navigate" ? caches.match("./index.html") : undefined));
        }
        let timer;
        const timeoutPromise = new Promise((resolve) => {
          timer = setTimeout(() => resolve(cached), 2000);
        });
        return Promise.race([
          netPromise.then((res) => {
            clearTimeout(timer);
            return res || cached;
          }).catch(() => {
            clearTimeout(timer);
            return cached;
          }),
          timeoutPromise
        ]);
      })
  );
});
