function formulaireRole(msg) {
  ouvrir(
    'Créer un rôle',
    `<p>Pour une carte qui n'est dans aucune boîte, ou un rôle inventé.</p>${msg ? `<p role="status"><b>${msg}</b></p>` : ''}<form class="f" id="rf"><label>Nom<input id="rn" maxlength="40" autocomplete="off"></label><label>Camp<select id="rc"><option value="v">Village</option><option value="l">Loups-Garous</option><option value="s">Solitaire</option><option value="a">Ambigu</option></select></label><label>Réveil<select id="rw">${Object.entries(
      QUAND
    )
      .map(([k, t]) => `<option value="${k}"${k === '*' ? ' selected' : ''}>${t}</option>`)
      .join(
        ''
      )}</select></label><label>Appelé juste après<select id="ra"><option value="">Au tout début de la nuit</option>${APPELS.map(c => `<option value="${c.id}"${c.id === 'voyante' ? ' selected' : ''}>${c.name || role[c.id].name}</option>`).join('')}</select></label><label>Son pouvoir<textarea id="rt" rows="3" maxlength="300"></textarea></label><button class="go">Ajouter ce rôle</button></form>${partie.custom.length ? `<h3 style="font-size:24px">Mes rôles</h3>${partie.custom.map(c => `<div class="ros"><span>${role[c.id].name}</span><button data-dr="${c.id}">Supprimer</button></div>`).join('')}` : ''}`
  )
}

const CAMPS = { v: 'Village', l: 'Loups-Garous', s: 'Solitaire', a: 'Ambigu' }
function infoCarte(id) {
  feuille = () => infoCarte(id)
  const bl = partie.view === 'setup' && !present(id) ? blocage(id) : null
  const r = role[id]
  const c = APPELS.find(c => c.id === id) || (id === 'loup' ? { when: '*' } : 0)
  const w = c
    ? {
        1: 'La première nuit',
        '*': 'Chaque nuit',
        pair: 'Une nuit sur deux',
        impair: 'Une nuit sur deux',
        2: 'Dès la deuxième nuit',
        3: 'Les trois premières nuits'
      }[c.when]
    : 'Jamais la nuit'
  ouvrir(
    r.name,
    `<div class="card-i"><span class="big">${image(id)}</span><div><p class="pw">${r.power}</p><p><b>Camp</b> <i class="pc ${r.camp}"></i>${CAMPS[r.camp]}</p><p><b>Réveil</b> ${w}</p></div></div>${fiche(id)}${bl ? `<div class="bloc ${bl.k}">${icone(bl.k === 'non' ? 'b-prohibit' : bl.k === 'avec' ? 'b-link-simple' : 'b-warning')}<span><b>${bl.k === 'non' ? "Impossible pour l'instant" : bl.k === 'avec' ? bl.t : 'Bon à savoir'}</b>${bl.l}</span>${bl.act ? `<button data-menu="bl-${bl.act[1]}" data-id="${id}">${bl.act[0]}</button>` : ''}</div>` : ''}${REPERES[id] && !photosCartes[id] ? `<p>Sur ta vraie carte : ${REPERES[id]}.</p>` : ''}${messagePhotos ? `<p role="status"><b>${messagePhotos}</b></p>` : ''}${r.n && partie.view === 'setup' && !(bl && bl.k === 'non') ? `<button data-menu="tog" data-id="${id}" class="${present(id) ? '' : 'go'}">${present(id) ? 'Enlever de la partie' : 'Ajouter à la partie'}</button>` : ''}<div class="ph one"><label>${photosCartes[id] ? 'Changer la photo' : 'Ajouter ma photo'}<input type="file" accept="image/*" id="ph-${id}" data-ph="${id}" aria-label="Photo : ${r.name}"></label>${photosCartes[id] ? `<button data-del="${id}">Retirer</button>` : ''}</div>`
  )
  messagePhotos = ''
}

const liste = l =>
  `<section class="gr li"><div>${l.map(([a, b, c]) => `<p><b>${a}</b>${c ? `<small>${c}</small>` : ''}<span>${b}</span></p>`).join('')}</div></section>`
