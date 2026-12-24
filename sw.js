/* =========================================================
   PINTAR24 — SERVICE WORKER (100% OFFLINE CACHE)
   ========================================================= */

const CACHE_NAME = "pintar24-cache-v1";

const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./core.js",
  "./manifest.json",
  "./data/data_kuiz.js",
  "./data/data_padan_memori.js",
  "./data/data_susun_kira.js",
  "./games/engine_kuiz.js",
  "./games/engine_padan.js",
  "./games/engine_memori.js",
  "./games/engine_susun.js",
  "./games/engine_kira.js"
];

// 1. Pasang & simpan semua fail ke dalam cache
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

// 2. Padam cache lama bila ada versi baru (contoh: v2)
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// 3. Strategi Cache-First (Laju & jalan 100% tanpa internet)
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      return fetch(event.request)
        .then((networkResponse) => {
          if (!networkResponse || networkResponse.status !== 200) {
            return networkResponse;
          }
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          return networkResponse;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
