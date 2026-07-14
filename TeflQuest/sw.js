/* TeflQuest Service Worker – Offline-Caching (cache-first) */
const VERSION = 'teflquest-v1';
const ASSETS = [
  './', './index.html',
  './css/style.css?v=1',
  './js/engine.js?v=1', './js/challenges.js?v=1', './js/game.js?v=1',
  './data/ch01.js', './data/ch02.js', './data/ch03.js', './data/ch04.js',
  './data/ch05.js', './data/ch06.js', './data/ch07.js', './data/ch08.js', './data/ch09.js',
  './manifest.webmanifest', './icons/icon.svg',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(resp => {
      const copy = resp.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy)).catch(() => {});
      return resp;
    }).catch(() => caches.match('./index.html')))
  );
});
