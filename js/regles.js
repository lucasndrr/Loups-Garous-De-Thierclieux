const nouvellePartie = () => ({
  cast: { ...PARTIES[0][1] },
  opt: { capitaine: 1 },
  n: 8,
  view: 'setup',
  round: 0,
  at: 'intro',
  dead: {},
  used: {},
  pick: {},
  rust: 0,
  roll: {},
  out: {},
  capOk: 0,
  gardeOk: 0,
  jour2: 0,
  rev: 0,
  win: null,
  seed: 0,
  hist: [],
  sec: 180,
  custom: [],
  anim: 1,
  big: 0,
  who: {},
  draft: {},
  people: [],
  say: 1,
  off: {},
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
  marks: {}
})
let partie = nouvellePartie()
const CLE = 'meneur-thiercelieux-1'
function sauver() {
  try {
    localStorage.setItem(CLE, JSON.stringify(partie))
  } catch {}
}

const present = id => (partie.cast[id] || 0) > 0
const vivants = id => (partie.cast[id] || 0) - (partie.dead[id] || 0)
const auCentre = id => (partie.out || {})[id] || 0
const nbAuCentre = () => Object.values(partie.out || {}).reduce((a, b) => a + b, 0)
const enJeu = id => vivants(id) - auCentre(id)
const compte = f => ROLES.filter(f).reduce((a, r) => a + (partie.cast[r.id] || 0), 0)
const LOUPS = ['loup', 'infect', 'gml', 'blanc']
const loupMort = () =>
  LOUPS.some(w => partie.dead[w] > 0) ||
  partie.dead.chien > 0 ||
  partie.dead.enfant > 0 ||
  !!partie.used.inflost
const loupsEnPlus = (p = {}) =>
  (partie.used.chienloup && enJeu('chien') - (p.chien || 0) > 0 ? 1 : 0) +
  (partie.used.enfantloup && enJeu('enfant') - (p.enfant || 0) > 0 ? 1 : 0) +
  (partie.used.infect &&
  !partie.used.inflost &&
  !(partie.marks.inf || []).some(k => {
    const [a, b] = k.split(':')
    return (
      (p[a] && (partie.pickS[a] || []).includes(+b)) ||
      (a === 'chien' && partie.used.chienloup) ||
      (a === 'enfant' && partie.used.enfantloup)
    )
  })
    ? 1
    : 0)
const pouvoir = id => enJeu(id) > 0 && !partie.used.maudit
const variante = (list, key, k = 0) =>
  list[(partie.seed + Math.max(0, partie.round - 1) + (partie.roll[key] || 0) + k) % list.length]
function estAppele(c) {
  const n = partie.round
  const id = c.role || c.id
  if (
    (c.when === '1' && n !== 1) ||
    (c.when === '3' && (partie.com || []).filter(x => x[0] !== n).length >= 3) ||
    (c.when === '2' && n < 2) ||
    (c.when === 'pair' && n % 2) ||
    (c.when === 'impair' && !(n % 2))
  )
    return false
  if (id === 'boulanger') return !!partie.opt.bat
  if (id === 'meute') return LOUPS.some(w => vivants(w) > 0) || loupsEnPlus() > 0
  if (c.id === 'charmes') return present('flute') && vivants('flute') > 0 && !infecte('flute')
  if (vivants(id) <= 0 || (c.id === 'soeurs' && vivants(id) < 2) || (c.id === 'freres' && vivants(id) < 2))
    return false
  if (id === 'gml' && loupMort()) return false
  if (id === 'flute' && infecte('flute')) return false
  return !(partie.used.maudit && role[id].camp === 'v')
}

