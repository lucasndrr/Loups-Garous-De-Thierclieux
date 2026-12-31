const EVENEMENTS = [
  [
    'bourreau',
    'Bourreau',
    'p',
    1,
    "Le village n'a plus le cœur à regarder. Il lui faut quelqu'un pour le faire à sa place.",
    "Élisez un Bourreau. Désormais, lui seul regarde la carte des victimes, et il garde le secret. S'il meurt, il nomme son successeur.",
    ['aube', 'vote']
  ],
  [
    'somnambulisme',
    'Somnambulisme',
    'p',
    1,
    'La Voyante parle en dormant, et les murs de Thiercelieux sont très fins.',
    'Chaque nuit, annonce à voix haute le personnage que la Voyante a découvert, sans dire chez qui.',
    ['c-voyante']
  ],
  [
    'ensevelissement',
    'Ensevelissement',
    'p',
    1,
    'On enterre vite, ces temps-ci. Trop vite pour poser des questions.',
    'On ne révèle plus la carte des victimes des Loups-Garous.',
    ['aube']
  ],
  [
    'bredin',
    'Méchant Bredin',
    'p',
    1,
    "Quelqu'un ici préfère la compagnie des loups. Il a ses raisons, et elles sont mauvaises.",
    "Le premier joueur éliminé choisit un complice qui n'est pas loup. Tu montres les loups à ce complice, qui gagne désormais avec eux.",
    []
  ],
  [
    'toucher',
    'Toucher mortel',
    'p',
    1,
    "Les loups ont perdu leur assurance. Il leur faut maintenant s'approcher pour de bon.",
    "Pour dévorer, un Loup-Garou doit se lever et toucher sa victime. Sinon, personne n'est dévoré cette nuit-là.",
    ['c-loups']
  ],
  [
    'cauchemar',
    'Cauchemar',
    'j',
    1,
    "Vous avez tous fait le même rêve : l'un de vous y portait des crocs.",
    'À la place du vote : en partant de la gauche du dernier éliminé, chacun accuse un joueur, sans débat. Le plus accusé est éliminé.',
    ['vote']
  ],
  [
    'pile',
    'Pile ou face',
    'j',
    1,
    "Le doute s'installe jusque sous la potence. Laissons faire la chance.",
    'Après le vote, lance une pièce : elle décide si le condamné est éliminé ou épargné.',
    ['vote']
  ],
  [
    'spiritisme',
    'Spiritisme',
    'j',
    5,
    "Les bougies vacillent. Quelqu'un, de l'autre côté, a des choses à raconter.",
    "Le joueur à gauche du dernier éliminé devient Spirite : il pose une question au premier mort de la partie, qui répond seulement par oui ou par non. Si la Gitane joue, c'est elle qui choisit le Spirite.",
    ['debat']
  ],
  [
    'chatiment',
    'Châtiment',
    'j',
    1,
    "Le dernier mort n'a pas dit son dernier mot.",
    'Le dernier éliminé désigne un joueur. Ce joueur est éliminé, sauf si deux autres se portent garants de lui.',
    ['debat']
  ],
  [
    'fous',
    'Jour des fous',
    'j',
    1,
    "Aujourd'hui, plus personne n'est tout à fait soi-même.",
    "Pour la journée, certains personnages échangent leurs pouvoirs, et les Amoureux votent l'un contre l'autre. Le détail est sur la carte de ta boîte.",
    ['vote']
  ],
  [
    'chasse',
    'Qui va à la chasse',
    'j',
    1,
    "Les hommes sont partis à la chasse. Ils disent qu'ils rentreront avant l'aube.",
    "Jusqu'à l'aube, les hommes ne débattent pas, ne votent pas, et ne peuvent être ni éliminés ni dévorés.",
    ['debat', 'vote', 'c-loups']
  ],
  [
    'philippe',
    'Saint Philippe',
    'j',
    1,
    "C'est jour de fête, et le village s'est trouvé un nouveau héros.",
    "Élisez un chef : il remplace le Capitaine actuel. L'élection s'affiche juste après.",
    []
  ],
  [
    'miraculee',
    'Miraculée',
    'j',
    1,
    'On allait refermer le cercueil quand il a éternué.',
    'La dernière victime des loups revient en jeu, mais comme Simple Villageois. Ramène-la dans « Les vivants ».',
    []
  ],
  [
    'cueillette',
    'Cueillette sylvestre',
    'j',
    1,
    'Les femmes sont parties cueillir des simples. On ne discute pas avec les simples.',
    "Jusqu'à l'aube, les femmes ne débattent pas et ne votent pas. La Sorcière retrouve une potion.",
    ['debat', 'vote']
  ],
  [
    'moissons',
    'Fin des moissons',
    'j',
    1,
    'Les granges sont pleines, les bras sont lourds. Pour une fois, rien à signaler.',
    'Aucun effet, sauf si tu joues une variante.',
    []
  ],
  [
    'dimanche',
    'Radieux dimanche',
    'j',
    1,
    "Il fait beau. C'est suspect, mais il fait beau.",
    'Aucun effet, sauf si tu joues une variante.',
    []
  ],
  [
    'lundi',
    'Sombre lundi',
    'j',
    1,
    "C'est lundi. Le village estime que c'est déjà bien assez.",
    'Aucun effet, sauf si tu joues une variante.',
    []
  ],
  [
    'nimoi',
    'Ni moi ni loup',
    'j',
    1,
    "Deux mots portent malheur aujourd'hui. Vous les connaissez, alors taisez-les.",
    'Celui qui dit « moi » ou « loup » perd son vote pour la journée.',
    ['debat', 'vote']
  ],
  [
    'deluge',
    'Déluge',
    'j',
    1,
    "L'eau monte. Deux abris, et pas assez de place pour choisir ses voisins.",
    "Pas de vote aujourd'hui. Sépare les joueurs en deux abris : cette nuit, les loups ne chassent que dans le leur, donc il peut y avoir deux victimes. Il faut au moins six joueurs.",
    ['vote', 'c-loups']
  ],
  [
    'repas',
    'Repas des anciens',
    'j',
    1,
    "Les anciens sont à table jusqu'au coucher du soleil. Ils ont pris du dessert.",
    "La moitié la plus âgée ne débat pas, ne vote pas, et ne peut pas être éliminée jusqu'au coucher du soleil.",
    ['debat', 'vote']
  ],
  [
    'bal',
    'Bal du samedi soir',
    'j',
    1,
    "La jeunesse danse, et l'orchestre joue assez fort pour couvrir les hurlements.",
    "Jusqu'à l'aube, la moitié la plus jeune ne débat pas, ne vote pas, et ne peut être ni éliminée ni dévorée.",
    ['debat', 'vote', 'c-loups']
  ],
  [
    'eclipse',
    'Éclipse',
    'j',
    1,
    "Le soleil s'est caché. Chacun parle dans le noir, et l'ombre répond.",
    'Le débat se fait sans se regarder. Celui qui se retourne perd son vote.',
    ['debat']
  ],
  [
    'mefiance',
    'Grande méfiance',
    'j',
    1,
    "Combien d'amis vous reste-t-il ? C'est le moment de compter.",
    'À la place du vote : à ton signal, chacun montre en même temps deux amis. Ceux que personne ne montre sont éliminés.',
    ['vote']
  ],
  [
    'pacte',
    'Pacte avec le Diable',
    'j',
    1,
    'Au pied du gibet, un inconnu très poli propose un arrangement.',
    'Le condamné peut échapper à la mort. Mais si son camp perd la partie, il ne joue pas la suivante.',
    ['vote']
  ],
  [
    'influences',
    'Influences',
    'j',
    1,
    "Aujourd'hui, on vote l'un après l'autre, et chacun regarde le voisin.",
    'Le vote se fait à tour de rôle, vers la gauche. Le dernier éliminé choisit qui commence.',
    ['vote']
  ],
  [
    'enthousiasme',
    'Enthousiasme',
    'd',
    1,
    "Le village prend goût à la justice. C'est rarement bon signe.",
    'Si le prochain éliminé par le village est un Loup-Garou, le village vote une seconde fois, sans débat.',
    ['vote']
  ],
  [
    'mecontentement',
    'Mécontentement',
    'd',
    1,
    'Le village veut un coupable. Un vrai, cette fois.',
    "Si le prochain éliminé par le village n'est pas un Loup-Garou, le village revote aussitôt, sans débat.",
    ['vote']
  ],
  [
    'nuitfous',
    'Nuit des fous',
    'd',
    1,
    'Ce soir, la lune se lèvera du mauvais côté.',
    'La nuit prochaine, les loups jouent les voyants : ils découvrent une carte. La Voyante, la Sorcière et le Chasseur se réveillent ensemble et éliminent un joueur.',
    ['c-loups']
  ],
  [
    'flamme',
    'Retour de flamme',
    'd',
    1,
    'Qui sème la peur récolte parfois autre chose.',
    'Cette nuit, si les loups choisissent un Simple Villageois, il devient Loup-Garou au lieu de mourir. Sinon, la victime survit et le premier loup à sa gauche est éliminé.',
    ['c-loups']
  ],
  [
    'petiot',
    'Le petiot',
    'd',
    1,
    "On envoie le plus jeune du village chercher de l'aide. Il court vite, c'est déjà ça.",
    "Le joueur le moins habitué au jeu s'absente : ni débat ni vote aujourd'hui. À son retour, sa voix compte triple.",
    ['debat', 'vote']
  ],
  [
    'spectre',
    'Le spectre',
    'd',
    1,
    "Quelque chose marche avec les loups, et ce n'est pas un loup. Pas encore.",
    'La prochaine victime des loups devient Loup-Garou. Elle désigne un ancien loup, qui est éliminé à sa place.',
    ['c-loups']
  ]
]
const evenement = Object.fromEntries(EVENEMENTS.map(e => [e[0], e]))
const EV_DUREE = { j: 'Ce jour', d: 'À venir', p: 'Toute la partie' }
const QUESTIONS = [
  'Un loup est-il assis à côté de moi ?',
  "Reste-t-il plus d'un loup ?",
  'Notre Capitaine est-il digne de confiance ?',
  'Les Amoureux sont-ils encore en vie ?',
  "Le village s'est-il trompé au dernier vote ?"
]
function tirerEvenement() {
  if (!Array.isArray(partie.evd) || !partie.evd.length) {
    partie.evd = EVENEMENTS.flatMap(e => Array(e[3]).fill(e[0]))
    for (let i = partie.evd.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[partie.evd[i], partie.evd[j]] = [partie.evd[j], partie.evd[i]]
    }
  } else partie.evd = [...partie.evd]
  partie.evc = partie.evd.pop()
  partie.evr = partie.round
}

