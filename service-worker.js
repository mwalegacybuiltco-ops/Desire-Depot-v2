const CACHE_NAME = "desire-depot-v99";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./icon-512.png",
  "./depot-splash.png",
  "./images/business-career-deluxe.png",
  "./images/business-career-mini.png",
  "./images/business-career-standard.png",
  "./images/career-skills-deluxe.png",
  "./images/career-skills-mini.png",
  "./images/career-skills-standard.png",
  "./images/confidence-identity-deluxe.png",
  "./images/confidence-identity-mini.png",
  "./images/confidence-identity-standard.png",
  "./images/default-standard.png",
  "./images/family-parenting-deluxe.png",
  "./images/family-parenting-mini.png",
  "./images/family-parenting-standard.png",
  "./images/health-body-deluxe.png",
  "./images/health-body-mini.png",
  "./images/health-body-standard.png",
  "./images/home-lifestyle-deluxe.png",
  "./images/home-lifestyle-mini.png",
  "./images/home-lifestyle-standard.png",
  "./images/love-relationships-deluxe.png",
  "./images/love-relationships-mini.png",
  "./images/love-relationships-standard.png",
  "./images/mindset-beliefs-deluxe.png",
  "./images/mindset-beliefs-mini.png",
  "./images/mindset-beliefs-standard.png",
  "./images/money-freedom-deluxe.png",
  "./images/money-freedom-mini.png",
  "./images/money-freedom-standard.png",
  "./images/peace-nervous-system-deluxe.png",
  "./images/peace-nervous-system-mini.png",
  "./images/peace-nervous-system-standard.png",
  "./images/purpose-spiritual-deluxe.png",
  "./images/purpose-spiritual-mini.png",
  "./images/purpose-spiritual-standard.png",
  "./images/self-care-deluxe.png",
  "./images/self-care-mini.png",
  "./images/self-care-standard.png",
  "./images/time-freedom-deluxe.png",
  "./images/time-freedom-mini.png",
  "./images/time-freedom-standard.png",
  "./images/wealth-building-deluxe.png",
  "./images/wealth-building-mini.png",
  "./images/wealth-building-standard.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.map((k) => (k === CACHE_NAME ? null : caches.delete(k)))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  event.respondWith(
    caches.match(req).then((cached) => {
      return (
        cached ||
        fetch(req)
          .then((resp) => {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
            return resp;
          })
          .catch(() => caches.match("./index.html"))
      );
    })
  );
});