let nuitOrdre = []
let etapes = []
const ROLES_BASE = [...ROLES]
const APPELS_BASE = [...APPELS]
const propre = (x, n) =>
  String(x ?? '')
    .replace(/[<>&"]/g, '')
    .trim()
    .slice(0, n)
const QUAND = { 1: 'La première nuit', '*': 'Chaque nuit', pair: 'Une nuit sur deux', '': 'Jamais la nuit' }
function reconstruire() {
  partie.custom = (partie.custom || []).filter(c => /^x\d+$/.test(c.id) && c.name)
  for (const k in role) {
    if (/^x\d+$/.test(k)) delete role[k]
  }
  ROLES.splice(0, ROLES.length, ...ROLES_BASE)
  APPELS.splice(0, APPELS.length, ...APPELS_BASE)
  for (const c of partie.custom) {
    const name = propre(c.name, 40)
    const text = propre(c.text, 300)
    const r = {
      id: c.id,
      name,
      ext: 5,
      camp: 'vlsa'.includes(c.camp) ? c.camp : 'v',
      icon: c.camp === 'l' ? 'paw-print' : 'user',
      n: 1,
      power: text || (QUAND[c.when] || '') + '.',
      end: name + '. Le village perd une légende, et les ragots gagnent un chapitre.'
    }
    ROLES.push(r)
    role[c.id] = r
    if (c.when) {
      const i = APPELS.findIndex(q => q.id === c.after)
      APPELS.splice(i + 1, 0, {
        id: c.id,
        when: c.when,
        say: [
          'Une ombre de plus se détache des murs. ' + name + ', réveille-toi.',
          'Quelque chose remue dans le noir. ' + name + ", réveille-toi, c'est à toi de jouer."
        ],
        do: [text || 'Applique le pouvoir de ce rôle.'],
        end: [name + ', rendors-toi.']
      })
    }
  }
  nuitOrdre = APPELS.map(c => 'c-' + c.id)
  etapes = [
    'intro',
    'groupes',
    'capitaine0',
    'nuit',
    ...nuitOrdre,
    'aube',
    'ours',
    'event',
    'capitaine',
    'garde',
    'debat',
    'vote',
    'suite'
  ]
  if (!etapes.includes(partie.at)) partie.at = 'nuit'
}

function etapeValide(id) {
  if (id === 'suite') return false
  const z = partie.round === 0
  if (id === 'intro') return z
  if (id === 'groupes') return z && present('sectaire')
  if (id === 'nuit' || id === 'aube') return !z
  if (id.startsWith('c-')) return !z && estAppele(APPELS.find(c => 'c-' + c.id === id))
  if (id === 'ours') return !z && pouvoir('ours')
  if (id === 'event') return partie.round > 1 && !!partie.opt.events
  if (id === 'garde') return !z && !!partie.opt.garde && !!partie.capOk && !partie.gardeOk
  if (id === 'capitaine0') return z
  if (id === 'capitaine') return !z && !partie.capOk
  return !z || present('ange')
}

function etapeSuivante() {
  for (let i = etapes.indexOf(partie.at === 'suite' ? partie.from : partie.at) + 1; i < etapes.length; i++) {
    if (etapeValide(etapes[i])) return etapes[i]
  }
  return null
}

const prenoms = () => (partie.view === 'names' ? partie.draft : partie.who)
const prenomDe = (id, i = 0) => propre((prenoms()[id] || [])[i], 20)
const aUnPrenom = id => (prenoms()[id] || []).some(x => propre(x, 20))
function exemplaires(id) {
  const d = partie.deadS[id] || []
  const n = Math.max(0, enJeu(id))
  let a = Array.from({ length: partie.cast[id] || 0 }, (_, i) => i).filter(i => !d.includes(i))
  if (a.length > n)
    a = [...a]
      .sort((x, y) => (prenomDe(id, y) ? 1 : 0) - (prenomDe(id, x) ? 1 : 0))
      .slice(0, n)
      .sort((x, y) => x - y)
  return a
}

const estNote = id =>
  Object.values(partie.marks || {}).some(l => Array.isArray(l) && l.some(k => String(k).startsWith(id + ':')))
const estIdentifie = id => partie.cast[id] === 1 || aUnPrenom(id) || estNote(id) || table.assis(id)
const etiquette = (id, i) => prenomDe(id, i) || role[id].name + (partie.cast[id] > 1 ? ' ' + (i + 1) : '')
const villageVivant = () =>
  ROLES.flatMap(q => exemplaires(q.id).map(i => [q.id + ':' + i, etiquette(q.id, i)]))
function nomDe(k) {
  const [a, b] = k.split(':')
  return role[a] ? etiquette(a, +b) : ''
}

// dans le texte lu, jamais le rôle
function prenomSeul(k) {
  const [a, b] = (k || '').split(':')
  return role[a] ? prenomDe(a, +b) : ''
}

function nomEtRole(k) {
  const n = prenomSeul(k)
  const [a] = k.split(':')
  return n ? n + ' (' + role[a].name + ')' : nomDe(k)
}

const enumerer = l => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1])
const prenomsVivants = id =>
  exemplaires(id)
    .map(i => prenomDe(id, i))
    .filter(Boolean)
const coches = () =>
  Object.entries(partie.pick).flatMap(([id, n]) =>
    Array.from({ length: n }, (_, k) => {
      const i = (partie.pickS[id] || [])[k]
      return { r: role[id], key: i == null ? '' : id + ':' + i, nm: i == null ? '' : prenomDe(id, i) }
    })
  )
const NOTES_NUIT = ['vict', 'vict2', 'vict3', 'heal', 'poison', 'brule', 'repl', 'sniff', 'crow']
const roleDe = k => (k || '').split(':')[0]
const estLoup = k =>
  LOUPS.includes(roleDe(k)) ||
  (roleDe(k) === 'chien' && !!partie.used.chienloup) ||
  (roleDe(k) === 'enfant' && !!partie.used.enfantloup) ||
  ((partie.marks.inf || []).includes(k) && !partie.used.inflost)
const pasLoup = k => !estLoup(k)
function notesEtape() {
  const a = partie.at
  const one = x => (partie.marks[x] || [])[0]
  const L = []
  if (a === 'c-cupidon') L.push(['love', 2, 'Les deux Amoureux'])
  if (a === 'c-enfant') L.push(['model', 1, 'Son modèle', k => roleDe(k) !== 'enfant'])
  if (a === 'c-voyante') L.push(['seen', 99, 'Les joueurs déjà vus', k => roleDe(k) !== 'voyante'])
  if (a === 'c-corbeau') L.push(['crow', 1, 'Le joueur accusé'])
  if (a === 'c-pyromane' && (!partie.used.feu || one('brule')))
    L.push(['brule', 1, "L'occupant du bâtiment incendié"])
  if (a === 'c-salvateur') L.push(['prot', 1, 'Le joueur protégé', k => k !== (partie.marks.prot0 || [])[0]])
  if (a === 'c-marion' && (!partie.used.fils || one('repl')))
    L.push(['repl', 1, 'Le loup remplacé cette nuit', estLoup])
  if (a === 'c-loups') L.push(['vict', 1, 'La victime des loups', pasLoup])
  if (a === 'c-blanc')
    L.push(['vict3', 1, 'Le loup éliminé par le Loup Blanc', k => estLoup(k) && roleDe(k) !== 'blanc'])
  if (a === 'c-gml') L.push(['vict2', 1, 'La seconde victime', k => pasLoup(k) && k !== one('vict')])
  if (a === 'c-sorciere') {
    const v = aSauver()
    if ((!partie.used.vie || one('heal')) && v.length)
      L.push(['heal', 1, 'Potion de vie : elle sauve', k => v.includes(k)])
    if (!partie.used.mort || one('poison'))
      L.push(['poison', 1, 'Potion de mort : elle empoisonne', k => !v.includes(k)])
  }
  if (a === 'c-renard' && (!partie.used.flair || partie.flairN === partie.round))
    L.push(['sniff', 3, 'Les trois voisins flairés'])
  if (a === 'c-flute' && !infecte('flute'))
    L.push([
      'charm',
      (partie.marks.charm0 || []).length + 2,
      'Les deux nouveaux charmés',
      k => roleDe(k) !== 'flute' && !(partie.marks.charm0 || []).includes(k)
    ])
  if (a === 'groupes') L.push(['grp', 99, 'Le groupe du Sectaire, lui compris'])
  if (a === 'capitaine' || a === 'capitaine0') L.push(['cap', 1, 'Le Capitaine élu'])
  if (ETAPES_MORT.includes(a) && capitaineTombe()) L.push(['succ', 1, 'Le nouveau Capitaine'])
  if (a === 'vote' && partie.pick.bouc && !partie.used.maudit) L.push(['vot', 99, 'Qui pourra voter demain'])
  return L
}

