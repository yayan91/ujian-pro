const CACHE_NAME = 'mappaguru-exam-v6'; // naik versi agar HP siswa memuat script baru

// Daftar file yang WAJIB ada di GitHub dengan nama yang persis sama
const urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  './logo.png'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Membuka cache Mappaguru...');
        return cache.addAll(urlsToCache);
      })
      .catch(err => console.error('Gagal caching file:', err))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.filter(cacheName => cacheName !== CACHE_NAME)
          .map(cacheName => caches.delete(cacheName))
      );
    })
  );
});

self.addEventListener('fetch', event => {
  // Biarkan API (Supabase / Apps Script) dan semua request non-GET selalu live
  if (event.request.method !== 'GET' || event.request.url.includes('supabase.co') || event.request.url.includes('script.google.com')) {
      return; 
  }

  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});



