function jouer(keep) {
  if (!partie.win && partie.at === 'event' && partie.evr !== partie.round) tirerEvenement()
  const c = partie.win ? null : contenu(partie.at)
  if (c && partie.at === 'aube' && !Object.keys(partie.pick).length && attendus().length) {
    const a = partie.pick
    const b = partie.pickS
    partie.pick = {}
    partie.pickS = {}
    for (const k of attendus()) {
      const [x, y] = k.split(':')
      partie.pickS[x] = [...(partie.pickS[x] || []), +y]
      partie.pick[x] = partie.pickS[x].length
    }
    c.say = contenu('aube').say
    partie.pick = a
    partie.pickS = b
  }
  const day = partie.win
    ? partie.win !== 'loups' && partie.win !== 'blanc' && partie.win !== 'personne'
    : ETAPES_JOUR.includes(partie.at)
  document.documentElement.classList.toggle('day', day)
  document.documentElement.classList.toggle('soir', day && partie.at === 'vote')
  decor()
  const seq = etapes.filter(etapeValide)
  $('bback').disabled = !partie.hist.length
  let h = ''
  const nuitT = partie.at === 'nuit' || partie.at.startsWith('c-')
  $('tm').textContent = partie.win
    ? 'Fin de partie'
    : partie.round === 0
      ? 'Avant la nuit'
      : nuitT
        ? partie.round === 1
          ? 'Première nuit'
          : 'Nuit ' + partie.round
        : 'Jour ' + partie.round
  if (partie.win) {
    const w = VICTOIRES.find(w => w[0] === partie.win)
    const wn =
      partie.win === 'amoureux'
        ? note('love').map(nomDe)
        : ROLES.filter(q =>
            partie.win === 'village'
              ? q.camp === 'v'
              : partie.win === 'loups'
                ? q.camp === 'l' ||
                  (q.id === 'chien' && partie.used.chienloup) ||
                  (q.id === 'enfant' && partie.used.enfantloup)
                : q.id === partie.win
          ).flatMap(q => (partie.who[q.id] || []).map(x => propre(x, 20)).filter(Boolean))
    h = `<h2>${w[1]}</h2><div class="say"><p>${w[3]}</p>${partie.say && wn.length ? `<p>Saluez ${enumerer(wn)} !</p>` : ''}</div>${partie.winWhy ? `<p class="why">${partie.winWhy}</p>` : ''}<div class="do"><b>Le bilan</b><span>${partie.round} nuit${partie.round > 1 ? 's' : ''}, ${Object.values(partie.dead).reduce((a, b) => a + b, 0)} éliminé${Object.values(partie.dead).reduce((a, b) => a + b, 0) > 1 ? 's' : ''}. Que tout le monde retourne sa carte.</span></div><button data-cont="1" style="justify-self:start">Continuer la partie quand même</button>`
    $('bnext').classList.remove('mort')
    $('bnext').textContent = 'Choisir les cartes'
  } else {
    const ni = seq.filter(i => i.startsWith('c-'))
    const cc = partie.at.startsWith('c-')
    let ti =
      (partie.at === 'event' && evenement[partie.evc] ? '<p class="wh">Événement du matin</p>' : '') +
      `<h2>${c.t}</h2>`
    if (cc) {
      const cid = partie.at.slice(2)
      const ids =
        cid === 'loups'
          ? [
              ...LOUPS.filter(present),
              ...(partie.used.chienloup ? ['chien'] : []),
              ...(partie.used.enfantloup ? ['enfant'] : [])
            ]
          : role[cid]
            ? [cid]
            : []
      const nl = ids.flatMap(prenomsVivants)
      const miss = ids.some(i => exemplaires(i).some(k => !prenomDe(i, k)))
      if (ids.length)
        ti += `<div class="by">${nl.length ? `<span>Pour toi :</span>${enumerer(nl)}` : ''}${miss ? `<button data-nid="${ids.join(',')}">${icone('b-pencil-simple')}${nl.length ? 'Compléter' : 'Noter le prénom'}</button>` : ''}</div>`
    }
    const sh = c.pick ? '' : cartesEtape()
    const duo = sh && !sh.includes('many')
    h = `<div class="tete${duo ? ' duo' : ''}">${duo ? sh : ''}<div class="ti">${ti}</div></div>${duo ? '' : sh}`
    const vt = partie.at === 'vote' || partie.at === 'suite'
    if (vt) h += `<div class="say"><p>${c.say[0]}</p></div>`
    const att = partie.at === 'aube' ? attendus() : []
    if (partie.at === 'aube') h += suggerer()
    if (c.pick)
      h += `<div><p style="margin-bottom:8px;font-weight:700">${c.ask}</p><div class="pk">${ROLES.filter(
        r =>
          enJeu(r.id) > 0 &&
          (partie.at !== 'suite' ||
            partie.cur.t !== 'rouille' ||
            LOUPS.includes(r.id) ||
            (r.id === 'chien' && partie.used.chienloup) ||
            (r.id === 'enfant' && partie.used.enfantloup) ||
            partie.used.infect)
      )
        .map(r => {
          const n = partie.pick[r.id] || 0
          if (estIdentifie(r.id))
            return exemplaires(r.id)
              .map(i => {
                const x = prenomDe(r.id, i)
                return `<button data-k="${r.id}" data-s="${i}" class="${amoureux(r.id + ':' + i) ? 'lv' : ''}${att.includes(r.id + ':' + i) ? ' att' : ''}" aria-pressed="${(partie.pickS[r.id] || []).includes(i)}"><span class="p">${image(r.id)}</span>${estCapitaine(r.id + ':' + i) ? `<em class="cp" title="Capitaine">${image('capitaine')}</em>` : ''}${amoureux(r.id + ':' + i) ? `<em class="hv" title="Amoureux">${icone('heart')}</em>` : ''}${x ? `<b>${x}</b><br>` : ''}${r.name}</button>`
              })
              .join('')
          return `<button data-k="${r.id}" aria-pressed="${n > 0}"><span class="p">${image(r.id)}</span>${n > 1 ? `<em>${n}</em>` : ''}${r.name}</button>`
        })
        .join('')}</div></div>`
    if (partie.at === 'c-voleur')
      h += `<div><p style="margin-bottom:8px;font-weight:700">Restent au centre : ${nbAuCentre()} sur 2</p><div class="pk">${ROLES.filter(
        r => present(r.id)
      )
        .map(r => {
          const n = auCentre(r.id)
          return `<button data-out="${r.id}" aria-pressed="${n > 0}"><span class="p">${image(r.id)}</span>${n > 1 ? `<em>${n}</em>` : ''}${r.name}</button>`
        })
        .join('')}</div></div>`
    if (c.pick) h += cartesEtape()
    if (!vt || c.say.length > 1)
      h += `<div class="say${vt ? ' fin' : ''}">${c.say
        .slice(vt ? 1 : 0)
        .map(p => `<p>${p}</p>`)
        .join('')}</div>`
    h += `<div class="ou">${'speechSynthesis' in window ? `<button data-say="1">${icone('b-speaker-high')}Écouter</button>` : ''}${partie.at === 'event' ? `<button data-ev="1">${icone('b-shuffle')}Autre carte</button><button data-evl="1">${icone('cards')}Choisir</button>` : ['intro', 'groupes', 'ours', 'capitaine', 'capitaine0', 'garde', 'suite'].includes(partie.at) ? '' : `<button data-roll="1">${icone('b-shuffle')}Autre texte</button>`}</div>`
    if (c.clock)
      h += `<div class="clock"><output id="clk">${mmss(partie.sec)}</output><button data-c="go">${chrono ? 'Pause' : 'Lancer'}</button><button data-c="-">− 1 min</button><button data-c="+">+ 1 min</button></div>`
    const lk =
      partie.at === 'c-loups'
        ? ['loup', 'blanc'].filter(w => vivants(w) > 0)
        : partie.at === 'ours'
          ? ['ours']
          : partie.at.startsWith('c-')
            ? [partie.at.slice(2)]
            : []
    const tx = lk
      .filter(w => REPERES[w] && !photosCartes[w])
      .map(
        w =>
          (lk.length > 1 ? role[w].name + ', sur ta vraie carte : ' : 'Sur ta vraie carte : ') +
          REPERES[w] +
          '.'
      )
    if (tx.length) c.d.push(...tx)
    c.d.unshift(...rappelsEvenement())
    const dn = partie.at.startsWith('c-')
    const tip = c.d.length
      ? `<details class="do"${partie.tip === 0 ? '' : ' open'}><summary>Pour toi, meneur</summary><ul>${c.d.map(x => `<li>${x}</li>`).join('')}</ul></details>`
      : ''
    if (dn) h += tip
    for (const [m, mx, t, ok] of notesEtape()) {
      const f = villageVivant().filter(x => (!ok || ok(x[0])) && !coches().some(q => q.key === x[0]))
      const n = (partie.marks[m] || []).length - (m === 'charm' ? (partie.marks.charm0 || []).length : 0)
      if (f.length)
        h += `<div class="note"><p>${t}${mx === 2 || m === 'sniff' || m === 'charm' ? ', ' + n + ' sur ' + (m === 'sniff' ? 3 : 2) : ''}</p><div class="pk jt">${f.map(([k, x]) => `<button data-mk="${k}" data-m="${m}" class="${amoureux(k) ? 'lv' : ''}" aria-pressed="${(partie.marks[m] || []).includes(k)}"><span class="p">${image(roleDe(k))}</span>${amoureux(k) ? `<em class="hv" title="Amoureux">${icone('heart')}</em>` : ''}<span>${x}</span>${prenomDe(roleDe(k), +k.split(':')[1]) ? `<small>(${role[roleDe(k)].name})</small>` : ''}</button>`).join('')}</div></div>`
    }
    if (partie.at === 'c-comedien') {
      const u = partie.com || []
      const l = reserve().filter(q => !u.some(x => x[1] === q.id && x[0] !== partie.round))
      h += `<div class="note"><p>Le rôle qu'il joue cette nuit</p><div class="chips">${l.map(q => `<button data-com="${q.id}" aria-pressed="${u.some(x => x[0] === partie.round && x[1] === q.id)}">${q.name}</button>`).join('')}</div></div>`
    }
    if (servantePeut())
      h += '<button data-serv="1" style="justify-self:start">La Servante prend sa place</button>'
    if (!dn) h += tip
    if (c.end) h += `<div class="say fin"><p>${c.end}</p></div>`
    if (c.flags)
      h += `<div class="chips">${c.flags.map(f => `<button data-f="${f}" aria-pressed="${!!partie.used[f]}">${POUVOIRS[f]}</button>`).join('')}</div>`
    const w = verdict()
    if (w) h += w
    if (partie.at.startsWith('c-')) {
      const q = partie.at.slice(2)
      const nv = propre((partie.notes || {})[q], 120)
      h += `<details class="nt"${nv ? ' open' : ''}><summary>${nv ? 'Ma note' : 'Ajouter une note'}</summary><input id="nt-${q}" data-nt="${q}" aria-label="Ma note" maxlength="120" placeholder="Reste affichée chaque nuit" autocomplete="off" value="${nv}"></details>`
    }
    if (partie.at === 'suite')
      h +=
        '<div class="row"><button data-drop="1">Enlever cette action</button><button data-never="1">Ne plus demander</button></div>'
    if (partie.at.startsWith('capitaine'))
      h += '<div class="row"><button data-later="1">Voter plus tard</button></div>'
    const nx =
      (partie.at === 'vote' || (partie.at === 'suite' && partie.from === 'vote')) &&
      partie.round &&
      partie.jour2 === partie.round &&
      partie.rev !== partie.round
        ? 'vote'
        : etapeSuivante()
    const pn = rolesDe(partie.pick)
    const nm = !nx || nx === 'nuit' ? 'La nuit tombe' : nx === 'aube' ? 'Lever le jour' : contenu(nx).t
    const lab =
      partie.at === 'suite'
        ? [
            pn.length ? 'Confirmer la mort' : 'Sans victime',
            pn.length ? (pn.length > 1 ? pn.length + ' victimes' : coches()[0].nm || pn[0].name) : 'Continuer'
          ]
        : partie.at === 'aube'
          ? [
              pn.length
                ? pn.length > 1
                  ? 'Confirmer les morts'
                  : 'Confirmer la mort'
                : partie.at === 'aube' && attendus().length
                  ? "Rien n'est coché"
                  : 'La nuit fut calme',
              pn.length
                ? pn.length > 1
                  ? pn.length + ' victimes'
                  : coches()[0].nm || pn[0].name
                : 'Aucun mort'
            ]
          : partie.at === 'vote' && idiotGracie()
            ? ['Le village gracie', "L'Idiot du Village"]
            : partie.at === 'vote'
              ? [
                  pn.length ? 'Le village élimine' : 'Le village hésite',
                  pn.length
                    ? pn.length > 1
                      ? pn.length + ' joueurs'
                      : coches()[0].nm || pn[0].name
                    : 'Aucun éliminé'
                ]
              : ['Ensuite', nm]
    $('bnext').classList.toggle('mort', ETAPES_MORT.includes(partie.at) && pn.length > 0 && !idiotGracie())
    $('bnext').innerHTML = `<span><small>${lab[0]}</small>${lab[1]}</span>${icone('b-caret-right')}`
  }
  if (
    !keep &&
    partie.anim &&
    $('stage').firstElementChild &&
    !$('play').hidden &&
    !matchMedia('(prefers-reduced-motion:reduce)').matches
  ) {
    document.querySelector('.spectre')?.remove()
    const g = $('stage').cloneNode(true)
    g.removeAttribute('id')
    g.removeAttribute('aria-live')
    g.setAttribute('aria-hidden', 'true')
    g.inert = true
    g.querySelectorAll('[id]').forEach(x => x.removeAttribute('id'))
    g.className = g.className.replace(/\b(in|att)\b/g, '') + ' spectre'
    const y = $('stage').scrollTop
    $('stage').after(g)
    g.scrollTop = y
    setTimeout(() => g.remove(), 240)
  }
  $('stage').classList.toggle('in', !keep && !!partie.anim)
  $('stage').classList.toggle('att', !keep && !!partie.anim)
  $('stage').innerHTML = h
    .replace(/(Villageois|Garou) (\d+)(?=<)/g, '$1\u00a0$2')
    .replace(/ ([:!?;»])/g, '\u00a0$1')
    .replace(/« /g, '«\u00a0')
  ranger(!!c && !!c.pick)
  fil()
  teinter()
  vivantes.monte(keep)
  if (!keep) {
    $('stage').scrollTop = 0
    if (partie.anim) pret()
  }
  table.rend()
  sauver()
}

