// Service Worker do Projeto Maré — estrategia "shell essencial" (esqueleto didatico).
// Nao instala nada externo; caches apenas navegacao essencial para funcionar sem rede.
// Para producao, evoluir com Workbox (rotas por tipo de recurso, pre-carga de vitrines
// da temporada e fila de sincronizacao de pedidos offline).

const CACHE_NAME = 'mare-shell-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(['/'])).catch(() => undefined),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))),
    () => self.clients.claim(),
  );
});

// Stale-while-revalidate para navegacao: mostra rapido, atualiza depois, e ainda
// garante uma pagina inicial util mesmo totalmente offline em campo.
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || request.mode !== 'navigate') return;

  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const fetchPromise = fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      }).catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    }),
  );
});
