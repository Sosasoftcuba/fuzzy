/* Service Worker - fuzzy
   - Precacha el app shell en la instalacion.
   - stale-while-revalidate para GET (sirve offline y refresca en segundo plano).
   - Excluye video MP4, iframe de Google Maps y terceros (wa.me, facebook, t.me, youtube).
   Requisito para que Chrome/Edge/Android ofrezcan "Instalar". */
var CACHE = 'fuzzy-v3';
var APP_SHELL = [
    './',
    './index.html',
    './articulos.html',
    './acerca.html',
    './contacto.html',
    './manifest.webmanifest',
    './css/estilo.css',
    './js/carrusel.js',
    './js/fecha.js',
    './js/navegacion.js',
    './js/register-sw.js',
    './js/galeria.js',
    './imagenes/iconos/logo.png',
    './imagenes/iconos/logo-192.png',
    './imagenes/iconos/logo-512.png',
    './imagenes/iconos/logo.svg',
    './imagenes/iconos/banner_fuzzy.svg',
    './imagenes/iconos/previa_fuzzy.png',
    './imagenes/iconos/facebook.svg',
    './imagenes/iconos/whatsapp.svg',
    './imagenes/iconos/telegram.svg',
    './imagenes/iconos/instagram.svg',
    './imagenes/iconos/youtube.svg',
    './imagenes/iconos/snapchat.svg',
    './imagenes/gif/slide-01.svg',
    './imagenes/gif/slide-02.svg',
    './imagenes/gif/slide-03.svg',
    './imagenes/gif/slide-04.svg',
    './imagenes/gif/slide-05.svg',
    './productos/producto-01.html',
    './productos/producto-02.html',
    './productos/producto-03.html',
    './productos/producto-04.html',
    './productos/producto-05.html',
    './productos/producto-06.html',
    './productos/producto-07.html',
    './productos/producto-08.html'
];

// Dominios que NUNCA se cachean (terceros / iframes / video pesado)
var NO_CACHE_HOSTS = [
    'google.com',
    'youtube.com',
    'wa.me',
    'facebook.com',
    't.me',
    'instagram.com',
    'fonts.googleapis.com',
    'fonts.gstatic.com'
];

self.addEventListener('install', function (e) {
    self.skipWaiting();
    e.waitUntil(
        caches.open(CACHE).then(function (c) { return c.addAll(APP_SHELL); })
    );
});

self.addEventListener('activate', function (e) {
    e.waitUntil(
        caches.keys().then(function (keys) {
            return Promise.all(
                keys.filter(function (k) { return k !== CACHE; })
                    .map(function (k) { return caches.delete(k); })
            );
        }).then(function () { return self.clients.claim(); })
    );
});

self.addEventListener('fetch', function (e) {
    if (e.request.method !== 'GET') return;

    var url;
    try { url = new URL(e.request.url); } catch (_) { return; }
    if (NO_CACHE_HOSTS.some(function (h) { return url.hostname.indexOf(h) !== -1; })) return;
    if (/\.mp4$/i.test(url.pathname)) return;

    e.respondWith(
        caches.match(e.request).then(function (cached) {
            var network = fetch(e.request).then(function (resp) {
                if (resp && resp.status === 200 && resp.type === 'basic') {
                    var copy = resp.clone();
                    caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
                }
                return resp;
            }).catch(function () { return cached; });

            return cached || network;
        })
    );
});