function ranger(choix) {
  const st = $('stage')
  const g = document.createElement('div')
  const d = document.createElement('div')
  g.className = 'gau'
  d.className = 'dro'
  for (const e of [...st.children])
    (e.matches('.tete,.do') || (choix ? e.matches('.say:not(.fin),.ou') : e.matches('.pics')) ? g : d).append(
      e
    )
  st.append(g, d)
  st.classList.toggle('seul', !g.querySelector('.pics') && !d.querySelector('.pk'))
  st.classList.toggle('aube', partie.at === 'aube')
  st.classList.toggle('choix', choix)
  $('bros').innerHTML =
    icone('users') +
    `<span>${Math.max(0, ROLES.reduce((a, x) => a + enJeu(x.id), 0) - (present('voleur') ? 2 - nbAuCentre() : 0))} en vie</span>`
}

function fil() {
  const f = $('fil')
  if (partie.win) {
    f.innerHTML = ''
    return
  }
  const nu = partie.at.startsWith('c-')
  const at = partie.at === 'suite' ? partie.from : partie.at
  const l =
    partie.at === 'nuit'
      ? []
      : etapes.filter(etapeValide).filter(i => i.startsWith('c-') === nu && i !== 'nuit')
  const n = l.indexOf(at)
  f.innerHTML =
    l.length < 2
      ? ''
      : l
          .map((i, k) => {
            const q = nu && APPELS.find(x => 'c-' + x.id === i)
            const id = q && ({ loups: 'loup', charmes: 'flute' }[q.id] || q.role || q.id)
            const x = contenu(i)
            return `<button data-fil="${i}" class="${k < n ? 'vu' : ''}" ${k === n ? 'aria-current="step"' : ''} aria-label="${x.t}" title="${x.t}"><span>${id && carte(id) && vue(id) ? `<img src="${vue(id)}" alt="">` : icone(x.i)}</span></button>`
          })
          .join('')
  const e = f.children[n]
  if (e) f.scrollLeft = e.offsetLeft - f.clientWidth / 2 + 18
}

