let fxTimer = 0
let fxFile = []
let fxRetour = null
const tuile = id =>
  `<div class="tile">${vue(id) ? `<img src="${vue(id)}" alt="">` : icone(role[id].icon)}</div>`
const hasardEntier = n => Math.floor(Math.random() * n)
const repeter = (n, f) => Array.from({ length: n }, (_, k) => f(k)).join('')
const anim = (d, w, a, b, o = {}) =>
  `class="an ${o.c || ''}" style="--a:${a};--b:${b};--oa:${o.oa ?? 1};--ob:${o.ob ?? 1};animation:${o.k || 'mv'} ${d}s ${w}s ${o.e || (o.k ? 'cubic-bezier(.2,.65,.35,1)' : 'cubic-bezier(.22,.9,.3,1)')} ${o.n || 1} both;${o.s || ''}"`
const dessin = x => `<svg class="ov" viewBox="0 0 100 100" aria-hidden="true">${x}</svg>`
const calque = (t, x = '', c = '') => `<div class="lay ${c}" style="${x}">${t}</div>`
const eclats = (n, w, f, o = {}) =>
  repeter(n, k => {
    const a = (o.a0 || 0) + ((o.da || 6.28) * (k + Math.random() * 0.7)) / n
    const r = (o.r || 60) * (0.6 + Math.random() * 0.7)
    return `<g ${anim(o.d || 1.1, w + Math.random() * (o.j || 0.15), 'translate(0,0) scale(.4)', `translate(${Math.cos(a) * r}px,${Math.sin(a) * r + (o.g || 0)}px) rotate(${hasardEntier(500) - 250}deg)`, { k: 'pp' })}>${f(k)}</g>`
  })
const papier =
  (c, s = 5) =>
  k =>
    `<path d="M${50 - s} ${50 - s / 2}l${s * 1.3} ${-s * 0.5} ${s * 0.6} ${s * 0.9} ${-s} ${s * 0.7}z" fill="${Array.isArray(c) ? c[k % c.length] : c}"/>`
const yeux = (x, y, s, w) =>
  `<g ${anim(0.18, w, 'scaleY(.05)', 'none', { oa: 0 })}><path d="M${x - 9 * s} ${y - 3 * s}q5 ${s} ${7 * s} ${4 * s}q${-5 * s} ${2 * s} ${-7 * s} ${-4 * s}zM${x + 9 * s} ${y - 3 * s}q-5 ${s} ${-7 * s} ${4 * s}q${5 * s} ${2 * s} ${7 * s} ${-4 * s}z" fill="#f1c644"/></g>`
const dents = (y, h, dx) =>
  repeter(27, k => {
    const x = -86 + k * 10 + dx
    const c = Math.abs(x + 5 - 22) < 6 || Math.abs(x + 5 - 78) < 6 ? 1.75 : 1
    return `<path d="M${x} ${y}l${5 - (k % 3)} ${h * c * (1 - (k % 4) * 0.07)} ${5 + (k % 3)} ${-h * c * (1 - (k % 4) * 0.07)}z" fill="#f6ebcf"/>`
  })
function machoire(c, w = 0.95) {
  const g = (s, x) =>
    `<g ${anim(0.5, w + 0.85, 'none', `translateY(${s * 360}px)`, { e: 'ease-in' })}><g ${anim(0.5, w - 0.65, `translateY(${s * 150}px)`, 'none')}><g ${anim(0.15, w, `translateY(${s * 62}px)`, 'none', { e: 'ease-in' })}>${x}</g></g></g>`
  return dessin(
    g(
      1,
      `<path d="M-500 600V66H600V600z" fill="${c[0]}"/><path d="M-500 78V64q18 5 37 0t37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0V78z" fill="${c[1]}"/>${dents(66, -19, 5)}`
    ) +
      g(
        -1,
        `<path d="M-500 -600V38H600V-600z" fill="${c[0]}"/><path d="M-500 26V40H600V26z" fill="${c[1]}"/><path d="M36 -2q14 -12 28 0l-5 12q-9 6 -18 0z" fill="#0d0f17"/><path d="M0 -44l27 14q-18 9 -27 -14zM100 -44l-27 14q18 9 27 -14z" fill="${c[2]}"/><path d="M50 12v14M22 4l-40 -6M22 10l-40 4M78 4l40 -6M78 10l40 4" stroke="#0d0f17" stroke-width="1.6" fill="none"/>${dents(38, 20, 0)}`
      )
  )
}

const DECHIRE =
  '0 50%,9% 58%,18% 44%,27% 57%,36% 43%,46% 58%,55% 44%,64% 57%,73% 43%,82% 58%,91% 45%,100% 52%'
const DECHIRE_INVERSE = DECHIRE.split(',').reverse().join(',')
function moitie(t, w, z) {
  const p = z
    ? [
        'polygon(0 0,100% 0,100% 30%,72% 40%,58% 38%,40% 56%,24% 54%,0 70%)',
        'polygon(0 70%,24% 54%,40% 56%,58% 38%,72% 40%,100% 30%,100% 100%,0 100%)'
      ]
    : [`polygon(0 0,100% 0,${DECHIRE_INVERSE})`, `polygon(${DECHIRE},100% 100%,0 100%)`]
  return (
    `<div class="lay" style="z-index:1;animation:fin .01s ${w}s reverse both">${t}</div>` +
    p
      .map(
        (c, i) =>
          `<div class="lay" ${anim(1.15, w + i * 0.05, 'none', i ? 'translate(16%,95vh) rotate(34deg)' : 'translate(-20%,98vh) rotate(-42deg)', { e: 'cubic-bezier(.5,0,.85,.55)' }).replace('class="an "', '')}><div class="lay" style="clip-path:${c}">${t}</div></div>`
      )
      .join('')
  )
}

