const feu = (() => {
  let raf = 0
  let cib = []
  let jour = 0
  let der = 0
  let lum = {}
  const E = Array.from({ length: 22 }, (_, i) => ({
    t: i / 22,
    x: Math.random() * 2 - 1,
    v: 0.6 + Math.random() * 0.7,
    s: 0.6 + Math.random(),
    k: Math.random() * 9
  }))
  const on = () => !!partie.anim && !matchMedia('(prefers-reduced-motion:reduce)').matches
  const bruit = (t, k) =>
    Math.sin(t * 7.3 + k) * 0.5 + Math.sin(t * 12.7 + k * 2.3) * 0.3 + Math.sin(t * 19.1 + k * 4.1) * 0.2
  function flamme(x, w, h, dx, t, k, c) {
    const g = []
    const d = []
    const n = 12
    for (let i = 0; i <= n; i++) {
      const u = i / n
      const l = w * Math.pow(Math.sin(Math.PI * Math.pow(u * 0.94 + 0.05, 0.62)), 1) * (1 - 0.18 * u)
      const m = dx + Math.pow(u, 1.6) * w * 0.75 * bruit(t - u * 0.22, k)
      g.push([m - l, -h * u])
      d.push([m + l, -h * u])
    }
    x.beginPath()
    x.moveTo(...g[0])
    for (let i = 1; i < g.length; i++) {
      const a = g[i - 1]
      const b = g[i]
      x.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
    }
    x.lineTo(dx + w * 0.6 * bruit(t - 0.22, k), -h * 1.09)
    for (let i = d.length - 1; i > 0; i--) {
      const a = d[i]
      const b = d[i - 1]
      x.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
    }
    x.quadraticCurveTo(dx, h * 0.09, g[0][0], g[0][1])
    x.closePath()
    x.fillStyle = c
    x.fill()
  }
  function dessine(cv, t) {
    const w = cv.clientWidth
    if (!w) return
    const p = Math.min(devicePixelRatio || 1, 2, 900 / w)
    const n = Math.round(w * p)
    if (cv.width !== n || cv.height !== n) cv.width = cv.height = n
    const x = cv.getContext('2d')
    const s = parseFloat(getComputedStyle(cv.parentNode).getPropertyValue('--s')) || 60
    x.setTransform(p, 0, 0, p, 0, 0)
    x.clearRect(0, 0, w, w)
    x.translate(w / 2, w / 2)
    const R = w / 2 - s - 16
    const f = 1 + 0.035 * bruit(t * 0.7, 1)
    const q = Math.min(R * 0.92, 170) / 100
    if (!jour) {
      for (const [r, a] of [
        [1, 0.075],
        [0.76, 0.09],
        [0.5, 0.13]
      ]) {
        x.beginPath()
        x.arc(0, 0, R * r * (1 + (f - 1) * (2 - r)), 0, 7)
        x.fillStyle = `rgba(255,150,50,${a})`
        x.fill()
      }
    } else {
      x.beginPath()
      x.arc(0, 0, R, 0, 7)
      x.fillStyle = 'rgba(70,45,50,.075)'
      x.fill()
    }
    for (const k in lum) {
      if (!cib.some(c => c.i == k)) lum[k] -= 0.06
    }
    for (const c of cib) lum[c.i] = Math.min(1, (lum[c.i] || 0) + 0.06)
    for (const c of cib) {
      const a = c.a - Math.PI / 2
      const o = Math.asin(Math.min(0.9, (s * 0.62) / (w / 2 - s / 2))) * 1.06
      const l = (w / 2 - s * 0.5) * (lum[c.i] || 0)
      x.beginPath()
      x.moveTo(0, 0)
      x.arc(0, 0, l, a - o, a + o)
      x.closePath()
      x.fillStyle = jour
        ? `rgba(176,38,20,${0.13})`
        : `rgba(255,200,61,${(0.25 + 0.05 * bruit(t, c.i)).toFixed(3)})`
      x.fill()
    }
    for (const k in lum) {
      if (lum[k] <= 0) delete lum[k]
    }
    for (let i = 0; i < 13; i++) {
      const a = (i / 13) * 6.2832 + 0.2
      const r = 47 * q
      x.save()
      x.translate(Math.cos(a) * r, Math.sin(a) * r * 0.86 + 11 * q)
      x.rotate(a * 1.7)
      x.beginPath()
      x.ellipse(0, 0, (9.2 + (i % 3) * 1.3) * q, (7.2 + (i % 2)) * q, 0, 0, 7)
      x.fillStyle = jour ? (i % 2 ? '#b9a796' : '#a89585') : i % 2 ? '#6a5475' : '#584565'
      x.fill()
      x.restore()
    }
    x.save()
    x.translate(0, 14 * q)
    for (const [a, l] of [
      [-0.42, 35],
      [0.42, 35],
      [0, 31],
      [1.2, 20],
      [-1.2, 20]
    ]) {
      x.save()
      x.rotate(a)
      x.beginPath()
      x.roundRect(-l * q, -6 * q, l * 2 * q, 12 * q, 6 * q)
      x.fillStyle = jour ? '#4a3a3c' : '#6b3f2a'
      x.fill()
      for (const b of [-1, 1]) {
        x.beginPath()
        x.arc(b * (l - 6) * q, 0, 4.6 * q, 0, 7)
        x.fillStyle = jour ? '#6d5a58' : '#e2b078'
        x.fill()
      }
      x.restore()
    }
    if (jour) {
      for (let i = 0; i < 7; i++) {
        x.beginPath()
        x.arc((((i * 37) % 50) - 25) * q, (((i * 17) % 14) - 7) * q, (2.2 + (i % 3)) * q, 0, 7)
        x.fillStyle = `rgba(255,110,40,${(0.45 + 0.4 * bruit(t * 0.35, i)).toFixed(2)})`
        x.fill()
      }
      for (const e of E.slice(0, 8)) {
        const u = (t * 0.09 * e.v + e.t) % 1
        x.beginPath()
        x.arc((e.x * 9 + Math.sin(u * 5 + e.k) * 13 * u) * q, -u * 112 * q, (5 + 17 * u) * q, 0, 7)
        x.fillStyle = `rgba(120,100,105,${(0.17 * Math.sin(Math.PI * u)).toFixed(3)})`
        x.fill()
      }
    } else {
      const H = 1 + 0.07 * bruit(t, 3)
      flamme(x, 17 * q, 58 * q * H, -19 * q, t, 2, '#e5432b')
      flamme(x, 17 * q, 62 * q * H, 19 * q, t, 5, '#e5432b')
      flamme(x, 30 * q, 100 * q * H, 0, t, 0, '#e5432b')
      flamme(x, 11 * q, 38 * q * H, -16 * q, t, 2.4, '#ff8a1f')
      flamme(x, 11 * q, 42 * q * H, 16 * q, t, 5.4, '#ff8a1f')
      flamme(x, 22 * q, 76 * q * H, 0, t, 0.4, '#ff8a1f')
      flamme(x, 14 * q, 52 * q * H, 0, t, 0.9, '#ffc83d')
      flamme(x, 7 * q, 28 * q * H, 0, t, 1.4, '#fff1c9')
      for (const e of E) {
        const u = (t * 0.34 * e.v + e.t) % 1
        x.beginPath()
        x.arc(
          (e.x * 20 + Math.sin(u * 6 + e.k) * 17 * u + e.x * 24 * u) * q,
          -(18 + u * 128) * q,
          Math.max(0.1, 2.3 * e.s * (1 - u)) * q,
          0,
          7
        )
        x.fillStyle = u < 0.5 ? '#ffc83d' : '#ff8a1f'
        x.fill()
      }
    }
    x.restore()
  }
  function boucle(n) {
    raf = 0
    const cv = [...document.querySelectorAll('canvas.feu')].find(c => c.offsetParent)
    if (!cv || document.hidden) return
    if (on()) {
      if (n - der > 24) {
        der = n
        dessine(cv, n / 1000)
      }
      raf = requestAnimationFrame(boucle)
    } else {
      for (const c of cib) lum[c.i] = 1
      dessine(cv, 1.3)
    }
  }
  const va = () => {
    if (!raf) raf = requestAnimationFrame(boucle)
  }
  document.addEventListener('visibilitychange', va)
  return {
    va,
    cible(l) {
      cib = l
      va()
    },
    temps(j) {
      jour = j
      va()
    }
  }
})()