// texte, puis liens avec les autres cartes
const FICHES = {
  villageois: [
    "Il ne se réveille jamais. Il débat, il soupçonne, il vote. C'est aussi la carte que les autres remplacent quand la table est complète.",
    [
      ['voleur', 'Avec le Voleur, deux cartes de plus sont mélangées : souvent deux Simples Villageois.'],
      ['vv', "Sa version prouvée : la carte montre à tous qu'elle est innocente."]
    ]
  ],
  loup: [
    'Chaque nuit, les loups se réveillent ensemble et désignent une victime en silence. Le jour, ils se font passer pour des villageois.',
    [
      ['salvateur', "S'il protège la victime, elle survit."],
      ['sorciere', "Sa potion de vie peut annuler l'attaque."],
      ['petite', 'Elle peut les espionner pendant leur appel.'],
      ['ancien', 'Il survit à leur première attaque.'],
      ['chevalier', "S'ils le dévorent, un loup meurt au matin suivant."],
      ['blanc', 'Il chasse avec eux, mais il les dévore aussi.']
    ]
  ],
  voyante: [
    "Chaque nuit, elle désigne un joueur et tu lui montres sa carte en silence. À elle d'aider le village sans se faire repérer.",
    [
      ['infect', "Un joueur infecté garde sa carte : elle ne voit pas qu'il est devenu loup."],
      ['chien', "Elle voit la carte du Chien-Loup, mais pas le camp qu'il a choisi."],
      ['enfant', "Même chose pour l'Enfant Sauvage devenu loup."],
      ['ancien', "Si le village élimine l'Ancien, elle perd son pouvoir."],
      ['events', 'Avec Somnambulisme, tu annonces chaque nuit le rôle découvert.']
    ]
  ],
  sorciere: [
    "Appelée après les loups, elle voit leur victime. Une potion sauve, l'autre élimine. Chacune sert une seule fois, et elle peut utiliser les deux la même nuit.",
    [
      ['loup', 'La potion de vie annule leur attaque.'],
      ['ancien', "Si elle l'empoisonne, le village perd tous ses pouvoirs."],
      ['infect', 'La potion de vie ne guérit pas une infection.'],
      ['chasseur', 'Même empoisonné, il tire avant de partir.']
    ]
  ],
  cupidon: [
    "La première nuit, il unit deux joueurs, lui compris s'il veut. Si l'un des deux meurt, l'autre meurt de chagrin.",
    [
      ['loup', 'Un loup et un villageois amoureux gagnent ensemble, seuls contre tous.'],
      ['chasseur', "S'il tire sur un Amoureux, l'autre meurt aussi."],
      ['servante', 'Amoureuse, elle ne peut pas prendre une autre carte.']
    ]
  ],
  chasseur: [
    'Quand il meurt, de nuit comme de jour, il désigne aussitôt un joueur qui part avec lui.',
    [
      ['cupidon', "S'il touche un Amoureux, l'autre meurt de chagrin."],
      ['ancien', "S'il tire sur l'Ancien, le village perd ses pouvoirs."],
      ['sorciere', 'Empoisonné, il tire quand même.']
    ]
  ],
  petite: [
    "Pendant l'appel des loups, elle peut entrouvrir les yeux. Si elle se fait prendre, elle est perdue.",
    [
      ['loup', "C'est leur appel qu'elle espionne."],
      ['salvateur', 'Sa protection ne fonctionne pas sur elle.']
    ]
  ],
  voleur: [
    'Deux cartes de plus sont mélangées et restent au centre. La première nuit, il les regarde et peut en échanger une contre la sienne.',
    [
      [
        'loup',
        'Si les deux cartes sont des loups, il doit en prendre une. Prévois au moins deux loups dans la partie.'
      ],
      ['villageois', 'Pour les deux cartes en plus, ajoute des Simples Villageois.'],
      ['comedien', "Le Voleur choisit d'abord, puis tu poses les trois cartes du Comédien."]
    ]
  ],
  salvateur: [
    'Chaque nuit, il protège un joueur contre les loups, lui compris. Jamais le même deux nuits de suite.',
    [
      ['loup', 'La victime protégée survit.'],
      ['petite', "Il ne peut pas l'aider."],
      ['infect', "Sa protection n'arrête pas l'infection."],
      ['sorciere', "Il n'arrête pas la potion de mort."]
    ]
  ],
  ancien: [
    "Il survit à la première attaque des loups. Mais si le vote, le Chasseur, la Sorcière ou le Barbier l'élimine, tous les pouvoirs du village disparaissent.",
    [
      ['loup', 'Il leur faut deux nuits pour le dévorer.'],
      ['sorciere', 'Empoisonné, il emporte les pouvoirs du village.'],
      ['chasseur', "Même effet s'il est touché par son tir."],
      ['infect', "Il résiste aussi à l'infection la première fois."]
    ]
  ],
  bouc: [
    "Si le vote se termine à égalité, c'est lui qui est éliminé. Il décide alors qui aura le droit de voter le lendemain.",
    [
      ['capitaine', "Avec lui, c'est le Bouc Émissaire qui paie l'égalité, et non le Capitaine qui tranche."],
      ['ancien', "Si le village perd ses pouvoirs, il n'est plus sacrifié d'office."]
    ]
  ],
  idiot: [
    'Si le vote le désigne, il montre sa carte : il est gracié et reste en jeu, mais il ne vote plus.',
    [
      ['capitaine', "S'il était Capitaine, le titre est perdu pour toute la partie."],
      ['ancien', "Si l'Ancien a été éliminé par le village, l'Idiot n'est plus protégé."],
      ['loup', 'La nuit, rien ne le protège.']
    ]
  ],
  flute: [
    'Chaque nuit, il charme deux joueurs. Il gagne seul dès que tous les autres survivants sont charmés.',
    [
      ['infect', 'Infecté, il devient simple loup et perd son but.'],
      ['salvateur', "Être protégé n'empêche pas d'être charmé."],
      ['loup', 'Chaque mort le rapproche de la victoire.']
    ]
  ],
  corbeau: [
    'Chaque nuit, il peut désigner un joueur, qui commencera le vote du lendemain avec deux voix contre lui.',
    [
      ['capitaine', "Deux voix d'avance peuvent forcer une égalité qu'il devra trancher."],
      ['bouc', 'Une égalité provoquée peut lui coûter la vie.']
    ]
  ],
  pyromane: [
    "Une fois par partie, il incendie un bâtiment. Celui qui l'habitait devient vagabond.",
    [
      ['bat', "Il a besoin des Bâtiments : sans eux, il n'a aucun pouvoir."],
      ['loup', "S'il brûle la maison de leur victime, elle survit et le premier loup à sa droite meurt."]
    ]
  ],
  blanc: [
    "Il chasse avec la meute, puis se réveille seul une nuit sur deux et peut dévorer un loup. Il gagne s'il est le dernier en vie.",
    [
      ['loup', 'Ses compagnons sont aussi ses proies.'],
      ['infect', 'Une infection lui donne un loup de plus à éliminer.']
    ]
  ],
  infect: [
    'Une fois par partie, il transforme la victime des loups en loup au lieu de la dévorer. Elle garde ses pouvoirs et rejoint la meute en secret.',
    [
      ['salvateur', "Sa protection n'arrête pas l'infection."],
      ['ancien', "L'Ancien résiste la première fois."],
      ['sorciere', "Sa potion de vie ne guérit pas l'infecté."],
      ['flute', 'Infecté, le Joueur de Flûte devient simple loup.'],
      ['voyante', "Elle continue à voir l'ancienne carte."]
    ]
  ],
  gml: [
    "Il chasse avec la meute, puis dévore seul une seconde victime. Son appel disparaît dès qu'un loup, l'Enfant Sauvage ou le Chien-Loup est éliminé, même resté villageois.",
    [
      ['loup', 'Tant que la meute est au complet, il y a deux victimes par nuit.'],
      ['salvateur', 'Il peut aussi protéger la seconde victime.'],
      ['sorciere', "Sa potion de vie ne sauve qu'une des deux."]
    ]
  ],
  renard: [
    "Il désigne trois voisins. S'il y a au moins un loup parmi eux, tu lui fais signe et il garde son flair. Sinon il le perd.",
    [
      ['loup', "Trois innocents d'un coup, c'est aussi une bonne information."],
      ['ancien', "Si le village élimine l'Ancien, il perd son flair."]
    ]
  ],
  ours: [
    "Chaque matin, si l'un de ses voisins encore en vie est un loup, tu grognes. Tout le monde l'entend.",
    [
      ['infect', "S'il est lui-même infecté, tu grognes chaque matin."],
      ['loup', 'Une mort change ses voisins : le grognement peut changer aussi.']
    ]
  ],
  soeurs: [
    "Deux cartes, donc deux joueurs. Elles se reconnaissent la première nuit et savent qu'elles peuvent se faire confiance.",
    [
      ['cupidon', "Si l'une est amoureuse, le chagrin ne touche pas l'autre sœur."],
      ['infect', "Une sœur infectée continue à se réveiller avec l'autre."]
    ]
  ],
  freres: [
    'Trois cartes, donc trois joueurs. Ils se reconnaissent la première nuit : un bloc solide pour le village.',
    [
      ['loup', "Trois alliés sûrs, c'est beaucoup : ajoute un loup si la table est petite."],
      ['infect', 'Un frère infecté peut trahir les deux autres.']
    ]
  ],
  enfant: [
    'La première nuit, il choisit un modèle. Tant que ce modèle vit, il est villageois. Si le modèle meurt, il devient loup.',
    [
      ['loup', 'Devenu loup, il se réveille avec eux dès la nuit suivante.'],
      ['voyante', "Elle voit toujours l'Enfant Sauvage, jamais son camp."]
    ]
  ],
  chien: [
    "La première nuit, il choisit son camp : villageois ou loup. Personne d'autre que toi ne le sait.",
    [
      ['loup', "S'il les choisit, il se réveille avec eux toutes les nuits."],
      ['voyante', 'Elle voit sa carte, pas son choix.']
    ]
  ],
  servante: [
    "Une seule fois, avant qu'on révèle la carte du joueur éliminé par le vote, elle peut prendre cette carte et continuer avec ce rôle, comme au premier jour.",
    [
      ['flute', "Si elle était charmée, elle ne l'est plus."],
      ['infect', 'Si elle était infectée, elle le reste.'],
      ['capitaine', 'Si elle était Capitaine, elle perd le titre.'],
      ['cupidon', 'Amoureuse, elle ne peut pas le faire.'],
      ['voyante', 'En prenant un rôle à pouvoir, elle sera appelée à sa place.'],
      ['loup', 'Elle peut même devenir loup.']
    ]
  ],
  comedien: [
    'Avant la partie, tu poses devant lui trois cartes à pouvoir. Chaque nuit, il peut en jouer une, puis tu la retires. Jamais une carte de loup.',
    [
      ['voleur', "Le Voleur choisit d'abord, puis tu poses les trois cartes."],
      ['ancien', "Si l'Ancien est éliminé par le village, il perd son pouvoir."]
    ]
  ],
  juge: [
    "La première nuit, il te montre un signe secret. S'il le refait pendant un vote, un second vote a lieu aussitôt, sans débat.",
    [
      ['bouc', "Un second vote, c'est une seconde occasion d'égalité."],
      ['idiot', 'Gracié au premier vote, il ne participe pas au second.']
    ]
  ],
  chevalier: [
    "S'il est dévoré, son épée rouillée infecte la meute : le premier loup à sa gauche meurt au matin suivant.",
    [
      ['loup', 'Le dévorer coûte un loup.'],
      ['gml', "L'effet joue aussi si c'est lui qui le dévore."]
    ]
  ],
  ange: [
    "Il gagne seul s'il est éliminé au tout début : au premier vote ou pendant la première nuit. Ensuite, il devient simple villageois.",
    [
      ['loup', "S'ils le dévorent la première nuit, ils lui offrent la victoire."],
      ['capitaine', 'La partie commence par un débat et un vote, avant la première nuit.']
    ]
  ],
  sectaire: [
    "Le village est coupé en deux groupes par un critère visible. Il gagne si tout l'autre groupe est éliminé et qu'il est encore en vie.",
    [
      ['infect', 'Infecté, il devient simple loup et perd son but.'],
      ['loup', "Il profite de leurs victimes, tant qu'elles sont dans l'autre groupe."],
      ['villageois', 'Choisis un critère clair pour tous : lunettes, âge, moitié de table.']
    ]
  ],
  gitane: [
    'La nuit, elle peut choisir une carte Spiritisme et désigner qui posera la question à un mort, au matin.',
    [
      ['events', 'Les cartes Spiritisme viennent des cartes Événement de Nouvelle Lune.'],
      ['necro', 'Deux façons différentes de faire parler les morts.']
    ]
  ],
  vv: [
    "Sa carte montre un villageois des deux côtés : tout le monde sait qu'il est innocent.",
    [
      ['capitaine', 'Innocent prouvé, il fait un Capitaine idéal.'],
      ['loup', "C'est une cible évidente : pense à le protéger."],
      ['salvateur', 'Le protéger une nuit sur deux gêne beaucoup les loups.']
    ]
  ],
  necro: [
    'Dès la deuxième nuit, il échange par gestes avec les joueurs éliminés, sans un bruit.',
    [
      ['loup', 'Leurs victimes peuvent encore donner des indices.'],
      ['gitane', 'Avec elle, les morts parlent aussi le jour.']
    ]
  ],
  marion: [
    "Une fois par partie, il prend la place d'un loup pendant une nuit : il se réveille avec la meute et vote avec elle.",
    [['loup', "L'un d'eux, tiré au hasard, garde les yeux fermés cette nuit-là."]]
  ],
  capitaine: [
    "Élu par le village, il a une voix double et tranche les égalités. S'il meurt, il désigne son successeur.",
    [
      ['bouc', "À égalité, le Bouc Émissaire paie avant qu'il ait à trancher."],
      ['garde', "C'est lui qui nomme le Garde Champêtre."]
    ]
  ],
  events: [
    "Chaque matin sauf le premier, un événement change la journée. L'appli tire la carte et te rappelle son effet.",
    [
      ['garde', "Il découvre la carte en premier et choisit de l'appliquer ou non."],
      ['gitane', 'Elle utilise les cartes Spiritisme.']
    ]
  ],
  garde: [
    'Le Capitaine lui remet le tambour. Il découvre les cartes Événement et choisit de les appliquer ou non, en gardant son personnage secret.',
    [
      ['events', 'Sans elles, il ne sert à rien : elles sont ajoutées avec lui.'],
      ['capitaine', 'Il le nomme et peut le remplacer.']
    ]
  ],
  bat: [
    'Chaque joueur reçoit un métier et un bâtiment, en plus de son personnage.',
    [
      ['pyromane', "Il a besoin d'eux pour son incendie."],
      ['loup', 'Le Tavernier ne peut pas être dévoré.']
    ]
  ]
}
let historiqueFiches = []
function fiche(id) {
  const f = FICHES[id]
  if (!f) return ''
  const la = k => k === 'capitaine' || !!(role[k] ? present(k) : partie.opt[k])
  const N = k => (role[k] || AUTRES[k]).name
  const l = f[1].filter(([k]) => carte(k)).sort((a, b) => la(b[0]) - la(a[0]))
  return `<p class="fd">${f[0]}</p>${l.length ? `<section class="gr lien"><h3>Ses liens</h3><div>${l.map(([k, t]) => `<button data-lien="${k}" data-de="${id}"><i>${image(k)}</i><span><b>${N(k)}${la(k) ? '<em>dans la partie</em>' : ''}</b>${t}</span>${icone('b-caret-right')}</button>`).join('')}</div></section>` : ''}`
}