const secoue = (x, w) => calque(x, `animation:sec .5s ${w}s ease-out both`)
const griffes = (c, w) =>
  dessin(
    [0]
      .map(
        z =>
          `<g ${anim(0.25, w + 0.75, 'none', 'none', { ob: 0 })}><g transform="${z ? 'translate(100 0) scale(-1 1)' : ''}">${[0, 1, 2, 3].map(k => `<path ${anim(0.2, w + z * 0.2 + k * 0.03, 'scale(0)', 'none', { s: 'transform-origin:90% 0' })} d="M${62 + k * 15} ${-14 + k * 5}Q${50 + k * 13} 50 ${4 + k * 15} ${104 + k * 4}Q${36 + k * 13} 48 ${62 + k * 15} ${-14 + k * 5}z" fill="${c}"/>`).join('')}</g></g>`
      )
      .join('')
  )
function flammes(c, w) {
  const P = [
    'M0 100C4 70 2 52 12 34c4 12 8 16 13 18C24 30 34 18 42 0c4 20 12 26 16 40 4-8 6-14 6-24 12 12 14 26 14 38 6-4 8-10 9-18 10 18 12 40 13 64z',
    'M10 100c0-24 4-36 12-46 3 10 6 14 11 15 0-16 6-28 13-40 4 16 11 22 14 32 4-6 6-10 6-18 9 10 11 18 11 28 4-2 6-6 7-12 7 14 8 26 8 41z',
    'M24 100c0-16 4-24 10-32 3 8 5 10 9 11 0-10 4-18 8-26 4 12 9 17 11 24 3-4 4-7 5-12 7 10 9 20 9 35z'
  ]
  return `<g transform="translate(-34 -38) scale(1.68 1.62)">${P.map((d, i) => `<g ${anim(0.5, w + 2.15, 'none', 'scaleY(0)', { c: 'bas', e: 'ease-in' })}><g ${anim(0.45, w + i * 0.1, 'scaleY(0)', 'none', { c: 'bas', e: 'cubic-bezier(.2,1.4,.4,1)' })}><path class="an bas" style="animation:flk ${0.23 + i * 0.07}s infinite alternate ease-in-out" d="${d}" fill="${c[i]}"/></g></g>`).join('')}</g>`
}

const buches = `<g fill="#1f2437"><path d="M-14 104l128 12-2 12-128-12z"/><path d="M114 104L-14 116l2 12 128-12z" fill="#465072"/><path d="M2 122h96v10H2z"/></g>`
const foule = `<svg class="foule" viewBox="0 0 390 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${[
  0, 1, 2
]
  .map(
    o =>
      `<g class="an" style="animation:flk ${1 + o * 0.22}s ${-o * 0.4}s infinite alternate ease-in-out">${repeter(
        6,
        q => {
          const k = q * 3 + o
          const x = -130 + k * 40
          const y = 64 + ((k * 37) % 26)
          return `<path d="M${x - 22} 200V${y + 26}q4 -14 22 -14t22 14V200z" fill="#0d0f17"/><circle cx="${x}" cy="${y}" r="12" fill="#0d0f17"/>${o === 0 ? `<path d="M${x + 20} ${y + 50}V${y - 56}M${x + 10} ${y - 78}v14q0 8 10 8t10 -8v-14M${x + 20} ${y - 82}v28" stroke="#0d0f17" stroke-width="4" fill="none"/>` : o === 1 ? `<path d="M${x + 18} ${y + 50}V${y - 34}" stroke="#0d0f17" stroke-width="5"/><path d="M${x + 18} ${y - 72}q13 18 10 28t-10 10-10 -10 10 -28z" fill="#ec5a34"/><path d="M${x + 18} ${y - 56}q6 9 4 15t-4 5-4 -5 4 -15z" fill="#f1c644"/>` : `<path d="M${x + 14} ${y + 30}l8 -44" stroke="#0d0f17" stroke-width="10" stroke-linecap="round"/>`}`
        }
      )}</g>`
  )
  .join('')}</svg>`
const cendres = (c, w, n = 12) =>
  dessin(
    repeter(
      n,
      k =>
        `<g ${anim(1.5 + Math.random() * 0.8, w + k * 0.1, 'none', `translate(${hasardEntier(70) - 35}px,${-90 - hasardEntier(60)}px) rotate(${hasardEntier(300)}deg)`, { k: 'pp' })}><path d="M${hasardEntier(100)} ${70 + hasardEntier(30)}l3 -1 1 3 -3 1z" fill="${c[k % c.length]}"/></g>`
    )
  )
const calqueAnime = (d, w, a, b, x, o) => `<div ${anim(d, w, a, b, { ...o, c: 'lay' })}>${x}</div>`
const coupable = (id, w, geste = 'bond', d = 0.8) =>
  `<div class="lay" style="z-index:3">${calqueAnime(0.5, w + d * 0.62, 'none', 'translate(70%,-70%) rotate(16deg)', calqueAnime(0.55, 0.3, 'translate(95%,-60%) rotate(22deg)', 'none', `<div class="lay" style="transform:translate(46%,-62%) rotate(9deg) scale(.62)">${calque(tuile(id), `animation:${geste} ${d}s ${w - d * 0.56}s cubic-bezier(.45,0,.3,1) both`)}</div>`, { oa: 0 }), { ob: 0, e: 'ease-in' })}</div>`