const amoureux = k => (partie.marks.love || []).includes(k)
const infecte = id => (partie.marks.inf || []).some(k => roleDe(k) === id) && !partie.used.inflost
// renvoie [mort ?, explication, cause]
function morsure(k, first) {
  const a = roleDe(k)
  const n = nomEtRole(k)
  const o = x => (partie.marks[x] || [])[0]
  if (first && partie.used.infect && partie.infN === partie.round) {
    if (a === 'ancien' && !partie.used.anc)
      return [0, n + " résiste à l'infection, c'est sa première morsure : il survit.", 'anc']
    return [0, n + ' est infecté : il survit et rejoint les loups en secret.', 'inf']
  }
  if (o('brule') === k)
    return [
      0,
      n + ' était dans le bâtiment incendié : il survit. Coche le premier loup encore en vie à sa droite.',
      'feu'
    ]
  if (o('prot') === k && a !== 'petite') return [0, n + ' est protégé par le Salvateur : il survit.', 'prot']
  if (o('heal') === k) return [0, n + ' est sauvé par la Sorcière.', 'heal']
  if (a === 'ancien' && !partie.used.anc)
    return [0, n + ' survit à sa première attaque. À la prochaine, il mourra.', 'anc']
  return [1, n + ' est dévoré par ' + (first ? 'les loups.' : 'le Grand Méchant Loup.'), 'mort']
}

function aSauver() {
  const h = partie.marks.heal
  partie.marks.heal = []
  const l = ['vict', 'vict2']
    .filter(x => {
      const k = (partie.marks[x] || [])[0]
      return (
        k &&
        ['mort', 'anc'].includes(morsure(k, x === 'vict')[2]) &&
        !(x === 'vict' && partie.used.infect && partie.infN === partie.round)
      )
    })
    .map(x => partie.marks[x][0])
  partie.marks.heal = h
  return l
}

function resoudreNuit() {
  const o = x => (partie.marks[x] || [])[0]
  const dead = []
  const why = []
  const ev = []
  for (const [x, f] of [
    ['vict', 1],
    ['vict2', 0]
  ]) {
    if (o(x)) {
      const b = morsure(o(x), f)
      if (b[0]) dead.push(o(x))
      why.push(b[1])
      ev.push([b[2], o(x)])
    }
  }
  if (o('vict3')) {
    dead.push(o('vict3'))
    why.push(nomEtRole(o('vict3')) + ' est dévoré par le Loup-Garou Blanc.')
  }
  if (o('poison')) {
    dead.push(o('poison'))
    why.push(
      nomEtRole(o('poison')) +
        ' est empoisonné par la Sorcière.' +
        (roleDe(o('poison')) === 'ancien' ? ' Le village perd ses pouvoirs.' : '')
    )
  }
  return {
    dead: [...new Set(dead)],
    why,
    ev,
    noted: !!(o('vict') || o('vict2') || o('vict3') || o('poison'))
  }
}

function videCoches() {
  partie.pick = {}
  partie.pickS = {}
}

const attendus = () =>
  resoudreNuit().dead.filter(k => {
    const [a, b] = k.split(':')
    return exemplaires(a).includes(+b)
  })
function suggerer() {
  const n = resoudreNuit()
  const l = attendus()
  const cles = coches().map(x => x.key)
  const fait = l.length && l.every(k => cles.includes(k))
  const o = x => (partie.marks[x] || [])[0]
  const plus = []
  for (const k of l) {
    const a = note('love').includes(k) && note('love').find(q => q !== k)
    if (a && !l.includes(a))
      plus.push(`${nomEtRole(k)} est amoureux : ${nomEtRole(a)} mourra de chagrin juste après.`)
    if (roleDe(k) === 'chasseur') plus.push('Le Chasseur tirera juste après.')
  }
  if (partie.rust && partie.rust < partie.round)
    plus.push("L'épée rouillée fait aussi effet ce matin : le premier loup à gauche du Chevalier meurt.")
  const li = [...n.why, ...plus]
  const loups = LOUPS.some(w => vivants(w) > 0)
  if (!n.noted)
    return `<div class="sug vide"><b>Aucune victime notée cette nuit</b><span>${loups ? "Touche la carte de celui que les loups ont désigné, sauf si on l'a protégé ou soigné." : 'Rien ne devrait se passer ce matin.'}${o('prot') ? ' Le Salvateur protégeait ' + nomEtRole(o('prot')) + '.' : ''}</span>${plus.length ? `<span>${plus.join(' ')}</span>` : ''}</div>`
  return `<div class="sug${fait ? ' fait' : ''}"><b>${l.length ? (fait ? "C'est coché" : "D'après tes notes") : "D'après tes notes, personne ne meurt"}</b>${l.length ? `<div class="sg">${l.map(k => `<span><i>${image(roleDe(k))}</i><span>${prenomSeul(k) ? `<b>${prenomSeul(k)}</b>` : ''}${role[roleDe(k)].name}</span></span>`).join('')}</div>` : ''}${li.map(x => `<span>${x}</span>`).join('')}${l.length && !fait ? `<button data-sug="1">${l.length > 1 ? 'Cocher ces cartes' : 'Cocher cette carte'}</button>` : ''}</div>`
}

