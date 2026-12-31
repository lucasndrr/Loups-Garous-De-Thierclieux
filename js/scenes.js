const rvb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
const GRIFFES = [-2, -0.62, -0.2, 0.22, 0.64, 2]
const PERIR = {
  loups: {
    acte: 7,
    h: 1.95,
    g: 'tremble',
    coupe: GRIFFES,
    ligne: [0.5, 0.1],
    e: rvb('#ff3a1c'),
    fc: rvb('#ff2a10'),
    flash: 0.9,
    choc: 1.3,
    chute: 1.1,
    ecart: 0.5,
    pous: [
      [2, 200, 1.6],
      [0, 120, 2.4]
    ],
    c1: rvb('#a01208'),
    c2: rvb('#ff7a3a')
  },
  gml: {
    acte: 2,
    h: 2.05,
    retard: 0.1,
    g: 'tremble',
    coupe: [-3, 0, 3],
    ligne: [Math.PI / 2, 3],
    e: rvb('#ff4a1c'),
    flash: 0.9,
    choc: 1.6,
    chute: 0.3,
    ecart: 1.1,
    tourne: 0.12,
    pous: [[2, 240, 1.6]],
    c2: rvb('#ffb36b')
  },
  blanc: {
    acte: 8,
    h: 2,
    g: 'fixe',
    eclat: 1,
    e: rvb('#a9d8ff'),
    flash: 0.8,
    choc: 1,
    ti: 0.35,
    tc: rvb('#bfe3ff'),
    c: rvb('#5f8fce'),
    pous: [
      [5, 260, 3.4],
      [2, 160, 1.5]
    ],
    c2: rvb('#ffffff')
  },
  poison: {
    acte: 4,
    h: 1.95,
    retard: 0.35,
    g: 'tremble',
    pat: 1,
    char: 0.35,
    e: rvb('#8fe83a'),
    flash: 0.35,
    choc: 0.3,
    ti: 0.5,
    tc: rvb('#5fbf2a'),
    c: rvb('#3f8f35'),
    dure: 1.7,
    pous: [
      [3, 170, 2.6],
      [1, 140, 3]
    ],
    c2: rvb('#d9ff8a')
  },
  feu: {
    acte: 6,
    h: 1.75,
    g: 'tremble',
    pat: 1,
    char: 1,
    e: rvb('#ff7a1c'),
    flash: 0.4,
    choc: 0.3,
    c: rvb('#d8501c'),
    dure: 1.9,
    avant: 0,
    pous: [[0, 420, 2.8]],
    c2: rvb('#ffd76b')
  },
  balle: {
    acte: 1,
    h: 2.35,
    retard: 0.3,
    g: 'fixe',
    eclat: 1,
    e: rvb('#ffd9a0'),
    fc: [1, 0.95, 0.85],
    flash: 1.8,
    choc: 2,
    pous: [
      [2, 320, 1.5],
      [6, 26, 2]
    ],
    c2: rvb('#ff9a3c'),
    c1: rvb('#8a8f9c')
  },
  coeur: {
    acte: 3,
    h: 1.95,
    retard: 0.38,
    g: 'salut',
    coupe: [-3, 0, 3],
    ligne: [0, 3],
    gr: 1,
    e: rvb('#ff6f9f'),
    flash: 0.35,
    choc: 0.3,
    chute: 0.35,
    ecart: 0.5,
    tourne: 0.3,
    c: rvb('#c94a78'),
    pous: [[4, 90, 3.6]],
    c2: rvb('#ffc2d4')
  },
  epee: {
    acte: 5,
    h: 1.85,
    g: 'tremble',
    coupe: [-3, 0, 3],
    ligne: [0.95, 0.02],
    e: rvb('#fff0d0'),
    fc: [1, 1, 1],
    flash: 1.2,
    choc: 1.1,
    chute: 0.7,
    ecart: 0.65,
    tourne: 0.3,
    pous: [[2, 260, 1.5]],
    c2: rvb('#d2743a')
  }
}
const SIGNE = {
  villageois: ['salut', 4, '#f1c96a', '#fff0c0', 1],
  vv: ['pirouette', 10, '#7fb2ff', '#dff0ff', 1],
  loup: ['hurle', 0, '#ff4a2a', '#ffb06b', 0],
  voyante: ['flotte', 2, '#d79bff', '#ffe08a', 1],
  sorciere: ['tourne', 1, '#8fe83a', '#ffd15c', 3],
  cupidon: ['flotte', 0, '#ff8fb4', '#ffd9e4', 4],
  chasseur: ['recul', -1, '#ffc27a', '#fff0d0', 2],
  petite: ['guet', 9, '#7fc0ff', '#ffe9a8', 1],
  voleur: ['guet', -2, '#5fe0d0', '#ffe08a', 1],
  salvateur: ['flotte', 8, '#ffe05a', '#ffffff', 1],
  ancien: ['salut', 9, '#b7d26a', '#f0a04a', 4],
  bouc: ['tremble', 3, '#ff5a3a', '#ffd27a', 0],
  idiot: ['pirouette', 7, '#ffd84a', '#ff6f9f', 4],
  flute: ['tourne', 4, '#ff9ac0', '#ffe9a8', 1],
  corbeau: ['guet', 0, '#5a6076', '#2a2e3c', 4],
  pyromane: ['tremble', 1, '#ff7a1c', '#ffd76b', 0],
  blanc: ['hurle', 0, '#cfe6ff', '#ffffff', 5],
  infect: ['hurle', 6, '#c8203a', '#ff8a5a', 0],
  gml: ['hurle', 3, '#ff4a2a', '#ffd0a0', 0],
  renard: ['tourne', 4, '#ff9a4a', '#ffe9d0', 1],
  ours: ['cogne', -3, '#ff6a3a', '#ffd0a0', 2],
  soeurs: ['pirouette', -4, '#ffd06a', '#fff0d0', 1],
  freres: ['salut', -5, '#ffd06a', '#fff0d0', 1],
  enfant: ['guet', 0, '#8fbf5a', '#d98a3a', 4],
  chien: ['hurle', -6, '#ffb06b', '#9fd07a', 2],
  servante: ['salut', 9, '#ffb0d0', '#fff0d0', 1],
  comedien: ['pirouette', -5, '#c79bff', '#ffd98a', 4],
  juge: ['cogne', -1, '#e8d6b0', '#ffffff', 2],
  chevalier: ['salut', -6, '#ffb27a', '#ffffff', 2],
  ange: ['flotte', -7, '#fff2c8', '#ffffff', 4],
  sectaire: ['tremble', -4, '#e8dcc0', '#8a8f9c', 1],
  gitane: ['flotte', 2, '#8fc4ff', '#ffffff', 1],
  necro: ['flotte', 9, '#7fe8a0', '#d8ffe0', 1],
  marion: ['pantin', 6, '#ffb06b', '#fff0d0', 1]
}
const PIECES = {
  '-1': { eclat: 1, flash: 1.1, choc: 1.6 },
  '-2': { glisse: 1, flash: 0, choc: 0 },
  '-3': { coupe: GRIFFES, ligne: [0.35, 0.1], choc: 1.3, flash: 0.8 },
  '-4': { coupe: [-3, 0, 3], ligne: [0, 0.02], chute: 0.1, ecart: 0.8, tourne: 0.15 },
  '-5': { coupe: [-3, -0.34, 0.34, 3], ligne: [0, 0.02], chute: 0.35, ecart: 0.8, tourne: 0.25 },
  '-6': { coupe: [-3, 0, 3], ligne: [0.8, 0.06], chute: 0.5, ecart: 0.7 },
  '-7': { monte: 1, flash: 0.6, choc: 0 }
}
function sceneMort(k, id, o) {
  const z = SIGNE[id] || ['flotte', 0, '#e6b43c', '#fff0c0', 1]
  const e = rvb(z[2])
  const c2 = rvb(z[3])
  if (k === 'role' || k === 'envol')
    return cinema.mort(id, {
      g: z[0],
      pat: Math.max(0, z[1]),
      char: id === 'pyromane' ? 1 : 0.15,
      flash: 0.4,
      choc: 0.3,
      e,
      c2,
      dure: 1.7,
      ...PIECES[z[1]],
      pous: [[z[4], z[4] === 4 ? 80 : z[4] === 5 ? 240 : 260, 3.2], ...(z[4] === 2 ? [[1, 120, 3]] : [])]
    })
  if (k === 'grace')
    return cinema.mort(id, {
      g: 'tremble',
      grace: 1,
      reste: 1,
      e: rvb('#ff7a1c'),
      flash: 0.3,
      choc: 0.4,
      pous: [
        [0, 200, 1.6],
        [4, 110, 3.4, 0.9]
      ],
      c1: rvb('#ffd84a'),
      c2: rvb('#ff6f9f')
    })
  return cinema.mort(id, { ...(PERIR[k] || PERIR.loups) })
}

