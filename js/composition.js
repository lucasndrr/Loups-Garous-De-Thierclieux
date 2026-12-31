let section = 'cartes'
function dessinePretes() {
  const nb = p => Object.values(p[1]).reduce((a, b) => a + b, 0)
  const une = (i, p) =>
    `<button class="pt1" data-pre="${i}" aria-pressed="${memeCompo(p) && partie.n === nb(p)}"><span class="l1"><b>${p[0].split(/,| à /)[0]}</b><span>${nb(p)} joueurs</span></span><p>${PARTIES_TEXTE[i]}</p><span class="ens">${Object.keys(
      p[1]
    )
      .sort((a, b) => 'lsav'.indexOf(role[a].camp) - 'lsav'.indexOf(role[b].camp))
      .map(k => `<i title="${role[k].name}">${image(k)}${p[1][k] > 1 ? `<em>${p[1][k]}</em>` : ''}</i>`)
      .join('')}</span></button>`
  const l = PARTIES.map((p, i) => [i, p, nb(p)]).sort((a, b) => a[2] - b[2])
  const g = [
    ['Petites tables', 0, 10],
    ['Tables moyennes', 11, 15],
    ['Grandes tables', 16, 99]
  ]
  return (
    `<section><h2>Pour vous, ce soir</h2><div class="gp"><button class="pt1 has" data-pre="h"><span class="l1"><b>Au hasard</b><span>${partie.n} joueurs</span></span><p>Une partie équilibrée, tirée au sort pour ${partie.n} joueurs. Retouche pour en tirer une autre.</p><span class="ens">${[0, 1, 2, 3].map(() => `<i><img src="${vue('dos')}" alt=""></i>`).join('')}</span></button></div></section>` +
    g
      .map(
        ([t, a, b]) =>
          `<section><h2>${t}</h2><div class="gp">${l
            .filter(x => x[2] >= a && x[2] <= b)
            .map(x => une(x[0], x[1]))
            .join('')}</div></section>`
      )
      .join('')
  )
}