$('fil').onclick = e => {
  const g = e.target.closest('[data-fil]')?.dataset.fil
  if (!g || g === partie.at) return
  arreterFx()
  empiler()
  valider()
  partie.at = g
  arreterChrono()
  silence()
  jouer()
}
const TEINTES = {}
async function teinter() {
  const im = document.querySelector('#stage .gau .flip img:not(.vs)')
  const u = im && im.src
  const p = $('play').style
  const met = () => (TEINTES[u] ? p.setProperty('--teinte', TEINTES[u]) : p.removeProperty('--teinte'))
  if (!u || TEINTES[u]) return met()
  try {
    await im.decode()
    const c = document.createElement('canvas')
    c.width = c.height = 12
    const x = c.getContext('2d')
    x.drawImage(im, 0, 0, 12, 12)
    const d = x.getImageData(0, 0, 12, 12).data
    const H = Array.from({ length: 12 }, () => [0, 0, 0, 0.001])
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i]
      const g = d[i + 1]
      const b = d[i + 2]
      const a = Math.max(r, g, b)
      const z = a - Math.min(r, g, b)
      if (z < 24) continue
      let h = a === r ? ((g - b) / z + 6) % 6 : a === g ? (b - r) / z + 2 : (r - g) / z + 4
      const w = (z / 255) ** 1.5 * (h > 0.45 && h < 1.4 ? 0.4 : 1)
      const q = H[Math.floor(h * 2 + 0.5) % 12]
      q[0] += r * w
      q[1] += g * w
      q[2] += b * w
      q[3] += w
    }
    const m = H.reduce((a, b) => (b[3] > a[3] ? b : a))
    TEINTES[u] =
      m[3] < 0.1
        ? '#4a4038'
        : `rgb(${m
            .slice(0, 3)
            .map(v => Math.round(v / m[3]))
            .join(' ')})`
    met()
  } catch {}
}

