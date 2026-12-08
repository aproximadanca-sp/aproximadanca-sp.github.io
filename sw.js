// Service worker do A Próxima Dança.
// Regra: SEMPRE buscar na rede primeiro (a agenda precisa estar atualizada).
// A cópia guardada só é usada quando não há internet.
const CACHE = 'spdance-v1.6d';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      // guarda sem o "?v=..." para não acumular uma cópia por abertura
      const chave = new URL(req.url); chave.search = '';
      if (res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(chave.href, copia)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
