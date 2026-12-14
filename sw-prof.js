// Service worker de l'appli enseignant (STAPS REIMS POLAR MONITOR)
// Il ne contrôle que la page enseignant (portée = adresse de cette page) : la page étudiant n'est pas concernée.
// Stratégie « réseau d'abord » : la dernière version en ligne est toujours chargée ;
// la copie en cache ne sert qu'en cas de coupure réseau.
const CACHE = 'polar-prof-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.mode !== 'navigate') return;   // seule la page elle-même est concernée
  e.respondWith(
    fetch(req)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