document.addEventListener('keydown', e => {
  if (
    partie.view !== 'play' ||
    $('dlg').open ||
    e.ctrlKey ||
    e.metaKey ||
    e.altKey ||
    /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)
  )
    return
  if ($('fx') && ['ArrowRight', 'ArrowLeft', 'Escape', ' '].includes(e.key)) {
    e.preventDefault()
    return $('fx').click()
  }
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    $('bnext').click()
  } else if (e.key === 'ArrowLeft' && !$('bback').disabled) {
    e.preventDefault()
    $('bback').click()
  }
})
const premierTour = () =>
  partie.round === 0 ||
  (partie.round === 1 && (partie.at === 'aube' || (partie.at === 'suite' && partie.from === 'aube')))
function issue() {
  if (![...ETAPES_MORT, 'debat', 'c-charmes'].includes(partie.at)) return null
  const p = partie.pick
  const left = id => enJeu(id) - (p[id] || 0)
  const w = LOUPS.reduce((a, i) => a + left(i), 0) + loupsEnPlus(p)
  const all = ROLES.reduce((a, r) => a + left(r.id), 0) - (present('voleur') ? 2 - nbAuCentre() : 0)
  const up = villageVivant()
    .filter(x => !coches().some(q => q.key === x[0]))
    .map(x => x[0])
  const lv = note('love')
  const two = all === 2 && lv.length === 2 && lv.every(k => up.includes(k))
  if ((p.ange && premierTour()) || partie.angeWon)
    return ['ange', "L'Ange est éliminé au premier tour : il gagne la partie."]
  if (
    left('flute') > 0 &&
    !infecte('flute') &&
    (partie.marks.charm || []).length &&
    up.every(k => roleDe(k) === 'flute' || partie.marks.charm.includes(k))
  )
    return ['flute', 'Tous les survivants sont charmés : le Joueur de Flûte gagne.']
  if (partie.at === 'c-charmes') return null
  if (all <= 0) return ['personne', "Plus personne n'est en vie."]
  if (two && estLoup(lv[0]) !== estLoup(lv[1]))
    return ['amoureux', 'Il ne reste que les deux Amoureux, de camps opposés : ils gagnent ensemble.']
  if (
    left('sectaire') > 0 &&
    !infecte('sectaire') &&
    (partie.marks.grp || []).length &&
    up.every(k => partie.marks.grp.includes(k))
  )
    return ['sectaire', "L'autre groupe est éliminé : l'Abominable Sectaire gagne."]
  if (w <= 0)
    return present('voleur') && nbAuCentre() < 2
      ? ['', 'Tous les loups semblent éliminés. Vérifie la carte prise par le Voleur.']
      : ['village', 'Tous les loups sont éliminés : le village gagne.']
  if (all - w <= 0)
    return left('blanc') > 0
      ? w > 1
        ? [
            '',
            'Il ne reste que des loups, mais le Loup-Garou Blanc doit finir seul : la partie continue entre eux.'
          ]
        : ['blanc', 'Le Loup-Garou Blanc est le dernier en vie : il gagne.']
      : ['loups', 'Il ne reste que des loups : ils gagnent.']
  if (all === 2 && present('cupidon') && !partie.loveGone && lv.length < 2)
    return ['', 'Il reste deux joueurs. Si ce sont les Amoureux, ils gagnent ensemble.']
  return null
}

function verdict() {
  if (ETAPES_MORT.includes(partie.at) && (declenche().length || partie.chain.length)) return ''
  const o = issue()
  if (!o) return ''
  return `<div class="alert"><span>${o[1]}${o[0] && !partie.noEnd ? " L'écran de fin s'affichera juste après." : ''}</span>${o[0] && !partie.noEnd ? '' : '<button data-end="1">Terminer la partie</button>'}</div>`
}

function empiler() {
  const {
    hist,
    cast,
    opt,
    custom,
    anim: animNom,
    big,
    who,
    draft,
    people,
    say,
    off,
    tab,
    tj,
    vt,
    nv,
    tassis,
    ...r
  } = partie
  partie.hist.push(JSON.stringify(r))
  if (partie.hist.length > 150) partie.hist.shift()
}

function valider() {
  if (!ETAPES_MORT.includes(partie.at)) return
  if (partie.pick.ange && premierTour()) partie.angeWon = 1
  if (idiotGracie()) {
    partie.used.grace = 1
    if (roleDe(note('cap')[0]) === 'idiot') {
      partie.marks = { ...partie.marks, cap: [] }
      partie.used.sanscap = 1
    }
    delete partie.pick.idiot
    delete partie.pickS.idiot
  }
  const g = partie.at === 'aube' ? resoudreNuit() : null
  const gone = coches().map(x => x.key)
  for (const k in partie.pick) partie.dead[k] = (partie.dead[k] || 0) + partie.pick[k]
  if (partie.pick.ancien && (partie.at === 'vote' || (partie.at === 'suite' && partie.cur.t === 'chasseur')))
    partie.used.maudit = 1
  if (partie.at === 'suite' && partie.cur.t === 'chagrin' && Object.keys(partie.pick).length)
    partie.loveGone = 1
  if (partie.at === 'aube') {
    if (partie.rust && partie.rust < partie.round) partie.rust = 0
    if (partie.pick.chevalier && (!g.noted || g.ev.some(e => e[0] === 'mort' && e[1] === 'chevalier:0')))
      partie.rust = partie.round
    for (const [t, k] of g.ev) {
      if (!gone.includes(k)) {
        if (t === 'anc') partie.used.anc = 1
        if (t === 'inf') partie.marks = { ...partie.marks, inf: [k] }
      }
    }
    if (roleDe((partie.marks.poison || [])[0]) === 'ancien' && partie.pick.ancien) partie.used.maudit = 1
  }
  if (note('model')[0] && gone.includes(note('model')[0]) && enJeu('enfant') > 0) partie.used.enfantloup = 1
  if ((partie.marks.inf || []).some(k => gone.includes(k))) partie.used.inflost = 1
  for (const k in partie.pickS) {
    if (partie.pickS[k].length)
      partie.deadS = { ...partie.deadS, [k]: [...(partie.deadS[k] || []), ...partie.pickS[k]] }
  }
  const c = note('cap')[0]
  if (c && !villageVivant().some(f => f[0] === c))
    partie.marks = { ...partie.marks, cap: note('succ'), succ: [] }
  else if (partie.marks.succ) partie.marks = { ...partie.marks, succ: [] }
  partie.pick = {}
  partie.pickS = {}
  partie.pickNone = 0
}