function capitaineTombe() {
  const c = note('cap')[0]
  return c && coches().some(x => x.key === c)
}

function texteCapitaine(say) {
  say.push(
    'La médaille du Capitaine roule sur le pavé. Dans un dernier souffle, une main se tend et désigne son successeur.'
  )
  if (partie.say && prenomSeul(note('succ')[0]))
    say.push(nomDe(note('succ')[0]) + ', la médaille est à toi. Elle est encore tiède.')
}

const note = m => (partie.marks[m] || []).filter(k => nomDe(k))
const TEXTE_MORT = [
  'Il faut bien le dire à voix haute : {n} ne se réveillera plus.',
  'Sur la porte brisée, on lit encore un prénom : {n}.',
  'Ce matin, la chaise de {n} restera vide.'
]
const TEXTE_VOTE = [
  'Tous les doigts se tournent vers {n}.',
  "La foule s'écarte, et {n} reste au milieu, sans un mot.",
  'Un seul prénom court sur toutes les lèvres : {n}.'
]
const ETAPES_MORT = ['aube', 'vote', 'suite']
const CHAINE = {
  chasseur: ['Le tir du Chasseur', 'Quand le Chasseur meurt, il emporte un joueur.'],
  chagrin: ["Le chagrin d'amour", "Quand un Amoureux meurt, l'autre meurt aussi."],
  rouille: ["L'épée rouillée", 'Si le Chevalier a été dévoré, un loup meurt au matin suivant.']
}
const chaineActive = k => !partie.off[k]
const idiotGracie = () =>
  partie.at === 'vote' && !!partie.pick.idiot && !partie.used.grace && !partie.used.maudit
const dejaServi = () => !!partie.served && partie.served.startsWith(partie.round + ':')
const servantePeut = () =>
  partie.at === 'vote' &&
  enJeu('servante') > 0 &&
  !partie.pick.servante &&
  coches().length === 1 &&
  !!coches()[0].key &&
  !idiotGracie() &&
  !note('love').includes('servante:0')
function servir() {
  const x = coches()[0].key
  const y = 'servante:0'
  const w = partie.who
  const n1 = prenomSeul(x)
  const n2 = prenomSeul(y)
  const put = (k, v) => {
    const [c, d] = k.split(':')
    const l = [...(w[c] || [])]
    l[+d] = v
    for (let i = 0; i < l.length; i++) l[i] = l[i] || ''
    w[c] = l
  }
  if (n1 || n2) {
    put(x, n2)
    put(y, n1)
  }
  const m = {}
  for (const k in partie.marks)
    m[k] = Array.isArray(partie.marks[k])
      ? partie.marks[k].map(q => (q === x ? y : q === y ? x : q))
      : partie.marks[k]
  for (const q of ['charm', 'charm0', 'cap']) {
    if (Array.isArray(m[q])) m[q] = m[q].filter(k => k !== x)
  }
  partie.marks = m
  partie.pick = { servante: 1 }
  partie.pickS = { servante: [0] }
  partie.served = partie.round + ':' + roleDe(x)
}

function declenche() {
  const l = coches().filter(x => !(x.r.id === 'idiot' && idiotGracie()))
  const keys = l.map(x => x.key)
  const out = []
  if (!l.length && !(partie.at === 'aube' && partie.rust)) return out
  if (
    l.length &&
    present('cupidon') &&
    !partie.loveGone &&
    chaineActive('chagrin') &&
    !(partie.at === 'suite' && partie.cur.t === 'chagrin')
  ) {
    const lv = note('love')
    if (lv.length === 2) {
      const x = lv.filter(k => keys.includes(k))
      const y = lv.filter(k => !keys.includes(k) && villageVivant().some(f => f[0] === k))
      if (x.length === 1 && y.length === 1) out.push({ t: 'chagrin', of: prenomSeul(x[0]), to: y[0] })
    } else out.push({ t: 'chagrin' })
  }
  if (partie.pick.chasseur && !partie.used.maudit && chaineActive('chasseur'))
    out.push({ t: 'chasseur', nm: (l.find(x => x.r.id === 'chasseur') || {}).nm || '' })
  if (
    partie.at === 'aube' &&
    partie.rust &&
    partie.rust < partie.round &&
    chaineActive('rouille') &&
    LOUPS.reduce((a, w) => a + enJeu(w) - (partie.pick[w] || 0), 0) + loupsEnPlus(partie.pick) > 0
  )
    out.push({ t: 'rouille' })
  return out
}

function entrerSuite(c) {
  partie.at = 'suite'
  partie.cur = c
  if (c.to) {
    const [a, b] = c.to.split(':')
    partie.pick = { [a]: 1 }
    partie.pickS = { [a]: [+b] }
  }
}

function flaire() {
  const l = partie.marks.sniff || []
  return l.length ? l.some(estLoup) : null
}

