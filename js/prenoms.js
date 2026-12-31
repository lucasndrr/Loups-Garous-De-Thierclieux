const vie = `<g class="nu">${[
  [270, 60],
  [340, 170],
  [430, 90],
  [520, 210],
  [590, 70],
  [850, 120],
  [930, 220],
  [900, 50],
  [120, 130],
  [1080, 90]
]
  .map(
    ([x, y], k) =>
      `<path class="et" style="animation-delay:${-k * 0.7}s" d="M${x} ${y - 9}l2.7 6.3 6.3 2.7-6.3 2.7-2.7 6.3-2.7-6.3-6.3-2.7 6.3-2.7z" fill="#f8e8bb"/>`
  )
  .join(
    ''
  )}${[0, 1, 2].map(k => `<g class="cs" style="animation-delay:${-k * 7 - 2}s"><g transform="translate(0 ${170 + k * 52}) scale(${1.5 - k * 0.3})"><path class="ba" d="M0 0q-9 -13 -24 -7q6 3 5 11q8 -3 12 3l7 5 7 -5q4 -6 12 -3q-1 -8 5 -11q-15 -6 -24 7z" fill="#0a0b11"/></g></g>`).join('')}${[
  [388, 652],
  [722, 662],
  [930, 648],
  [200, 655]
]
  .map(
    ([x, y], k) =>
      `<g class="oe" style="animation-delay:${-k * 1.9}s" fill="#f1c644"><path d="M${x} ${y}q5 -6 11 0q-6 4 -11 0zM${x + 17} ${y}q6 -6 11 0q-5 4 -11 0z"/></g>`
  )
  .join(
    ''
  )}</g><g class="jr">${[0, 1, 2, 3].map(k => `<g class="cs" style="animation-delay:${-k * 5 - 1}s"><path transform="translate(0 ${120 + k * 46}) scale(${1.6 - k * 0.2})" d="M-20 0q10 -12 20 0q10 -12 20 0" stroke="#33222a" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>`).join('')}</g>${[
  [293, 510],
  [705, 532],
  [907, 518]
]
  .map(([x, y], q) =>
    [0, 1, 2]
      .map(
        k =>
          `<circle class="fu" style="animation-delay:${-k * 1.7 - q * 0.8}s" cx="${x}" cy="${y}" r="12" fill="var(--soft)"/>`
      )
      .join('')
  )
  .join('')}`
for (const k of ['A', 'B']) {
  const v = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  v.setAttribute('class', 'vie')
  v.setAttribute('viewBox', '0 0 1200 760')
  v.setAttribute('preserveAspectRatio', 'xMidYMax slice')
  v.setAttribute('aria-hidden', 'true')
  v.innerHTML = vie
  $('scene' + k).firstElementChild.append(v)
}
function decor() {
  const f = photosCartes.fond
  const n = f ? vue('fond') : DECOR.nuit
  for (const k of ['A', 'B']) {
    const e = $('scene' + k)
    if (e.dataset.n !== n) {
      e.dataset.n = n
      e.querySelector('.jr').src = DECOR.jour
      e.querySelector('.nu').src = n
      e.parentNode.classList.toggle('perso', !!f)
    }
  }
  $('setup').style.setProperty('--fond', `url("${n}")`)
}

