const CACHE = "tense-day-v24";
const ASSETS = [
  "./", "./index.html", "./styles.css?v=24",
  "./reported-speech.js?v=24", "./quantity.js?v=24", "./prepositions.js?v=24", "./narrative-tenses.js?v=24",
  "./verb-links.js?v=24", "./phrasal-verbs.js?v=24", "./dashboard.js?v=24", "./app.js?v=24",
  "./manifest.webmanifest", "./icon.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
});