function voleurPris() {
  if (!auCentre('voleur') || !prenomDe('voleur')) return
  const l = ROLES.filter(q => q.id !== 'voleur').flatMap(q =>
    exemplaires(q.id)
      .filter(i => !prenomDe(q.id, i))
      .map(i => [q.id, i])
  )
  if (l.length === 1) {
    const [a, b] = l[0]
    const w = [...(partie.who[a] || [])]
    w[b] = prenomDe('voleur')
    for (let i = 0; i < w.length; i++) w[i] = w[i] || ''
    partie.who[a] = w
    partie.who.voleur = ['']
  }
}

function suivant(later) {
  arreterChrono()
  silence()
  arreterFx()
  if (partie.win) {
    partie.view = 'setup'
    partie.hist = []
    partie.who = {}
    return afficher()
  }
  const was = partie.at
  const base = was === 'suite' ? partie.from : was
  const more = ETAPES_MORT.includes(was) ? declenche() : []
  const gk = m => (partie.marks[m] || [])[0]
  const how = k =>
    was === 'vote'
      ? 'feu'
      : was === 'suite'
        ? { chasseur: 'balle', chagrin: 'coeur', rouille: 'epee' }[partie.cur.t]
        : k && k === gk('poison')
          ? 'poison'
          : k && k === gk('vict3')
            ? 'blanc'
            : k && k === gk('vict2')
              ? 'gml'
              : 'loups'
  const l = ETAPES_MORT.includes(was)
    ? coches()
        .slice(0, 6)
        .map(x => {
          const id = x.r.id
          const k = x.key
          if (id === 'idiot' && idiotGracie()) return ['grace', id, x.nm]
          if (id === 'ange' && premierTour()) return ['envol', id, x.nm]
          const a = (partie.marks.love || []).find(q => q !== k)
          return [
            how(k),
            id,
            x.nm,
            {
              tir: more.some(c => c.t === 'chasseur'),
              loup: !!k && estLoup(k),
              autre: was === 'suite' && partie.cur.t === 'chagrin' && amoureux(k) && a ? roleDe(a) : ''
            }
          ]
        })
    : []
  if (was === 'vote' && partie.pick.servante && dejaServi()) l.unshift(['voile'])
  const oc = more.length || partie.chain.length || partie.noEnd ? null : issue()
  const end = oc && oc[0] ? oc : null
  empiler()
  valider()
  if (was.startsWith('capitaine') && later !== true) partie.capOk = 1
  if (was === 'garde') partie.gardeOk = 1
  if (was === 'event' && evenement[partie.evc]) {
    if (evenement[partie.evc][2] === 'p') partie.evp = [...new Set([...(partie.evp || []), partie.evc])]
    if (partie.evc === 'philippe') {
      partie.capOk = 0
      partie.marks = { ...partie.marks, cap: [] }
    }
  }
  if (ETAPES_MORT.includes(was)) {
    partie.chain = [...partie.chain, ...more]
    if (partie.loveGone) partie.chain = partie.chain.filter(c => c.t !== 'chagrin')
    if (partie.chain.length) {
      partie.from = base
      const [c, ...q] = partie.chain
      partie.chain = q
      entrerSuite(c)
      partie.sec = 180
      jouer()
      lancerFx(l)
      return
    }
    partie.cur = null
  }
  let n = etapeSuivante()
  if (base === 'vote' && partie.round && partie.jour2 === partie.round && partie.rev !== partie.round) {
    partie.rev = partie.round
    n = 'vote'
  }
  if (n) partie.at = n
  else {
    partie.round++
    partie.at = 'nuit'
    const m = { ...partie.marks, prot0: partie.marks.prot || [], prot: [], charm0: partie.marks.charm || [] }
    for (const k of NOTES_NUIT) m[k] = []
    partie.marks = m
  }
  if (partie.at === 'aube') videCoches()
  if (was === 'c-voleur') voleurPris()
  if (end) {
    partie.win = end[0]
    partie.winWhy = end[1]
    l.push(['fin', end[0]], ['pluie'])
  } else {
    if (partie.at === 'nuit') l.push(['nuit'])
    if (partie.at === 'aube') l.push(['jour'])
  }
  partie.sec = 180
  jouer()
  lancerFx(l)
}

function precedent() {
  arreterFx()
  arreterChrono()
  silence()
  const h = partie.hist.pop()
  if (h) {
    Object.assign(partie, { pickNone: 0 }, JSON.parse(h))
    if (!etapes.includes(partie.at)) partie.at = 'nuit'
    jouer()
  }
}

function galerie() {
  const q = (l, f) => `<div class="chips" style="margin:8px 0 18px">${l.map(f).join('')}</div>`
  ouvrir(
    'Les animations',
    '<p><b>Façons de mourir</b></p>' +
      q(
        [
          ['loups', 'Dévoré'],
          ['gml', 'Avalé'],
          ['blanc', 'Loup Blanc'],
          ['poison', 'Empoisonné'],
          ['feu', 'Bûcher'],
          ['balle', 'Balle du Chasseur'],
          ['coeur', 'Chagrin'],
          ['epee', 'Épée rouillée']
        ],
        ([k, n]) => `<button data-fxk="${k}" data-fxr="villageois">${n}</button>`
      ) +
      '<p><b>Selon le personnage</b></p>' +
      q(
        ROLES.filter(r => r.n || ADIEU[r.id]),
        r => `<button data-fxk="role" data-fxr="${r.id}">${r.name}</button>`
      ) +
      '<p><b>Moments</b></p>' +
      q(
        [
          ['envol', "L'Ange s'envole", 'ange'],
          ['grace', 'Idiot gracié', 'idiot'],
          ['voile', 'Servante', 'servante'],
          ['nuit', 'La nuit', 'loup'],
          ['jour', "L'aube", 'loup'],
          ...VICTOIRES.map(w => ['fin', w[1], w[0]])
        ],
        ([k, n, r]) => `<button data-fxk="${k}" data-fxr="${r}">${n}</button>`
      )
  )
}

