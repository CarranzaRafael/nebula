const CACHE = 'nebula-shell-v11';
const ASSETS = ['./', './index.html', './styles.css', './responsive-overrides.css', './mobile.css', './auth.css', './app-v2.css', './app-font.css', './app-v3.css', './app-v4.css', './app-v5.css', './app-v6.css', './app.js', './manifest.json', './firestore.rules', './icons/icon-192.svg', './icons/icon-512.svg'];
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(Promise.all([
    self.clients.claim(),
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
  ]));
});
self.addEventListener('fetch', (event) => {
  if (event.request.method === 'GET') {
    event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request).catch(() => caches.match('./'))));
  }
});