const ROUILLE =
  'background:repeating-radial-gradient(circle at 40% 45%,#a5521f 0 9px,#7c3a17 9px 15px,#c46a2b 15px 21px);opacity:.86;border-radius:22px'
const CAUSE = {
  loups(t) {
    if (hasardEntier(2))
      return [
        '#0d0f17',
        dessin(
          yeux(-12, -34, 1, 0.3) +
            yeux(112, -20, 0.9, 0.45) +
            yeux(-16, 128, 0.8, 0.6) +
            yeux(114, 122, 1, 0.5)
        ) +
          secoue(moitie(t, 1.8), 1) +
          machoire(['#1f2437', '#8e2416', '#f1c644']) +
          dessin(eclats(9, 1.75, papier(['#f6ebcf', '#ec5a34', '#b8321d']), { r: 70, g: 30, d: 1.4 })),
        1.95
      ]
    return [
      '#2c3350',
      secoue(moitie(t, 1.6, 1), 1.06) +
        griffes('#ec5a34', 1) +
        coupable('loup', 1) +
        dessin(eclats(9, 1.1, papier(['#f6ebcf', '#ec5a34']), { r: 75, g: 25, d: 1.4 })),
      1.75
    ]
  },
  gml: t => [
    '#171a26',
    dessin(yeux(50, -60, 2, 0.25)) +
      calqueAnime(0.02, 1.08, 'none', 'none', t, { ob: 0 }) +
      calque(
        machoire(['#2c3350', '#b8321d', '#f1c644'], 0.95),
        'animation:sec .4s 1.18s 2 ease-in-out both'
      ) +
      dessin(eclats(6, 1.95, papier('#f6ebcf', 4), { r: 55, g: 60, d: 1.4 })),
    2.05
  ],
  blanc: t => [
    '#465072',
    secoue(moitie(t, 1.6, 1), 1.06) +
      griffes('#1f2437', 1) +
      coupable('blanc', 1) +
      dessin(eclats(10, 1.1, papier(['#fdf8e8', '#f8e8bb']), { r: 80, g: 20, d: 1.5 })),
    1.75
  ],
  poison: t => [
    '#1b2410',
    calque(
      calque(t, '', 'net') +
        calque(
          calqueAnime(1, 0.95, 'translateY(-101%)', 'none', calque('', 'background:rgba(155,209,74,.82)'), {
            e: 'cubic-bezier(.4,0,.4,1)'
          }),
          '',
          'net'
        ),
      'transform-origin:50% 100%;animation:fond 1.1s 1.75s cubic-bezier(.5,0,.6,1) both'
    ) +
      coupable('sorciere', 1.15, 'verse', 1.3) +
      dessin(
        `<ellipse ${anim(0.9, 2.2, 'scale(0)', 'none')} cx="50" cy="99" rx="62" ry="8" fill="#9bd14a"/>` +
          repeter(
            9,
            k =>
              `<circle ${anim(1.4, 1.5 + k * 0.13, 'none', `translateY(${-55 - hasardEntier(50)}px)`, { k: 'pp' })} cx="${hasardEntier(84) + 8}" cy="${78 + hasardEntier(16)}" r="${2 + hasardEntier(4)}" fill="${k % 2 ? '#9bd14a' : '#5f8f2a'}"/>`
          )
      ),
    2.4
  ],
  feu(t, id) {
    const c = id === 'sorciere' ? ['#2f5a1c', '#9bd14a', '#f3ffc9'] : ['#b8321d', '#ec5a34', '#f1c644']
    const B = '1.5s 1.1s cubic-bezier(.45,.05,.6,.95) both'
    return [
      '#2c3350',
      dessin(flammes([c[0], c[0], c[1]], 0.5)) +
        dessin(buches) +
        calque(
          calque(
            t +
              calque(
                '',
                'background:#0d0f17;border-radius:22px;opacity:0;animation:noir 1.1s .8s ease-in-out both'
              ),
            `animation:basS ${B}`
          ),
          `animation:hautS ${B}`,
          'net'
        ) +
        calque(
          `<div style="position:absolute;left:-3%;right:-3%;bottom:-5%;height:11%;background:radial-gradient(closest-side,${c[2]},transparent)"></div>`,
          `animation:braise ${B}`
        ) +
        dessin(`<g transform="translate(14 42) scale(.72)">${flammes(c, 0.6)}</g>`) +
        cendres([c[1], c[2]], 0.9) +
        (id === 'pyromane'
          ? dessin(
              [
                [8, -40, 1.5],
                [92, -62, 1.9],
                [50, -92, 2.3]
              ]
                .map(
                  ([x, y, w], i) =>
                    `<g transform="translate(${x - 50} ${y - 50})">${eclats(
                      10,
                      w,
                      papier(
                        [
                          ['#f1c644', '#fbf3dc'],
                          ['#ec5a34', '#f1c644'],
                          ['#ff9cbe', '#fbf3dc']
                        ][i],
                        5
                      ),
                      { r: 44, j: 0.03, d: 1.4 }
                    )}</g>`
                )
                .join('')
            )
          : '') +
        '</div></div>' +
        foule +
        '<div class="vic"><div class="in0">',
      2.2
    ]
  },
  balle: t => [
    '#2c3350',
    secoue(
      calqueAnime(
        1.15,
        1.85,
        'none',
        'translateY(95vh) rotate(48deg)',
        t +
          dessin(
            `<g ${anim(0.1, 1.38, 'scale(0)', 'none')}><path d="M50 34l5 10 11-6-5 11 12 4-12 4 6 12-11-6-6 12-5-12-11 6 5-12-12-4 12-4-5-11 11 6z" fill="#8e2416"/><circle cx="50" cy="53" r="7" fill="#0d0f17"/><path d="M57 45L78 12l8 4M42 60L22 90l-10 -2M60 58l34 14M40 46L8 34" stroke="#0d0f17" stroke-width="1.8" fill="none"/></g>`
          ),
        { e: 'cubic-bezier(.5,0,.85,.55)' }
      ),
      1.38
    ) +
      '<div class="scope"><b><i></i></b></div>' +
      dessin(
        `<g ${anim(0.25, 1.3, 'none', 'scale(1.8)', { ob: 0 })}><g style="animation:vise 1.15s .1s ease-in-out both"><circle cx="50" cy="50" r="40" fill="none" stroke="#ec5a34" stroke-width="2"/><path d="M50 4v30M50 66v30M4 50h30M66 50h30" stroke="#ec5a34" stroke-width="2"/><circle cx="50" cy="50" r="2" fill="#ec5a34"/></g></g><g ${anim(0.14, 1.25, 'translate(-78px,88px)', 'none', { e: 'linear' })}><g ${anim(0.02, 1.39, 'none', 'none', { ob: 0 })}><g ${anim(0.02, 1.24, 'none', 'none', { oa: 0 })}><path d="M14 92L46 52l8 6L20 96z" fill="#f1c644"/></g></g></g>`
      ) +
      `<div class="lay" style="z-index:3">${calqueAnime(0.5, 1.85, 'none', 'translate(-60%,50%)', calqueAnime(0.5, 0.2, 'translate(-90%,60%)', 'none', `<div class="lay" style="transform:translate(-50%,74%) rotate(-14deg) scale(.56)">${geste(tuile('chasseur'), 'recul', 0.5, 1.24, 'cubic-bezier(.2,.8,.3,1)')}</div>`, { oa: 0 }), { ob: 0, e: 'ease-in' })}</div>` +
      '</div></div><div class="flash"></div><div class="vic"><div class="in0">',
    2
  ],
  coeur: (t, id, o) => [
    '#2c3350',
    (o.autre
      ? calqueAnime(
          1.9,
          0.75,
          'none',
          'translateY(-75%) rotate(-7deg)',
          `<div class="lay gris" style="transform:translate(-30%,-8%) rotate(-8deg) scale(.66)">${tuile(o.autre)}</div>`,
          { ob: 0, e: 'cubic-bezier(.45,0,.5,1)' }
        )
      : '') +
      calqueAnime(
        0.3,
        2.95,
        'none',
        'none',
        calqueAnime(
          1.3,
          1.5,
          o.autre ? 'translate(29%,6%) rotate(7deg) scale(.66)' : 'none',
          'translateY(4%) rotate(-3deg) scale(.96)',
          calque(tuile(id), '', 'gris') +
            calqueAnime(1.2, 1.5, 'none', 'none', t, { ob: 0, e: 'ease-in-out' }),
          { e: 'cubic-bezier(.45,0,.25,1)' }
        ),
        { ob: 0 }
      ) +
      dessin(
        repeter(
          10,
          k =>
            `<g ${anim(2.6, 0.8 + k * 0.14, 'none', `translate(${hasardEntier(50) - 25}px,${120 + hasardEntier(50)}px) rotate(${hasardEntier(360)}deg)`, { k: 'pp', e: 'linear' })}><path d="M${k * 15 - 25} ${-60 + hasardEntier(40)}q6 -7 10 0 -1 8 -8 8z" fill="${k % 2 ? '#ff9cbe' : '#ff7dab'}"/></g>`
        )
      ),
    2
  ],
  role: t => ['#171a26', calqueAnime(0.02, 0.8, 'none', 'none', t, { ob: 0 }), 0.75],
  epee(t) {
    const L = [
      [0, 0],
      [1, 0],
      [0, 1],
      [1, 1]
    ]
    const e = calque('', ROUILLE)
    return [
      '#2b1710',
      secoue(
        L.map(([x, y], k) =>
          calqueAnime(
            1.15,
            2 + k * 0.04,
            'none',
            `translate(${(x - 0.5) * 60}%,${88 + y * 10}vh) rotate(${(x ? 1 : -1) * (28 + hasardEntier(24))}deg)`,
            `<div class="lay" style="clip-path:polygon(${[['0 0,54% 0,46% 50%,0 46%'], ['54% 0,100% 0,100% 55%,46% 50%'], ['0 46%,46% 50%,52% 100%,0 100%'], ['46% 50%,100% 55%,100% 100%,52% 100%']][k]})">${t}${e}</div>`,
            { e: 'cubic-bezier(.5,0,.85,.55)' }
          )
        ).join('') +
          calque(
            t +
              calque(
                calqueAnime(
                  1,
                  1,
                  'scale(0)',
                  'none',
                  '<div style="position:absolute;inset:-35%;border-radius:50%;' +
                    ROUILLE.replace('border-radius:22px', '') +
                    '"></div>',
                  { e: 'cubic-bezier(.4,0,.4,1)' }
                ),
                '',
                'net'
              ),
            'z-index:1;animation:fin .01s 2s reverse both'
          ),
        1.02
      ) +
        dessin(
          `<g ${anim(0.35, 1.25, 'none', 'none', { ob: 0 })}><path ${anim(0.2, 0.95, 'scale(0)', 'none', { s: 'transform-origin:100% 0' })} d="M112 -14Q60 44 -12 112 44 60 112 -14z" fill="#f1c644"/></g>` +
            eclats(8, 1.02, papier(['#f1c644', '#c46a2b'], 3), { r: 65, g: 10, d: 1.3 })
        ) +
        coupable('chevalier', 1),
      2.15
    ]
  }
}
const DIT = {
  voyante: "Elle ne l'avait pas vue venir.",
  sorciere: 'Une dernière potion, pour la route.',
  cupidon: 'Touché en plein cœur.',
  chasseur: o => (o.tir ? 'Il lui reste une balle…' : "Son fusil s'est tu."),
  petite: o =>
    ['loups', 'gml'].includes(o.k) ? 'Elle a trop regardé.' : 'Plus personne ne regarde par la serrure.',
  salvateur: "Il n'a protégé que les autres.",
  ancien: o =>
    ['feu', 'balle', 'poison'].includes(o.k)
      ? "Les pouvoirs du village s'éteignent avec lui."
      : 'Il avait déjà survécu une fois.',
  flute: 'Fausse note.',
  corbeau: 'Un oiseau de malheur en moins.',
  renard: "Les traces s'arrêtent là.",
  comedien: 'Rideau.',
  juge: 'Affaire classée.',
  marion: 'Les fils sont coupés.',
  necro: 'Il connaît déjà le chemin.',
  chevalier: o =>
    ['loups', 'gml'].includes(o.k) ? 'Le loup a mordu dans du fer rouillé.' : 'Repose, chevalier.',
  soeurs: "Il n'en reste qu'une.",
  freres: 'Il en manque un.',
  ours: "L'ours, lui, est parti.",
  pyromane: o => (o.k === 'feu' ? "Il a toujours aimé les feux d'artifice." : "Son allumette s'éteint."),
  bouc: o => (o.k === 'feu' ? "Comme d'habitude, c'est sa faute." : "Pour une fois, il n'y est pour rien."),
  ange: 'Trop tard pour le paradis.',
  voleur: "Même sa carte s'est fait la malle.",
  idiot: "Une dernière danse, et puis s'en va.",
  servante: "Elle a servi jusqu'au bout.",
  gitane: "Les esprits l'attendaient.",
  enfant: "Le loup en lui n'aura pas grandi.",
  chien: 'Chien ou loup, il faut choisir.',
  sectaire: 'Le village est enfin réuni.',
  infect: "L'infection s'arrête ici.",
  gml: 'Il avait les yeux plus gros que le ventre.',
  blanc: 'Seul contre tous, et seul à la fin.',
  vv: "Villageois d'un côté, villageois de l'autre.",
  villageois: "Une fenêtre s'éteint au village."
}
function phrase(id, o) {
  const x = DIT[id]
  return LOUPS.includes(id) && o.k === 'feu'
    ? 'Démasqué !'
    : typeof x === 'function'
      ? x(o)
      : x || (LOUPS.includes(id) ? 'Un hurlement de moins.' : "Une fenêtre s'éteint au village.")
}