const versFiche = k =>
  role[k]
    ? infoCarte(k)
    : OPTIONS.some(o => o[0] === k)
      ? infoOption(k)
      : ouvrir(
          'Capitaine',
          `<div class="card-i"><span class="big">${image('capitaine')}</span><div><p class="pw">Sa voix compte double.</p></div></div>${fiche('capitaine')}`
        )
$('dc').addEventListener('click', e => {
  const b = e.target.closest('[data-lien]')
  if (!b) return
  historiqueFiches.push(b.dataset.de)
  versFiche(b.dataset.lien)
  retourFiche()
})
function retourFiche() {
  if (!historiqueFiches.length) return
  const k = historiqueFiches[historiqueFiches.length - 1]
  const b = document.createElement('button')
  b.className = 'rtf'
  b.innerHTML = icone('b-caret-left') + (role[k] || AUTRES[k]).name
  b.onclick = () => {
    historiqueFiches.pop()
    versFiche(k)
    retourFiche()
  }
  $('dc').prepend(b)
}

function infoOption(k) {
  const o = OPTIONS.find(o => o[0] === k)
  ouvrir(
    o[1],
    `${vue(k) ? `<div class="card-i"><span class="big"><img src="${vue(k)}" alt=""></span><p class="pw">${o[4]}</p></div>` : `<p class="pw">${o[4]}</p>`}<button data-menu="opt" data-id="${k}" class="${partie.opt[k] ? '' : 'go'}">${partie.opt[k] ? 'Enlever de la partie' : 'Ajouter à la partie'}</button>${fiche(k)}${
      k === 'bat'
        ? liste(
            METIERS.split('. ')
              .map(x => x.replace(/\.$/, '').split(' : '))
              .map(([a, b]) => [a, b[0].toUpperCase() + b.slice(1) + '.'])
          )
        : ''
    }${k === 'events' ? liste(EVENEMENTS.map(e => [e[1] + (e[3] > 1 ? ' × ' + e[3] : ''), e[5], EV_DUREE[e[2]]])) : ''}`
  )
}

