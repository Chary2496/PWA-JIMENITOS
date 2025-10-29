const CACHE_NAME= 'mi-cache-v1_PWA';
const urlsToCache= [
    './',
    './index.html',
    './styles.css',
    '/img/theOfficeGood-16x16.png',
    '/img/theOfficeGood-32x32.png',
    '/img/theOfficeGood-64x64.png',
    '/img/theOfficeGood-128x128.png',
    '/img/theOfficeGood-192x192.png',
    '/img/theOfficeGood-256x256.png',
    '/img/theOfficeGood-384x384.png',
    '/img/theOfficeGood-512x512.png',
    '/img/theOfficeGood-1024x1024.png',
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache=>{
                return cache.addAll(urlsToCache);
            })
            .catch(err=> console.log('Fallo el registro', err))
    );
}
);

// activate event. activates the service worker and cleans old caches
self.addEventListener("activate", (e) => {
    const cacheWhitelist = [CACHE_NAME];
    e.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheWhitelist.indexOf(cacheName) === -1) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
     .then(()=>{
        self.clients.claim();
     })
    );
});

//evento fegtch con el que se recuepran los recursos y si no esta en cache los solicita
self.addEventListener('fetch', e =>{
    e.respondWith(
        caches.match(e.request)
        .then(response =>{
            if(response){
                return response;
            }
            return fetch(e.request);
        })
    );
});