$('dc').addEventListener('click', e => {
  const d = e.target.closest('[data-fxk]')?.dataset
  if (!d) return
  const y = $('dlg').scrollTop
  $('dlg').close()
  fxFile = [[d.fxk, d.fxr, '', { tir: 1, autre: d.fxk === 'coeur' ? 'cupidon' : '' }]]
  fxRetour = () => {
    galerie()
    $('dlg').scrollTop = y
  }
  jouerFx()
})
function ouvrir(t, html, copy) {
  $('dt').textContent = t
  $('dc').innerHTML = html
  $('bcopy').hidden = !copy
  $('bcopy').textContent = 'Copier'
  if (!$('dlg').open) $('dlg').showModal()
  $('dlg').scrollTop = 0
}

const menuFin = () =>
  ouvrir(
    'Terminer la partie',
    `<p>Qui a gagné ?</p><div class="seq">${VICTOIRES.filter(w => !w[4] || present(w[4]))
      .map(w => `<button data-win="${w[0]}">${icone(w[2])}${w[1]}</button>`)
      .join('')}</div><button data-menu="quit">Arrêter sans vainqueur</button>`
  )
$('bnext').onclick = () => suivant()
if (matchMedia('(hover:hover) and (pointer:fine)').matches)
  addEventListener('pointermove', e => {
    const c =
      vivantes.actif() && e.target.closest?.('#stage') ? null : e.target.closest?.('.duo .flip,.card-i .big')
    if (!c) {
      document.querySelectorAll('[data-pen]').forEach(x => {
        x.style.rotate = ''
        delete x.dataset.pen
      })
      return
    }
    const b = c.getBoundingClientRect()
    const x = (e.clientX - b.left) / b.width - 0.5
    const y = (e.clientY - b.top) / b.height - 0.5
    c.dataset.pen = 1
    c.style.rotate = `${(-y).toFixed(3)} ${x.toFixed(3)} 0 ${(Math.hypot(x, y) * 30).toFixed(1)}deg`
  })
$('stage').addEventListener(
  'toggle',
  e => {
    if (e.target.classList.contains('do')) {
      partie.tip = e.target.open ? 1 : 0
      sauver()
    }
  },
  true
)
$('stage').addEventListener('input', e => {
  const q = e.target.dataset.nt
  if (q) {
    partie.notes = { ...partie.notes, [q]: propre(e.target.value, 120) }
    sauver()
  }
})
$('bback').onclick = precedent
$('bmenu').onclick = () => menuPartie()
$('bback').innerHTML = $('bnback').innerHTML = $('bacc').innerHTML = icone('b-caret-left')
$('bros').innerHTML = icone('users')
$('bmenu').innerHTML = $('bplus').innerHTML = icone('b-dots-three')
$('bclose').innerHTML = icone('b-x')
$('bfl').innerHTML = icone('b-sliders-horizontal')
$('stage').addEventListener('click', e => {
  const b = e.target.closest('button')
  if (!b) return
  const d = b.dataset
  if (partie.at === 'suite' && d.k) {
    const same = d.s != null ? (partie.pickS[d.k] || []).includes(+d.s) : partie.pick[d.k]
    partie.pick = {}
    partie.pickS = {}
    if (!same) {
      partie.pick[d.k] = 1
      if (d.s != null) partie.pickS[d.k] = [+d.s]
    }
  } else if (d.s != null && d.k) {
    const a = partie.pickS[d.k] || []
    const i = +d.s
    const z = a.includes(i) ? a.filter(x => x !== i) : [...a, i]
    partie.pickS = { ...partie.pickS, [d.k]: z }
    if (z.length) partie.pick[d.k] = z.length
    else delete partie.pick[d.k]
  } else if (d.drop || d.never) {
    if (d.never) partie.off = { ...partie.off, [partie.cur.t]: 1 }
    partie.pick = {}
    partie.pickS = {}
    return suivant()
  } else if (d.later) {
    partie.marks = { ...partie.marks, cap: [] }
    return suivant(true)
  } else if (d.mk) {
    const m = d.m
    const mx = (notesEtape().find(q => q[0] === m) || [0, 1])[1]
    const a = partie.marks[m] || []
    partie.marks = {
      ...partie.marks,
      [m]: a.includes(d.mk) ? a.filter(x => x !== d.mk) : mx === 1 ? [d.mk] : a.length < mx ? [...a, d.mk] : a
    }
    const on = partie.marks[m].length ? 1 : 0
    if (m === 'heal') partie.used.vie = on
    if (m === 'poison') partie.used.mort = on
    if (m === 'brule') partie.used.feu = on
    if (m === 'repl') partie.used.fils = on
    if (m === 'vot') partie.votR = partie.round + 1
    if (m === 'sniff') {
      const z = partie.marks.sniff.length === 3 && !flaire()
      partie.used.flair = z ? 1 : 0
      partie.flairN = z ? partie.round : 0
    }
  } else if (d.com) {
    const x = (partie.com || []).filter(x => x[0] !== partie.round)
    partie.com = (partie.com || []).some(y => y[0] === partie.round && y[1] === d.com)
      ? x
      : [...x, [partie.round, d.com]]
  } else if (d.serv) servir()
  else if (d.cont) {
    arreterFx()
    empiler()
    partie.win = null
    partie.winWhy = ''
    partie.noEnd = 1
    partie.angeWon = 0
    return jouer()
  } else if (d.nid) {
    arreterChrono()
    return feuillePrenoms(d.nid === '*' ? null : d.nid.split(','))
  } else if (d.k) {
    const n = partie.pick[d.k] || 0
    if (n >= enJeu(d.k)) delete partie.pick[d.k]
    else partie.pick[d.k] = n + 1
    partie.pickNone = 0
  } else if (d.none) {
    partie.pickNone = partie.pickNone ? 0 : 1
    partie.pick = {}
  } else if (d.out) {
    const n = auCentre(d.out)
    const o = { ...partie.out }
    if (n && (n >= partie.cast[d.out] || nbAuCentre() >= 2)) delete o[d.out]
    else if (nbAuCentre() < 2) o[d.out] = n + 1
    partie.out = o
  } else if (d.f) {
    partie.used[d.f] = partie.used[d.f] ? 0 : 1
    if (d.f === 'juge') partie.jour2 = partie.used.juge ? partie.round : 0
    if (d.f === 'infect') partie.infN = partie.used.infect ? partie.round : 0
    if (d.f === 'vie') partie.vieN = partie.used.vie ? partie.round : 0
  } else if (d.sug) {
    partie.pick = {}
    partie.pickS = {}
    for (const k of attendus()) {
      const [a, b] = k.split(':')
      partie.pickS[a] = [...(partie.pickS[a] || []), +b]
      partie.pick[a] = partie.pickS[a].length
    }
  } else if (d.ev) tirerEvenement()
  else if (d.evl) return choisirEvenement()
  else if (d.roll) partie.roll[partie.at] = (partie.roll[partie.at] || 0) + 1
  else if (d.end) return menuFin()
  else if (d.say) {
    try {
      if (speechSynthesis.speaking) {
        silence()
        return
      }
      const u = new SpeechSynthesisUtterance(
        [...document.querySelectorAll('.say p')].map(p => p.textContent).join(' … ')
      )
      u.lang = 'fr-FR'
      u.rate = 0.92
      u.pitch = 0.8
      speechSynthesis.speak(u)
    } catch {}
    return
  } else if (d.c) {
    if (d.c === 'go') {
      if (chrono) arreterChrono()
      else {
        if (partie.sec <= 0) partie.sec = 180
        finChrono = Date.now() + partie.sec * 1000
        chrono = setInterval(() => {
          partie.sec = Math.max(0, Math.round((finChrono - Date.now()) / 1000))
          const o = $('clk')
          if (o) o.textContent = mmss(partie.sec)
          if (!partie.sec) {
            arreterChrono()
            jouer(1)
          }
        }, 250)
      }
    } else {
      const x = d.c === '+' ? 60 : -60
      partie.sec = Math.max(0, partie.sec + x)
      if (chrono) finChrono += x * 1000
    }
  }
  const key = Object.entries(d)[0]
  jouer(1)
  document
    .querySelector(
      `#stage [data-${key[0]}="${key[1]}"]${d.s != null && d.k ? `[data-s="${d.s}"]` : d.m ? `[data-m="${d.m}"]` : ''}`
    )
    ?.focus({ preventScroll: true })
})
const deroule = () =>
  ouvrir(
    partie.round ? 'Nuit et jour ' + partie.round : 'Prologue',
    `<div class="seq">${etapes
      .filter(etapeValide)
      .map(i => {
        const c = contenu(i)
        return `<button data-go="${i}" ${i === partie.at ? 'aria-current="step"' : ''}>${icone(c.i)}${c.t}</button>`
      })
      .join('')}</div>`
  )
