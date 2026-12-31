const CACHE = 'meneur-v2'
const FICHIERS = [
  './',
  'css/style.css',
  'js/ouverture.js',
  'js/icones.js',
  'js/cartes.js',
  'js/textes.js',
  'js/regles.js',
  'js/evenements.js',
  'js/prenoms.js',
  'js/photos.js',
  'js/fiches.js',
  'js/selection.js',
  'js/accueil.js',
  'js/mouvement.js',
  'js/composition.js',
  'js/animations.js',
  'js/cinema.js',
  'js/scenes.js',
  'js/vivantes.js',
  'js/feu.js',
  'js/table.js',
  'js/jeu.js',
  'fonts/caprasimo-400.woff2',
  'fonts/hanken-grotesk-400.woff2',
  'fonts/hanken-grotesk-500.woff2',
  'fonts/hanken-grotesk-600.woff2',
  'fonts/hanken-grotesk-700.woff2',
  'img/grain.webp',
  'img/nuit.webp',
  'img/jour.webp',
  'img/nuit0.webp',
  'img/jour0.webp',
  'img/masque.webp',
  'manifest.json',
  'icone-180.png',
  'icone-512.png',
  'favicon.png'
]

self.addEventListener('install', e => {
  self.skipWaiting()
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' }))))
  )
})

self.addEventListener('activate', e => {
  e.waitUntil(
    caches
      .keys()
      .then(noms => Promise.all(noms.filter(n => n !== CACHE).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  )
})

// réseau d'abord, cache si pas de réseau (ou trop lent)
async function repondre(req) {
  const cache = await caches.open(CACHE)
  const garde = await cache.match(req, { ignoreSearch: true })
  const reseau = fetch(req.url, { cache: 'no-cache' }).then(r => {
    if (r.ok) cache.put(req, r.clone())
    return r
  })
  if (!garde) return reseau
  const trop = new Promise(ok => setTimeout(() => ok(garde), 4000))
  return Promise.race([reseau.then(r => (r.ok ? r : garde)), trop]).catch(() => garde)
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== location.origin) return
  if (url.pathname.endsWith('photos-meneur.json')) return
  e.respondWith(repondre(e.request))
})