const cadre = (bg, x, t, cache = 1) =>
  `<div class="sky" style="background:${bg}"></div><div class="vic${cache ? ' cache' : ''}" style="--t:${t}s">${cache ? `<div class="av">${tuileDos()}</div>` : ''}<div class="in0">${x}</div></div>`
function mort(k, id, nm, o = {}) {
  o = { ...o, k }
  const [bg, x, t] = CAUSE[k](tuile(id), id, o)
  const w = t + ({ poison: 0.55, epee: 0.75, feu: 0.7, balle: 0.65, coeur: 1.15, role: 0.1 }[k] ?? 0.55)
  const a = adieu(id, w, o)
  const n = k === 'role' ? 0.5 : t
  return [
    '',
    cadre(bg, x + a.html, n, k !== 'coeur') +
      a.hors +
      `<div style="--t:${n}s">${titre(id, nm)}<p class="cap">${phrase(id, o)}</p></div>`,
    (w + a.d + 1.5) * 1000
  ]
}

const FX = {
  ...Object.fromEntries(Object.keys(CAUSE).map(k => [k, (...a) => mort(k, ...a)])),
  envol: (id, nm) => {
    const aile = s =>
      `<g transform="${s < 0 ? 'translate(100 0) scale(-1 1)' : ''}"><g class="an" style="transform-origin:100% 80%;animation:balan .7s .9s 4 both"><path d="M8 26C-16 -12 -48 -30 -84 -26q2 16 13 22-5 9 11 19-3 10 15 16-1 10 18 11 3 10 35 8z" fill="#fdf8e8"/><path d="M8 28C-12 4 -32 -8 -54 -10q4 12 14 16 -1 8 13 13 1 9 13 10 6 6 22 4z" fill="#f6dd92"/></g></g>`
    return [
      'sun',
      `<div class="rays" style="--rc:#f6dd92;top:38%">${repeter(12, k => `<i style="--k:${k}"></i>`)}</div><div class="vic cache" style="--t:.9s"><div class="av">${tuileDos()}</div><div class="in0"><div class="lay" ${anim(1.8, 2.1, 'none', 'translateY(-95vh) scale(.7)', { e: 'cubic-bezier(.5,0,.75,.6)' }).replace('class="an "', '')}><div class="lay" style="transform:scale(.66)">${dessin(`<g ${anim(0.5, 0.6, 'scaleX(0)', 'none', { s: 'transform-box:view-box;transform-origin:50% 50%', e: 'cubic-bezier(.2,1.5,.4,1)' })}>${aile(1) + aile(-1)}</g>`)}${tuile(id)}${dessin(`<ellipse ${anim(0.4, 0.9, 'translateY(-40px)', 'none', { oa: 0 })} cx="50" cy="-15" rx="30" ry="8" fill="none" stroke="#f1c644" stroke-width="5"/>`)}</div></div>${dessin(eclats(12, 2.2, papier(['#fdf8e8', '#f8e8bb'], 5), { r: 60, g: 70, d: 2 }))}</div></div><div style="--t:1s">${titre(id, nm)}<p class="cap">C'était exactement son plan.</p></div>`,
      4200
    ]
  },
  grace: (id, nm) => [
    '',
    cadre(
      '#2c3350',
      dessin(
        `<g ${anim(0.25, 1.3, 'none', 'scaleY(0)', { c: 'bas' })}>${flammes(['#b8321d', '#b8321d', '#ec5a34'], 0.4)}</g>`
      ) +
        dessin(buches) +
        calque(tuile(id), 'animation:saut 1.3s 1.75s both') +
        dessin(
          eclats(20, 1.6, papier(['#f1c644', '#ff9cbe', '#9bd14a', '#fdf8e8', '#ec5a34'], 4), {
            r: 100,
            g: -10,
            d: 1.8
          })
        ),
      1.6
    ) +
      foule +
      `<div style="--t:1.8s">${titre(id, nm)}<p class="cap">Gracié ! On ne brûle pas un innocent pareil.</p></div>`,
    4200
  ],
  voile: () => [
    '',
    cadre(
      '#171a26',
      `<div class="lay" ${anim(0.7, 1, 'none', 'translate(-130%,10%) rotate(-20deg)', { e: 'ease-in', ob: 0 }).replace('class="an "', '')}>${tuileDos()}</div><div class="lay" ${anim(0.6, 0.6, 'translate(150%,-10%) rotate(24deg)', 'none', { e: 'cubic-bezier(.2,1.2,.4,1)' }).replace('class="an "', '')}>${tuile('servante')}</div>` +
        dessin(eclats(8, 1.1, papier(['#f6ebcf', '#b2b9d2'], 4), { r: 80, d: 1.4 })),
      0.8,
      0
    ) +
      `<div style="--t:.8s"><h2>La Servante Dévouée</h2><p class="cap">Elle prend sa carte, et sa place.</p></div>`,
    2700
  ],
  nuit: () => [
    'tab',
    `<div class="ptx pt va${photosCartes.fond ? ' perso' : ''}"><div class="pay"><img class="nu" src="${photosCartes.fond ? vue('fond') : DECOR.nuit}" alt=""></div><div class="pay"><svg class="ptv" viewBox="0 0 1200 760">${photosCartes.fond ? '' : [0, 1, 2].map(k => `<circle ${anim(1.5, 1.1 + k * 0.28, 'none', 'none', { k: 'onde' })} cx="738" cy="345" r="110" fill="none" stroke="#f8e8bb" stroke-width="3"/>`).join('')}${repeter(5, k => `<g ${anim(2.4, 0.7 + k * 0.16, `translate(${k % 2 ? -300 : 300}px,80px) scale(.6)`, `translate(${k % 2 ? 300 : -300}px,${-170 - k * 34}px)`, { k: 'pp', e: 'linear' })}><path d="M600 330q-9 -13 -24 -7q6 3 5 11q8 -3 12 3l7 5 7 -5q4 -6 12 -3q-1 -8 5 -11q-15 -6 -24 7z" fill="#0a0b11"/></g>`)}</svg></div></div><h2>${partie.round < 2 ? 'Première nuit' : 'Nuit ' + partie.round}</h2>`,
    2900
  ],
  jour: () => [
    'sun tab',
    `<div class="ptx pt vb"><div class="pay"><img src="${DECOR.jour}" alt=""><svg class="ptv" viewBox="0 0 1200 760">${repeter(5, k => `<g ${anim(2.2, 0.4 + k * 0.15, 'translate(-300px,60px)', `translate(${220 + k * 40}px,${-70 - k * 20}px)`, { e: 'linear', k: 'pp' })}><path d="M${520 + k * 30} ${300 - k * 26}q12 -14 24 0q12 -14 24 0" stroke="#33222a" stroke-width="4.5" fill="none"/></g>`)}</svg></div></div><h2>Le jour se lève</h2>`,
    2700
  ],
  fin: k => {
    const w = VICTOIRES.find(x => x[0] === k)
    const clair = k === 'village' || k === 'ange'
    const C = {
      village: ['#b8321d', '#fbf3dc', '#f1c644'],
      loups: ['#ec5a34', '#b8321d'],
      blanc: ['#fdf8e8', '#b2b9d2'],
      amoureux: ['#ff7dab', '#ff9cbe'],
      ange: ['#fdf8e8', '#f8e8bb']
    }[k] || ['#f1c644', '#f6ebcf']
    const en = ROLES.filter(q => present(q.id))
      .sort((a, b) => (vivants(b.id) > 0) - (vivants(a.id) > 0))
      .map(q => q.id)
    const l = [
      ...new Set(
        k === 'village'
          ? en.filter(i => role[i].camp === 'v')
          : k === 'loups'
            ? en.filter(i => LOUPS.includes(i) && i !== 'blanc')
            : k === 'amoureux'
              ? (partie.marks.love || []).map(roleDe)
              : k === 'personne'
                ? en
                : [k]
      )
    ]
      .filter(i => role[i])
      .slice(0, 5)
    const m = l.length
      ? l
      : { village: ['villageois', 'voyante', 'sorciere'], amoureux: ['cupidon', 'villageois'] }[k] || ['loup']
    const n = m.length
    return [
      clair ? 'sun' : '',
      `<div class="sky" style="background:${clair ? '#e9b23f' : k === 'amoureux' ? '#2c3350' : k === 'loups' ? '#1f2437' : '#0d0f17'}"></div><div class="rays" style="--rc:${clair ? '#f6dd92' : k === 'loups' ? '#353d5a' : '#1f2437'};top:43%">${repeter(12, q => `<i style="--k:${q}"></i>`)}</div><div class="vic" style="--t:.8s">${m
        .map((id, i) => {
          const a = (i - (n - 1) / 2) * (n > 3 ? 16 : 20)
          const z = n > 3 ? 0.56 : n > 1 ? 0.64 : 1
          return `<div class="lay eventail" style="transform:rotate(${a}deg)">${calqueAnime(0.8, 0.15 + i * 0.12, 'translateY(90vh) rotate(14deg)', 'none', `<div class="lay${k === 'personne' ? ' gris' : ''}" style="transform:scale(${z})">${volte(tuileDos(), tuile(id), 1 + i * 0.16)}</div>`, { e: 'cubic-bezier(.2,1,.3,1)' })}</div>`
        })
        .join(
          ''
        )}${k === 'personne' ? '' : dessin(repeter(2, q => eclats(11, 0.8 + q * 0.6, papier(C, 5), { r: 105, d: 1.9 })))}</div><div style="--t:.8s"><h2>${w[1]}</h2><p class="cap">${k === 'personne' ? 'Le silence a gagné.' : k === 'loups' || k === 'amoureux' ? 'ont gagné !' : 'a gagné !'}</p></div>`,
      4600
    ]
  },
  pluie: () => {
    const a = rolesDe(partie.cast)
    return [
      'rain',
      repeter(
        Math.min(18, Math.max(12, a.length)),
        k =>
          `<div class="fall" style="--k:${k};--x:${hasardEntier(88)};--d:${hasardEntier(14)};--r:${hasardEntier(700) - 350}">${k % 3 === 2 ? tuileDos() : tuile(a[k % a.length].id)}</div>`
      ),
      7600
    ]
  }
}
function arreterFx() {
  clearTimeout(fxTimer)
  fxFile = []
  fxRetour = null
  sortir()
}