function listeVivants() {
  const fl = Object.keys(POUVOIRS).filter(f => present(POUVOIR_DE[f]))
  ouvrir(
    'Les vivants',
    `<p>Corrige ici si un personnage meurt ou revient en dehors de l'aube et du vote.</p><div class="seq">${ROLES.filter(
      r => present(r.id)
    )
      .map(r =>
        partie.cast[r.id] > 1 && estIdentifie(r.id)
          ? Array.from({ length: partie.cast[r.id] }, (_, i) => {
              const o = (partie.deadS[r.id] || []).includes(i)
              return `<div class="ros ${o ? 'out' : ''}"><i class="mini">${image(r.id)}</i><span>${prenomDe(r.id, i) || 'Sans prénom'}, ${r.name}${estCapitaine(r.id + ':' + i) ? ', Capitaine' : ''}</span><button data-xs="${r.id}:${i}">${o ? 'Ramener' : 'Éliminer'}</button></div>`
            }).join('')
          : `<div class="ros ${vivants(r.id) <= 0 ? 'out' : ''}"><i class="mini">${image(r.id)}</i><span>${prenomDe(r.id) ? prenomDe(r.id) + ', ' : ''}${r.name}${estCapitaine(r.id + ':0') ? ', Capitaine' : ''}</span><span class="step"><button data-x="${r.id}" aria-label="Éliminer : ${r.name}">−</button><b>${vivants(r.id)}</b><button data-r="${r.id}" aria-label="Ramener : ${r.name}">+</button></span></div>`
      )
      .join(
        ''
      )}</div>${fl.length ? `<div class="chips">${fl.map(f => `<button data-f="${f}" aria-pressed="${!!partie.used[f]}">${POUVOIRS[f]}</button>`).join('')}</div>` : ''}<button class="go" data-end="1">Fin de partie</button>`
  )
}