const POWER = [
  'voyante',
  'sorciere',
  'cupidon',
  'chasseur',
  'petite',
  'salvateur',
  'ancien',
  'bouc',
  'idiot',
  'corbeau',
  'pyromane',
  'renard',
  'ours',
  'juge',
  'chevalier',
  'gitane'
]
const reserve = () => POWER.filter(i => !present(i)).map(i => role[i])
function problemes() {
  const l = []
  const tot = nbCartes()
  const w = compte(r => LOUPS.includes(r.id))
  const d = partie.n - tot
  const pl = (n, x) => n + ' ' + x + (n > 1 ? 's' : '')
  const bots = []
  if (d > 0)
    l.push([
      'stop',
      `Il manque ${pl(d, 'carte')} : chaque joueur doit en recevoir une.`,
      ['Compléter en villageois', 'f-fill'],
      [`Nous sommes ${tot}`, 'f-n']
    ])
  if (d < 0)
    l.push([
      'stop',
      `Il y a ${pl(-d, 'carte')} en trop pour ${partie.n} joueurs.`,
      [`Nous sommes ${tot}`, 'f-n']
    ])
  if (!w && !present('chien') && !present('enfant'))
    l.push([
      'stop',
      'Aucun loup : le village aurait gagné avant de commencer.',
      ['Ajouter un Loup-Garou', 'f-loup']
    ])
  else if (!w)
    l.push([
      'warn',
      "Aucun loup certain : si le Chien-Loup reste villageois et que le modèle de l'Enfant Sauvage survit, il n'y aura aucun loup.",
      ['Ajouter un Loup-Garou', 'f-loup']
    ])
  if (w && compte(r => !LOUPS.includes(r.id)) - (present('voleur') ? 2 : 0) <= 0)
    l.push(['stop', "Il n'y a que des loups : ils auraient déjà gagné.", ['Ajouter un villageois', 'f-vil']])
  else if (w && tot >= 4 && w > Math.max(1, Math.floor(tot / 4)))
    l.push([
      'warn',
      `${pl(w, 'loup')} pour ${tot} joueurs, c'est beaucoup. La règle conseille un quart des joueurs au maximum, soit ${Math.max(1, Math.floor(tot / 4))}.`
    ])
  else if (w && w < Math.floor(tot / 6))
    l.push([
      'warn',
      `${pl(w, 'loup')} pour ${tot} joueurs, c'est peu. Vise plutôt ${Math.floor(tot / 5)} ou ${Math.floor(tot / 4)}.`,
      ['Ajouter un Loup-Garou', 'f-loup']
    ])
  if (present('voleur') && w === 1)
    l.push([
      'warn',
      "Avec le Voleur, le seul loup peut finir au centre : la partie n'aurait alors aucun loup.",
      ['Ajouter un Loup-Garou', 'f-loup']
    ])
  if (tot > 0 && tot < 8)
    l.push(['warn', 'Le jeu est prévu pour 8 joueurs au moins. À moins, la partie sera très courte.'])
  if (tot > 47) l.push(['warn', 'Le Pacte est prévu pour 47 joueurs au maximum.'])
  if (partie.opt.garde && !partie.opt.events)
    l.push([
      'warn',
      "Le Garde Champêtre ne sert qu'avec les cartes Événement.",
      ['Ajouter les Événements', 'f-o-events']
    ])
  if (present('pyromane') && !partie.opt.bat)
    l.push([
      'warn',
      "Le Pyromane incendie un bâtiment : sans les Bâtiments, il n'a aucun pouvoir.",
      ['Ajouter les Bâtiments', 'f-o-bat']
    ])
  if (present('comedien') && reserve().length < 3)
    l.push([
      'warn',
      `Le Comédien a besoin de trois cartes à pouvoir hors partie, il n'en reste que ${reserve().length}.`,
      ['Enlever le Comédien', 'f-x-comedien']
    ])
  if ((partie.cast.loup || 0) > 4)
    l.push(['info', 'Le Pacte contient 4 cartes Loup-Garou : il faudra une deuxième boîte.'])
  if ((partie.cast.villageois || 0) > 9)
    l.push([
      'info',
      'Le Pacte contient 9 Simples Villageois, et le jeu de base 13 : vérifie que tu en as assez.'
    ])
  if (present('voleur')) l.push(['info', 'Voleur : mélange toutes les cartes, deux resteront au centre.'])
  if (present('gitane')) l.push(['info', 'Gitane : prépare les cartes Spiritisme de Nouvelle Lune.'])
  if (present('ange'))
    l.push(['info', 'Ange : la partie commence par un débat et un vote, avant la première nuit.'])
  if (present('sectaire'))
    l.push(['info', 'Sectaire : prévois un critère visible qui coupe la table en deux.'])
  return l
}