const ANIMES = '.an,[style*="animation"]'
function calques(root) {
  const NS = 'http://www.w3.org/2000/svg'
  const P = 8
  for (const svg of root.querySelectorAll('svg')) {
    if (!svg.querySelector(ANIMES)) continue
    const vb = svg.viewBox.baseVal
    const cs = getComputedStyle(svg)
    const W = parseFloat(cs.width)
    const H = parseFloat(cs.height)
    const o = svg.classList.contains('ov')
    const par = svg.getAttribute('preserveAspectRatio') || ''
    const k = o ? W / 100 : Math.max(W / vb.width, H / vb.height)
    const ox = o ? 0 : (W - vb.width * k) / 2
    const oy =
      o || par.includes('YMin') ? 0 : par.includes('YMax') ? H - vb.height * k : (H - vb.height * k) / 2
    const q = svg.getBoundingClientRect()
    const ecran = [
      (-q.left - ox) / k - 14,
      (-q.top - oy) / k - 14,
      (innerWidth - q.left - ox) / k + 14,
      (innerHeight - q.top - oy) / k + 14
    ]
    const box = document.createElement('div')
    box.className = svg.getAttribute('class') + ' cq'
    const cadrer = (b, cl) => {
      let x = b.x - P
      let y = b.y - P
      let X = b.x + b.width + P
      let Y = b.y + b.height + P
      if (cl) {
        if (X - x > cl[2] - cl[0]) {
          x = Math.max(x, cl[0])
          X = Math.min(X, cl[2])
        }
        if (Y - y > cl[3] - cl[1]) {
          y = Math.max(y, cl[1])
          Y = Math.min(Y, cl[3])
        }
      }
      return [x, y, Math.max(0, X - x), Math.max(0, Y - y)]
    }
    const image2d = (n, b, div, px, py, cl) => {
      const [x, y, w, h] = cadrer(b, cl)
      const s = document.createElementNS(NS, 'svg')
      s.setAttribute('viewBox', [x, y, w, h].join(' '))
      s.style.cssText = `left:${(x - px) * k}px;top:${(y - py) * k}px;width:${w * k}px;height:${h * k}px`
      s.append(n)
      div.append(s)
    }
    const enfants = (el, div, px, py, cl) => {
      let st = []
      const fixe = () => {
        if (!st.length) return
        const g = document.createElementNS(NS, 'g')
        el.append(g)
        g.append(...st)
        st = []
        image2d(g, g.getBBox(), div, px, py, cl)
      }
      for (const n of [...el.children]) {
        if (n.matches(ANIMES)) {
          fixe()
          bouge(n, div, px, py, cl)
        } else if (n.querySelector(ANIMES)) {
          fixe()
          const t = n.transform.baseVal.consolidate()
          const m = t && t.matrix
          const d = document.createElement('div')
          d.style.cssText = `position:absolute;left:${-px * k}px;top:${-py * k}px;width:0;height:0;transform-origin:0 0;${m ? `transform:matrix(${m.a},${m.b},${m.c},${m.d},${m.e * k},${m.f * k})` : ''}`
          div.append(d)
          enfants(n, d, 0, 0, m ? null : cl)
        } else st.push(n)
      }
      fixe()
    }
    const bouge = (n, div, px, py, cl) => {
      const b = n.getBBox()
      const [x, y, w, h] = cadrer(b, cl)
      const css = n.getAttribute('style') || ''
      const c = n.classList
      const t = css.match(/transform-origin:\s*([\d.]+)%?\s+([\d.]+)%?/)
      const p = t
        ? [t[1] / 100, t[2] / 100]
        : c.contains('bas')
          ? [0.5, 1]
          : c.contains('hau')
            ? [0.5, 0]
            : [0.5, 0.5]
      const vue = css.includes('view-box')
      const X = vue ? vb.width * p[0] : b.x + b.width * p[0]
      const Y = vue ? vb.height * p[1] : b.y + b.height * p[1]
      const d = document.createElement('div')
      d.style.cssText =
        css.replace(/transform-(box|origin):[^;]*;?/g, '').replace(/(-?[\d.]+)px/g, (_, v) => v * k + 'px') +
        `;position:absolute;left:${(x - px) * k}px;top:${(y - py) * k}px;width:${w * k}px;height:${h * k}px;transform-origin:${(X - x) * k}px ${(Y - y) * k}px`
      div.append(d)
      if (n.tagName === 'g') enfants(n, d, x, y, cl)
      else {
        n.removeAttribute('style')
        n.removeAttribute('class')
        image2d(n, b, d, x, y, cl)
      }
    }
    svg.before(box)
    enfants(svg, box, -ox / k, -oy / k, ecran)
    svg.remove()
  }
}

