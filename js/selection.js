let derniereCompo = null
const nbChoisies = () =>
  ROLES.filter(q => present(q.id)).length + OPTIONS.filter(o => partie.opt[o[0]]).length
let filtreBoite = 'all'
let filtreType = 'all'
const TYPES = [
  ['all', 'Toutes'],
  ['on', 'Choisies'],
  ['l', 'Loups'],
  ['v', 'Village'],
  ['s', 'Solitaires'],
  ['a', 'Ambigus'],
  ['nuit', 'Appelés la nuit'],
  ['jour', 'Jamais appelés']
]
function filtres() {
  feuille = filtres
  ouvrir(
    'Filtrer',
    `<h3>Boîte</h3><div class="chips">${[['all', 'Toutes'], ...BOITES.map((e, k) => [k, e]).filter(([k]) => k < 5 || partie.custom.length)].map(([k, e]) => `<button data-fl="${k}" aria-pressed="${String(k) === filtreBoite}">${e}</button>`).join('')}</div><h3>Rôle</h3><div class="chips">${TYPES.map(([k, e]) => `<button data-ty="${k}" aria-pressed="${k === filtreType}">${e}</button>`).join('')}</div>`
  )
}

$('dc').addEventListener('click', e => {
  const d = e.target.closest('[data-fl],[data-ty]')?.dataset
  if (!d) return
  if (d.fl) filtreBoite = d.fl
  else filtreType = d.ty
  composition()
  filtres()
})
const bonType = r =>
  filtreType === 'all' ||
  (filtreType === 'on'
    ? present(r.id)
    : filtreType === 'l'
      ? r.camp === 'l' || r.id === 'blanc'
      : filtreType === 'nuit' || filtreType === 'jour'
        ? (r.id === 'loup' || APPELS.some(c => c.id === r.id)) === (filtreType === 'nuit')
        : r.camp === filtreType)
const nbCartes = () => compte(() => 1) - (present('voleur') ? 2 : 0)
let derniereAjoutee = ''
const pluriel = (n, x) => n + ' ' + x + (n > 1 ? 's' : '')
function blocage(id) {
  const r = role[id]
  const vil = partie.cast.villageois || 0
  const tot = nbCartes()
  const libre = partie.n - tot
  const w = compte(x => LOUPS.includes(x.id))
  if (id === 'garde')
    return partie.opt.events
      ? null
      : {
          k: 'avec',
          t: 'Avec les Événements',
          l: 'Le Garde Champêtre annonce les cartes Événement : je les ajoute avec lui.',
          opt: 'events'
        }
  if (!r) return null
  if (id === 'comedien' && reserve().filter(x => x.id !== 'comedien').length < 3)
    return {
      k: 'non',
      t: 'Trop peu de rôles libres',
      l: `Le Comédien joue trois cartes à pouvoir laissées hors de la partie. Il n'en reste que ${reserve().filter(x => x.id !== 'comedien').length}. Enlève un rôle à pouvoir pour le jouer.`
    }
  if (present('comedien') && !present(id) && POWER.includes(id) && reserve().length <= 3)
    return {
      k: 'non',
      t: 'Gardé pour le Comédien',
      l: `${r.name} fait partie des trois dernières cartes à pouvoir libres, et le Comédien en a besoin. Enlève le Comédien ou un autre rôle à pouvoir.`,
      act: ['Enlever le Comédien', 'x-comedien']
    }
  const a = r.n || 1
  const besoin = a - (id === 'voleur' ? 2 : 0)
  const place = Math.max(0, libre) + (id === 'villageois' ? 0 : vil)
  const manque = besoin - place
  if (LOUPS.includes(id) && (w + 1) * 2 >= Math.max(partie.n, tot + 1))
    return {
      k: 'non',
      t: 'Trop de loups',
      l: `Avec ${pluriel(w + 1, 'loup')} pour ${partie.n} joueurs, les loups seraient au moins aussi nombreux que les autres : la partie serait jouée d'avance. Ajoute des joueurs ou enlève un loup.`,
      act: [`Passer à ${(w + 1) * 2 + 1} joueurs`, 'n-' + ((w + 1) * 2 + 1)]
    }
  if (manque > 0)
    return {
      k: 'non',
      t: a > 1 ? `Il faut ${a} places` : 'Table complète',
      l:
        a > 1
          ? `Il faut ${a} places pour ${r.name}, ` +
            (place > 0 ? `il n'en reste que ${place}.` : "il n'en reste aucune.")
          : `Chaque joueur a déjà sa carte${id === 'villageois' ? '' : ", et il n'y a plus de Simple Villageois à remplacer"}.`,
      act: [`Passer à ${partie.n + manque} joueurs`, 'n-' + (partie.n + manque)]
    }
  if (id === 'pyromane' && !partie.opt.bat)
    return {
      k: 'avec',
      t: 'Avec les Bâtiments',
      l: "Le Pyromane incendie un bâtiment : j'ajoute les Bâtiments avec lui.",
      opt: 'bat'
    }
  const mx = Math.max(1, Math.floor(partie.n / 4))
  if (LOUPS.includes(id) && w >= mx)
    return {
      k: 'avis',
      t: `Déjà ${pluriel(w, 'loup')} sur ${mx}`,
      l: `Pour ${partie.n} joueurs, on conseille ${pluriel(mx, 'loup')} au maximum. Tu peux en ajouter un, mais le village aura du mal.`
    }
  if (id === 'voleur')
    return {
      k: 'avis',
      t: w < 2 ? 'Prévois 2 loups' : '2 cartes en plus',
      l:
        'Avec le Voleur, deux cartes de plus restent au centre de la table.' +
        (w < 2 ? " Avec un seul loup, il pourrait y finir : la partie n'aurait alors aucun loup." : '')
    }
  if (id === 'gitane')
    return {
      k: 'avis',
      t: 'Cartes Spiritisme',
      l: 'La Gitane fait parler les morts avec les cartes Spiritisme de Nouvelle Lune : prépare-les.'
    }
  return null
}

