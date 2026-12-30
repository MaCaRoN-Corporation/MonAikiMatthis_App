// Garde la dernière page reçue, pour afficher une vraie page du club quand le site ou le réseau ne répond pas. Le réseau passe toujours en premier : une mise à jour n'attend jamais.
const NOM = 'page'
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))
const lire = async (demande) => {
  const cache = () => caches.match(demande, { ignoreSearch: true })
  try {
    const r = await fetch(demande)
    if (r.status >= 500) return (await cache()) ?? r
    if (r.status !== 200 || r.redirected) return r
    if (demande.mode === 'navigate') {
      // Une nouvelle version a d'autres fichiers : ceux d'avant ne servent plus.
      const ancienne = await cache()
      if (ancienne && (await ancienne.text()) !== (await r.clone().text())) await caches.delete(NOM)
    }
    const copie = r.clone()
    // Un téléphone plein refuse la copie : la page s'affiche quand même.
    void caches.open(NOM).then((c) => c.put(demande, copie)).catch(() => {})
    return r
  } catch (e) {
    const gardee = await cache()
    if (gardee) return gardee
    throw e
  }
}
self.addEventListener('fetch', (e) => {
  const { method, url, headers } = e.request, u = new URL(url)
  if (method === 'GET' && u.origin === location.origin && !u.pathname.startsWith('/api/') && !headers.has('range') && e.request.cache !== 'no-store') e.respondWith(lire(e.request))
})