const imageSuivante = () =>
  new Promise(ok => {
    const t = setTimeout(ok, 120)
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        clearTimeout(t)
        ok()
      })
    )
  })
function sortir() {
  if ($('fx')?.classList.contains('ciel')) $('fx').style.setProperty('--fo', '.8s')
  $('stage').classList.remove('att')
  const o = $('fx')
  if (!o) return
  o.removeAttribute('id')
  o.classList.add('fxo')
  setTimeout(
    () => {
      o.remove()
      if (!$('fx')) cinema.stop()
    },
    o.classList.contains('ciel') ? 820 : 420
  )
}

function filmer([k, id, nm, o = {}]) {
  if (k === 'pluie' || !cinema.pret()) return null
  if (k === 'nuit')
    return {
      scene: cinema.ciel(1, 2.7),
      vue: [
        'ciel nuit',
        `<div><h2><span>${partie.round < 2 ? 'Première nuit' : 'Nuit ' + partie.round}</span></h2><p class="cap"><span>Le village s'endort.</span></p></div>`,
        3700
      ]
    }
  if (k === 'jour')
    return {
      scene: cinema.ciel(-1, 2.5),
      vue: [
        'ciel sun',
        `<div><h2><span>${partie.round === 1 ? 'Premier jour' : 'Jour ' + partie.round}</span></h2><p class="cap"><span>Le jour se lève.</span></p></div>`,
        3500
      ]
    }
  const dl = PERIR[k]?.h ? PERIR[k].h + (PERIR[k].retard || 0) - 1.75 : 0
  const t = x => `<div style="--t:${(1.9 + dl).toFixed(2)}s">${x}</div>`
  if (k === 'voile')
    return {
      scene: cinema.voile(),
      vue: [
        'cine',
        '<div style="--t:1.7s"><h2>La Servante Dévouée</h2><p class="cap">Elle prend sa carte, et sa place.</p></div>',
        3500
      ]
    }
  if (k === 'fin') {
    const w = VICTOIRES.find(x => x[0] === id)
    const en = ROLES.filter(q => present(q.id))
      .sort((a, b) => (vivants(b.id) > 0) - (vivants(a.id) > 0))
      .map(q => q.id)
    const l = [
      ...new Set(
        id === 'village'
          ? en.filter(i => role[i].camp === 'v')
          : id === 'loups'
            ? en.filter(i => LOUPS.includes(i) && i !== 'blanc')
            : id === 'amoureux'
              ? (partie.marks.love || []).map(roleDe)
              : id === 'personne'
                ? en
                : [id]
      )
    ]
      .filter(i => role[i])
      .slice(0, 5)
    const m = l.length
      ? l
      : { village: ['villageois', 'voyante', 'sorciere'], amoureux: ['cupidon'] }[id] || ['loup']
    const clair = id === 'village' || id === 'ange'
    const F = {
      village: ['#ffcf5a', '#fff3c8', 1, 90],
      loups: ['#ff4a2a', '#ffb06b', 0, 200],
      amoureux: ['#ff8fb4', '#ffd9e4', 4, 80],
      blanc: ['#cfe6ff', '#ffffff', 5, 220],
      personne: ['#8a8f9c', '#c9cad6', 5, 120],
      ange: ['#fff2c8', '#ffffff', 4, 60]
    }[id] || ['#e6b43c', '#fff0c0', 4, 70]
    return {
      scene: cinema.fin(m, {
        e: rvb(F[0]),
        c2: rvb(F[1]),
        p: F[2],
        np: F[3],
        c: rvb(F[0]).map(x => x * 0.75),
        gr: id === 'personne' ? 1 : 0
      }),
      vue: [
        'cine',
        `<div style="--t:1.2s"><h2>${w[1]}</h2><p class="cap">${id === 'personne' ? 'Le silence a gagné.' : ['loups', 'amoureux'].includes(id) ? 'ont gagné !' : 'a gagné !'}</p></div>`,
        6200
      ]
    }
  }
  if (!carte(id)) return null
  const mot =
    k === 'envol'
      ? "C'était exactement son plan."
      : k === 'grace'
        ? 'Gracié ! On ne brûle pas un innocent pareil.'
        : phrase(id, { ...o, k })
  return {
    scene: sceneMort(k, id, o),
    vue: [
      'cine',
      t(
        `<h2>${nm ? `${nm}<small>${role[id]?.name || carte(id).name}</small>` : role[id]?.name || carte(id).name}</h2><p class="cap">${mot}</p>`
      ),
      4300 + Math.max(0, dl) * 1000
    ]
  }
}