$('bros').onclick = listeVivants
$('bclose').onclick = () => $('dlg').close()
$('dlg').addEventListener('click', e => {
  if (e.target === $('dlg')) return $('dlg').close()
  const b = e.target.closest('button')
  if (!b) return
  const d = b.dataset
  if (d.menu) return actionMenu(d.menu, b)
  if (d.dr) {
    partie.custom = partie.custom.filter(c => c.id !== d.dr)
    delete partie.cast[d.dr]
    delete partie.dead[d.dr]
    delete partie.pick[d.dr]
    delete photosCartes[d.dr]
    garder(d.dr)
    reconstruire()
    composition()
    sauver()
    return formulaireRole()
  }
  if (b.closest('form')) return
  if (d.del) {
    delete photosCartes[d.del]
    garder(d.del)
    messagePhotos = ''
    feuille()
    if (partie.view === 'setup') composition()
    else jouer(1)
    return
  }
  if (d.go) {
    if (d.go !== partie.at) {
      empiler()
      valider()
      partie.at = d.go
      arreterChrono()
    }
    $('dlg').close()
    jouer()
  } else if (d.xs) {
    empiler()
    const [a, b] = d.xs.split(':')
    const l = partie.deadS[a] || []
    const o = l.includes(+b)
    partie.deadS = { ...partie.deadS, [a]: o ? l.filter(i => i !== +b) : [...l, +b] }
    partie.dead[a] = Math.max(0, (partie.dead[a] || 0) + (o ? -1 : 1))
    partie.pick = {}
    partie.pickS = {}
    const y = $('dlg').scrollTop
    jouer(1)
    listeVivants()
    $('dlg').scrollTop = y
  } else if (d.x || d.r || d.f) {
    empiler()
    if (d.x) partie.dead[d.x] = Math.min(partie.cast[d.x], (partie.dead[d.x] || 0) + 1)
    else if (d.r) {
      partie.dead[d.r] = Math.max(0, (partie.dead[d.r] || 0) - 1)
      if ((partie.deadS[d.r] || []).length > partie.dead[d.r])
        partie.deadS = { ...partie.deadS, [d.r]: partie.deadS[d.r].slice(0, partie.dead[d.r]) }
    } else partie.used[d.f] = partie.used[d.f] ? 0 : 1
    for (const k in partie.pick) {
      if (partie.pick[k] > enJeu(k)) {
        delete partie.pick[k]
        delete partie.pickS[k]
      }
    }
    const y = $('dlg').scrollTop
    jouer(1)
    listeVivants()
    $('dlg').scrollTop = y
  } else if (d.end) menuFin()
  else if (d.win) {
    empiler()
    valider()
    partie.win = d.win
    partie.winWhy = ''
    partie.view = 'play'
    arreterChrono()
    $('dlg').close()
    afficher()
    lancerFx([['fin', d.win], ['pluie']])
  }
})
let texteBrut = ''
function texteComplet() {
  const keep = JSON.stringify(partie)
  const out = []
  Object.assign(partie, { dead: {}, used: {}, pick: {}, pickNone: 0, rust: 0, roll: {}, seed: 0 })
  const add = (h, ids) => out.push([h, ids.filter(etapeValide).map(contenu)])
  partie.round = 0
  add('Avant la première nuit', etapes)
  partie.round = 1
  add('Première nuit et premier jour', etapes)
  partie.round = 2
  add('Nuit suivante', ['nuit', ...nuitOrdre, 'aube'])
  partie = JSON.parse(keep)
  texteBrut = out
    .map(
      ([h, l]) =>
        h.toUpperCase() +
        '\n\n' +
        l
          .map(c => [c.t, ...c.say, ...c.d.map(x => '  (' + x + ')'), c.end].filter(Boolean).join('\n'))
          .join('\n\n')
    )
    .join('\n\n\n')
  ouvrir(
    'Le script',
    out
      .map(
        ([h, l]) =>
          `<h2 style="font-size:34px;padding-top:10px">${h}</h2>` +
          l
            .map(
              c =>
                `<div class="scr"><h3>${c.t}</h3>${c.say.map(p => `<p>${p}</p>`).join('')}${c.d.length ? `<small>${c.d.join(' ')}</small>` : ''}${c.end ? `<p>${c.end}</p>` : ''}</div>`
            )
            .join('')
      )
      .join(''),
    1
  )
}

$('bcopy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(texteBrut)
    $('bcopy').textContent = 'Copié'
  } catch {
    const t = document.createElement('textarea')
    t.value = texteBrut
    t.style.cssText = 'width:100%;height:200px;font-size:16px'
    $('dc').prepend(t)
    t.select()
    $('bcopy').textContent = 'Copie à la main'
  }
}
function afficher() {
  const p = partie.view === 'play'
  const q = partie.view === 'names'
  $('play').hidden = !p
  $('names').hidden = !q
  $('setup').hidden = p || q
  if (!q) $('nform').innerHTML = ''
  if (p) jouer()
  else if (q) {
    document.documentElement.classList.remove('day')
    dessinerPrenoms()
    scrollTo(0, 0)
    sauver()
  } else {
    document.documentElement.classList.remove('day')
    composition()
    scrollTo(0, 0)
    sauver()
  }
}

function demarrer(d) {
  try {
    const l = d && d.cast ? d : JSON.parse(localStorage.getItem(CLE) || 'null')
    if (l && l.cast) {
      partie = { ...nouvellePartie(), ...l }
      if (l.capOk == null && partie.round > 0) {
        partie.capOk =
          partie.opt.capitaine && (partie.round > 1 || ['debat', 'vote'].includes(partie.at)) ? 1 : 0
        partie.gardeOk = partie.capOk
      }
    }
  } catch {
    if (d && d.cast) partie = { ...nouvellePartie(), ...d }
  }
  if (!Array.isArray(partie.chain)) partie.chain = []
  if (partie.at === 'suite' && !partie.cur) partie.at = 'debat'
  for (const k of ['off', 'who', 'draft', 'deadS', 'pickS', 'marks']) {
    if (!partie[k] || typeof partie[k] !== 'object') partie[k] = {}
  }
  if (!Array.isArray(partie.people)) partie.people = []
  reconstruire()
  appliquerTaille()
  afficher()
}

demarrer()
;(async () => {
  const att = (p, ms) =>
    Promise.race([Promise.resolve(p).catch(() => {}), new Promise(ok => setTimeout(ok, ms))])
  CH.set(0.5)
  await att(
    new Promise((ok, ko) => {
      const i = new Image()
      i.onload = ok
      i.onerror = ko
      i.src = vue('dos')
    }).catch(() => {
      avecBlob = 0
      rafraichir()
    }),
    1500
  )
  CH.set(0.6)
  await att(document.fonts?.ready, 2500)
  CH.set(0.7)
  await att(localPret, 2500)
  CH.set(0.78)
  const l = [
    ...new Set([
      'dos',
      ...ROLES.filter(q => present(q.id)).map(q => q.id),
      ...ROLES.slice(0, 12).map(q => q.id)
    ])
  ]
  let n = 0
  await att(
    Promise.all(
      l.map(id => {
        const i = new Image()
        i.src = vue(id)
        return (i.decode ? i.decode() : Promise.resolve())
          .catch(() => {})
          .then(() => CH.set(0.78 + (0.22 * ++n) / l.length))
      })
    ),
    2500
  )
  setTimeout(() => {
    try {
      if (cinema.pret()) cinema.prepare({ ciel: 1 }).catch(() => {})
    } catch {}
  }, 1800)
  CH.fin(!partie.anim)
  setTimeout(vignettes, 2500)
})()
if ('serviceWorker' in navigator) {
  const neuf = !!navigator.serviceWorker.controller
  const t0 = Date.now()
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (neuf && Date.now() - t0 < 15000 && partie.view === 'setup' && !$('dlg').open) location.reload()
  })
  navigator.serviceWorker.register('sw.js').catch(() => {})
}
persister()
