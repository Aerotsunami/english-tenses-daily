const CACHE = "tense-day-v25";
const ASSETS = [
  "./", "./index.html", "./styles.css?v=25",
  "./reported-speech.js?v=25", "./quantity.js?v=25", "./prepositions.js?v=25", "./narrative-tenses.js?v=25",
  "./verb-links.js?v=25", "./verb-bank.js?v=25", "./courses.js?v=25", "./study.js?v=25", "./phrasal-verbs.js?v=25", "./dashboard.js?v=25", "./app.js?v=25",
  "./manifest.webmanifest", "./icon.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith("tense-day-") && key !== CACHE).map((key) => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
});
