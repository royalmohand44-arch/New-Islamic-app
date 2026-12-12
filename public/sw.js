const STATIC_CACHE = "mr1-static-v3";
const DATA_CACHE = "mr1-data-v3";

const APP_SHELL = [
  "/",
  "/index.html",
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/apple-touch-icon.png",
  "/fonts/AmiriQuran.ttf",
  "/fonts/KFGQPC-HafsEx1-Uthmanic.otf",
  "/images/makkah-clock.jpg",
  "/images/nabawi-dome.jpg",
  "/images/quran-rihal.jpg",
];

const CORE_DATA = [
  "/data/adhkar.json",
  "/data/adhkar-en.json",
  "/data/hadith-library.json",
  "/data/quran-pages.json",
  "/data/mushaf-lines.json",
  "/data/tafsir-muyassar.json",
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const staticCache = await caches.open(STATIC_CACHE);
    await Promise.allSettled(APP_SHELL.map((url) =>
      staticCache.add(url).catch(() => undefined)
    ));
    const dataCache = await caches.open(DATA_CACHE);
    await Promise.allSettled(CORE_DATA.map((url) =>
      dataCache.add(url).catch(() => undefined)
    ));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter((name) => name.startsWith("mr1-") &&
        name !== STATIC_CACHE && name !== DATA_CACHE)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function networkFirst(request) {
  const cache = await caches.open(STATIC_CACHE);
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      await cache.put(request, response.clone());
    }
    return response;
  } catch {
    return (await caches.match(request)) ||
      (await caches.match("/index.html")) ||
      Response.error();
  }
}

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      const cacheName = request.url.includes("/data/")
        ? DATA_CACHE
        : STATIC_CACHE;
      const cache = await caches.open(cacheName);
      await cache.put(request, response.clone());
    }
    return response;
  } catch {
    return Response.error();
  }
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request));
    return;
  }

  if (/^\/(fonts|icons|images|data)\//.test(url.pathname)) {
    event.respondWith(cacheFirst(request));
    return;
  }

  event.respondWith(networkFirst(request));
});