function composition() {
  $('setup').dataset.sec = section
  document
    .querySelectorAll('#sect button')
    .forEach(b => b.setAttribute('aria-pressed', b.dataset.sec === section))
  $('pn').textContent = partie.n
  if (section === 'pretes') $('pretes').innerHTML = dessinePretes()
  const cnt = ROLES.filter(r => present(r.id)).length + OPTIONS.filter(o => partie.opt[o[0]]).length
  const chip = (a, k, e, on) => `<button data-${a}="${k}" aria-pressed="${on}">${e}</button>`
  $('filt').innerHTML = TYPES.filter((t, i) => i < 5 || t[0] === filtreType)
    .map(([k, e]) => chip('ty', k, k === 'on' ? e + (cnt ? ` <i>${cnt}</i>` : '') : e, k === filtreType))
    .join('')
  $('bfl').classList.toggle('on', filtreBoite !== 'all' || TYPES.findIndex(t => t[0] === filtreType) > 4)
  let nt = 0
  $('cards').innerHTML =
    BOITES.map((e, k) => {
      if (filtreBoite !== 'all' && filtreBoite !== String(k)) return ''
      const rs = ROLES.filter(r => r.ext === k && bonType(r))
      const os = OPTIONS.filter(
        o => o[2] === k && (filtreType === 'all' || (filtreType === 'on' && partie.opt[o[0]]))
      )
      if (!rs.length && !os.length) return ''
      const CN = { v: 'Village', l: 'Loups', s: 'Solitaire', a: 'Ambigu' }
      const pris = rs.filter(r => present(r.id)).length + os.filter(o => partie.opt[o[0]]).length
      const tuileCarte = (id, nom, on, camp, sous, img, at, info, c, many, pv) => {
        const b = !on || many ? blocage(id) : null
        const non = b && b.k === 'non'
        const vu = b && !on ? b : null
        return `<div class="t ${on ? 'on' : ''} ${camp}${derniereAjoutee === id && on ? ' neuf' : ''}${non && !on ? (b.t === 'Table complète' ? ' plein' : ' non') : ''}" style="--n:${nt++ % 18}"><button class="m" ${at} aria-label="${many ? 'Ajouter : ' : ''}${nom}${vu ? ', ' + vu.t : ''}"${non && !on ? ' aria-disabled="true"' : ''}><span class="p">${img}${pv ? `<em class="pv">${pv}</em>` : ''}</span>${non && !on && b.t !== 'Table complète' ? `<span class="vr">${icone('b-prohibit')}</span>` : ''}</button><button class="ii" ${info} aria-label="Explication : ${nom}"><span>i</span></button><button class="nm" ${info} aria-label="Détails : ${nom}"><b>${nom}</b>${many ? '' : `<small class="${vu ? vu.k : ''}">${vu ? (vu.k === 'avec' ? icone('b-link-simple') : '') + vu.t : sous}</small>`}</button>${many ? `<span class="ct"><button data-m="${id}" aria-label="Moins : ${nom}"${on ? '' : ' disabled'}>−</button><b>${c}</b><button data-p="${id}" aria-label="Plus : ${nom}${non ? ', ' + b.t : ''}"${non ? ' aria-disabled="true"' : ''}>+</button></span>` : `<span class="q">${c > 1 ? c : icone('b-check')}</span>`}</div>`
      }
      return `<section class="ext"><div class="hd"><h2>${e}</h2>${pris ? `<span>${pris} sur ${rs.length + os.length}</span>` : ''}</div><div class="tiles">${rs
        .map(r => {
          const c = partie.cast[r.id] || 0
          const many = r.n === 0
          return tuileCarte(
            r.id,
            r.name,
            c > 0,
            r.camp,
            CN[r.camp] + (r.n > 1 ? ', ' + r.n + ' cartes' : ''),
            image(r.id),
            many ? `data-p="${r.id}"` : `data-t="${r.id}" aria-pressed="${!!c}"`,
            `data-i="${r.id}"`,
            c,
            many,
            r.power
          )
        })
        .join(
          ''
        )}${os.map(o => tuileCarte(o[0], o[1], !!partie.opt[o[0]], 'o', 'Option', vue(o[0]) ? `<img src="${vue(o[0])}" alt="">` : icone(o[3]), `data-o="${o[0]}" aria-pressed="${!!partie.opt[o[0]]}"`, `data-io="${o[0]}"`, 1, false, o[4])).join('')}</div></section>`
    }).join('') || '<p style="padding-block:24px">Aucune carte ne correspond à ces filtres.</p>'
  const tot = nbCartes()
  const diff = partie.n - tot
  const av = avis()
  $('hint').className = 'hint ' + (av[0] === 'ok' ? '' : av[0])
  $('hint').innerHTML = `<b>${tot}<i>/${partie.n}</i></b><small>${av[1]}</small>`
  $('hint').setAttribute(
    'aria-label',
    tot + ' cartes pour ' + partie.n + ' joueurs. ' + av[1] + '. Voir le bilan'
  )
  const pt = ROLES.filter(r => present(r.id)).sort((a, b) => 'lsav'.indexOf(a.camp) - 'lsav'.indexOf(b.camp))
  $('plat').innerHTML = pt
    .map(
      r =>
        `<button data-r="${r.id}" class="${r.camp}${derniereAjoutee === r.id ? ' neuf' : ''}" title="${r.name}" aria-label="Retirer : ${r.name}${partie.cast[r.id] > 1 ? ', il y en a ' + partie.cast[r.id] : ''}"><span>${image(r.id)}<s class="cx">${icone('b-x')}</s></span>${partie.cast[r.id] > 1 ? `<em>${partie.cast[r.id]}</em>` : ''}</button>`
    )
    .join('')
  $('bfill').hidden = diff <= 0
  {
    const l = []
    for (const r of pt) {
      for (let i = 0; i < partie.cast[r.id]; i++) l.push(r.camp)
    }
    $('segs').innerHTML = Array.from(
      { length: Math.max(partie.n, l.length) },
      (_, i) => `<i class="${l[i] ? (i >= partie.n && !present('voleur') ? 'x' : l[i]) : ''}"></i>`
    ).join('')
    $('plat').classList.toggle('peu', pt.length < 10)
    $('camp').innerHTML =
      [
        ['l', 'Loups'],
        ['v', 'Village'],
        ['a', 'Ambigus'],
        ['s', 'Solitaires']
      ]
        .map(([c, t]) => [c, t, l.filter(x => x === c).length])
        .filter(x => x[2])
        .map(([c, t, n]) => `<span class="${c}"><i></i>${t} ${n}</span>`)
        .join('') + (pt.length ? '<button class="vide-b" data-vide="1">Tout enlever</button>' : '')
    if (!pt.length)
      $('plat').innerHTML =
        '<p class="vide-p">Touche une carte pour la poser ici, ou choisis une partie prête.</p>'
    $('plat').insertAdjacentHTML('beforeend', '<i class="vide1"></i>'.repeat(Math.max(0, Math.min(24, diff))))
    $('plat').classList.toggle('peu', pt.length + Math.max(0, diff) < 10)
  }
  chercher()
  decor()
  $('rappel').hidden = !!Object.keys(photosCartes).length || !!partie.sansPhotos
  $('bjouer').textContent = partie.hist.length ? 'Reprendre la partie' : 'Lancer une partie'
  $('bjour2').hidden = !partie.hist.length
  const lg = vue('logo')
  $('logo').hidden = !lg
  if (lg && $('logo').src !== lg) $('logo').src = lg
  $('setup').classList.toggle('alogo', !!lg)
  if ($('setup').classList.contains('acc')) {
    const l = ['cupidon', 'sorciere', 'loup', 'voyante', 'petite']
    const e = l.every(vue) ? l.map(i => `<img src="${vue(i)}" alt="">`).join('') : ''
    if ($('ev').dataset.k !== e) {
      $('ev').dataset.k = e
      $('ev').innerHTML = e
    }
    $('ev').hidden = !e
    $('oc').hidden = !!Object.keys(photosCartes).length
    boutonDl()
    mur()
  }
  $('resume').hidden = !partie.hist.length
  $('bstart').textContent = partie.hist.length ? 'Nouvelle partie' : 'Continuer'
}

