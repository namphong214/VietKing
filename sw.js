// Service Worker tối giản giúp ứng dụng đạt chuẩn PWA của PWABuilder
const CACHE_NAME = 'vietking-pwa-v1';
const URLS_TO_CACHE = ['./', './index.html', './manifest.json'];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(URLS_TO_CACHE)).catch(() => {})
    );
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
    // Ưu tiên mạng để luôn đồng bộ đơn hàng, chat và OTA mới nhất
    event.respondWith(
        fetch(event.request).catch(() => caches.match(event.request))
    );
});