function verifierCompo(start) {
  const l = problemes()
  const T = { stop: 'À régler', warn: 'À savoir', info: 'À préparer' }
  const bad = l.some(i => i[0] === 'stop')
  compoOuverte = start
  ouvrir(
    start && partie.hist.length ? 'Nouvelle partie ?' : 'La composition',
    `${start && partie.hist.length ? '<p>La partie en cours sera perdue.</p>' : ''}<div class="rep">${[
      ['v', 'Village'],
      ['l', 'Loups'],
      ['a', 'Ambigus'],
      ['s', 'Solitaires']
    ]
      .map(([c, n]) => `<span class="${c}"><b>${compte(r => r.camp === c)}</b>${n}</span>`)
      .join('')}</div>${
      !start && ROLES.some(r => present(r.id))
        ? `<div class="mp">${ROLES.filter(r => present(r.id))
            .sort((a, b) => 'lsav'.indexOf(a.camp) - 'lsav'.indexOf(b.camp))
            .map(
              r =>
                `<button data-rr="${r.id}" aria-label="Retirer : ${r.name}">${image(r.id)}<span>${r.name}${partie.cast[r.id] > 1 ? ' (' + partie.cast[r.id] + ')' : ''}</span><i>${icone('b-x')}</i></button>`
            )
            .join(
              ''
            )}</div><div class="row">${derniereRetiree ? `<button data-rr="!">Remettre ${derniereRetiree[0]}</button>` : ''}<button class="vide-b" data-rr="*">Tout enlever</button></div>`
        : ''
    }${l.map(([k, t, ...f]) => `<div class="iss ${k}"><b>${T[k]}</b><span>${t}</span>${f.length ? `<div class="row">${f.map(([a, m]) => `<button data-menu="${m}">${a}</button>`).join('')}</div>` : ''}</div>`).join('') || '<p>Tout est en ordre, la partie peut commencer.</p>'}${bad ? '' : `<button class="go" data-menu="begin">${l.some(i => i[0] === 'warn') ? 'Commencer quand même' : 'Commencer'}</button>`}${start && partie.hist.length ? '<button data-menu="resume">Reprendre la partie en cours</button>' : ''}`
  )
}

let compoOuverte = 0
$('dc').addEventListener('click', e => {
  const b = e.target.closest('[data-rr]')
  if (!b) return
  const k = b.dataset.rr
  const y = $('dlg').scrollTop
  const f = () => {
    if (k === '!') {
      const a = derniereRetiree
      derniereRetiree = null
      a[1]()
      $('toast').hidden = true
    } else if (k === '*') vider()
    else enleverCarte(k)
    composition()
    sauver()
    if (ROLES.some(r => present(r.id))) {
      verifierCompo(compoOuverte)
      $('dlg').scrollTop = y
    } else $('dlg').close()
  }
  if (k !== '*' && k !== '!' && bouge())
    b.animate(
      [
        { transform: 'none', opacity: 1 },
        { transform: 'translateY(40px) rotate(8deg) scale(.7)', opacity: 0 }
      ],
      { duration: 190, easing: 'ease-in' }
    ).finished.then(f, f)
  else f()
})
function corriger(m) {
  if (m === 'f-fill') partie.cast.villageois = (partie.cast.villageois || 0) + partie.n - nbCartes()
  else if (m === 'f-n') partie.n = Math.max(1, nbCartes())
  else if (m === 'f-loup' || m === 'f-vil') {
    const i = m === 'f-loup' ? 'loup' : 'villageois'
    if (i === 'loup' && nbCartes() >= partie.n && partie.cast.villageois > 0) partie.cast.villageois--
    else if (i === 'villageois' && nbCartes() >= partie.n) partie.n++
    partie.cast[i] = (partie.cast[i] || 0) + 1
  } else if (m.startsWith('f-o-')) partie.opt[m.slice(4)] = partie.opt[m.slice(4)] ? 0 : 1
  else if (m.startsWith('f-x-')) partie.cast[m.slice(4)] = 0
  composition()
  sauver()
  verifierCompo(compoOuverte)
}

const lignesPrenoms = ids =>
  `<div class="nf">${(ids || ROLES.map(q => q.id))
    .filter(present)
    .flatMap(id =>
      Array.from(
        { length: partie.cast[id] },
        (_, i) =>
          `<label><span class="ic">${image(id)}</span><span><b>${role[id].name}</b><input id="nm-${id}-${i}" data-nm="${id}:${i}" value="${prenomDe(id, i)}" maxlength="20" placeholder="Prénom" autocomplete="off" autocapitalize="words" enterkeyhint="next"></span></label>`
      )
    )
    .join('')}</div>`
const boutonDire = () =>
  `<button class="sw" data-menu="say" role="switch" aria-checked="${!!partie.say}"><span>Dire les prénoms dans le texte</span><i></i></button>`