function entrer() {
  const m = $('setup')
  if (!m.classList.contains('acc')) return
  scrollTo(0, 0)
  m.classList.add('va')
  m.classList.remove('acc')
  document.documentElement.classList.add('ouvre')
  setTimeout(() => m.classList.remove('va'), 620)
  setTimeout(() => document.documentElement.classList.remove('ouvre'), 2000)
}

function accueil() {
  $('setup').classList.add('acc')
  composition()
  scrollTo(0, 0)
}

$('bjouer').onclick = () => {
  if (partie.hist.length) $('bresume').click()
  else if (!manque()) entrer()
}
$('bjour2').onclick = () => {
  if (!manque()) entrer()
}
$('ocf').onchange = async e => {
  const f = e.target.files[0]
  e.target.value = ''
  $('ocm').textContent = 'Je pose tes cartes sur la table…'
  await restaurer(f, 1)
  $('ocm').textContent = Object.keys(photosCartes).length ? '' : messagePhotos
  messagePhotos = ''
}
$('rapf').onchange = async e => {
  const f = e.target.files[0]
  e.target.value = ''
  $('rapm').textContent = 'Je remets tes photos…'
  await restaurer(f, 1)
  $('rapm').textContent = Object.keys(photosCartes).length ? '' : messagePhotos
  messagePhotos = ''
}
$('rapn').onclick = () => {
  partie.sansPhotos = 1
  sauver()
  composition()
}
$('setup').addEventListener('click', e => {
  const b = e.target.closest('button')
  if (!b) return
  const d = b.dataset
  derniereAjoutee = d.t || d.p || ''
  if (!b.closest('.toast') && (d.t || d.p || d.m || d.o || d.pre || b.id === 'pp' || b.id === 'pm'))
    $('toast').hidden = true
  if (b.closest('.toast')) return
  if (d.t) {
    if (partie.cast[d.t]) retire(d.t)
    else if (!ajoute(d.t)) return
  } else if (d.r) {
    $('toast').hidden = true
    enleverCarte(d.r)
  } else if (d.vide) vider()
  else if (d.p) {
    if (!ajoute(d.p)) return
  } else if (d.m) partie.cast[d.m] = Math.max(0, (partie.cast[d.m] || 0) - 1)
  else if (d.o) {
    if (partie.opt[d.o]) retire(d.o)
    else ajoute(d.o)
  } else if (d.sec) {
    if (d.sec === section) return
    const f = () => {
      section = d.sec
      composition()
      scrollTo(0, 0)
    }
    return glisse(f, d.sec === 'pretes' ? 'avant' : 'arriere')
  } else if (d.pre === 'h') {
    const av = annule()
    hasard()
    toast('Une composition équilibrée pour ' + partie.n + ' joueurs.', 'Annuler', av)
  } else if (d.pre) {
    const p = PARTIES[d.pre]
    const av = annule()
    partie.cast = { ...p[1] }
    partie.opt = { ...p[2] }
    partie.n = nbCartes()
    toast(`${p[0].split(/,| à /)[0]} : ${partie.n} joueurs.`, 'Annuler', av)
  } else if (b.id === 'pp') partie.n = Math.min(60, partie.n + 1)
  else if (b.id === 'pm') partie.n = Math.max(5, partie.n - 1)
  else if (b.id === 'bfill') partie.cast.villageois = (partie.cast.villageois || 0) + partie.n - nbCartes()
  else if (d.fl || d.ty) {
    if (d.fl) filtreBoite = d.fl
    else filtreType = d.ty
    const x = $('filt').scrollLeft
    glisse(
      () => {
        composition()
        $('filt').scrollLeft = x
        const t = $('cards').offsetTop - 130
        if (scrollY > t) scrollTo(0, t)
      },
      'filtre',
      tuilesVisibles
    )
    return
  } else if (b.id === 'hint') {
    derniereRetiree = null
    return verifierCompo()
  } else if (d.i) {
    historiqueFiches = []
    const p = b.closest('.t')?.querySelector('.p img')
    let ouvert = 0
    return glisse(
      () => {
        infoCarte(d.i)
        ouvert = 1
      },
      'carte',
      () => [[ouvert ? document.querySelector('#dc .big img') : p, 'carte']]
    )
  } else if (d.io) {
    historiqueFiches = []
    return infoOption(d.io)
  } else if (b.id === 'bfl') return filtres()
  else if (b.id === 'bacc') return accueil()
  else if (b.id === 'bplus') return menuOptions()
  else if (b.id === 'bstop') return menuFin()
  else if (b.id === 'bresume') {
    partie.view = 'play'
    return afficher()
  } else if (b.id === 'bstart') {
    if (partie.hist.length || problemes().some(i => i[0] !== 'info')) return verifierCompo(1)
    return allerPrenoms()
  } else return
  if (!(b.id === 'pp' || b.id === 'pm')) partie.hist = []
  const key = Object.entries(d)[0]
  const foc = key && `[data-${key[0]}="${key[1]}"]`
  composition()
  sauver()
  if (foc) document.querySelector(foc)?.focus({ preventScroll: true })
})
$('setup').addEventListener('click', () => vol.fin())
