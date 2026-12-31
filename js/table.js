const table = (() => {
  let neufT = 0
  const bougeT = () => partie.anim && !matchMedia('(prefers-reduced-motion:reduce)').matches
  const RAD = Math.PI / 180
  const mod = a => ((((a + 180) % 360) + 360) % 360) - 180
  const tel = () => matchMedia('(pointer:coarse)').matches && 'DeviceOrientationEvent' in window
  let brut = null
  let cap = 0
  let zero = null
  let suit = 0
  let cale = 0
  let echange = -1
  let grp = 0
  let raf = 0
  let edit = 0
  let etape = ''
  let vu = -1
  let garde = 0
  const T = () => partie.tab || []
  const nb = () => (partie.view === 'play' ? partie.tab?.length || partie.n : Math.max(1, partie.n))
  const cles = () =>
    ROLES.flatMap(r => Array.from({ length: partie.cast[r.id] || 0 }, (_, i) => r.id + ':' + i))
  const bon = k => {
    const [a, b] = (k || '').split(':')
    return !!role[a] && +b < (partie.cast[a] || 0)
  }
  const nomK = k => {
    const [a, b] = k.split(':')
    return prenomDe(a, +b)
  }
  const egal = (a, b) => a && b && a.toLowerCase() === b.toLowerCase()
  const poser = (i, k) => {
    const t = partie.tab
    const av = t[i].k
    if (av && av !== k && t[i].n && egal(nomK(av), t[i].n)) changerPrenom(av, '')
    t.forEach((x, j) => {
      if (j !== i && x.k === k) x.k = ''
    })
    t[i].k = k
    if (k && t[i].n) changerPrenom(k, t[i].n, 1)
    else if (k && nomK(k)) t[i].n = nomK(k)
  }
  function accorder() {
    const n = nb()
    const t = (partie.tab || []).map(x => ({ n: propre(x.n, 20), k: bon(x.k) ? x.k : '' }))
    while (t.length < n) t.push({ n: '', k: '' })
    while (t.length > n) {
      const i = t.findLastIndex(x => !x.n && !x.k)
      t.splice(i < 0 ? t.length - 1 : i, 1)
    }
    partie.tab = t
    for (const k of cles()) {
      const x = nomK(k)
      if (!x) continue
      const i = t.findIndex(q => egal(q.n, x))
      const j = t.findIndex(q => q.k === k)
      if (i >= 0) {
        if (t[i].k !== k) {
          if (j >= 0) t[j].k = ''
          t[i].k = k
        }
      } else if (j >= 0) t[j].n = x
    }
    for (const q of t) {
      if (q.n && q.k && !egal(nomK(q.k), q.n)) {
        if (nomK(q.k)) q.k = ''
        else changerPrenom(q.k, q.n)
      }
    }
  }
  const angle = i => {
    const n = T().length
    return partie.tassis ? 180 + ((i + 1) * 360) / (n + 1) : (i * 360) / n
  }
  const cote = i => {
    const a = angle(i) * RAD
    return partie.tassis ? Math.atan2(Math.sin(a), Math.cos(a) + 1) / RAD : mod(angle(i))
  }
  const pointe = () => mod(cap - zero)
  const actif = () => suit && zero !== null && brut !== null
  const vise = () => {
    if (!actif()) return -1
    let m = -1
    let d = 1e9
    T().forEach((_, i) => {
      const e = Math.abs(mod(cote(i) - pointe()))
      if (e < d) {
        d = e
        m = i
      }
    })
    return m
  }
  function lire(e) {
    if (e.alpha == null) return
    const a = e.alpha * RAD
    const b = e.beta * RAD
    const g = e.gamma * RAD
    const ca = Math.cos(a)
    const sa = Math.sin(a)
    const cb = Math.cos(b)
    const sb = Math.sin(b)
    const cg = Math.cos(g)
    const sg = Math.sin(g)
    const x = -sa * cb - ca * sg - sa * cg * sb
    const y = ca * cb - sa * sg + ca * cg * sb
    if (Math.hypot(x, y) < 0.12) return
    const h = Math.atan2(x, y) / RAD
    if (brut === null) cap = h
    brut = h
    if (!raf) raf = requestAnimationFrame(suivre)
  }
  function suivre() {
    raf = 0
    const d = mod(brut - cap)
    cap += d * (Math.abs(d) > 25 ? 0.4 : 0.2)
    bouge()
    if (Math.abs(d) > 0.15) raf = requestAnimationFrame(suivre)
  }
  async function capteur() {
    try {
      if (
        DeviceOrientationEvent.requestPermission &&
        (await DeviceOrientationEvent.requestPermission()) !== 'granted'
      ) {
        dit("Le téléphone a refusé l'accès aux mouvements. Ferme la page, rouvre-la, puis accepte.")
        return
      }
    } catch {
      dit("Le téléphone a refusé l'accès aux mouvements.")
      return
    }
    addEventListener('deviceorientation', lire)
    suit = 1
    cale = 1
    zero = null
    rend()
    clearTimeout(garde)
    garde = setTimeout(() => {
      if (brut === null) {
        suit = 0
        cale = 0
        removeEventListener('deviceorientation', lire)
        rend()
        dit('Ce téléphone ne donne pas sa direction ici. La table marche quand même : touche les joueurs.')
      }
    }, 2500)
  }
  const dit = t => {
    const e = $('tabl').querySelector('.tmsg')
    if (e) {
      e.textContent = t
      e.hidden = !t
    }
  }
  function appel() {
    const c = partie.at.startsWith('c-') && APPELS.find(x => 'c-' + x.id === partie.at)
    return c || null
  }
  function cibles() {
    const l = villageVivant().map(x => x[0])
    const c = appel()
    if (c) {
      if (c.id === 'boulanger') return { k: [], q: '' }
      if (c.id === 'amoureux') return { k: note('love').filter(k => l.includes(k)), q: 'Les Amoureux' }
      if (c.id === 'charmes') return { k: note('charm').filter(k => l.includes(k)), q: 'Les Charmés' }
      if (c.role === 'meute') return { k: l.filter(estLoup), q: 'Les Loups-Garous' }
      const r = c.role || c.id
      return { k: l.filter(k => roleDe(k) === r), q: role[r]?.name || '' }
    }
    if (partie.at === 'aube')
      return {
        k: [...new Set([...coches().map(x => x.key), ...attendus()])].filter(Boolean),
        q: 'Éliminé cette nuit',
        aube: 1
      }
    if (partie.at === 'suite' && partie.cur?.from) return { k: [partie.cur.from], q: '' }
    const p = coches()
      .map(x => x.key)
      .filter(Boolean)
    if (p.length) return { k: p, q: 'Désigné par le village' }
    return { k: [], q: '' }
  }
  const groupes = () =>
    [...$('stage').querySelectorAll('.pk')]
      .filter(e => e.querySelector('[data-mk],[data-k]'))
      .map(e => ({
        t: (e.previousElementSibling || e.parentNode.querySelector('p'))?.textContent || '',
        b: [...e.querySelectorAll('[data-mk],[data-k]')]
      }))
  const cleB = b => b.dataset.mk || (b.dataset.s != null ? b.dataset.k + ':' + b.dataset.s : '')
  const qui = i => T()[i].n || (T()[i].k ? nomDe(T()[i].k) : 'Place ' + (i + 1))
  const siege = (i, o) => {
    const x = T()[i]
    const k = x.k
    const m = k && !villageVivant().some(f => f[0] === k) && partie.view === 'play'
    return `<button data-tb="${i}" class="${[k ? '' : 'vide', m ? 'mort' : '', o.but.includes(k) && k ? 'but' : '', o.on.includes(k) && k ? 'pris' : '', echange === i ? 'ech' : ''].join(' ')}" aria-label="${qui(i)}${k && x.n ? ', ' + role[roleDe(k)].name : ''}"><i>${k ? image(roleDe(k)) : `<b>${i + 1}</b>`}${k && estCapitaine(k) ? `<em>${icone('crown')}</em>` : ''}</i><span>${x.n || (k ? role[roleDe(k)].name : '')}</span></button>`
  }
  const rond = o =>
    `<div class="rond${partie.tassis ? ' assis' : ''}" style="--nb:${T().length}"><canvas class="feu" aria-hidden="true"></canvas>${partie.tassis || edit ? '' : '<div class="fais"></div>'}<div class="moi">${icone('user')}</div>${T()
      .map((_, i) => siege(i, o))
      .join('')}</div>${o.mil ? `<div class="mil guide">${o.mil}</div>` : ''}`
  function ajuste(el) {
    const r = el?.querySelector('.rond')
    if (!r) return
    r.style.maxWidth = ''
    const jeu = el.id === 'tabl'
    const n = (
      jeu ? $('play').querySelector('.nav') : $('names').querySelector('.bar')
    ).getBoundingClientRect().top
    const tv = el.querySelector('[data-tv]')
    const c = tv && tv.hidden && actif() && groupes().length
    if (c) tv.hidden = false
    const bas =
      (jeu ? r.parentNode : el).lastElementChild.getBoundingClientRect().bottom +
      (jeu ? el.scrollTop : scrollY)
    const t = bas + 12 - n
    const w = r.clientWidth
    if (c) tv.hidden = true
    if (t > 0) r.style.setProperty('max-width', Math.max(252, Math.floor(w - t)) + 'px', 'important')
  }
  function place(el, neuf) {
    if (neuf) ajuste(el)
    const r = el?.querySelector('.rond')
    if (!r) return
    const w = r.clientWidth
    const n = T().length
    const si = Math.sin(Math.PI / Math.max(3, n + (partie.tassis ? 1 : 0)))
    const s = Math.max(30, Math.min(w * 0.21, ((w - 20) * si - 19) / (1 + si), 104))
    const R0 = w / 2 - s / 2 - 2
    const tour = actif() && !partie.tassis && !edit ? pointe() : 0
    r.style.setProperty('--s', s + 'px')
    ;[...r.querySelectorAll('[data-tb]')].forEach((b, i) => {
      const a = (angle(i) - tour) * RAD
      b.style.transform = `translate(${(w / 2 + Math.sin(a) * R0 - s / 2).toFixed(1)}px,${(w / 2 - Math.cos(a) * (R0 - 9) - s / 2 - 9).toFixed(1)}px)`
    })
    feu.temps(partie.view === 'play' && document.documentElement.classList.contains('day') ? 1 : 0)
    feu.cible(
      [...r.querySelectorAll('[data-tb]')]
        .map((b, i) => ({
          i,
          a: (angle(i) - tour) * RAD,
          o: b.classList.contains('but') || (b.classList.contains('pris') && !r.querySelector('.but'))
        }))
        .filter(c => c.o)
    )
    const m = r.querySelector('.moi')
    if (m)
      m.style.cssText = partie.tassis
        ? `left:50%;top:${w - s * 0.62}px;--v:${actif() ? pointe() : 0}deg`
        : '--v:0deg'
    r.classList.toggle('vise', !!actif() && !edit)
  }
  const guide = () => {
    const c = cibles()
    const but = c.k.map(k => T().findIndex(x => x.k === k)).filter(i => i >= 0)
    return { c, but }
  }
  function bouge() {
    const el = $('tabl')
    if (el.hidden || edit || partie.view !== 'play') return
    place(el)
    const v = vise()
    const { but } = guide()
    const f = el.querySelector('.fleche')
    const p = el.querySelector('.cap')
    el.querySelectorAll('[data-tb]').forEach((b, i) => b.classList.toggle('vu', i === v))
    const ch = el.querySelector('[data-tv]')
    if (ch) {
      const g = groupes()[grp]
      const b = v >= 0 && g?.b.find(x => cleB(x) === T()[v].k)
      ch.hidden = !b
      if (b) {
        ch.dataset.tv = v
        ch.textContent = (b.ariaPressed === 'true' ? 'Enlever ' : 'Choisir ') + qui(v)
      }
    }
    if (!f || !but.length || !actif()) return
    const i = but.reduce((a, b) =>
      Math.abs(mod(cote(b) - pointe())) < Math.abs(mod(cote(a) - pointe())) ? b : a
    )
    const d = mod(cote(i) - pointe())
    const bon = Math.abs(d) < Math.max(9, 150 / T().length)
    const dedans = but.includes(v) || bon
    f.style.transform = `rotate(${d}deg)`
    el.querySelector('.mil').classList.toggle('la', dedans)
    p.textContent = dedans
      ? 'Tu regardes ' + qui(but.includes(v) ? v : i)
      : Math.abs(d) > 140
        ? 'Derrière toi : ' + qui(i)
        : (d < 0 ? 'À gauche : ' : 'À droite : ') + qui(i)
    if (dedans && vu !== i) {
      vu = i
      navigator.vibrate?.(20)
    } else if (!dedans) vu = -1
  }
  const libres = () => {
    const c = appel()
    if (!c) return []
    const l = villageVivant().map(x => x[0])
    const ici = T().map(x => x.k)
    const r =
      c.role === 'meute'
        ? l.filter(estLoup)
        : ['amoureux', 'charmes', 'boulanger'].includes(c.id)
          ? []
          : l.filter(k => roleDe(k) === (c.role || c.id))
    return r.filter(k => !ici.includes(k))
  }
  function rend() {
    const el = $('tabl')
    const on = partie.view === 'play' && !!partie.vt && !partie.win
    $('play').classList.toggle('vt', on)
    el.hidden = !on
    $('btab').hidden = !!partie.win
    $('btab').setAttribute('aria-pressed', on)
    if (!on) return
    accorder()
    const ici = partie.at + partie.round + (partie.cur?.t || '')
    if (ici !== etape) {
      etape = ici
      grp = 0
      edit = 0
      echange = -1
      vu = -1
      const g0 = groupes()
      if (g0.length > 1) {
        const j = g0.findIndex(g => !g.b.some(b => b.ariaPressed === 'true'))
        grp = j < 0 ? 0 : j
      }
    }
    const g = groupes()
    if (grp >= g.length) grp = 0
    const { c, but } = guide()
    const lib = libres()
    const h = $('stage').querySelector('h2')?.textContent || ''
    const dire = [...$('stage').querySelectorAll('.say')].map(x => x.innerHTML)
    const pris = g[grp] ? g[grp].b.filter(b => b.ariaPressed === 'true').map(cleB) : []
    let mil
    if (edit)
      mil = `<div><p class="cap">${echange >= 0 ? 'Avec qui échanger ?' : 'Touche une place'}</p><p>${echange >= 0 ? "Touche l'autre place." : 'Prénom et personnage.'}</p></div>`
    else if (cale)
      mil = '<div><p class="cap">Vise un joueur</p><p>Tourne-toi vers lui, puis touche sa place.</p></div>'
    else if (lib.length)
      mil = `<div><p class="cap">${c.q}</p><p>Touche ${lib.length > 1 ? 'leurs places, encore ' + lib.length : 'sa place'}.</p></div>`
    else if (but.length)
      mil =
        (actif() ? `<div class="fleche">${icone('b-arrow-up')}</div>` : '') +
        `<div><p class="cap">${actif() ? '' : enumerer(but.map(qui))}</p><p>${c.q}</p></div>`
    else mil = g[grp] ? `<div><p class="cap">${g[grp].t}</p><p>Touche un joueur.</p></div>` : ''
    el.innerHTML = `<div class="tabT"><h2>${h}</h2><div class="tdit">${dire.map((x, i) => `<div class="say">${x}</div>`).join('')}</div></div><div class="tabR"><p class="tmsg" role="status" hidden></p>${rond({ but: edit ? [] : c.k, on: edit ? [] : pris, mil })}
      ${!edit && g.length ? `<div class="tabG">${g.map((x, i) => `<button data-tg="${i}" aria-pressed="${i === grp}">${x.t}</button>`).join('')}</div>` : ''}<button class="go" data-tv="" hidden></button>
      <div class="tabO">${tel() ? `<button data-to="suit">${suit ? 'Recaler' : 'Me guider avec le téléphone'}</button>` : ''}<button data-to="edit">${edit ? 'Terminé' : 'Modifier les places'}</button><button data-to="assis">${partie.tassis ? 'Je suis au milieu' : 'Je suis assis'}</button></div></div>`
    place(el, 1)
    if (neufT && bougeT()) {
      neufT = 0
      const r = el.querySelector('.rond')
      const w = r.clientWidth / 2
      ;[...r.querySelectorAll('[data-tb]')].forEach((b, i) => {
        b.style.setProperty('--k', i)
        b.dataset.f = b.style.transform
        b.style.transform = `translate(${w - b.offsetWidth / 2}px,${w - b.offsetWidth / 2}px) scale(.5)`
      })
      r.classList.add('pile')
      r.offsetWidth
      r.classList.add('arrive')
      r.classList.remove('pile')
      ;[...r.querySelectorAll('[data-tb]')].forEach(b => (b.style.transform = b.dataset.f))
      setTimeout(() => r.classList.remove('arrive'), 1300)
    }
    bouge()
  }
  function rendN() {
    const el = $('ntab')
    accorder()
    const n = T().filter(x => x.n).length
    const k = T().filter(x => x.k).length
    edit = 1
    el.innerHTML =
      rond({
        but: [],
        on: [],
        mil:
          echange >= 0
            ? '<div><p class="cap">Avec qui échanger ?</p><p>Touche l\'autre place.</p></div>'
            : `<div><p class="cap">${n ? n + ' sur ' + T().length : 'Touche une place'}</p><p>${n ? (k < T().length ? 'Un personnage inconnu se place pendant la nuit.' : 'Tout le monde est placé.') : 'Commence par ton voisin de gauche.'}</p></div>`
      }) +
      `<div class="tabO"><button data-to="assis">${partie.tassis ? 'Je suis au milieu' : 'Je suis assis à la table'}</button></div>`
    place(el, 1)
  }
  const refait = () => (partie.view === 'names' ? rendN() : (sauver(), jouer(1)))
  function feuilleEl(i) {
    const x = T()[i]
    const ici = T().map(q => q.k)
    const rs = ROLES.filter(r => present(r.id))
      .map(r => {
        const l = Array.from({ length: partie.cast[r.id] }, (_, j) => r.id + ':' + j)
        const mien = l.includes(x.k)
        const lib = l.filter(k => !ici.includes(k))
        return { r, k: mien ? x.k : lib[0], mien, n: lib.length + (mien ? 1 : 0) }
      })
      .filter(q => q.k)
    ouvrir(
      'Place ' + (i + 1),
      `<label class="tn"><b>Prénom</b><input id="tnom" value="${x.n}" maxlength="20" autocomplete="off" autocapitalize="words" enterkeyhint="done"></label>${
        prenomsLibres().filter(q => !T().some(z => egal(z.n, q))).length
          ? `<div class="hs">${prenomsLibres()
              .filter(q => !T().some(z => egal(z.n, q)))
              .map(q => `<button data-tp="${q}">${q}</button>`)
              .join('')}</div>`
          : ''
      }<div><p class="tq">Personnage</p><div class="pk">${rs.map(q => `<button data-tk="${q.k}" aria-pressed="${q.mien}"><span class="p">${image(q.r.id)}</span>${q.r.name}${q.n > 1 ? ` (${q.n})` : ''}</button>`).join('')}</div></div><button class="go" data-ts="${(i + 1) % T().length}">Place suivante</button><div class="row"><button data-te="${i}">Échanger avec une autre place</button><button data-tz="${i}">Vider la place</button></div>`
    )
    $('dc').dataset.pl = i
  }
  const nom = () => {
    const e = $('tnom')
    const i = +$('dc').dataset.pl
    if (!e || !T()[i]) return
    const n = propre(e.value, 20)
    const x = T()[i]
    if (n === x.n) return
    if (n && T().some((q, j) => j !== i && egal(q.n, n))) {
      e.value = x.n
      return
    }
    if (x.k) changerPrenom(x.k, n, 1)
    else if (n && !partie.people.some(p => egal(p, n))) partie.people = [...partie.people, n].slice(-60)
    x.n = n
    sauver()
  }
  function touche(i) {
    if (echange >= 0) {
      const j = echange
      echange = -1
      if (i !== j) {
        const t = partie.tab
        ;[t[i], t[j]] = [t[j], t[i]]
      }
      return refait()
    }
    if (partie.view === 'names' || edit) return feuilleEl(i)
    if (cale && brut !== null) {
      zero = mod(brut - cote(i))
      cap = brut
      cale = 0
      return rend()
    }
    const x = T()[i]
    if (!x.k) {
      const l = libres()
      if (l.length) {
        poser(i, l[0])
        return refait()
      }
      return feuilleEl(i)
    }
    const g = groupes()[grp]
    const b = g?.b.find(q => cleB(q) === x.k)
    if (b) {
      const n = groupes().length
      b.click()
      if (
        n > 1 &&
        grp < n - 1 &&
        groupes()[grp]?.b.some(q => q.ariaPressed === 'true') &&
        partie.at === 'c-sorciere'
      ) {
        grp++
        rend()
      }
      return
    }
    if (!g) feuilleEl(i)
  }
  for (const id of ['tabl', 'ntab'])
    $(id).addEventListener('click', e => {
      const b = e.target.closest('button')
      if (!b) return
      const d = b.dataset
      if (d.tb != null) touche(+d.tb)
      else if (d.tg != null) {
        grp = +d.tg
        rend()
      } else if (d.tv) touche(+d.tv)
      else if (d.to === 'assis') {
        partie.tassis = partie.tassis ? 0 : 1
        zero = null
        cale = suit
        sauver()
        refait()
      } else if (d.to === 'edit') {
        edit = edit ? 0 : 1
        echange = -1
        rend()
      } else if (d.to === 'suit') {
        if (!suit) capteur()
        else {
          cale = 1
          zero = null
          rend()
        }
      }
    })
  $('dc').addEventListener('click', e => {
    const b = e.target.closest('[data-tp],[data-tk],[data-ts],[data-te],[data-tz]')
    if (!b || !$('tnom')) return
    e.stopPropagation()
    const d = b.dataset
    const i = +$('dc').dataset.pl
    nom()
    if (d.tp) {
      $('tnom').value = d.tp
      nom()
      feuilleEl(i)
    } else if (d.tk) {
      if (T()[i].k === d.tk) poser(i, '')
      else poser(i, d.tk)
      sauver()
      feuilleEl(i)
    } else if (d.ts != null) feuilleEl(+d.ts)
    else if (d.te != null) {
      echange = i
      $('dlg').close()
    } else if (d.tz != null) {
      poser(i, '')
      T()[i].n = ''
      sauver()
      $('dlg').close()
    }
  })
  $('dc').addEventListener('change', e => {
    if (e.target.id === 'tnom') nom()
  })
  $('dc').addEventListener('keydown', e => {
    if (e.target.id === 'tnom' && e.key === 'Enter') {
      e.preventDefault()
      nom()
      feuilleEl(+$('dc').dataset.pl)
    }
  })
  $('dlg').addEventListener('close', () => {
    if ($('tnom')) {
      nom()
      $('dc').innerHTML = ''
      refait()
    }
  })
  $('btab').innerHTML = icone('flame') + '<span><u>Le </u>feu</span>'
  $('btab').onclick = () => {
    partie.vt = partie.vt ? 0 : 1
    neufT = partie.vt
    etape = ''
    sauver()
    rend()
  }
  const mode = t => {
    partie.nv = t
    sauver()
    $('nliste').setAttribute('aria-pressed', !t)
    $('ntable').setAttribute('aria-pressed', !!t)
    $('nform').hidden = !!t
    $('nchips').hidden = !!t || !$('nchips').innerHTML
    $('ntab').hidden = !t
    if (t) rendN()
    else dessinerPrenoms(1)
  }
  $('nliste').onclick = () => mode(0)
  $('ntable').onclick = () => mode(1)
  addEventListener('resize', () => {
    if (partie.view === 'names' && partie.nv) place($('ntab'), 1)
    else if (!$('tabl').hidden) place($('tabl'), 1)
  })
  return {
    rend,
    noms() {
      edit = 1
      echange = -1
      if (partie.tj) {
        partie.tj = 0
        ;(partie.tab || []).forEach(x => (x.k = ''))
      }
      mode(partie.nv ? 1 : 0)
    },
    debut(p) {
      edit = 0
      if (p) (partie.tab || []).forEach(x => (x.k = ''))
      partie.tj = 1
    },
    assis: id => (partie.tab || []).some(x => x.k && x.k.startsWith(id + ':')),
    sim: h => {
      suit = 1
      brut = h
      cap = h
      if (zero === null) zero = 0
      cale = 0
      rend()
    }
  }
})()
