const CACHE = 'ampstudio-ac6c2500';
const FILES = ['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('ampstudio-') && n !== CACHE).map(n => caches.delete(n))))));
// Rede primeiro, para receber atualizações; cache quando estiver sem internet
self.addEventListener('fetch', e => e.respondWith(fetch(e.request).catch(() => caches.match(e.request))));