let toastTimer = 0
let toastAction = null
function toast(t, lab, f, non) {
  const e = $('toast')
  clearTimeout(toastTimer)
  toastAction = f || null
  e.className = 'toast' + (non ? ' non' : '')
  e.innerHTML = `${icone(non ? 'b-prohibit' : 'b-check')}<span>${t}</span>${lab ? `<button>${lab}</button>` : ''}`
  e.hidden = false
  toastTimer = setTimeout(() => (e.hidden = true), lab ? 7000 : 4500)
}

$('toast').onclick = e => {
  if (!e.target.closest('button')) return
  $('toast').hidden = true
  const f = toastAction
  toastAction = null
  if (f) f()
}
function refait() {
  partie.hist = []
  composition()
  sauver()
}

function agir(a) {
  if (a.startsWith('n-')) partie.n = Math.min(60, +a.slice(2))
  else if (a.startsWith('x-')) partie.cast[a.slice(2)] = 0
  refait()
}

function annule() {
  const c = { ...partie.cast }
  const o = { ...partie.opt }
  const n = partie.n
  return () => {
    partie.cast = c
    partie.opt = o
    partie.n = n
    refait()
  }
}

function ajoute(id) {
  const b = blocage(id)
  const av = annule()
  const nm = (role[id] || AUTRES[id]).name
  if (b && b.k === 'non') {
    derniereAjoutee = ''
    toast(
      b.l,
      b.act && b.act[0],
      b.act &&
        (() => {
          agir(b.act[1])
          const c = blocage(id)
          if (!c || c.k !== 'non') {
            ajoute(id)
            refait()
          }
        }),
      1
    )
    return false
  }
  if (!role[id]) {
    partie.opt[id] = 1
    if (b && b.opt) {
      partie.opt[b.opt] = 1
      toast(b.l, 'Annuler', av)
    }
    return true
  }
  const a = role[id].n || 1
  const trop = nbCartes() + a - (id === 'voleur' ? 2 : 0) - partie.n
  const vil = partie.cast.villageois || 0
  partie.cast[id] = (role[id].n ? 0 : partie.cast[id] || 0) + a
  if (b && b.opt) partie.opt[b.opt] = 1
  if (trop > 0 && id !== 'villageois' && vil) {
    const q = Math.min(trop, vil)
    partie.cast.villageois = vil - q
    toast(
      `${nm} ${a > 1 ? 'prennent' : 'prend'} la place ${q > 1 ? `de ${q} Simples Villageois` : "d'un Simple Villageois"}.${b && b.opt ? ' ' + b.l : ''}`,
      'Annuler',
      av
    )
  } else if (b) toast(b.l, b.k === 'avec' ? 'Annuler' : '', b.k === 'avec' ? av : null)
  return true
}

let derniereRetiree = null
function enleverCarte(id) {
  const av = annule()
  const q = partie.cast[id] || 0
  derniereRetiree = [(carte(id) || {}).name, av]
  if (role[id] && role[id].n === 0 && q > 1) partie.cast[id] = q - 1
  else retire(id)
  const m = (carte(id) || {}).name
  if ($('toast').hidden || !toastAction)
    toast(
      role[id] && role[id].n === 0 && q > 1
        ? `${m} : il en reste ${q - 1}.`
        : `${m} n'est plus dans la partie.`,
      'Annuler',
      av
    )
}

function vider() {
  const av = annule()
  derniereRetiree = ['la sélection', av]
  partie.cast = {}
  partie.opt = { capitaine: 1 }
  toast('Sélection vidée.', 'Annuler', av)
}

