const CACHE = "tense-day-v27";
const ASSETS = [
  "./", "./index.html", "./styles.css?v=27",
  "./reported-speech.js?v=27", "./quantity.js?v=27", "./prepositions.js?v=27", "./narrative-tenses.js?v=27",
  "./verb-links.js?v=27", "./verb-bank.js?v=27", "./courses.js?v=27", "./writing.js?v=27", "./progress.js?v=27", "./study.js?v=27", "./phrasal-verbs.js?v=27", "./dashboard.js?v=27", "./extra-practice.js?v=27", "./app.js?v=27",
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
