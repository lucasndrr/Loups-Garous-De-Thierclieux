const bouge = () => !!partie.anim && !matchMedia('(prefers-reduced-motion:reduce)').matches
let enCours = null
function glisse(f, type, nomme) {
  if (!document.startViewTransition || !bouge() || document.hidden || enCours || $('fx')) return f()
  const n = () => (nomme ? nomme() : [])
  const mets = l =>
    l.forEach(([e, x]) => {
      if (e) e.style.viewTransitionName = x
    })
  const a = n()
  mets(a)
  document.documentElement.dataset.vt = type
  let b = []
  try {
    enCours = document.startViewTransition(() => {
      a.forEach(([e]) => {
        if (e) e.style.viewTransitionName = ''
      })
      f()
      b = n()
      mets(b)
    })
    enCours.finished
      .catch(() => {})
      .then(() => {
        b.forEach(([e]) => {
          if (e) e.style.viewTransitionName = ''
        })
        delete document.documentElement.dataset.vt
        enCours = null
      })
    enCours.ready.catch(() => {})
    enCours.updateCallbackDone.catch(() => {})
  } catch {
    enCours = null
    f()
  }
}

const tuilesVisibles = () => [
  [document.querySelector('#filt [aria-pressed=true]'), 'onglet'],
  [document.querySelector('#setup .bar'), 'barre'],
  [document.querySelector('#setup .tb'), 'haut'],
  ...($('toast').hidden ? [] : [[$('toast'), 'avis']]),
  ...[...document.querySelectorAll('#cards .t:not([hidden])')]
    .filter(t => {
      const r = t.getBoundingClientRect()
      return r.bottom > 0 && r.top < innerHeight
    })
    .slice(0, 40)
    .map(t => [t, 'c-' + (t.querySelector('.nm').dataset.i || t.querySelector('.nm').dataset.io)])
]
const vol = (() => {
  const laTuile = id =>
    document.querySelector(`#cards [data-t="${id}"] .p,#cards [data-p="${id}"] .p,#cards [data-o="${id}"] .p`)
  const puits = id => {
    const p = document.querySelector(`#plat [data-r="${id}"]`)
    return p && p.offsetParent ? p : $('hint')
  }
  const R0 = e => e?.getBoundingClientRect()
  const vu = r => r && r.width && r.bottom > 0 && r.top < innerHeight
  let av = null
  const etat = () => {
    const m = {}
    for (const k in partie.cast) {
      if (partie.cast[k]) m[k] = partie.cast[k]
    }
    for (const k in partie.opt) {
      if (partie.opt[k] && k !== 'capitaine') m['o:' + k] = 1
    }
    return m
  }
  function vole(src, a, b, o) {
    const i = new Image()
    i.src = src
    i.className = 'vole'
    i.alt = ''
    Object.assign(i.style, {
      left: a.left + 'px',
      top: a.top + 'px',
      width: a.width + 'px',
      height: a.width + 'px'
    })
    document.body.append(i)
    const dx = b.left + b.width / 2 - a.left - a.width / 2
    const dy = b.top + b.height / 2 - a.top - a.width / 2
    const s = Math.max(0.12, Math.min(b.width, b.height, o.max || 999) / a.width)
    const h = Math.min(-40, -Math.abs(dx) * 0.16)
    i.animate(
      [
        { transform: 'none', offset: 0 },
        {
          transform: `translate(${dx * 0.5}px,${dy * 0.5 + h}px) scale(${(1 + s) / 2}) rotate(${dx < 0 ? -7 : 7}deg)`,
          offset: 0.5
        },
        { transform: `translate(${dx}px,${dy}px) scale(${s})`, opacity: o.fin ?? 1, offset: 1 }
      ],
      { duration: o.d || 480, delay: o.t || 0, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'both' }
    )
      .finished.catch(() => {})
      .then(() => {
        i.remove()
        o.apres?.()
      })
  }
  $('setup').addEventListener(
    'click',
    () => {
      av = !bouge()
        ? null
        : {
            e: etat(),
            n: partie.n,
            p: Object.fromEntries([...$('plat').querySelectorAll('[data-r]')].map(x => [x.dataset.r, R0(x)])),
            h: R0($('hint'))
          }
    },
    true
  )
  function compare(a) {
    const e = etat()
    const plus = []
    const moins = []
    for (const k in e) {
      if ((e[k] || 0) > (a.e[k] || 0)) plus.push(k)
    }
    for (const k in a.e) {
      if ((a.e[k] || 0) > (e[k] || 0)) moins.push(k)
    }
    if (partie.n !== a.n) {
      const b = $('pn')
      b.animate(
        [
          { transform: `translateY(${partie.n > a.n ? 55 : -55}%)`, opacity: 0 },
          { transform: 'none', opacity: 1 }
        ],
        { duration: 260, easing: 'cubic-bezier(.2,.9,.3,1)' }
      )
    }
    if (plus.length + moins.length > 4) {
      ;[...$('plat').querySelectorAll('[data-r]')].forEach((x, i) =>
        x.animate(
          [
            { transform: 'translateY(26px) rotate(-8deg) scale(.7)', opacity: 0 },
            { transform: 'none', opacity: 1 }
          ],
          { duration: 420, delay: i * 38, easing: 'cubic-bezier(.2,1.2,.4,1)', fill: 'backwards' }
        )
      )
      ;[...$('segs').children].forEach((x, i) =>
        x.animate([{ transform: 'scaleY(0)' }, { transform: 'none' }], {
          duration: 300,
          delay: i * 22,
          easing: 'ease-out',
          fill: 'backwards'
        })
      )
      return
    }
    for (const k of moins) {
      const id = k.replace('o:', '')
      const r = a.p[id] || a.h
      if (vu(r) && vue(id) && a.p[id])
        vole(
          vue(id),
          r,
          { left: r.left - 20, top: r.top + 130, width: r.width * 0.5, height: r.width * 0.5 },
          { d: 380, fin: 0 }
        )
    }
    for (const k of plus) {
      const id = k.replace('o:', '')
      const t = laTuile(id)
      const r = R0(t)
      const q = puits(id)
      const b = R0(q)
      if (!vu(r) || !vue(id) || !b || !b.width) continue
      const c = q !== $('hint')
      if (c && !a.p[id]) q.style.visibility = 'hidden'
      vole(vue(id), r, b, {
        max: 44,
        ...(c ? { max: 999 } : {}),
        apres: () => {
          q.style.visibility = ''
          ;(c ? q : $('hint').querySelector('b')).animate(
            [{ transform: 'scale(1.18)' }, { transform: 'none' }],
            { duration: 260, easing: 'cubic-bezier(.2,1.4,.4,1)' }
          )
        }
      })
    }
    const s = [...$('segs').children]
    const n = Object.entries(e).reduce((x, [k, v]) => x + (k.startsWith('o:') ? 0 : v), 0)
    const m = Object.entries(a.e).reduce((x, [k, v]) => x + (k.startsWith('o:') ? 0 : v), 0)
    if (n > m)
      s.slice(m, n).forEach(x =>
        x.animate([{ transform: 'scaleY(2.1)' }, { transform: 'none' }], {
          duration: 340,
          easing: 'cubic-bezier(.2,1.4,.4,1)'
        })
      )
  }
  return {
    fin() {
      if (av && bouge() && !enCours)
        try {
          compare(av)
        } catch {}
      av = null
    }
  }
})()