function retire(id) {
  if (!role[id]) {
    partie.opt[id] = 0
    const q =
      id === 'events' && partie.opt.garde ? 'garde' : id === 'bat' && present('pyromane') ? 'pyromane' : ''
    if (q) {
      const av = annule()
      partie.opt[id] = 1
      const av2 = annule()
      partie.opt[id] = 0
      if (q === 'garde') partie.opt.garde = 0
      else partie.cast.pyromane = 0
      toast(`${carte(q).name} part aussi : sans cette carte, il ne sert à rien.`, 'Annuler', av2)
    }
    return
  }
  partie.cast[id] = 0
}

function memeCompo(p) {
  const a = Object.entries(partie.cast).filter(x => x[1] > 0)
  return a.length === Object.keys(p[1]).length && a.every(([k, v]) => p[1][k] === v)
}

function melange(l) {
  const a = [...l]
  for (let i = a.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function hasard() {
  const n = partie.n
  const dans = id =>
    role[id] && (filtreBoite === 'all' || filtreBoite === String(role[id].ext) || role[id].ext === 0)
  for (let essai = 0; essai < 30; essai++) {
    const c = {}
    const L = Math.max(1, Math.floor(n / 4))
    const spe = n >= 9 ? melange(['infect', 'gml', 'blanc'].filter(dans)).slice(0, L > 3 ? 2 : 1) : []
    for (const k of spe) c[k] = 1
    if (L - spe.length > 0) c.loup = L - spe.length
    let reste = n - L
    if (n >= 6) {
      c.voyante = 1
      reste--
    }
    const but = Math.round(reste * 0.42)
    for (const k of melange(
      [
        'sorciere',
        'chasseur',
        'cupidon',
        'petite',
        'salvateur',
        'ancien',
        'idiot',
        'bouc',
        'corbeau',
        'renard',
        'ours',
        'chevalier',
        'juge',
        'enfant',
        'chien',
        'servante',
        ...(n >= 12 ? ['flute', 'soeurs', 'ange'] : [])
      ].filter(dans)
    )) {
      const a = role[k].n
      if (reste - a < but) break
      c[k] = a
      reste -= a
    }
    c.villageois = reste
    partie.cast = c
    partie.opt = { capitaine: 1 }
    if (!problemes().some(i => i[0] === 'stop')) return
  }
}

const tresLarge = matchMedia('(min-width:1320px)')
const large = matchMedia('(min-width:900px)')
function placerCompteur() {
  const j = document.querySelector('#setup .jo')
  const c = $('ch2')
  if (large.matches) {
    $('pan').prepend(j)
    if (tresLarge.matches) document.querySelector('.fb').insertBefore(c, $('bfl'))
    else $('tetei').append(c)
  } else {
    $('bplus').before(j)
    document.querySelector('#setup .intro').append(c)
  }
}

large.addEventListener('change', placerCompteur)
tresLarge.addEventListener('change', placerCompteur)
placerCompteur()
const sansAccent = t =>
  t
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
function chercher() {
  const q = sansAccent($('cherche').value.trim())
  let n = 0
  document.querySelectorAll('#cards .ext').forEach(x => {
    let k = 0
    x.querySelectorAll('.t').forEach(t => {
      const ok = !q || sansAccent(t.querySelector('.nm b').textContent).includes(q)
      t.hidden = !ok
      k += ok
    })
    x.hidden = !k
    n += k
  })
  let r = document.querySelector('#cards .rien')
  if (!n && q && !r) {
    r = document.createElement('p')
    r.className = 'rien'
    $('cards').append(r)
  }
  if (r) {
    r.hidden = !!n
    r.textContent = "Aucune carte ne s'appelle « " + $('cherche').value.trim() + ' ».'
  }
}

$('cherche').addEventListener('input', () => {
  if (filtreType !== 'all' && $('cherche').value) {
    filtreType = 'all'
    composition()
  } else chercher()
})
function avis() {
  const tot = nbCartes()
  const w = compte(x => LOUPS.includes(x.id))
  const d = partie.n - tot
  const mx = Math.max(1, Math.floor(partie.n / 4))
  if (d > 0) return ['bad', `Il manque ${pluriel(d, 'carte')}`]
  if (d < 0) return ['bad', `${pluriel(-d, 'carte')} en trop`]
  if (problemes().some(i => i[0] === 'stop')) return ['bad', 'À régler']
  if (!w) return ['wa', 'Aucun loup sûr']
  if (w > mx) return ['wa', 'Beaucoup de loups']
  if (w < Math.floor(tot / 6)) return ['wa', 'Peu de loups']
  const n = problemes().filter(i => i[0] === 'warn').length
  return n ? ['wa', pluriel(n, 'remarque')] : ['ok', 'Bien équilibrée']
}
