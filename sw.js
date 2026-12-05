/* Service Worker：联网优先（network-first），保证内容更新即时生效；断网回退缓存 */
const CACHE_NAME = 'k12-tool-v9';
const ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './js/app.js',
  './data/data.js',
  './data/primary-g1.js',
  './data/primary-g2.js',
  './data/primary-g3.js',
  './data/primary-g4.js',
  './data/primary-g5.js',
  './data/primary-g6.js',
  './data/junior-g7.js',
  './data/junior-g8.js',
  './data/junior-g9.js',
  './data/graphics-data.js',
  './js/three.min.js',
  './js/graphics3d.js',
  './js/graphics.js',
  './js/cloud-sdk.global.js',
  './js/cloud.js',
  './js/auth.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(ASSETS).catch(function () {});
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* 联网优先：每次请求先走网络拿最新版，成功则更新缓存；失败才用本地缓存 */
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  let url;
  try { url = new URL(e.request.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  e.respondWith(
    fetch(e.request).then(function (response) {
      if (response && response.status === 200) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) { cache.put(e.request, copy); });
      }
      return response;
    }).catch(function () {
      return caches.match(e.request).then(function (cached) {
        if (cached) return cached;
        // 导航请求断网且无缓存时，回退到首页
        if (e.request.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      });
    })
  );
});
