const POUVOIRS = {
  vie: 'Potion de vie utilisée',
  mort: 'Potion de mort utilisée',
  infect: 'Infection utilisée',
  flair: 'Flair perdu',
  feu: 'Incendie utilisé',
  fils: 'Place du loup déjà prise',
  juge: 'Second vote utilisé',
  maudit: 'Village maudit : pouvoirs perdus',
  chienloup: 'Le Chien-Loup a choisi les loups',
  enfantloup: "L'Enfant Sauvage est devenu loup",
  inflost: 'Le joueur infecté est mort',
  anc: "L'Ancien a déjà survécu une fois",
  grace: "L'Idiot a été gracié"
}
const POUVOIR_DE = {
  vie: 'sorciere',
  mort: 'sorciere',
  infect: 'infect',
  inflost: 'infect',
  anc: 'ancien',
  grace: 'idiot',
  flair: 'renard',
  feu: 'pyromane',
  fils: 'marion',
  juge: 'juge',
  maudit: 'ancien',
  chienloup: 'chien',
  enfantloup: 'enfant'
}
// when : 1 = première nuit, * = toutes, pair / impair
const APPELS = [
  {
    id: 'voleur',
    when: '1',
    say: [
      "Une ombre se glisse entre les maisons, les poches grandes ouvertes. Voleur, réveille-toi. Deux destins traînent sur la table : l'un d'eux te va peut-être mieux que le tien."
    ],
    do: [
      'Montre-lui les deux cartes restées au centre.',
      'Il peut en échanger une contre la sienne. Si les deux sont des Loups-Garous, il doit en prendre une.',
      'Touche ci-dessous les deux cartes qui restent au centre après son choix : elles ne compteront pas parmi les vivants.'
    ],
    end: ['Voleur, remets tout en place, efface tes traces et rendors-toi.']
  },
  {
    id: 'cupidon',
    when: '1',
    say: [
      "Un battement d'ailes au-dessus des toits. Cupidon, réveille-toi. Tends ton arc et choisis deux cœurs. Le bon goût n'est pas obligatoire."
    ],
    do: [
      'Cupidon désigne deux joueurs. Il peut se choisir lui-même.',
      'Fais le tour de la table et touche discrètement les deux Amoureux.'
    ],
    end: ["Les flèches sont parties, il n'y a pas de remboursement. Cupidon, rendors-toi."]
  },
  {
    id: 'amoureux',
    role: 'cupidon',
    icon: 'heart',
    name: 'Les Amoureux',
    when: '1',
    say: [
      "Vous que j'ai touchés à l'épaule, réveillez-vous. Regardez-vous bien. Désormais, si l'un meurt, l'autre meurt de chagrin."
    ],
    do: [
      'Les deux Amoureux se reconnaissent, sans montrer leur carte.',
      "S'ils sont de camps opposés, ils gagnent ensemble, seuls contre tous."
    ],
    end: ['Gardez ce secret, et gardez surtout vos mains sur la table. Amoureux, rendormez-vous.']
  },
  {
    id: 'enfant',
    when: '1',
    say: [
      'À la lisière du bois, deux yeux brillent dans les fougères. Enfant Sauvage, réveille-toi. Qui, dans ce village, voudrais-tu avoir pour modèle ?'
    ],
    do: [
      'Il désigne un joueur : note son nom.',
      "Si ce modèle meurt, l'Enfant Sauvage se réveille avec les loups dès la nuit suivante."
    ],
    end: ['Tu feras tout pour lui ressembler. Enfant Sauvage, retourne dans ta tanière et rendors-toi.']
  },
  {
    id: 'chien',
    when: '1',
    flags: ['chienloup'],
    say: [
      "Un collier d'un côté, la lune de l'autre. Chien-Loup, réveille-toi. Ce soir, tu choisis : le coin du feu ou l'appel de la forêt ?"
    ],
    do: [
      'Pouce vers le haut : il reste villageois. Pouce vers le bas : il devient Loup-Garou.',
      "S'il choisit les loups, il se réveille avec eux toutes les nuits."
    ],
    end: ["Ton choix est fait, et nul ne l'apprendra de ma bouche. Chien-Loup, rendors-toi."]
  },
  {
    id: 'soeurs',
    when: 'impair',
    say: [
      "Une lampe s'allume dans la chambre du haut. Les Deux Sœurs, réveillez-vous et retrouvez le seul visage auquel vous pouvez vous fier.",
      'Deux bougies, deux murmures. Les Deux Sœurs, réveillez-vous. Qui soupçonnez-vous ?'
    ],
    do: [
      'Elles se reconnaissent la première nuit, puis se concertent en silence.',
      'Je les appelle une nuit sur deux. Le meneur peut changer ce rythme.'
    ],
    end: ['Assez de messes basses. Les Deux Sœurs, soufflez la bougie et rendormez-vous.']
  },
  {
    id: 'freres',
    when: 'impair',
    say: [
      "Trois ronflements s'arrêtent d'un coup. Les Trois Frères, réveillez-vous et comptez-vous. Normalement, ça fait trois.",
      "La porte de la grange grince. Les Trois Frères, réveillez-vous et mettez-vous d'accord, pour une fois."
    ],
    do: [
      'Ils se reconnaissent la première nuit, puis se concertent en silence.',
      'Je les appelle une nuit sur deux.'
    ],
    end: ['Plus un bruit, vous allez réveiller le bétail. Les Trois Frères, rendormez-vous.']
  },
  {
    id: 'juge',
    when: '1',
    say: [
      'Un coup de marteau résonne dans la mairie vide. Juge Bègue, réveille-toi. M-m-montre-moi le signe qui fera trembler le tribunal.'
    ],
    do: [
      "Il te montre un signe discret, qu'il pourra refaire une fois pendant un vote.",
      'Ce jour-là, tu annonces un second vote, sans débat.'
    ],
    end: ['La s-s-séance est levée. Juge Bègue, rendors-toi.']
  },
  {
    id: 'comedien',
    when: '3',
    say: [
      'Trois coups sur le plancher, le rideau frémit. Comédien, réveille-toi. Quel rôle vas-tu jouer cette nuit ?',
      "Le public dort, mais la scène t'appelle. Comédien, réveille-toi et choisis ton prochain costume."
    ],
    do: [
      'Avant la partie, pose trois cartes à pouvoir devant lui, face visible.',
      "Il en désigne une et utilise son pouvoir jusqu'à la nuit suivante. Retire ensuite cette carte. Il peut aussi passer."
    ],
    end: ['Bravo, quel talent. Garde tes applaudissements pour demain. Comédien, rendors-toi.']
  },
  {
    id: 'gitane',
    when: '*',
    say: [
      'Les cartes se retournent toutes seules sur le tapis. Gitane, réveille-toi. Les morts ont-ils quelque chose à nous dire ?',
      "La table bouge, et ce n'est pas un pied bancal. Gitane, réveille-toi. Veux-tu interroger l'au-delà ?",
      "Un souffle froid éteint l'encens. Gitane, réveille-toi. Avec qui veux-tu parler cette nuit ?"
    ],
    do: [
      'Montre-lui les cartes Spiritisme de Nouvelle Lune. Elle peut en choisir une et désigner qui posera la question.',
      'La question sera posée à un mort au matin.'
    ],
    end: ['Les esprits ont pris note. Gitane, range tes cartes et rendors-toi.']
  },
  {
    id: 'necro',
    when: '2',
    say: [
      "La terre du cimetière se soulève un peu. Nécromancien, réveille-toi. Tes amis d'en dessous ont des choses à te montrer.",
      'Une main froide frappe trois coups sous le plancher. Nécromancien, réveille-toi. Qui veux-tu écouter cette nuit ?'
    ],
    do: [
      'Les joueurs éliminés lui répondent par gestes, sans un bruit.',
      "Laisse-leur environ trente secondes. Si personne n'est encore mort, appelle-le quand même."
    ],
    end: ['Les morts se recouchent, et toi aussi. Nécromancien, rendors-toi.']
  },
  {
    id: 'voyante',
    when: '*',
    say: [
      'Une lueur danse au fond de la boule de cristal. Voyante, réveille-toi. De qui veux-tu percer le secret cette nuit ?',
      'Le marc de café forme une silhouette. Voyante, réveille-toi. Sur qui ton troisième œil va-t-il se poser ?',
      'Les étoiles sont bavardes ce soir. Voyante, réveille-toi. Quel masque veux-tu soulever ?'
    ],
    do: ['Elle désigne un joueur : montre-lui sa carte en silence.'],
    end: [
      "Voilà qui devrait t'empêcher de dormir, et pourtant il le faut. Voyante, rendors-toi.",
      'Garde ta vision et ton sang-froid. Voyante, rendors-toi.'
    ]
  },
  {
    id: 'salvateur',
    when: '*',
    say: [
      'Des pas lourds font le tour des maisons. Salvateur, réveille-toi. Devant quelle porte vas-tu monter la garde ?',
      'Le bouclier est fêlé, mais le cœur tient bon. Salvateur, réveille-toi. Qui protèges-tu cette nuit ?'
    ],
    do: [
      'Il désigne un joueur, qui ne peut pas être dévoré cette nuit. Il peut se choisir.',
      'Jamais le même deux nuits de suite.',
      "Sa protection n'arrête pas l'infection, et n'aide pas la Petite Fille."
    ],
    end: ["Tiens bon jusqu'à l'aube. Salvateur, rendors-toi, mais d'un œil seulement. Non, des deux."]
  },
  {
    id: 'marion',
    when: '*',
    flags: ['fils'],
    say: [
      "Des fils se tendent dans l'obscurité. Marionnettiste, réveille-toi. Veux-tu tirer les ficelles de la meute cette nuit ?",
      "Une petite silhouette de bois s'incline toute seule. Marionnettiste, réveille-toi. Le spectacle est-il pour ce soir ?"
    ],
    do: [
      "S'il accepte, choisis un loup au hasard et touche-lui l'épaule : ce loup garde les yeux fermés cette nuit.",
      'Le Marionnettiste se réveillera avec la meute et votera avec elle.',
      'Une fois par partie. Appelle-le quand même ensuite.'
    ],
    end: ['Range tes fils et ne fais pas grincer le bois. Marionnettiste, rendors-toi.']
  },
  {
    id: 'loups',
    role: 'meute',
    icon: 'paw-print',
    name: 'Les Loups-Garous',
    when: '*',
    say: [
      'Un hurlement déchire la nuit. Puis un autre, beaucoup plus près. Loups-Garous, réveillez-vous, reconnaissez-vous, et choisissez votre dîner.',
      'Les griffes raclent le pavé, les chiens se sont tus. Loups-Garous, réveillez-vous. Qui sent bon, cette nuit ?',
      'La lune a faim, et vous aussi. Loups-Garous, réveillez-vous. Qui ne verra pas le soleil se lever ?',
      "Quelqu'un a oublié de fermer ses volets. Loups-Garous, réveillez-vous et passez à table."
    ],
    do: ["Les loups désignent une seule victime, en silence et d'un commun accord."],
    end: [
      "Essuyez vos babines et cachez vos griffes. Les Loups-Garous s'endorment.",
      "Le repas est choisi, la note sera pour le village. Les Loups-Garous s'endorment."
    ]
  },
  {
    id: 'boulanger',
    icon: 'bread',
    name: 'Le Boulanger',
    when: '*',
    say: [
      "Ça sent déjà le pain chaud. Boulanger, c'est l'heure de ta fournée. Garde les yeux sur ton four, enfin, si tu peux."
    ],
    do: [
      "Le Boulanger ouvre les yeux dès la fin de la phrase « les Loups-Garous s'endorment ». Laisse-lui un bref instant."
    ],
    end: ['La pâte repose, et toi aussi. Boulanger, rendors-toi.']
  },
  {
    id: 'blanc',
    when: 'pair',
    say: [
      "Une silhouette pâle traverse la brume, à l'écart de la meute. Loup-Garou Blanc, réveille-toi. Un de tes frères aurait-il meilleur goût qu'un villageois ?",
      "La neige a des crocs. Loup-Garou Blanc, réveille-toi. La meute n'est-elle pas un peu trop nombreuse ?"
    ],
    do: ["Une nuit sur deux, il peut éliminer un Loup-Garou. Il peut aussi s'abstenir."],
    end: ["Personne ne t'a vu, pas même les tiens. Loup-Garou Blanc, rendors-toi."]
  },
  {
    id: 'infect',
    when: '*',
    flags: ['infect'],
    say: [
      "Une haleine fétide rampe sous les portes. Infect Père des Loups, veux-tu faire de cette victime l'un de tes enfants ?",
      "Le plus vieux des loups n'a pas fini sa nuit. Infect Père des Loups, la morsure ou le festin ?"
    ],
    do: [
      "S'il lève la main, la victime survit et devient secrètement Loup-Garou. Touche-la discrètement à l'épaule.",
      'Elle garde ses pouvoirs et se réveillera aussi avec la meute. Un Joueur de Flûte ou un Sectaire infecté devient simple loup.',
      "L'Ancien ne peut pas être infecté à la première morsure.",
      'Une seule fois par partie. Appelle-le quand même ensuite, pour brouiller les pistes.'
    ],
    end: ["Que la famille s'agrandisse ou non, rendors-toi, Infect Père des Loups."]
  },
  {
    id: 'gml',
    when: '*',
    say: [
      'Un estomac gronde si fort que les vitres tremblent. Grand Méchant Loup, réveille-toi. Un petit dessert ?',
      "Une seule victime ? C'était l'entrée. Grand Méchant Loup, réveille-toi et ressers-toi."
    ],
    do: [
      "Il désigne une seconde victime, qui n'est pas un Loup-Garou.",
      "Son appel disparaît dès qu'un loup, l'Enfant Sauvage ou le Chien-Loup est éliminé."
    ],
    end: ['Desserre ta ceinture et digère en silence. Grand Méchant Loup, rendors-toi.']
  },
  {
    id: 'pyromane',
    when: '*',
    flags: ['feu'],
    say: [
      'Une allumette craque dans le noir. Pyromane, réveille-toi. Le village te semble-t-il un peu frais ?',
      'Ça sent la paille sèche. Pyromane, réveille-toi. On fait un feu de joie ?'
    ],
    do: [
      'Une fois par partie, il désigne un bâtiment à incendier. Son occupant devient vagabond.',
      "Si c'est la maison de la victime des loups, elle survit, et le premier loup à sa droite meurt."
    ],
    end: ["Cache ces allumettes et prends l'air innocent. Pyromane, rendors-toi."]
  },
  {
    id: 'sorciere',
    when: '*',
    flags: ['vie', 'mort'],
    say: [
      "Le chaudron bouillonne, et quelque chose dedans cligne de l'œil. Sorcière, réveille-toi. Voici la victime de cette nuit. Veux-tu la sauver ? Veux-tu en empoisonner une autre ?",
      'Une odeur de soufre et de menthe. Sorcière, réveille-toi. Regarde qui est tombé. La fiole claire, la fiole noire, ou rien du tout ?',
      'Le chat noir miaule trois fois. Sorcière, réveille-toi. Voici la victime. Vas-tu rendre une vie, en prendre une, ou laisser faire ?'
    ],
    do: [
      'Pouce vers le haut : vie. Pouce vers le bas : mort, et elle désigne la cible.',
      'Chaque potion sert une fois. Pose les deux questions même si elles sont vides.'
    ],
    end: ['Rebouche tes fioles et ne mélange pas les étiquettes. Sorcière, rendors-toi.']
  },
  {
    id: 'renard',
    when: '*',
    flags: ['flair'],
    say: [
      'Une truffe humide se lève au-dessus du fossé. Renard, réveille-toi. Quel groupe de trois voisins veux-tu renifler ?',
      'Le vent apporte une odeur de fauve. Renard, réveille-toi. Veux-tu suivre la piste ?'
    ],
    do: [
      "Il désigne trois voisins. S'il y a au moins un loup, fais un signe positif : il garde son flair.",
      "S'il n'y en a aucun, fais un signe négatif : il perd son pouvoir. Il peut aussi passer."
    ],
    end: ['Laisse les poules tranquilles en rentrant. Renard, rendors-toi.']
  },
  {
    id: 'flute',
    when: '*',
    say: [
      'Une mélodie se faufile sous les portes. Joueur de Flûte, réveille-toi. Quelles sont les deux âmes que tu envoûtes cette nuit ?',
      'Trois notes, et les pieds bougent tout seuls. Joueur de Flûte, réveille-toi. Qui va danser pour toi ?'
    ],
    do: [
      'Il désigne deux joueurs qui ne sont pas encore charmés.',
      'Touche leur tête discrètement.',
      'Il gagne dès que tous les autres survivants sont charmés.'
    ],
    end: ['Range ta flûte, le refrain tourne déjà dans leurs têtes. Joueur de Flûte, rendors-toi.']
  },
  {
    id: 'charmes',
    role: 'flute',
    icon: 'music-notes',
    name: 'Les Charmés',
    when: '*',
    say: [
      "Vous que la musique a pris, réveillez-vous. Regardez vos compagnons d'envoûtement. Impossible de s'arrêter de fredonner, n'est-ce pas ?",
      "Charmés d'hier et de cette nuit, réveillez-vous, et comptez combien vous êtes à battre la mesure."
    ],
    do: ['Tous les joueurs charmés se reconnaissent. Ils gardent leur camp et leurs pouvoirs.'],
    end: ["La musique s'éloigne. Les Charmés, rendormez-vous."]
  },
  {
    id: 'corbeau',
    when: '*',
    say: [
      'Une plume grince sur du papier. Corbeau, réveille-toi. Contre qui vas-tu cracher ton encre cette nuit ?',
      'Une enveloppe sans signature attend son destinataire. Corbeau, réveille-toi. Qui dénonces-tu ?'
    ],
    do: ['Il peut désigner un joueur, qui partira avec deux voix contre lui au prochain vote.'],
    end: ['Cachette ta lettre et lave tes doigts. Corbeau, rendors-toi.']
  }
]
// ordre du livret Le Pacte, p. 24
const ORDRE = [
  'voleur',
  'comedien',
  'cupidon',
  'necro',
  'voyante',
  'renard',
  'amoureux',
  'juge',
  'soeurs',
  'freres',
  'enfant',
  'chien',
  'corbeau',
  'pyromane',
  'salvateur',
  'marion',
  'loups',
  'boulanger',
  'blanc',
  'infect',
  'gml',
  'sorciere',
  'gitane',
  'flute',
  'charmes'
]
APPELS.sort((a, b) => ORDRE.indexOf(a.id) - ORDRE.indexOf(b.id))
const TOMBEE = [
  "Le soleil glisse derrière les collines de Thiercelieux. On rentre les poules, on tire les verrous, on souffle les bougies. Villageois, fermez les yeux. Le village s'endort.",
  "La nuit retombe, plus lourde qu'hier. On a compté les chaises vides, puis on a cessé de compter. Fermez les yeux. Le village s'endort.",
  "Le clocher sonne, et personne ne veut être le dernier dehors. Chacun jure de rester éveillé, chacun ment. Fermez les yeux. Le village s'endort.",
  "La lune se lève, ronde comme une assiette bien servie. Vérifiez vos volets et dites bonsoir à vos voisins, au cas où. Fermez les yeux. Le village s'endort.",
  "Le vent rabat la fumée sur les toits, et les chiens refusent de sortir. Serrez vos couvertures et fermez les yeux. Le village s'endort."
]
const AUBE_CALME = [
  "Le coq chante, une porte s'ouvre, puis toutes les autres. On se compte une fois, deux fois. Tout le monde est là ! Les loups ont dû avoir une indigestion. Réveillez-vous, Thiercelieux.",
  "L'aube se lève sur des volets intacts. Pas une goutte de sang, pas même une poule en moins. Villageois, réveillez-vous, et profitez-en : ça ne durera pas."
]
const AUBE_UN_MORT = [
  "Le soleil se lève, le coq chante, puis s'étrangle. Villageois, réveillez-vous. Tous, sauf une personne. Sa porte pend sur un seul gond, et les traces mènent droit vers le bois.",
  "Un cri près du puits, des sabots qui courent. Villageois, réveillez-vous. Quelqu'un manque à l'appel, et le lait de son petit-déjeuner est encore tiède.",
  "La brume se lève et laisse sur la place ce qu'elle cachait. Villageois, réveillez-vous. Nous étions un de plus hier soir."
]
const AUBE_MORTS = [
  'Le tocsin sonne avant le coq. Villageois, réveillez-vous, ceux qui le peuvent. Cette nuit, la mort a frappé à plusieurs portes, et on lui a ouvert.',
  "On a manqué de draps blancs ce matin. Villageois, réveillez-vous. La nuit a eu plus d'appétit que d'habitude."
]
const DEBAT = [
  'La place se remplit, les langues se délient. Qui a entendu du bruit ? Qui a la mine trop reposée ? Villageois, la parole est à vous.',
  "Les regards se croisent et s'évitent. Quelqu'un ici a de la terre sous les ongles. Parlez, accusez, défendez-vous.",
  "On a sorti les bancs, les fourches et les vieilles rancunes. Que chacun dise ce qu'il sait, et surtout ce qu'il invente.",
  "Hier encore, vous partagiez le même pain. Aujourd'hui, l'un de vous partage un secret avec la lune. Le débat est ouvert."
]
const VOTE = [
  'Le silence tombe sur la place. Réfléchissez bien, la corde ne fait pas marche arrière. À trois, pointez du doigt votre suspect. Un, deux, trois !',
  "Assez parlé. Le bûcher est prêt, il ne manque qu'un nom. À trois, désignez votre coupable. Un, deux, trois !",
  "La cloche sonne l'heure du jugement. Que votre doigt ne tremble pas. Un, deux, trois !"
]
const CONDAMNE = [
  'Le village a tranché, et on ne discute pas avec une foule qui tient des torches.',
  "La sentence tombe, les torches s'abaissent, et la carte se retourne.",
  'Un dernier mot, un dernier regard, et la foule fait ce que font les foules.'
]
const PERSONNE = [
  "Les doigts se baissent et les torches s'éteignent. Personne ne mourra aujourd'hui de la main du village. Cette nuit, c'est une autre affaire."
]
const VICTOIRES = [
  [
    'village',
    'Le village',
    'sun',
    "Le dernier hurlement s'éteint dans les collines. À Thiercelieux, on rouvre les volets, on remplit les verres, et on promet de ne plus jamais accuser son voisin. Cette promesse tiendra bien une semaine. Le village a gagné !"
  ],
  [
    'loups',
    'Les Loups-Garous',
    'paw-print',
    "Ce matin, aucun coq n'a chanté. Les portes battent, les cheminées sont froides, et sur la place une meute s'étire au soleil. Thiercelieux ne manque pas de charme, une fois les habitants partis. Les Loups-Garous ont gagné !"
  ],
  [
    'amoureux',
    'Les Amoureux',
    'heart',
    "Autour d'eux, plus personne. Ni loup, ni villageois, ni témoin. Deux silhouettes quittent Thiercelieux main dans la main, en enjambant quelques détails. L'amour a gagné !",
    'cupidon'
  ],
  [
    'blanc',
    'Le Loup-Garou Blanc',
    'moon-stars',
    'Il a souri aux villageois, il a chassé avec la meute, et il les a tous enterrés. Sous la lune, une seule ombre blanche reste debout. Le Loup-Garou Blanc a gagné !',
    'blanc'
  ],
  [
    'flute',
    'Le Joueur de Flûte',
    'music-notes',
    "Un air léger monte de la place, et tous les survivants se mettent à danser sans pouvoir s'arrêter. On l'avait chassé, il est revenu chercher son public. Le Joueur de Flûte a gagné !",
    'flute'
  ],
  [
    'ange',
    "L'Ange",
    'feather',
    "Le voilà éliminé, et il vous remercie. Une plume tourne au-dessus de la place, et quelqu'un éclate de rire très haut dans le ciel. L'Ange a gagné !",
    'ange'
  ],
  [
    'sectaire',
    "L'Abominable Sectaire",
    'circle-half',
    "Il n'y a plus qu'un seul camp à Thiercelieux : le sien. Les autres n'avaient qu'à naître du bon côté. L'Abominable Sectaire a gagné !",
    'sectaire'
  ],
  [
    'personne',
    'Personne',
    'skull',
    "Le vent traverse un village vide. Plus de loups, plus de villageois, plus personne pour raconter l'histoire. Sauf moi. Personne n'a gagné !"
  ]
]
const METIERS =
  'Barbier : élimine un joueur, une fois. Confesseur : voit une carte, une fois. Institutrice : prive deux joueurs de vote. Châtelain : gracie un condamné, une fois. Rebouteux : rend un pouvoir utilisé. Tavernier : les loups ne peuvent pas le dévorer, et personne ne vote contre lui. Bailli : attribue les bâtiments libérés. Fermiers : le Capitaine est choisi parmi eux.'