const geste = (x, k, d, w, e = 'ease-in-out') => calque(x, `animation:${k} ${d}s ${w}s ${e} both`)
const anneaux = (w, c, n = 3, d = 1.3, g = 0.26) =>
  dessin(
    repeter(
      n,
      k =>
        `<circle ${anim(d, w + k * g, 'none', 'none', { k: 'onde' })} cx="50" cy="50" r="62" fill="none" stroke="${c}" stroke-width="3"/>`
    )
  )
const ROTATION = 'perspective(1100px) rotateY('
const volte = (a, b, w, d = 0.3) =>
  calqueAnime(d, w, ROTATION + '0deg)', ROTATION + '90deg)', a, { e: 'cubic-bezier(.47,0,.745,.715)' }) +
  calqueAnime(d, w + d, ROTATION + '-90deg)', ROTATION + '0deg)', b, { e: 'cubic-bezier(.39,.575,.565,1)' })
const tuileDos = () =>
  vue('dos') ? `<div class="tile"><img src="${vue('dos')}" alt=""></div>` : '<div class="tile dos"></div>'
const teinte = (c, w, d = 0.9, o = 0.8) =>
  calque(
    calqueAnime(
      d,
      w,
      'scale(0)',
      'none',
      `<div style="position:absolute;inset:-35%;border-radius:50%;background:${c};opacity:${o}"></div>`,
      { e: 'cubic-bezier(.4,0,.4,1)' }
    ),
    '',
    'net'
  )
