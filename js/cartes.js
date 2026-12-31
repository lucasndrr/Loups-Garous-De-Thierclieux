const icone = n =>
  `<svg class="i" viewBox="0 0 256 256" aria-hidden="true"><path d="${ICON[n] || ''}"/></svg>`
const $ = i => document.getElementById(i)
const BOITES = ['Jeu de base', 'Nouvelle Lune', 'Le Village', 'Personnages', 'Jeu en ligne', 'Mes rôles']
// id, nom, boîte, camp (v l s a), icône, nb de cartes, pouvoir, texte de mort
const ROLES = [
  [
    'villageois',
    'Simple Villageois',
    0,
    'v',
    'user',
    0,
    'Aucun pouvoir, sauf sa voix et son flair.',
    "Un simple villageois, honnête, sans histoire. C'est justement ce que tout le monde trouvait louche."
  ],
  [
    'loup',
    'Loup-Garou',
    0,
    'l',
    'paw-print',
    0,
    'Dévore un habitant chaque nuit avec la meute.',
    'Un Loup-Garou ! Voilà pourquoi il reprenait toujours de la viande.'
  ],
  [
    'voyante',
    'Voyante',
    0,
    'v',
    'eye',
    1,
    "Découvre chaque nuit la carte d'un joueur.",
    'La Voyante. Elle voyait tout, sauf ça.'
  ],
  [
    'sorciere',
    'Sorcière',
    0,
    'v',
    'flask',
    1,
    'Une potion de vie, une potion de mort, une fois chacune.',
    "La Sorcière. Son chaudron refroidit, et personne n'ose goûter ce qui reste dedans."
  ],
  [
    'cupidon',
    'Cupidon',
    0,
    'v',
    'heart',
    1,
    'Unit deux Amoureux la première nuit.',
    "Cupidon. Il visait les cœurs, quelqu'un a visé le sien."
  ],
  [
    'chasseur',
    'Chasseur',
    0,
    'v',
    'crosshair',
    1,
    'En mourant, il emporte un joueur avec lui.',
    'Le Chasseur. Et son fusil est encore chaud.'
  ],
  [
    'petite',
    'Petite Fille',
    0,
    'v',
    'keyhole',
    1,
    'Peut espionner les loups, à ses risques et périls.',
    'La Petite Fille. On lui avait pourtant dit de dormir.'
  ],
  [
    'voleur',
    'Voleur',
    0,
    'a',
    'mask-happy',
    1,
    "Échange sa carte au début avec l'une des deux cartes en trop.",
    'Le Voleur. Il avait tout pris, même un mauvais coup.'
  ],
  [
    'salvateur',
    'Salvateur',
    1,
    'v',
    'shield',
    1,
    'Protège un joueur par nuit, jamais le même deux fois de suite.',
    'Le Salvateur. Il protégeait tout le monde, et personne ne le protégeait.'
  ],
  [
    'ancien',
    'Ancien',
    1,
    'v',
    'hourglass',
    1,
    'Résiste à la première attaque des loups.',
    "L'Ancien. Il avait survécu à trois guerres, deux pestes et un mariage."
  ],
  [
    'bouc',
    'Bouc Émissaire',
    1,
    'v',
    'scales',
    1,
    "En cas d'égalité au vote, c'est lui qui paie.",
    "Le Bouc Émissaire. Ce n'était pas sa faute, mais il a l'habitude."
  ],
  [
    'idiot',
    'Idiot du Village',
    1,
    'v',
    'confetti',
    1,
    "Gracié s'il est désigné par le vote, mais il ne vote plus.",
    "L'Idiot du Village. Il riait encore, sans bien savoir pourquoi."
  ],
  [
    'flute',
    'Joueur de Flûte',
    1,
    's',
    'music-notes',
    1,
    'Charme deux joueurs par nuit. Gagne si tous les survivants sont charmés.',
    "Le Joueur de Flûte. La musique s'arrête, et quelques têtes cessent enfin de dodeliner."
  ],
  [
    'corbeau',
    'Corbeau',
    2,
    'v',
    'bird',
    1,
    'Accuse un joueur la nuit : deux voix contre lui au vote.',
    'Le Corbeau. Il avait un mot méchant pour chacun, et une jolie écriture.'
  ],
  [
    'pyromane',
    'Pyromane',
    2,
    'v',
    'flame',
    1,
    'Une fois par partie, incendie un bâtiment.',
    'Le Pyromane. Dans ses poches : trois allumettes et aucun remords.'
  ],
  [
    'blanc',
    'Loup-Garou Blanc',
    2,
    's',
    'moon-stars',
    1,
    'Chasse avec la meute, puis dévore un loup une nuit sur deux. Gagne seul.',
    'Le Loup-Garou Blanc ! Les villageois frissonnent, et les loups encore plus.'
  ],
  [
    'infect',
    'Infect Père des Loups',
    3,
    'l',
    'skull',
    1,
    'Une fois par partie, infecte la victime au lieu de la dévorer.',
    "L'Infect Père des Loups. Même mort, il sent encore."
  ],
  [
    'gml',
    'Grand Méchant Loup',
    3,
    'l',
    'bone',
    1,
    "Dévore une seconde victime tant qu'aucun loup n'est mort.",
    'Le Grand Méchant Loup. Il avait de si grandes dents, et un appétit plus grand encore.'
  ],
  [
    'renard',
    'Renard',
    3,
    'v',
    'footprints',
    1,
    "Flaire trois voisins. S'il n'y sent aucun loup, il perd son flair.",
    'Le Renard. Les poules du village observent une minute de silence. Très courte.'
  ],
  [
    'ours',
    "Montreur d'Ours",
    3,
    'v',
    'bell-ringing',
    1,
    "Son ours grogne à l'aube si un loup est assis à côté de lui.",
    "Le Montreur d'Ours. L'ours cherche un nouvel ami. Des volontaires ?"
  ],
  [
    'soeurs',
    'Deux Sœurs',
    3,
    'v',
    'users',
    2,
    'Deux cartes. Elles se reconnaissent et se font confiance.',
    "L'une des Deux Sœurs. Quelque part à cette table, l'autre serre les dents."
  ],
  [
    'freres',
    'Trois Frères',
    3,
    'v',
    'users-three',
    3,
    'Trois cartes. Ils se reconnaissent et se concertent.',
    "L'un des Trois Frères. La famille ne va pas laisser passer ça."
  ],
  [
    'enfant',
    'Enfant Sauvage',
    3,
    'a',
    'tree',
    1,
    'Choisit un modèle. Si ce modèle meurt, il devient loup.',
    "L'Enfant Sauvage. La forêt l'avait élevé, le village l'a achevé."
  ],
  [
    'chien',
    'Chien-Loup',
    3,
    'a',
    'dog',
    1,
    'Choisit la première nuit : villageois ou Loup-Garou.',
    'Le Chien-Loup. Loyal, oui, mais à qui ?'
  ],
  [
    'servante',
    'Servante Dévouée',
    3,
    'a',
    'broom',
    1,
    "Peut prendre la carte d'un joueur éliminé par le vote.",
    'La Servante Dévouée. Le ménage attendra.'
  ],
  [
    'comedien',
    'Comédien',
    3,
    'v',
    'mask-sad',
    1,
    'Joue trois rôles posés devant lui, un par nuit.',
    'Le Comédien. Sa plus belle mort en scène, et cette fois il ne salue pas.'
  ],
  [
    'juge',
    'Juge Bègue',
    3,
    'v',
    'gavel',
    1,
    'Une fois par partie, un signe secret impose un second vote.',
    "Le Juge Bègue. L'a-l'a-l'affaire est classée."
  ],
  [
    'chevalier',
    "Chevalier à l'Épée Rouillée",
    3,
    'v',
    'sword',
    1,
    "S'il est dévoré, le premier loup à sa gauche meurt la nuit suivante.",
    "Le Chevalier à l'Épée Rouillée. Sa lame n'était pas propre, et l'un des convives l'a sentie passer."
  ],
  [
    'ange',
    'Ange',
    3,
    's',
    'feather',
    1,
    "Gagne s'il est éliminé au premier tour.",
    "L'Ange. Il repart vers le ciel. Reste à savoir s'il sourit."
  ],
  [
    'sectaire',
    'Abominable Sectaire',
    3,
    's',
    'circle-half',
    1,
    "Le village est coupé en deux : il doit éliminer l'autre groupe.",
    "L'Abominable Sectaire. Il voulait diviser le village, il a réussi à l'unir contre lui."
  ],
  [
    'gitane',
    'Gitane',
    3,
    'v',
    'sparkle',
    1,
    'Fait parler les morts avec les cartes Spiritisme.',
    "La Gitane. Désormais, elle pourra poser ses questions directement de l'autre côté."
  ],
  [
    'vv',
    'Villageois-Villageois',
    3,
    'v',
    'house',
    1,
    'Sa carte le prouve aux yeux de tous : il est innocent.',
    'Le Villageois-Villageois. Innocent devant, innocent derrière, mort des deux côtés.'
  ],
  [
    'necro',
    'Nécromancien',
    4,
    'v',
    'skull',
    1,
    'Échange par gestes avec les morts, dès la deuxième nuit.',
    "Le Nécromancien. Il a traversé la rue, et il connaît déjà tout le monde de l'autre côté."
  ],
  [
    'marion',
    'Marionnettiste',
    4,
    'v',
    'mask-happy',
    1,
    "Une fois par partie, prend la place d'un loup pendant une nuit.",
    'Le Marionnettiste. Les fils se relâchent, et quelque chose retombe sans bruit.'
  ]
].map(([id, name, ext, camp, icon, n, power, end]) => ({ id, name, ext, camp, icon, n, power, end }))
const role = Object.fromEntries(ROLES.map(r => [r.id, r]))
const OPTIONS = [
  [
    'events',
    'Cartes Événement',
    1,
    'cards',
    "L'appli tire une carte chaque matin, sauf le premier, et te rappelle son effet au bon moment."
  ],
  [
    'garde',
    'Garde Champêtre',
    3,
    'cards',
    'Nommé par le Capitaine, il découvre les cartes Événement et choisit de les appliquer ou non.'
  ],
  [
    'bat',
    'Bâtiments et métiers',
    2,
    'buildings',
    'Boulanger, Barbier, Châtelain et les autres métiers du village.'
  ]
]
const PARTIES = [
  ['Première partie', { loup: 2, villageois: 3, voyante: 1, sorciere: 1, chasseur: 1 }, { capitaine: 1 }],
  [
    'Classique à 12',
    { loup: 3, villageois: 3, voyante: 1, sorciere: 1, chasseur: 1, cupidon: 1, petite: 1, salvateur: 1 },
    { capitaine: 1 }
  ],
  [
    'Nuit des fauves, 15',
    {
      loup: 1,
      infect: 1,
      gml: 1,
      villageois: 3,
      voyante: 1,
      sorciere: 1,
      chasseur: 1,
      salvateur: 1,
      renard: 1,
      ours: 1,
      enfant: 1,
      chevalier: 1,
      ancien: 1
    },
    { capitaine: 1 }
  ],
  [
    'Grande veillée, 18',
    {
      loup: 2,
      infect: 1,
      blanc: 1,
      villageois: 2,
      voyante: 1,
      sorciere: 1,
      cupidon: 1,
      chasseur: 1,
      flute: 1,
      corbeau: 1,
      soeurs: 2,
      renard: 1,
      chien: 1,
      idiot: 1,
      juge: 1
    },
    { capitaine: 1 }
  ],
  ['Petite table, 6', { loup: 1, villageois: 2, voyante: 1, sorciere: 1, petite: 1 }, { capitaine: 1 }],
  [
    'Les Amoureux, 10',
    { loup: 2, villageois: 3, voyante: 1, sorciere: 1, cupidon: 1, salvateur: 1, chasseur: 1 },
    { capitaine: 1 }
  ],
  [
    'Les liens du sang, 14',
    { loup: 3, villageois: 2, soeurs: 2, freres: 3, voyante: 1, sorciere: 1, chasseur: 1, cupidon: 1 },
    { capitaine: 1 }
  ],
  [
    'Double jeu, 16',
    {
      loup: 3,
      infect: 1,
      villageois: 3,
      voyante: 1,
      sorciere: 1,
      chasseur: 1,
      salvateur: 1,
      enfant: 1,
      chien: 1,
      servante: 1,
      juge: 1,
      idiot: 1
    },
    { capitaine: 1 }
  ],
  [
    'Chacun pour soi, 20',
    {
      loup: 3,
      infect: 1,
      blanc: 1,
      villageois: 4,
      voyante: 1,
      sorciere: 1,
      cupidon: 1,
      chasseur: 1,
      salvateur: 1,
      flute: 1,
      ange: 1,
      ancien: 1,
      corbeau: 1,
      renard: 1,
      bouc: 1
    },
    { capitaine: 1 }
  ]
]
const PARTIES_TEXTE = [
  'Trois rôles à découvrir, rien de compliqué. Idéal pour apprendre.',
  'La composition qui marche toujours : chaque camp a ses chances.',
  'Trois loups différents face à un village bien armé.',
  'Des solitaires, des pouvoirs rares et beaucoup de surprises.',
  'Un seul loup, et tout le monde se connaît trop bien.',
  "Cupidon s'en mêle : un couple peut trahir les deux camps.",
  'Des sœurs et des frères sûrs les uns des autres, face à trois loups.',
  'Des joueurs changent de camp en cours de partie. Méfie-toi de tout le monde.',
  'Loup Blanc, Ange et Joueur de Flûte jouent chacun pour eux.'
]
