const CACHE_NAME = 'melodia-v1';
const urlsToCache = [
  './',
  './index.html',
  './css/style.css',
  './css/components.css',
  './css/animations.css',
  './css/responsive.css',
  './js/app.js',
  './js/player.js',
  './js/ui.js',
  './js/storage.js',
  './js/api.js',
  './js/visualizer.js',
  './js/utils.js',
  './data/songs.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
      return response || fetch(event.request);
    })
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});