// sw-fichar.js — Service Worker FichAR v1.2.0
// cache-first para el shell, red primero para el resto, offline completo
const CACHE_NAME = 'fichar-v1.2.2';
const SHELL = [
  '/',
  '/index.html',
  '/muestrario.html',
  '/manifest.json',
  '/icon-192.png',
  'https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/9.23.0/firebase-auth-compat.js',
  'https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore-compat.js',
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.hostname.endsWith('googleapis.com') || u.hostname.endsWith('firebaseio.com')) return; // Firestore/Auth siempre en vivo
  if (u.pathname.startsWith('/ayuda')) return; // la guía siempre en vivo, no pisa el shell
  if (r.mode === 'navigate') {
    // cada página se guarda con su propio nombre (index o muestrario), sin mezclarlas
    const key = u.pathname.endsWith('muestrario.html') ? '/muestrario.html' : '/index.html';
    e.respondWith(fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE_NAME).then(x => x.put(key, c)); } return res; }).catch(() => caches.match(key)));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok && u.origin === location.origin) { const c = res.clone(); caches.open(CACHE_NAME).then(x => x.put(r, c)); } return res; })));
});
