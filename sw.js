const CACHE = "tense-day-v26";
const ASSETS = [
  "./", "./index.html", "./styles.css?v=26",
  "./reported-speech.js?v=26", "./quantity.js?v=26", "./prepositions.js?v=26", "./narrative-tenses.js?v=26",
  "./verb-links.js?v=26", "./verb-bank.js?v=26", "./courses.js?v=26", "./writing.js?v=26", "./progress.js?v=26", "./study.js?v=26", "./phrasal-verbs.js?v=26", "./dashboard.js?v=26", "./app.js?v=26",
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