function suite() {
  const c = partie.cur
  const x = coches()[0]
  const n = partie.say && x && x.nm
  const say = []
  const d = []
  if (c.t === 'chasseur') {
    say.push(
      (partie.say && c.nm ? c.nm + ', il' : 'Chasseur, il') +
        ' te reste une cartouche et un dernier souffle. Ton doigt est déjà sur la gâchette. Qui emportes-tu ?'
    )
    if (x)
      say.push(
        n
          ? 'Le coup part. La fumée se dissipe, et ' + n + " n'est plus debout."
          : "Le coup part. La fumée se dissipe, et une silhouette n'est plus debout."
      )
    d.push('Le Chasseur désigne un joueur en vie. Touche sa carte.')
    if (partie.pick.ancien)
      d.push("Le Chasseur abat l'Ancien : les villageois perdent leurs pouvoirs. Je retire leurs appels.")
  } else if (c.t === 'chagrin') {
    say.push(
      c.of && partie.say && n
        ? `Un cri, puis plus rien. ${c.of} n'est plus, et le cœur de ${x.nm} refuse de battre seul.`
        : x
          ? "Un cri, puis plus rien. Deux cœurs battaient ensemble : le second vient de s'arrêter."
          : "Le village baisse la tête. Quelqu'un, dans la foule, pleure un peu plus fort que les autres."
    )
    d.push(
      c.to
        ? "J'ai coché l'autre Amoureux. Touche sa carte pour l'enlever."
        : "Si la victime était amoureuse, touche la carte de l'autre Amoureux. Sinon, ne touche rien."
    )
  } else {
    say.push(
      "Ce matin, une toux rauque résonne au bout de la rue. L'épée du Chevalier était vieille, sale et rouillée, et quelqu'un y a laissé un peu de sa patte."
    )
    d.push(
      'Coche le premier Loup-Garou encore en vie à gauche du Chevalier.',
      'Seulement si le Chevalier a été dévoré par les loups. Sinon, ne touche rien.'
    )
  }
  coches().forEach(q => say.push(q.r.end))
  return {
    t:
      c.t === 'chasseur'
        ? 'Le dernier tir du Chasseur'
        : c.t === 'chagrin'
          ? "Un chagrin d'amour"
          : "L'épée rouillée",
    i: { chasseur: 'crosshair', chagrin: 'heart', rouille: 'sword' }[c.t],
    ask:
      c.t === 'chasseur'
        ? 'Qui le Chasseur emporte-t-il ?'
        : c.t === 'chagrin'
          ? 'Qui meurt de chagrin ?'
          : 'Quel loup meurt du tétanos ?',
    say,
    d,
    pick: 1
  }
}

const rolesDe = o => Object.entries(o).flatMap(([id, n]) => Array(n).fill(role[id]))
function consequences(o, day) {
  const d = []
  const a = id => o[id] > 0
  if (!Object.keys(o).length) return d
  if (a('chasseur') && !partie.used.maudit)
    d.push(
      chaineActive('chasseur')
        ? "Le Chasseur tirera juste après : je t'affiche son dernier tir."
        : 'Le Chasseur emporte un joueur avec lui : coche aussi sa cible.'
    )
  const keys = coches().map(x => x.key)
  if (present('cupidon') && !chaineActive('chagrin') && !partie.loveGone)
    d.push("Si la victime était amoureuse, coche aussi l'autre Amoureux.")
  if (partie.capOk) {
    const c = note('cap')[0]
    if (!c) d.push('Si le Capitaine tombe, il désigne son successeur.')
    else if (keys.includes(c))
      d.push(nomDe(c) + ' était Capitaine : touche le prénom de son successeur ci-dessus.')
  }
  const md = note('model')[0]
  if (md && enJeu('enfant') > 0 && !a('enfant') && !partie.used.enfantloup) {
    if (keys.includes(md))
      d.push(
        nomDe(md) +
          " était le modèle de l'Enfant Sauvage, qui devient loup dès la nuit prochaine. Je le note."
      )
  } else if (enJeu('enfant') > 0 && !a('enfant') && !partie.used.enfantloup)
    d.push(
      "Si c'était le modèle de l'Enfant Sauvage, il rejoint les loups la nuit prochaine : touche « L'Enfant Sauvage est devenu loup »."
    )
  if (a('chevalier') && !day)
    d.push(
      "S'il a été dévoré, le premier Loup-Garou à sa gauche mourra à la prochaine aube. Je te le rappellerai."
    )
  if (a('ancien') && day && partie.at === 'vote')
    d.push(
      'Le village a tué son Ancien : tous les villageois perdent leurs pouvoirs. Je retire leurs appels.'
    )
  if (a('ancien') && partie.at === 'aube' && !resoudreNuit().noted)
    d.push(
      "L'Ancien survit à la première attaque des loups : ne le coche qu'à la seconde. S'il est mort par la Sorcière, touche « Village maudit » plus bas."
    )
  if (a('servante') && partie.at === 'vote' && dejaServi())
    d.push(
      'La Servante devient ' +
        role[partie.served.split(':')[1]].name +
        ' : elle garde ce rôle et sera appelée à sa place.'
    )
  return d
}

