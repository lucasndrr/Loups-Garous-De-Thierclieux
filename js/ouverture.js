const CH = {
  avance: 0,
  debut: Date.now(),
  courte: false,
  finie: false,

  set(n) {
    if (n <= this.avance) return
    this.avance = n
    const barre = document.getElementById('chb')
    if (barre) barre.style.transform = `scaleX(${n})`
  },

  fin(vite) {
    const el = document.getElementById('ch')
    if (!el || this.finie) return
    this.finie = true
    clearInterval(this.minuteur)
    this.set(1)
    try {
      sessionStorage.setItem('meneur-vu', '1')
    } catch {}

    if (vite || matchMedia('(prefers-reduced-motion:reduce)').matches) {
      el.style.transition = 'opacity .4s'
      el.style.opacity = 0
      setTimeout(() => el.remove(), 420)
      return
    }

    const attente = (this.courte ? 850 : 2850) - (Date.now() - this.debut)
    setTimeout(() => {
      const html = document.documentElement
      el.classList.add('fin')
      html.classList.add('ouvre')
      setTimeout(() => el.remove(), 740)
      setTimeout(() => html.classList.remove('ouvre'), 2200)
    }, Math.max(60, attente))
  }
}

try {
  if (sessionStorage.getItem('meneur-vu')) {
    CH.courte = true
    document.getElementById('ch').classList.add('court')
  }
} catch {}

try {
  const { f: images } = JSON.parse(localStorage.getItem('meneur-ouverture') || '{}')
  const valide = x => /^data:image\/jpeg;base64,[\w+/=]+$/.test(x)
  if (images && images.length === 5 && images.every(valide)) {
    document.querySelectorAll('#ch .pq u').forEach((u, i) => {
      if (!CH.courte || i === 4) u.innerHTML = `<img src="${images[i]}" alt="">`
    })
  }
} catch {}

CH.minuteur = setInterval(() => {
  if (CH.avance < 0.42) CH.set(CH.avance + 0.035)
}, 160)
setTimeout(() => CH.fin(true), 9000)