const moities = (t, w, dx, r) =>
  ['inset(0 50% 0 0)', 'inset(0 0 0 50%)']
    .map((c, i) =>
      calqueAnime(
        0.7,
        w,
        'none',
        `translateX(${(i ? 1 : -1) * dx}%) rotate(${(i ? 1 : -1) * r}deg)`,
        `<div class="lay" style="clip-path:${c}">${t}</div>`,
        { e: 'cubic-bezier(.4,0,.3,1)' }
      )
    )
    .join('')
const pluieNoire = (c, w, n = 12, o = {}) =>
  dessin(eclats(n, w, papier(c, 5), { r: 95, j: 0.5, d: 1.6, ...o }))
const ADIEU = {
  chasseur: (t, w, o) =>
    o.tir
      ? [
          1.75,
          geste(t, 'recul', 0.5, w + 1.34, 'cubic-bezier(.2,.8,.3,1)'),
          dessin(
            `<g ${anim(0.2, w + 1.3, 'none', 'scale(1.7)', { ob: 0 })}><g ${anim(0.3, w, 'scale(1.8)', 'none', { oa: 0 })}><g style="animation:vise 1.2s ${w + 0.05}s ease-in-out both"><circle cx="50" cy="50" r="36" fill="none" stroke="#ec5a34" stroke-width="2.4"/><path d="M50 4v30M50 66v30M4 50h30M66 50h30" stroke="#ec5a34" stroke-width="2.4"/><circle cx="50" cy="50" r="2.4" fill="#ec5a34"/></g></g></g><g ${anim(1, w + 1.36, 'none', 'translate(70px,-46px) rotate(540deg)', { k: 'pp' })}><path d="M54 44h12v6H54z" fill="#f1c644"/></g>` +
              eclats(7, w + 1.36, papier(['#f1c644', '#fbf3dc'], 4), { r: 70, d: 0.9 })
          ),
          `<div class="balle" style="animation:balleface .22s ${w + 1.28}s cubic-bezier(.6,0,1,.6) forwards"></div><div class="flash" style="--w:${w + 1.46}s"></div>`
        ]
      : [1.1, geste(t, 'charme', 1, w), ''],
  voyante: (t, w) => [
    1.6,
    volte(t, tuileDos(), w + 0.25) + volte('<div></div>', t, w + 0.85),
    anneaux(w + 0.2, '#ff9cbe', 4)
  ],
  sorciere: (t, w) => [
    1.5,
    geste(t + teinte('#9bd14a', w + 0.25, 0.7) + teinte('#b8321d', w + 0.8, 0.6), 'levite', 1.5, w),
    dessin(
      repeter(
        12,
        k =>
          `<circle ${anim(1.2, w + 0.2 + k * 0.09, 'none', `translateY(${-70 - hasardEntier(50)}px)`, { k: 'pp' })} cx="${hasardEntier(100)}" cy="${80 + hasardEntier(16)}" r="${3 + hasardEntier(5)}" fill="${k % 2 ? '#9bd14a' : '#ec5a34'}"/>`
      )
    )
  ],
  cupidon: (t, w) => [
    1.5,
    geste(t, 'recul', 0.6, w + 0.52, 'cubic-bezier(.2,.8,.3,1)'),
    dessin(
      `<g ${anim(0.2, w + 0.35, 'translate(190px,-120px)', 'none', { e: 'ease-in' })}><path d="M118 8L36 60M36 60l13 -2M36 60l5 -12M118 8l3 -11M118 8l11 2M110 13l3 -11M110 13l11 2" stroke="#ff9cbe" stroke-width="3.4" fill="none" stroke-linecap="round"/></g>` +
        eclats(10, w + 0.55, papier(['#ff9cbe', '#ff7dab'], 5), { r: 75, g: 30, d: 1.5 })
    )
  ],
  petite: (t, w) => [1.9, geste(t, 'guet', 1.6, w), ''],
  voleur: (t, w) => [
    1.5,
    calque(tuileDos(), `animation:fin .25s ${w + 0.75}s both`) +
      geste(t, 'filou', 1.1, w, 'cubic-bezier(.5,0,.6,1)'),
    ''
  ],
  salvateur: (t, w) => [
    1.6,
    t,
    dessin(
      `<g ${anim(0.02, w + 1.05, 'none', 'none', { ob: 0 })}><g ${anim(0.5, w + 0.1, 'scale(1.7)', 'none', { oa: 0 })}><path d="M50 -24Q94 -8 116 -6Q120 84 50 126Q-20 84 -16 -6Q6 -8 50 -24z" fill="#f1c644" fill-opacity=".22" stroke="#f1c644" stroke-width="4"/></g></g>` +
        eclats(14, w + 1.05, papier(['#f1c644', '#f8e8bb'], 7), { r: 95, j: 0.04, d: 1.2 })
    )
  ],
  ancien: (t, w) => [1.7, teinteAge(t, w), ''],
  bouc: (t, w) => [
    1.5,
    geste(t, 'belier', 1.4, w),
    dessin(
      eclats(6, w + 0.45, papier('#b2b9d2', 4), { r: 55, a0: 2.6, da: 1.2 }) +
        eclats(6, w + 0.9, papier('#b2b9d2', 4), { r: 55, a0: 2.6, da: 1.2 })
    )
  ],
  idiot: (t, w) => [
    1.7,
    geste(t, 'danse', 1.6, w),
    pluieNoire(['#f1c644', '#ff9cbe', '#9bd14a', '#fdf8e8'], w + 0.1)
  ],
  flute: (t, w) => [
    1.8,
    [-1, 1]
      .map(q =>
        calqueAnime(
          0.5,
          w + 0.1,
          'none',
          `translateX(${q * 34}%) scale(.8)`,
          geste(tuileDos(), 'charme', 0.9, w + 0.2, 'ease-in-out 2')
        )
      )
      .join('') + geste(t, 'charme', 0.9, w + 0.1, 'ease-in-out 2'),
    anneaux(w, '#f1c644', 5)
  ],
  corbeau: (t, w) => [
    1.6,
    geste(t, 'plonge', 1.4, w, 'cubic-bezier(.4,0,.4,1)'),
    pluieNoire(['#0a0b11', '#14161f'], w + 0.3, 14, { g: 40 })
  ],
  pyromane: (t, w) => [
    1.6,
    geste(t, 'levite', 1.5, w),
    dessin(
      `<g transform="translate(14 34) scale(.72)">${flammes(['#b8321d', '#ec5a34', '#f1c644'], w - 0.1).replace(/2\.15/g, '1')}</g>`
    ) + cendres(['#ec5a34', '#f1c644'], w + 0.2)
  ],
  loup: (t, w) => [1.5, geste(t, 'hurle', 1.5, w), anneaux(w + 0.35, '#ec5a34', 4)],
  blanc: (t, w) => [1.6, geste(t, 'hurle', 1.5, w), anneaux(w + 0.3, '#fdf8e8', 5)],
  infect: (t, w) => [
    1.6,
    geste(t + teinte('#7c2113', w + 0.2, 1.1, 0.75), 'charme', 0.4, w + 0.2, 'ease-in-out 3'),
    pluieNoire(['#b8321d', '#7c2113'], w + 0.5, 8)
  ],
  gml: (t, w) => [1.4, geste(t, 'gueule', 1.3, w, 'cubic-bezier(.4,0,.3,1)'), ''],
  renard: (t, w) => [1.6, geste(t, 'ruse', 1.6, w, 'cubic-bezier(.4,0,.2,1)'), ''],
  ours: (t, w) => [
    1.5,
    geste(t, 'lourd', 1.4, w, 'cubic-bezier(.4,0,.4,1)'),
    dessin(
      [0.53, 1.09]
        .map(
          (q, i) =>
            `<ellipse ${anim(0.6, w + q, 'scale(.3)', 'scale(1.3)', { ob: 0 })} cx="${i ? 58 : 42}" cy="104" rx="60" ry="7" fill="none" stroke="#f6ebcf" stroke-width="3"/>`
        )
        .join('')
    )
  ],
  soeurs: (t, w) => [
    1.7,
    [-1, 1]
      .map(q =>
        calqueAnime(
          0.5,
          w + 0.1,
          'none',
          `translateX(${q * 30}%) rotate(${q * 6}deg) scale(.74)`,
          q > 0 ? calque(t) + calqueAnime(0.6, w + 0.8, 'none', 'none', calque(t, '', 'gris'), { oa: 0 }) : t
        )
      )
      .join(''),
    ''
  ],
  freres: (t, w) => [
    1.7,
    [-1, 1, 0]
      .map(q =>
        calqueAnime(
          0.5,
          w + 0.1,
          'none',
          `translate(${q * 38}%,${q ? 4 : -4}%) rotate(${q * 9}deg) scale(.64)`,
          q ? t : calque(t) + calqueAnime(0.6, w + 0.8, 'none', 'none', calque(t, '', 'gris'), { oa: 0 })
        )
      )
      .join(''),
    ''
  ],
  enfant: (t, w) => [
    1.7,
    volte(t, tuile('loup'), w + 0.3) + volte('<div></div>', t, w + 1.05),
    anneaux(w + 0.6, '#ec5a34', 2)
  ],
  chien: (t, w) => [
    1.7,
    moities(t, w + 0.15, 16, 5) +
      calqueAnime(0.5, w + 0.3, 'scale(.7)', 'scale(.92)', tuile('loup'), { oa: 0 })
        .replace('z-index', 'z-index')
        .replace('style="', 'style="z-index:-1;'),
    ''
  ],
  chevalier: (t, w) => [
    1.6,
    t +
      calque(
        calqueAnime(
          1,
          w + 0.45,
          'scale(0)',
          'none',
          '<div style="position:absolute;inset:-35%;' + ROUILLE.replace('22px', '50%') + '"></div>',
          { e: 'cubic-bezier(.4,0,.4,1)' }
        ),
        '',
        'net'
      ),
    dessin(
      `<g ${anim(0.4, w + 0.5, 'none', 'none', { ob: 0 })}><path ${anim(0.18, w + 0.2, 'scale(0)', 'none', { s: 'transform-origin:100% 0' })} d="M118 -20Q62 44 -18 118 40 62 118 -20z" fill="#f1c644"/></g>` +
        eclats(8, w + 0.3, papier(['#f1c644', '#c46a2b'], 3), { r: 65, d: 1.2 })
    )
  ],
  servante: (t, w) => [
    1.6,
    t +
      calqueAnime(
        0.6,
        w + 0.9,
        'none',
        'translate(130%,12%) rotate(20deg)',
        calqueAnime(0.5, w + 0.15, 'translate(-140%,-10%) rotate(-20deg)', 'none', tuileDos()),
        { e: 'ease-in' }
      ),
    ''
  ],
  juge: (t, w) => [
    1.5,
    geste(t, 'marteau', 1.3, w, 'cubic-bezier(.5,0,.4,1)'),
    dessin(
      [0.47, 0.91]
        .map(
          q =>
            `<ellipse ${anim(0.6, w + q, 'scale(.3)', 'scale(1.3)', { ob: 0 })} cx="50" cy="104" rx="66" ry="8" fill="none" stroke="#f1c644" stroke-width="3"/>`
        )
        .join('')
    )
  ],
  gitane: (t, w) => [
    1.8,
    [-1, 1]
      .map(q =>
        calqueAnime(
          0.8,
          w + 0.2,
          'none',
          `translate(${q * 30}%,-10%) rotate(${q * 12}deg) scale(.86)`,
          calque(t, 'opacity:.35')
        )
      )
      .join('') + geste(t, 'levite', 1.7, w),
    anneaux(w + 0.2, '#b2b9d2', 3, 1.8, 0.4)
  ],
  comedien: (t, w) => {
    const l = ['voyante', 'chasseur', 'loup'].map(tuile)
    return [
      1.9,
      volte(t, '', w + 0.15, 0.16) +
        l
          .map((x, i) =>
            calqueAnime(
              0.02,
              w + 0.47 + (i + 1) * 0.36 - 0.16,
              'none',
              'none',
              calqueAnime(
                0.16,
                w + 0.31 + i * 0.36,
                'scaleX(0)',
                'none',
                calqueAnime(0.16, w + 0.47 + i * 0.36 + 0.03, 'none', 'scaleX(0)', x, { e: 'ease-in' })
              )
            )
          )
          .join('') +
        calqueAnime(0.2, w + 1.43, 'scaleX(0)', 'none', t),
      ''
    ]
  },
  marion: (t, w) => [
    1.7,
    `<div class="lay" style="transform-origin:50% -90%;animation:pantin 1.2s ${w}s ease-in-out both">${calqueAnime(0.5, w + 1.25, 'none', 'translateY(26%) rotate(13deg)', t, { e: 'cubic-bezier(.5,0,.7,1.3)' })}${dessin(`<g ${anim(0.3, w + 1.2, 'none', 'translateY(-60px)', { ob: 0 })}><path d="M14 4V-150M38 2V-150M62 2V-150M86 4V-150" stroke="#f1c644" stroke-width="1.6"/></g>`)}</div>`,
    ''
  ],
  necro: (t, w) => [
    1.8,
    [-1, 0, 1]
      .map((q, i) =>
        calqueAnime(
          1.6,
          w + 0.1 + i * 0.15,
          `translate(${q * 30}%,70%) scale(.6)`,
          `translate(${q * 42}%,-95%) rotate(${q * 10}deg) scale(.6)`,
          calque(tuileDos(), 'opacity:.4'),
          { k: 'pp' }
        )
      )
      .join('') + calqueAnime(1.1, w, 'translateY(60%) scale(.8)', 'none', t),
    ''
  ],
  ange: (t, w) => [
    1.7,
    calqueAnime(1.3, w, 'translateY(-130%) rotate(-16deg)', 'none', t, { e: 'cubic-bezier(.3,.1,.3,1)' }),
    dessin(eclats(14, w + 0.3, papier(['#fdf8e8', '#f8e8bb'], 6), { r: 80, g: 60, j: 0.8, d: 2 }))
  ],
  sectaire: (t, w) => [
    1.6,
    calqueAnime(0.5, w + 0.95, 'none', 'none', moities(t, w + 0.15, 20, 7)),
    dessin(
      `<g ${anim(0.6, w + 1, 'none', 'none', { ob: 0 })}><path ${anim(0.35, w + 0.1, 'scaleY(0)', 'none', { c: 'hau' })} d="M48 -60h4V160h-4z" fill="#f1c644"/></g>`
    )
  ],
  vv: (t, w) => [1.5, volte(t, t, w + 0.25) + volte('<div></div>', t, w + 0.8), ''],
  villageois: (t, w) => [
    1.5,
    t,
    '',
    `<div class="lampe" style="animation:lampe 1.4s ${w}s linear both"></div>`
  ]
}
const teinteAge = (t, w) =>
  [0, 1, 2, 3, 4, 5]
    .map(k =>
      calqueAnime(
        1.2,
        w + 0.55 + [3, 0, 4, 1, 5, 2][k] * 0.1,
        'none',
        `translateY(${60 + (k % 2) * 25}%) rotate(${k % 2 ? 7 : -7}deg)`,
        `<div class="lay" style="clip-path:inset(0 ${83.2 - k * 16.7}% 0 ${k * 16.7}%)">${t}${calque('', 'background:#c99a5b;opacity:.45;border-radius:22px')}</div>`,
        { ob: 0, e: 'ease-in' }
      )
    )
    .join('')
function adieu(id, w, o) {
  const f = ADIEU[id] || (LOUPS.includes(id) ? ADIEU.loup : ADIEU.villageois)
  const [d, x, fx, hors] = f(tuile(id), w, o)
  const z = w + d
  return {
    d,
    hors: hors || '',
    html: `<div class="lay" style="z-index:2">${calqueAnime(0.45, z, 'none', 'none', calqueAnime(0.35, w - 0.15, 'scale(.94)', 'none', x, { oa: 0 }), { ob: 0 })}${calqueAnime(0.6, z - 0.05, 'none', 'scale(.96)', calque(tuile(id), '', 'gris'), { oa: 0 })}${fx || ''}</div>`
  }
}

const titre = (id, nm) => `<h2>${nm ? nm + '<br>' : ''}${role[id].name}</h2>`