const groupe = (t, l) =>
  `<section class="gr">${t ? `<h3>${t}</h3>` : ''}<div>${l.map(([m, i, n, v, k]) => `<button data-menu="${m}"${k ? ` class="${k}"` : ''}${v === 0 || v === 1 ? ` role="switch" aria-checked="${!!v}"` : ''}>${icone(i)}<span>${n}</span>${v === 0 || v === 1 ? '<i class="tg"></i>' : v ? `<small>${v}</small>` : k ? '' : icone('b-caret-right')}</button>`).join('')}</div></section>`
const tailleTexte = () =>
  `<section class="gr"><div><span class="lg">${icone('b-text-aa')}<span>Taille du texte</span><span class="step"><button data-menu="s-" aria-label="Texte plus petit">−</button><b>${partie.big + 1}</b><button data-menu="s+" aria-label="Texte plus grand">+</button></span></span></div></section>`
const menuOptions = () =>
  ouvrir(
    'Options',
    groupe('Cartes', [
      [
        'photos',
        'cards',
        'Mes cartes',
        Object.keys(photosCartes).length ? Object.keys(photosCartes).length + ' images' : 'À charger'
      ],
      ['role', 'user', 'Créer un rôle'],
      ['clear', 'broom', derniereCompo && !nbChoisies() ? 'Remettre la sélection' : 'Vider la sélection']
    ]) +
      groupe('Partie', [
        ['script', 'b-book-open-text', 'Lire tout le script'],
        ['fxg', 'flame', 'Voir les animations'],
        ['anim', 'sparkle', 'Animations pendant la partie', partie.anim ? 1 : 0]
      ]) +
      tailleTexte()
  )
