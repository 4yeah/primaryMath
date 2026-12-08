/* 口算小能手 Service Worker —— 离线缓存 */
const CACHE_NAME = 'kousuan-v25';
const ASSETS = [
  './',
  './index.html',
  './cn-data.js',
  './en-data.js',
  './en-sent-data.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-180.png'
];

// 安装：预缓存核心资源
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

// 响应页面查询：返回当前生效的缓存版本
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'GET_VERSION' && event.source) {
    event.source.postMessage({ type: 'SW_VERSION', version: CACHE_NAME });
  }
});

// 激活：清理旧版本缓存
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

function fetchWithTimeout(request, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms);
    fetch(request).then(
      (res) => { clearTimeout(timer); resolve(res); },
      (err) => { clearTimeout(timer); reject(err); }
    );
  });
}

// 页面导航：网络优先（3 秒超时回退缓存），保证能拿到新版本
// 静态资源（图标、音频）：缓存优先，播放快
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const isNavigate = event.request.mode === 'navigate';
  // 页面与字表数据走网络优先，保证推送后能立刻拿到新内容
  const isData = /\/[a-z-]*data\.js(\?|$)/.test(event.request.url);

  if (isNavigate || isData) {
    event.respondWith(
      fetchWithTimeout(event.request, 3000)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME)
              .then((cache) => cache.put(event.request, copy))
              .catch(() => {});
          }
          return response;
        })
        .catch(() =>
          caches.match(event.request).then((cached) => {
            if (cached) return cached;
            if (isNavigate) return caches.match('./index.html');
            return new Response('', { status: 504, statusText: 'Offline' });
          })
        )
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME)
              .then((cache) => cache.put(event.request, copy))
              .catch(() => {});
          }
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