function contenu(id) {
  if (id === 'suite') {
    const q = suite()
    q.d.push(...consequences(partie.pick, partie.from === 'vote'))
    if (capitaineTombe()) texteCapitaine(q.say)
    q.flags = [
      ...(enJeu('enfant') > 0 && partie.round > 0 ? ['enfantloup'] : []),
      ...(partie.used.infect ? ['inflost'] : [])
    ]
    return q
  }
  if (id === 'intro') {
    const d = ['Distribue une carte à chacun. Chaque joueur regarde la sienne sans la montrer.']
    if (present('voleur'))
      d.push('Voleur en jeu : mélange toutes les cartes et laisse-en deux face cachée au centre.')
    if (present('comedien'))
      d.push(
        'Comédien en jeu : pose devant lui trois cartes à pouvoir hors partie, face visible' +
          (reserve().length
            ? ', par exemple ' +
              reserve()
                .slice(0, 5)
                .map(r => r.name)
                .join(', ')
            : '') +
          '.'
      )
    if (present('vv'))
      d.push('Villageois-Villageois : tout le monde peut voir sa carte, son innocence est connue.')
    if (partie.opt.bat) d.push("Distribue les bâtiments. Les joueurs qui n'en ont pas sont vagabonds.")
    if (present('ange'))
      d.push('Ange en jeu : la partie commence par un débat et un vote, avant la première nuit.')
    return {
      t: 'Prologue',
      i: 'house',
      say: [
        'Approchez, approchez. Il existe, au fond des collines, un village que les cartes oublient volontiers : Thiercelieux. On y trouve du bon pain, des gens charmants, et depuis peu, des lits vides au petit matin.',
        "Certains d'entre vous ne sont pas ce qu'ils prétendent. La nuit, ils ont des crocs. Le jour, ils ont des excuses. Regardez votre carte, retenez qui vous êtes, et ne faites confiance à personne. Surtout pas à votre voisin, il a souri."
      ],
      d
    }
  }
  if (id === 'groupes')
    return {
      t: 'Le village divisé',
      i: 'circle-half',
      say: [
        "Une rumeur court : il y aurait deux sortes de gens à Thiercelieux. Quelqu'un, ici, ne supporte pas l'autre moitié du village. Regardez bien de quel côté vous êtes."
      ],
      d: [
        'Sépare les joueurs en deux groupes selon un critère visible : lunettes ou non, cheveux longs ou courts, côté de la table.',
        "Annonce le critère à voix haute. L'Abominable Sectaire gagne si tout l'autre groupe est éliminé et qu'il est encore en vie."
      ]
    }
  if (id === 'nuit')
    return {
      t: partie.round === 1 ? 'Première nuit' : 'Nuit ' + partie.round,
      i: 'moon',
      say: [
        partie.round === 1
          ? TOMBEE[0]
          : TOMBEE[1 + ((partie.round - 2 + partie.seed + (partie.roll.nuit || 0)) % (TOMBEE.length - 1))]
      ],
      d:
        partie.round === 1
          ? [
              'Attends que tous les yeux soient fermés.',
              'Parle toujours face au centre : ta voix ne doit pas trahir la place des joueurs.'
            ]
          : ['Attends que tous les yeux soient fermés. Les éliminés peuvent regarder, en silence.']
    }
  if (id.startsWith('c-')) {
    const c = APPELS.find(c => 'c-' + c.id === id)
    const r = role[c.id]
    const d = [...c.do]
    if (c.id === 'loups') {
      if (pouvoir('petite'))
        d.push(
          'La Petite Fille peut entrouvrir les yeux. Si les loups la surprennent, elle peut mourir à la place de la victime.'
        )
      const ex = []
      if (present('infect') && vivants('infect')) ex.push("l'Infect Père des Loups")
      if (present('gml') && vivants('gml')) ex.push('le Grand Méchant Loup')
      if (present('blanc') && vivants('blanc')) ex.push('le Loup-Garou Blanc')
      if (present('chien') && vivants('chien'))
        ex.push(partie.used.chienloup ? 'le Chien-Loup' : "le Chien-Loup s'il l'a choisi")
      if (present('enfant') && vivants('enfant') && partie.round > 1)
        ex.push(partie.used.enfantloup ? "l'Enfant Sauvage" : "l'Enfant Sauvage si son modèle est mort")
      if (partie.used.infect && !partie.used.inflost) ex.push('le joueur infecté')
      if (present('marion') && vivants('marion') > 0 && partie.used.fils)
        ex.push("le Marionnettiste, s'il a pris la place d'un loup cette nuit")
      if (ex.length) d.push('Se réveillent aussi : ' + ex.join(', ') + '.')
      if (present('ancien') && vivants('ancien') > 0)
        d.push("Si la victime est l'Ancien, il survit à la première attaque.")
      if (partie.round === 1) d.push('Laisse-leur le temps de se reconnaître.')
    }
    if (c.id === 'loups' && note('repl').length)
      d.push(nomEtRole(note('repl')[0]) + ' garde les yeux fermés : le Marionnettiste a pris sa place.')
    if (c.id === 'infect') {
      const v = note('vict')[0]
      if (partie.used.infect && partie.infN !== partie.round)
        d.unshift('Il a déjà utilisé son infection : appelle-le pour brouiller les pistes.')
      else if (v) d.unshift('Victime de cette nuit : ' + nomEtRole(v) + '.')
    }
    if (c.id === 'sorciere') {
      const v = aSauver()
      const h = note('heal')[0]
      if (!resoudreNuit().noted && !partie.used.vie) d.unshift('Montre-lui la victime des loups.')
      const all = ['vict', 'vict2'].map(x => note(x)[0]).filter(Boolean)
      d.unshift(
        `Il lui reste : ${!partie.used.vie || h ? 'la potion de vie' : 'plus de potion de vie'}, ${!partie.used.mort || note('poison')[0] ? 'la potion de mort' : 'plus de potion de mort'}.`
      )
      if (v.length) d.unshift('Montre-lui : ' + enumerer(v.map(nomEtRole)) + '.')
      else if (all.length)
        d.unshift('Ne montre aucune victime. ' + all.map(k => morsure(k, k === note('vict')[0])[1]).join(' '))
    }
    if (c.id === 'renard') {
      const z = flaire()
      if (partie.used.flair && partie.flairN !== partie.round)
        d.unshift('Il a perdu son flair : appelle-le quand même et laisse un silence.')
      else if (z !== null && (partie.marks.sniff || []).length === 3)
        d.splice(
          0,
          9,
          z
            ? 'Il y a au moins un loup : fais un signe positif. Il garde son flair.'
            : 'Aucun loup parmi eux : fais un signe négatif. Il perd son flair, je le note.'
        )
    }
    if (c.id === 'pyromane' && partie.used.feu && !note('brule').length)
      d.unshift('Il a déjà allumé son incendie : appelle-le pour brouiller les pistes.')
    if (c.id === 'marion' && partie.used.fils && !note('repl').length)
      d.unshift("Il a déjà pris la place d'un loup : appelle-le pour brouiller les pistes.")
    if (c.id === 'cupidon' && note('love').length === 2) {
      const [x, y] = note('love')
      d.unshift(
        estLoup(x) !== estLoup(y)
          ? 'Couple de camps opposés : ils gagnent ensemble, seuls contre tous.'
          : 'Couple du même camp : ils gagnent avec lui.'
      )
    }
    if (c.id === 'comedien') {
      const t = (partie.com || []).find(x => x[0] === partie.round)
      if (t) d.unshift('Cette nuit, il joue : ' + role[t[1]].name + '. ' + role[t[1]].power)
    }
    if (c.id === 'salvateur' && partie.marks.prot0 && partie.marks.prot0[0] && nomDe(partie.marks.prot0[0]))
      d.push(
        'La nuit dernière, il protégeait ' +
          nomDe(partie.marks.prot0[0]) +
          " : il doit choisir quelqu'un d'autre."
      )
    if (c.id === 'amoureux' && note('love').length === 2)
      d.unshift('Les Amoureux sont ' + enumerer(note('love').map(nomDe)) + '.')
    if (c.id === 'charmes' && note('charm').length)
      d.unshift(
        'Charmés : ' +
          enumerer(
            note('charm')
              .filter(k => villageVivant().some(f => f[0] === k))
              .map(nomDe)
          ) +
          '.'
      )
    if (c.id === 'voleur' && aUnPrenom('voleur'))
      d.push("S'il change de carte, corrige son prénom dans le menu.")
    if (c.id === 'sorciere' && present('infect')) d.push('Sa potion de vie ne guérit pas une infection.')
    if (
      (partie.round === 1 && auCentre(c.id) > 0 && c.id !== 'voleur') ||
      (partie.round > 1 && r && auCentre(c.id) > 0 && enJeu(c.id) <= 0)
    )
      d.unshift(
        'Cette carte est au centre : personne ne se réveillera. Appelle-la quand même et laisse un silence, pour ne rien révéler.'
      )
    if (c.id === 'pyromane' && !partie.opt.bat)
      d.push("Son pouvoir vise un bâtiment : active l'option Bâtiments pour l'utiliser.")
    return {
      t: c.name || r.name,
      i: c.icon || r.icon,
      say: [variante(c.say, id)],
      end: variante(c.end, id),
      d,
      flags:
        c.id === 'sorciere'
          ? note('vict').length || note('vict2').length || (partie.used.vie && partie.vieN !== partie.round)
            ? null
            : ['vie']
          : c.id === 'infect'
            ? partie.used.infect && partie.infN !== partie.round
              ? null
              : ['infect']
            : c.id === 'pyromane' || c.id === 'marion'
              ? null
              : c.id === 'renard'
                ? partie.used.flair
                  ? ['flair']
                  : null
                : c.flags
    }
  }
  if (id === 'aube' || id === 'vote') {
    const day = id === 'vote'
    const p = rolesDe(partie.pick)
    const n = p.length
    const say = []
    if (!day) say.push(variante(n === 0 ? AUBE_CALME : n === 1 ? AUBE_UN_MORT : AUBE_MORTS, id))
    else {
      say.push(variante(VOTE, id))
      if (n) say.push(variante(CONDAMNE, id))
    }
    coches().forEach((x, k) => {
      if (partie.say && x.nm) say.push(variante(day ? TEXTE_VOTE : TEXTE_MORT, id, k).replace('{n}', x.nm))
      say.push(
        x.r.id === 'idiot' && idiotGracie()
          ? "Mais la carte se retourne, et un grand éclat de rire avec elle : c'est l'Idiot du Village ! On ne pend pas un innocent pareil. Il est gracié, mais plus personne n'écoutera son vote."
          : x.r.id === 'servante' && partie.at === 'vote' && dejaServi()
            ? "Au dernier moment, la Servante Dévouée se lève, prend la carte du condamné et la serre contre elle. Personne ne saura ce qu'il était."
            : x.r.end
      )
    })
    if (capitaineTombe()) texteCapitaine(say)
    const d = []
    if (!day) {
      const g = resoudreNuit()
      if (g.noted) d.push(...g.why, "Rien n'est coché d'avance : la page suggère, c'est toi qui valides.")
      d.push(
        n
          ? partie.say && coches().every(x => x.nm)
            ? 'Les victimes retournent leur carte.'
            : 'Nomme les victimes : elles retournent leur carte.'
          : "Touche une carte si quelqu'un est mort cette nuit. Sinon, ne touche rien."
      )
      if (partie.rust && partie.rust < partie.round)
        d.push(
          chaineActive('rouille')
            ? "L'épée rouillée fera peut-être une victime : je te le demande juste après."
            : 'Épée rouillée : coche aussi le premier loup à gauche du Chevalier.'
        )
      if (present('gitane') && vivants('gitane') > 0 && partie.round > 1)
        d.push('Si la Gitane a choisi une question, pose-la maintenant à un mort, qui répond par oui ou non.')
    } else {
      d.push(
        pouvoir('bouc')
          ? 'Égalité : le Bouc Émissaire est éliminé à la place des autres. Il décide qui pourra voter demain.'
          : partie.capOk && !partie.used.sanscap
            ? "En cas d'égalité, le Capitaine tranche."
            : "En cas d'égalité, revotez entre les ex æquo. Nouvelle égalité : personne n'est éliminé."
      )
      if (pouvoir('corbeau') && partie.round > 0)
        d.push(
          note('crow')[0]
            ? 'Corbeau : deux voix de plus contre ' + nomDe(note('crow')[0]) + '.'
            : "Corbeau : deux voix de plus contre le joueur qu'il a désigné."
        )
      if (pouvoir('idiot') && !partie.used.grace)
        d.push("Si l'Idiot du Village est désigné, touche sa carte : il sera gracié, mais ne votera plus.")
      if (partie.used.grace && enJeu('idiot') > 0)
        d.push("L'Idiot du Village a été gracié : il ne vote plus.")
      if (partie.votR === partie.round && note('vot').length)
        d.push(
          'Le Bouc Émissaire a décidé : seuls votent ' +
            enumerer(
              note('vot')
                .filter(k => villageVivant().some(f => f[0] === k))
                .map(nomDe)
            ) +
            '.'
        )
      if (enJeu('servante') > 0)
        d.push(
          'Avant de révéler la carte : « Servante Dévouée, veux-tu prendre sa place ? » ' +
            (note('love').includes('servante:0')
              ? 'Elle est amoureuse : elle ne peut pas.'
              : 'Si oui, coche le condamné puis touche « La Servante prend sa place ».') +
            (photosCartes.servante ? '' : ' Sa carte : ' + REPERES.servante + '.')
        )
      if (pouvoir('juge') && !partie.used.juge && partie.round > 0)
        d.push(
          "Surveille le Juge Bègue : s'il fait son signe, touche « Second vote utilisé » et je t'affiche un second vote, sans débat."
        )
      if (present('ange') && partie.round === 1)
        d.push("L'Ange n'a plus rien à gagner : il joue maintenant comme un simple villageois.")
    }
    if (day && !n)
      d.unshift("Touche la carte du condamné. Si personne n'est éliminé, lis : « " + PERSONNE[0] + ' »')
    d.push(...consequences(partie.pick, day))
    return {
      t: day
        ? partie.round === 0
          ? 'Vote du premier soir'
          : partie.rev === partie.round && partie.round
            ? 'Le second vote'
            : 'Le vote du village'
        : 'Aube ' + (partie.round === 1 ? 'du premier jour' : 'du jour ' + partie.round),
      i: day ? 'gavel' : 'sun',
      ask: day ? 'Qui le village élimine-t-il ?' : 'Qui est mort cette nuit ?',
      say,
      d,
      pick: 1,
      flags: [
        ...(day &&
        partie.round > 0 &&
        partie.rev !== partie.round &&
        pouvoir('juge') &&
        (!partie.used.juge || partie.jour2 === partie.round)
          ? ['juge']
          : []),
        ...(partie.pick.ancien && !day && !resoudreNuit().noted ? ['maudit'] : []),
        ...(enJeu('enfant') > 0 && partie.round > 0 ? ['enfantloup'] : []),
        ...(partie.used.infect ? ['inflost'] : [])
      ]
    }
  }
  if (id === 'ours')
    return {
      t: "L'ours du Montreur",
      i: 'bell-ringing',
      say: [
        "Le Montreur d'Ours traverse la place avec sa bête. Elle renifle à gauche, elle renifle à droite…"
      ],
      d: [
        "Si l'un de ses deux voisins encore en vie est un Loup-Garou, grogne bien fort : « Grrrrr ! »",
        "Sinon : « L'ours bâille et se gratte l'oreille. »",
        'Les joueurs éliminés ne comptent pas comme voisins.',
        ...(partie.used.infect ? ['Si le Montreur est le joueur infecté, grogne chaque matin.'] : [])
      ]
    }
  if (id === 'event') {
    const e = evenement[partie.evc]
    const p = e ? e[4] : ''
    return {
      t: e && partie.evr === partie.round ? e[1] : 'Les nouvelles du jour',
      i: 'cards',
      say: [
        variante(
          [
            'Oyez, oyez ! Le tambour roule sur la place. Villageois, voici de quoi gâcher votre matinée.',
            "Le tambour roule encore, et personne n'est jamais content de l'entendre. Oyez, voici les nouvelles."
          ],
          id
        ),
        ...(p ? [p] : [])
      ],
      d: [
        ...(e ? [`<b>${EV_DUREE[e[2]]}.</b> ${e[5]}`] : []),
        ...(e && e[0] === 'spiritisme'
          ? [`Une idée de question : « ${QUESTIONS[partie.round % QUESTIONS.length]} »`]
          : []),
        ...(partie.opt.garde
          ? ["Montre d'abord l'événement au Garde Champêtre : il choisit de l'appliquer ou non."]
          : []),
        'Tu as la boîte ? Touche « Choisir » pour prendre la carte que tu as tirée.'
      ]
    }
  }
  if (id === 'capitaine' || id === 'capitaine0')
    return {
      t: "L'élection du Capitaine",
      i: 'crown',
      say: [
        "Un village sans chef, c'est un troupeau, et nous savons tous qui aime les troupeaux. Villageois, il vous faut un Capitaine. Qui se présente, et avec quelles belles promesses ?",
        'À trois, désignez votre élu. Un, deux, trois !',
        ...(partie.say && prenomSeul(note('cap')[0])
          ? [
              nomDe(note('cap')[0]) +
                ', le village te confie sa médaille. Porte-la haut, elle fait une très belle cible.'
            ]
          : [])
      ],
      d: [
        'Chacun peut se présenter. Celui qui reçoit le plus de voix devient Capitaine, et il ne peut pas refuser.',
        'Donne-lui la carte Capitaine en plus de son personnage, qui reste secret.',
        "Sa voix compte double et il tranche les égalités. S'il meurt, il désigne son successeur.",
        'Tu peux aussi attendre quelques tours, le temps que chacun se fasse une opinion : touche « Voter plus tard ».'
      ]
    }
  if (id === 'garde')
    return {
      t: 'Le Garde Champêtre',
      i: 'cards',
      say: [
        "Il faut aussi quelqu'un pour battre le tambour et annoncer les mauvaises nouvelles avec le sourire. Capitaine, choisis ton Garde Champêtre. Évite les sourds."
      ],
      d: [
        'Le Capitaine désigne un autre joueur, qui reçoit la carte devant tout le monde. Il garde aussi son personnage secret.',
        'Le Capitaine peut le remplacer quand il veut.'
      ]
    }
  if (id === 'debat') {
    const d = []
    if (partie.opt.bat) d.push(METIERS)
    return {
      t: partie.round === 0 ? 'Avant la nuit' : 'Le débat',
      i: 'users-three',
      say: [
        partie.round === 0
          ? "Il fait encore jour, et pourtant on murmure déjà. Un inconnu au regard trop doux se promène parmi vous. Faut-il s'en débarrasser tout de suite ? Parlez, tant que le soleil vous protège."
          : variante(DEBAT, id)
      ],
      d,
      clock: 1
    }
  }
}