const menuPartie = () =>
  ouvrir(
    'Partie',
    groupe('', [
      ['seq', 'moon', 'Déroulé'],
      ['book', 'b-notebook', 'Carnet du meneur'],
      ['names', 'user', 'Prénoms'],
      ['home', 'cards', 'Changer les cartes']
    ]) +
      groupe('Réglages', [
        ['anim', 'sparkle', 'Animations', partie.anim ? 1 : 0],
        ['chain', 'crosshair', 'Morts en chaîne'],
        ['fxg', 'flame', 'Voir les animations'],
        ['photos', 'eye', 'Mes cartes']
      ]) +
      tailleTexte() +
      groupe('', [['end', 'b-flag', 'Terminer la partie', '', 'fi']])
  )
function actionMenu(m, b) {
  const again = () => {
    sauver()
    if (partie.view === 'play') {
      jouer(1)
      menuPartie()
    } else {
      composition()
      menuOptions()
    }
  }
  if (m.startsWith('f-')) return corriger(m)
  if (m === 'photos') {
    messagePhotos = ''
    return photos()
  }
  if (m === 'bk') return sauvegarde()
  if (m === 'names') return feuillePrenoms()
  if (m === 'book') return carnet()
  if (m === 'fxg') return galerie()
  if (m === 'chain') return feuilleChaine()
  if (m.startsWith('off-')) {
    const k = m.slice(4)
    partie.off = { ...partie.off, [k]: partie.off[k] ? 0 : 1 }
    sauver()
    jouer(1)
    return feuilleChaine()
  }
  if (m === 'say') {
    partie.say = partie.say ? 0 : 1
    sauver()
    jouer(1)
    return feuillePrenoms()
  }
  if (m === 'role') return formulaireRole()
  if (m === 'script') return texteComplet()
  if (m === 'seq') return deroule()
  if (m === 'end') return menuFin()
  if (m === 'anim') {
    partie.anim = partie.anim ? 0 : 1
    return again()
  }
  if (m === 's-' || m === 's+') {
    partie.big = Math.max(0, Math.min(3, partie.big + (m === 's+' ? 1 : -1)))
    appliquerTaille()
    return again()
  }
  if (m === 'opt') {
    const k = b.dataset.id
    if (partie.opt[k]) retire(k)
    else ajoute(k)
    refait()
    return infoOption(k)
  }
  if (m === 'tog') {
    const id = b.dataset.id
    if (present(id)) retire(id)
    else ajoute(id)
    refait()
    return infoCarte(id)
  }
  if (m.startsWith('bl-')) {
    agir(m.slice(3))
    return infoCarte(b.dataset.id)
  }
  $('dlg').close()
  if (m === 'quit') {
    arreterChrono()
    silence()
    arreterFx()
    Object.assign(partie, {
      view: 'setup',
      evd: [],
      evc: '',
      evr: 0,
      evp: [],
      hist: [],
      win: null,
      round: 0,
      at: 'intro',
      dead: {},
      used: {},
      pick: {},
      pickNone: 0,
      rust: 0,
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
      who: {}
    })
    afficher()
  } else if (m === 'clear') {
    if (derniereCompo && !nbChoisies()) {
      partie.cast = derniereCompo.c
      partie.opt = derniereCompo.o
      derniereCompo = null
    } else {
      derniereCompo = { c: { ...partie.cast }, o: { ...partie.opt } }
      partie.cast = {}
      partie.opt = {}
    }
    derniereAjoutee = ''
    partie.hist = []
    composition()
    sauver()
  } else if (m === 'begin') allerPrenoms()
  else if (m === 'resume') {
    partie.view = 'play'
    afficher()
  } else if (m === 'home') {
    arreterChrono()
    silence()
    partie.view = 'setup'
    afficher()
  }
}