async function jouerFx() {
  clearTimeout(fxTimer)
  const q = fxFile.shift()
  if (!q) {
    sortir()
    const b = fxRetour
    fxRetour = null
    if (b) b()
    return
  }
  const film = filmer(q)
  const [cls, html, ms] = film ? film.vue : FX[q[0]](q[1], q[2], q[3])
  const e = document.createElement('div')
  const vieux = $('fx')
  if (vieux) vieux.removeAttribute('id')
  e.id = 'fx'
  e.className = 'fx mes ' + cls
  e.innerHTML = html + (cls === 'rain' ? '' : '<small>Touche pour passer</small>')
  e.onclick = jouerFx
  document.body.append(e)
  try {
    calques(e)
  } catch {}
  if (e.querySelector('.cache')) {
    e.style.setProperty('--r', '.8s')
    for (const n of e.querySelectorAll('[style*="animation"]')) {
      if (n.style.animationIterationCount !== 'infinite')
        n.style.animationDelay = (parseFloat(n.style.animationDelay) || 0) + 0.8 + 's'
    }
  }
  await Promise.all([
    imageSuivante(),
    Promise.race([
      Promise.all([...e.querySelectorAll('img')].slice(0, 8).map(i => i.decode?.().catch(() => {}))),
      new Promise(ok => setTimeout(ok, 160))
    ])
  ])
  if (film) {
    let rate = 0
    try {
      await cinema.prepare(film.scene)
    } catch {
      rate = 1
    }
    if (rate && film.scene.ciel) return jouerFx()
    if (!e.isConnected || e.id !== 'fx') return
    cinema.joue(e, film.scene)
  }
  if (vieux) {
    if (cls === 'rain') {
      vieux.classList.add('fxo')
      setTimeout(() => vieux.remove(), 420)
    } else setTimeout(() => vieux.remove(), 340)
  }
  if (!e.isConnected || e.id !== 'fx') return
  e.classList.remove('mes')
  const plus = e.querySelector('.cache') ? 800 : 0
  fxTimer = setTimeout(jouerFx, ms + plus)
}

function lancerFx(l) {
  if (cinema.pret()) l = l.filter(x => x[0] !== 'pluie')
  if (!partie.anim || !l.length || matchMedia('(prefers-reduced-motion:reduce)').matches) return
  fxFile = l
  $('stage').classList.add('att')
  jouerFx()
}

const ETAPES_JOUR = [
  'intro',
  'groupes',
  'aube',
  'ours',
  'event',
  'capitaine',
  'capitaine0',
  'garde',
  'debat',
  'vote',
  'suite'
]
let chrono = 0
let finChrono = 0
const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0')
function arreterChrono() {
  clearInterval(chrono)
  chrono = 0
  finChrono = 0
}

function silence() {
  try {
    speechSynthesis.cancel()
  } catch {}
}

let appelN = 0
async function pret() {
  const n = ++appelN
  const l = [...document.querySelectorAll('#stage .flip img')]
  await Promise.race([
    Promise.all(l.map(i => (i.decode ? i.decode().catch(() => {}) : 0))),
    new Promise(ok => setTimeout(ok, 400))
  ])
  await imageSuivante()
  if (n === appelN && !$('fx') && !fxFile.length) $('stage').classList.remove('att')
}
