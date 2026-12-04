const CACHE_NAME = 'yds-studio-v5';

const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.webmanifest',
  './icon.svg',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './data/registry.js',
  './data/vocab-01.js',
  './data/vocab-02.js',
  './data/vocab-03-04.js',
  './data/vocab-05-06.js',
  './data/vocab-07-08.js',
  './data/vocab-09-10.js',
  './data/reading-01.js',
  './data/reading-02-04.js',
  './data/grammar-diagnostic.js',
  './data/grammar-01-05.js',
  './data/qtypes-01-02.js',
  './data/exam-mini-01.js',
  './data/defaults.js',
  './js/storage.js',
  './js/pwa-install.js',
  './js/selection-tools.js',
  './js/view-dashboard.js',
  './js/view-vocab.js',
  './js/view-reading.js',
  './js/view-grammar.js',
  './js/view-qtypes.js',
  './js/view-exams.js',
  './js/view-planner.js',
  './js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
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

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (event.request.url.indexOf(self.location.origin) !== 0) return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => cached || caches.match('./index.html'))
      )
  );
});