function carnet() {
  const al = k => villageVivant().some(f => f[0] === k)
  const ls = m => (partie.marks[m] || []).map(k => nomEtRole(k) + (al(k) ? '' : ', mort'))
  const row = (t, x) => (x ? `<div class="ros"><span><b>${t}</b><small>${x}</small></span></div>` : '')
  const u = partie.used
  const it = (id, t, x) => (present(id) ? row(t, x) : '')
  ouvrir(
    'Carnet du meneur',
    `<div class="seq carnet">${[
      row('Capitaine', ls('cap').join('') || (partie.capOk ? 'Élu, mais pas noté.' : 'Pas encore élu.')),
      it('cupidon', 'Amoureux', enumerer(ls('love')) || 'Pas notés.'),
      it(
        'sorciere',
        'Sorcière',
        `Potion de vie ${u.vie ? 'utilisée' : 'disponible'}, potion de mort ${u.mort ? 'utilisée' : 'disponible'}.`
      ),
      it(
        'ancien',
        'Ancien',
        (u.anc
          ? 'A déjà survécu une fois : la prochaine attaque est mortelle.'
          : 'Peut encore survivre à une attaque.') +
          (u.maudit ? ' Village maudit : les pouvoirs sont perdus.' : '')
      ),
      it(
        'infect',
        'Infect Père des Loups',
        u.infect
          ? 'Infection utilisée' + (ls('inf').length ? ' sur ' + enumerer(ls('inf')) : '') + '.'
          : 'Infection disponible.'
      ),
      it(
        'gml',
        'Grand Méchant Loup',
        loupMort() ? 'Ne mange plus deux fois : un loup est mort.' : 'Dévore une seconde victime.'
      ),
      it(
        'enfant',
        'Enfant Sauvage',
        (ls('model').length ? 'Modèle : ' + enumerer(ls('model')) + '. ' : 'Modèle pas noté. ') +
          (u.enfantloup ? 'Il est devenu loup.' : '')
      ),
      it('chien', 'Chien-Loup', u.chienloup ? 'A choisi les loups.' : 'Du côté du village.'),
      it(
        'voyante',
        'Voyante',
        ls('seen').length ? 'A vu ' + enumerer(ls('seen')) + '.' : 'Aucune vision notée.'
      ),
      it('renard', 'Renard', u.flair ? 'A perdu son flair.' : 'Flair intact.'),
      it(
        'salvateur',
        'Salvateur',
        ls('prot').length
          ? 'Protège ' + enumerer(ls('prot')) + '.'
          : ls('prot0').length
            ? 'La nuit dernière : ' + enumerer(ls('prot0')) + '.'
            : 'Aucune protection notée.'
      ),
      it(
        'corbeau',
        'Corbeau',
        ls('crow').length ? 'Deux voix contre ' + enumerer(ls('crow')) + '.' : 'Personne accusé.'
      ),
      it(
        'flute',
        'Joueur de Flûte',
        infecte('flute')
          ? 'Infecté : simple loup.'
          : ls('charm').length
            ? 'Charmés : ' + enumerer(ls('charm')) + '.'
            : 'Aucun charmé.'
      ),
      it('pyromane', 'Pyromane', u.feu ? 'Incendie utilisé.' : 'Incendie disponible.'),
      it('marion', 'Marionnettiste', u.fils ? 'A déjà remplacé un loup.' : 'Peut encore remplacer un loup.'),
      it('juge', 'Juge Bègue', u.juge ? 'Second vote utilisé.' : 'Second vote disponible.'),
      it('idiot', 'Idiot du Village', u.grace ? 'Gracié, il ne vote plus.' : 'Pas encore désigné.'),
      it(
        'comedien',
        'Comédien',
        (partie.com || []).length
          ? 'Rôles joués : ' + enumerer(partie.com.map(x => role[x[1]].name)) + '.'
          : 'Aucun rôle joué.'
      ),
      it(
        'ange',
        'Ange',
        partie.round > 1 ||
          (partie.round === 1 && !partie.at.startsWith('c-') && partie.at !== 'nuit' && partie.at !== 'aube')
          ? 'Le premier tour est passé : simple villageois.'
          : "Gagne s'il meurt au premier vote ou la première nuit."
      ),
      it(
        'sectaire',
        'Abominable Sectaire',
        ls('grp').length ? 'Son groupe : ' + enumerer(ls('grp')) + '.' : 'Groupe pas noté.'
      ),
      ...Object.entries(partie.notes || {})
        .filter(x => x[1])
        .map(([q, x]) =>
          row(
            'Note, ' + ((APPELS.find(c => c.id === q) || {}).name || (role[q] || {}).name || q),
            propre(x, 120)
          )
        )
    ].join('')}</div>`
  )
}