let champActif = ''
function prenomsLibres() {
  const u = Object.values(prenoms())
    .flat()
    .map(x => propre(x, 20).toLowerCase())
  return (partie.people || []).map(x => propre(x, 20)).filter(x => x && !u.includes(x.toLowerCase()))
}

const pucesPrenoms = () =>
  prenomsLibres()
    .map(x => `<button data-fill="${x}">${x}</button>`)
    .join('')
function feuillePrenoms(ids) {
  ouvrir(
    'Les prénoms',
    boutonDire() + `<div class="hs" data-chips="1">${pucesPrenoms()}</div>` + lignesPrenoms(ids)
  )
}

function changerPrenom(k, x, learn) {
  const [a, b] = k.split(':')
  const w = prenoms()
  const l = [...(w[a] || [])]
  l[+b] = propre(x, 20)
  for (let i = 0; i < l.length; i++) l[i] = l[i] || ''
  w[a] = l
  if (learn && l[+b] && !partie.people.some(p => p.toLowerCase() === l[+b].toLowerCase()))
    partie.people = [...partie.people, l[+b]].slice(-60)
  sauver()
}

function majPuces() {
  $('nchips').innerHTML = pucesPrenoms()
  $('nchips').hidden = !$('nchips').innerHTML
  const c = $('dc').querySelector('[data-chips]')
  if (c) c.innerHTML = pucesPrenoms()
}

for (const el of [$('names'), $('dlg')]) {
  el.addEventListener('focusin', e => {
    if (e.target.dataset.nm) champActif = e.target.id
  })
  el.addEventListener('input', e => {
    if (e.target.dataset.nm) changerPrenom(e.target.dataset.nm, e.target.value)
  })
  el.addEventListener('change', e => {
    if (e.target.dataset.nm) {
      changerPrenom(e.target.dataset.nm, e.target.value, 1)
      majPuces()
      if (partie.view === 'play') jouer(1)
    }
  })
  el.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.dataset.nm) {
      e.preventDefault()
      const l = [...el.querySelectorAll('[data-nm]')]
      const n = l[l.indexOf(e.target) + 1]
      if (n) n.focus()
      else e.target.blur()
    }
  })
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-fill]')
    if (!b) return
    const l = [...el.querySelectorAll('[data-nm]')]
    let t = l.find(x => x.id === champActif && !x.value) || l.find(x => !x.value)
    if (!t) return
    t.value = b.dataset.fill
    changerPrenom(t.dataset.nm, t.value, 1)
    champActif = (l.slice(l.indexOf(t) + 1).find(x => !x.value) || {}).id || ''
    majPuces()
    if (partie.view === 'play') jouer(1)
  })
}
function allerPrenoms() {
  $('dlg').close()
  glisse(() => {
    partie.view = 'names'
    afficher()
  }, 'avant')
}

function dessinerPrenoms(x) {
  if (!x) return table.noms()
  $('nform').innerHTML = lignesPrenoms()
  $('bsay').setAttribute('aria-checked', !!partie.say)
  champActif = ''
  majPuces()
}

$('bsay').onclick = () => {
  partie.say = partie.say ? 0 : 1
  $('bsay').setAttribute('aria-checked', !!partie.say)
  sauver()
}
$('bnback').onclick = () =>
  glisse(() => {
    partie.view = 'setup'
    afficher()
  }, 'arriere')
$('bgo').onclick = () => {
  table.debut()
  commencer()
}
$('bskip').onclick = () => {
  partie.draft = {}
  table.debut(1)
  commencer()
}
function commencer() {
  Object.assign(partie, {
    view: 'play',
    evd: [],
    evc: '',
    evr: 0,
    evp: [],
    round: 0,
    at: 'intro',
    dead: {},
    used: {},
    pick: {},
    pickNone: 0,
    rust: 0,
    roll: {},
    out: {},
    capOk: 0,
    gardeOk: 0,
    jour2: 0,
    rev: 0,
    chain: [],
    cur: null,
    from: '',
    loveGone: 0,
    infN: 0,
    vieN: 0,
    flairN: 0,
    votR: 0,
    served: '',
    com: [],
    notes: {},
    angeWon: 0,
    noEnd: 0,
    winWhy: '',
    deadS: {},
    pickS: {},
    marks: {},
    who: partie.draft,
    draft: {},
    win: null,
    seed: Math.floor(Math.random() * 12),
    hist: []
  })
  afficher()
}
