/* Service Worker */
const CACHE_VERSION = 'kwon-dev-v1.0.0';
const CACHE_URLS = [
    '/',
    '/index.html',
    '/style.css',
    '/script.js',
    '/manifest.json'
];

/* Install Event */
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_VERSION).then(cache => {
            return cache.addAll(CACHE_URLS).catch(() => {
                // 모든 파일이 없어도 진행 (네트워크 우선)
                return Promise.resolve();
            });
        }).then(() => {
            return self.skipWaiting();
        })
    );
});

/* Activate Event */
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_VERSION) {
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => {
            return self.clients.claim();
        })
    );
});

/* Fetch Event - Network First, Cache Fallback */
self.addEventListener('fetch', event => {
    // GET 요청만 처리
    if (event.request.method !== 'GET') {
        return;
    }

    event.respondWith(
        fetch(event.request)
            .then(response => {
                // 유효한 응답만 캐시에 저장
                if (!response || response.status !== 200 || response.type === 'error') {
                    return response;
                }

                const responseToCache = response.clone();
                caches.open(CACHE_VERSION).then(cache => {
                    cache.put(event.request, responseToCache);
                });

                return response;
            })
            .catch(() => {
                // 네트워크 실패 시 캐시에서 조회
                return caches.match(event.request)
                    .then(response => {
                        if (response) {
                            return response;
                        }

                        // HTML 페이지 요청이면 index.html 반환
                        if (event.request.headers.get('accept').includes('text/html')) {
                            return caches.match('/index.html');
                        }

                        return response;
                    });
            })
    );
});

/* Background Sync (선택) */
self.addEventListener('sync', event => {
    if (event.tag === 'sync-portfolio') {
        event.waitUntil(
            fetch('/api/sync').catch(() => Promise.resolve())
        );
    }
});
