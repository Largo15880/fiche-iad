// Service Worker — Fiche IAD
// Met en cache la page pour une utilisation hors connexion complète

var CACHE_NAME = 'fiche-iad-v1';
var FILES_TO_CACHE = [
  './Fiche_technique_Maison_Villa_IAD.html',
  './manifest.json'
];

// Installation — mise en cache des fichiers
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Activation — nettoyage des anciens caches
self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(key) { return key !== CACHE_NAME; })
            .map(function(key) { return caches.delete(key); })
      );
    })
  );
  self.clients.claim();
});

// Interception des requêtes — sert depuis le cache si hors connexion
self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request).then(function(response) {
      return response || fetch(event.request).catch(function() {
        return caches.match('./Fiche_technique_Maison_Villa_IAD.html');
      });
    })
  );
});
