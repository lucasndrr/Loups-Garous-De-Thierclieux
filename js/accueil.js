const mur = (() => {
  const N = 48
  const quartier = c =>
    `M50 19A31 31 0 0 1 50 81A${(31 * Math.abs(c)).toFixed(1)} 31 0 0 ${c > 0 ? 0 : 1} 50 19Z`
  const base = k => {
    const p = ((k % 24) + 0.5) / 24
    return { c: Math.cos(2 * Math.PI * p), vx: p < 0.5 ? 1 : -1, vy: 0 }
  }
  const lune = k => {
    const b = base(k)
    return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="31" fill="#3a2e48"/><path d="${quartier(b.c)}" fill="#ffeecb" transform="rotate(${b.vx < 0 ? 180 : 0} 50 50)"/></svg>`
  }
  let cle = ''
  let l = []
  let t = 0
  const T = () => [...$('mur').children]
  const face = (e, id) => {
    const b = e.lastElementChild
    if (b.dataset.id === id) return
    b.dataset.id = id
    b.innerHTML = `<img src="${vue(id)}" alt="">`
  }
  const E = []
  const P = { x: 0, y: 0, on: 0 }
  let animNom = 0
  let boites = null
  const mesure = () => {
    boites = T().map(e => ({ x: e.offsetLeft + e.offsetWidth / 2, y: e.offsetTop + e.offsetHeight / 2 }))
    const m = $('mur').getBoundingClientRect()
    boites.m = m
  }
  function vers() {
    animNom = 0
    const t = T()
    if (!$('setup').classList.contains('acc') || !t.length) return
    if (!boites) mesure()
    let reste = 0
    const on = P.on && !calme()
    const px = P.x - boites.m.left
    const py = P.y - boites.m.top
    const L = Math.max(420, innerWidth * 0.34)
    t.forEach((e, i) => {
      const q = boites[i]
      const b = base(i)
      const z = E[i] || (E[i] = { rx: 0, ry: 0, s: 1, o: 0, ...b })
      const dx = px - q.x
      const dy = py - q.y
      const d = Math.hypot(dx, dy) || 1
      const f = Math.exp(-((d / L) ** 2))
      const but = on
        ? {
            rx: -Math.max(-1, Math.min(1, dy / L)) * 22 * f,
            ry: Math.max(-1, Math.min(1, dx / L)) * 22 * f,
            s: 1 + 0.07 * Math.exp(-((d / 150) ** 2)),
            o: e.classList.contains('ret') ? 0.62 * (1 - f) : 0,
            c: Math.max(-1, Math.min(0.86, -1 + (d / L) * 1.15)),
            vx: dx / d,
            vy: dy / d
          }
        : { rx: 0, ry: 0, s: 1, o: 0, ...b }
      let m = 0
      for (const k in but) {
        const v = (but[k] - z[k]) * 0.13
        z[k] += v
        m = Math.max(m, Math.abs(v) / (k[0] === 'r' ? 20 : 1))
      }
      if (m > 0.0004) {
        reste = 1
        e.style.transform = `perspective(760px) rotateX(${z.rx.toFixed(2)}deg) rotateY(${z.ry.toFixed(2)}deg) scale(${z.s.toFixed(4)})`
        e.style.setProperty('--o', z.o.toFixed(3))
        e.style.zIndex = z.s > 1.02 ? 2 : ''
        const p = e.firstElementChild.querySelector('path')
        if (p) {
          p.setAttribute('d', quartier(z.c))
          p.setAttribute(
            'transform',
            `rotate(${((Math.atan2(z.vy, z.vx) * 180) / Math.PI).toFixed(1)} 50 50)`
          )
        }
      }
    })
    if (reste) animNom = requestAnimationFrame(vers)
  }
  const bouge = () => {
    if (!animNom) animNom = requestAnimationFrame(vers)
  }
  const scene = () => $('mur').parentNode
  scene().addEventListener('pointermove', e => {
    P.x = e.clientX
    P.y = e.clientY
    P.on = 1
    bouge()
  })
  scene().addEventListener('pointerdown', e => {
    P.x = e.clientX
    P.y = e.clientY
    P.on = 1
    bouge()
  })
  const fin = () => {
    P.on = 0
    bouge()
  }
  document.documentElement.addEventListener('pointerleave', fin)
  for (const n of ['pointerup', 'pointercancel'])
    scene().addEventListener(n, e => {
      if (e.pointerType !== 'mouse') fin()
    })
  addEventListener('resize', () => {
    boites = null
    bouge()
  })
  function tourne(e, vite) {
    if (!e.classList.contains('ret') || !l.length) return
    const ici = new Set(T().map(x => x.lastElementChild.dataset.id))
    const q = l.filter(x => !ici.has(x) && x !== e.lastElementChild.dataset.id)
    const q2 = q.length ? q : l.filter(x => x !== e.lastElementChild.dataset.id)
    const id = q2[(Math.random() * q2.length) | 0]
    if (!id) return
    e.style.setProperty('--d', '0s')
    e.classList.remove('ret')
    setTimeout(
      () => {
        face(e, id)
        setTimeout(() => e.classList.add('ret'), 40)
      },
      vite ? 520 : 1100
    )
  }
  $('mur').addEventListener('click', e => {
    const i = e.target.closest('i')
    if (i) tourne(i, 1)
  })
  const calme = () => !partie.anim || matchMedia('(prefers-reduced-motion:reduce)').matches
  function tic() {
    clearTimeout(t)
    t = setTimeout(() => {
      if (
        $('setup').classList.contains('acc') &&
        !document.hidden &&
        !calme() &&
        !$('dlg').open &&
        l.length > 7
      ) {
        const v = T().filter(e => {
          const r = e.getBoundingClientRect()
          return (
            e.classList.contains('ret') &&
            r.top > -r.height * 0.4 &&
            r.bottom < innerHeight + r.height * 0.4 &&
            r.width
          )
        })
        const e = v[(Math.random() * v.length) | 0]
        if (e && !P.on) tourne(e)
      }
      tic()
    }, 2600)
  }
  return () => {
    if (!$('setup').classList.contains('acc')) return
    const m = $('mur')
    const k = ROLES.filter(r => photosCartes[r.id]).map(r => r.id)
    const d = photosCartes.dos ? vue('dos') : ''
    const c = k.join() + (d ? 'd' : '') + k.length
    if (c === cle) return
    const premier = !cle
    cle = c
    if (!m.firstElementChild) m.innerHTML = Array.from({ length: N }, () => '<i><u></u><u></u></i>').join('')
    const tete = [
      'loup',
      'voyante',
      'sorciere',
      'cupidon',
      'villageois',
      'chasseur',
      'salvateur',
      'petite',
      'blanc',
      'flute',
      'corbeau',
      'renard'
    ].filter(x => k.includes(x))
    l = [...tete, ...k.filter(x => !tete.includes(x))]
    T().forEach((e, i) => {
      if (d ? e.firstElementChild.dataset.d !== '1' : !e.firstElementChild.firstElementChild || e.firstElementChild.dataset.d) {
        e.firstElementChild.dataset.d = d ? '1' : ''
        e.firstElementChild.innerHTML = d ? `<img src="${d}" alt="">` : lune(i)
      }
      e.style.setProperty(
        '--d',
        premier || calme() ? '0s' : (0.05 * (i % 6) + 0.09 * ((i / 6) | 0)).toFixed(2) + 's'
      )
      e.classList.toggle('net', premier)
      if (l.length) {
        face(e, l[i % l.length])
        requestAnimationFrame(() => requestAnimationFrame(() => e.classList.add('ret')))
      } else e.classList.remove('ret')
    })
    setTimeout(() => {
      T().forEach(e => e.classList.remove('net'))
      boites = null
      bouge()
    }, 400)
    tic()
  }
})()