const feuilleChaine = () =>
  ouvrir(
    'Morts en chaîne',
    '<p>Le site te propose ces morts au bon moment. Coupe celles que tu préfères gérer toi-même.</p>' +
      Object.entries(CHAINE)
        .map(
          ([k, [t, x]]) =>
            `<button class="sw" data-menu="off-${k}" role="switch" aria-checked="${chaineActive(k)}"><span>${t}<small>${x}</small></span><i></i></button>`
        )
        .join('')
  )
const appliquerTaille = () =>
  document.documentElement.style.setProperty('--fs', [1, 1.15, 1.32, 1.5][partie.big] || 1)
$('dc').addEventListener('submit', e => {
  e.preventDefault()
  const name = propre($('rn').value, 40)
  if (!name) return $('rn').focus()
  const id = 'x' + Date.now()
  partie.custom.push({
    id,
    name,
    camp: $('rc').value,
    when: $('rw').value,
    after: $('ra').value,
    text: propre($('rt').value, 300)
  })
  partie.cast[id] = 1
  reconstruire()
  composition()
  sauver()
  formulaireRole(name + ' est ajouté à la partie.')
})
const REPERES = {
  servante: 'un sablier avec un visage en haut et un autre en bas, fond rose',
  necro: 'un carré moitié jour, moitié nuit, avec une main vivante et une main de squelette',
  marion: 'une main qui tient une marionnette de loup, fond orange',
  loup: 'un loup noir enroulé sur lui-même, tête beige, fond rouge',
  villageois: "des silhouettes en cercle autour d'une spirale, fond beige",
  voyante: 'un grand œil dans un disque jaune, fond violet',
  sorciere: 'deux femmes tête-bêche et deux pots, fond orange',
  cupidon: 'un ange blond avec un arc et des flèches en cœur, fond bleu',
  chasseur: "une cible au centre d'un œil, entre deux fusils",
  petite: "une fille à moitié cachée, à côté d'une ombre bleue",
  voleur: 'un masque noir entre deux mains bleu-vert et des cartes',
  salvateur: 'deux mains levées aux motifs colorés, fond jaune',
  ancien: "un visage barbu dans un tronc d'arbre, fond vert",
  bouc: 'un personnage double, pointé du doigt de tous les côtés, fond rouge',
  idiot: 'une tête coupée en deux, rose et rouge, fond jaune',
  flute: "un flûtiste entouré d'une ronde de silhouettes, fond rose",
  corbeau: 'une tête de corbeau noire au bec jaune',
  gitane: 'une femme de profil qui souffle vers la lune, fond bleu',
  blanc: 'un loup blanc enroulé, tête noire, fond rouge',
  renard: 'un renard roux roulé en boule',
  ours: 'une patte noire barrée par une chaîne, fond rouge',
  juge: 'un juge à perruque grise avec deux marteaux',
  enfant: 'une silhouette aux longs cheveux noirs, fond rouge',
  soeurs: 'deux femmes tête-bêche, fond jaune',
  freres: 'trois hommes en cercle, fond jaune',
  comedien: 'trois visages accolés, fond violet',
  chien: 'un animal moitié loup, moitié chien, fond rouge et vert',
  sectaire: 'un long visage gris entre deux groupes de silhouettes',
  ange: 'deux grandes ailes blanches, fond bleu nuit',
  chevalier: 'un vieux guerrier barbu et son épée ébréchée, fond orange',
  vv: "des silhouettes en cercle autour d'une spirale, des deux côtés de la carte"
}
function cartesEtape() {
  const a = partie.at
  let l = []
  if (a.startsWith('c-')) {
    const c = APPELS.find(c => 'c-' + c.id === a)
    l = c.id === 'loups' ? [...LOUPS, 'petite'].filter(w => vivants(w) > 0) : [c.role || c.id]
  } else if (a === 'ours' || a === 'garde') l = [a]
  else if (a === 'capitaine0' || a === 'capitaine') l = ['capitaine']
  else if (ETAPES_MORT.includes(a))
    l = [...Object.keys(partie.pick), ...(capitaineTombe() ? ['capitaine'] : [])]
  const appel = a.startsWith('c-')
  l = l.filter(i => carte(i) && (vue(i) || (appel && vue('dos'))))
  return l.length
    ? `<div class="pics ${l.length > 1 ? 'many' : ''}" style="--n:${l.length}">${l.map((i, k) => `<span class="flip" style="--k:${k}"><span class="tr">${vue('dos') ? `<img class="vs" src="${vue('dos')}" alt="">` : '<i class="bk dos"></i>'}${vue(i) ? `<img src="${vue(i)}" alt="Ta carte : ${carte(i).name}">` : `<i class="ft" aria-hidden="true">${icone(carte(i).icon)}</i>`}</span></span>`).join('')}</div>`
    : ''
}