const rappelsEvenement = () =>
  [
    ...new Set([
      ...(partie.evp || []),
      ...((partie.evr === partie.round && evenement[partie.evc]?.[2] === 'j') ||
      (partie.evr === partie.round - 1 && partie.evc && partie.at.startsWith('c-')) ||
      (partie.evr && partie.evc && evenement[partie.evc]?.[2] === 'd' && partie.round - partie.evr < 2)
        ? [partie.evc]
        : [])
    ])
  ]
    .filter(k => evenement[k] && evenement[k][6].includes(partie.at))
    .map(k => `<b>${evenement[k][1]}.</b> ${evenement[k][5]}`)
const choisirEvenement = () =>
  ouvrir(
    'Choisir un événement',
    `<p>Touche la carte que tu as tirée de ta boîte.</p><section class="gr"><div>${EVENEMENTS.map(e => `<button data-evc="${e[0]}">${icone('cards')}<span>${e[1]}</span><small>${EV_DUREE[e[2]]}</small></button>`).join('')}</div></section>`
  )
$('dc').addEventListener('click', e => {
  const k = e.target.closest('[data-evc]')?.dataset.evc
  if (!k || !evenement[k]) return
  partie.evc = k
  partie.evr = partie.round
  sauver()
  $('dlg').close()
  jouer()
})
