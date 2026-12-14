// Service worker de l'appli étudiant (Mon espace STAPS Polar)
// Il ne contrôle que la page étudiant (portée = adresse de cette page) : la page enseignant n'est pas concernée.
// Stratégie « réseau d'abord » : la dernière version en ligne est toujours chargée ;
// la copie en cache ne sert qu'en cas de coupure réseau.
const CACHE = 'polar-etudiant-v1';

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
