const DECOR = {
  nuit: 'img/nuit.webp',
  jour: 'img/jour.webp',
  nuit0: 'img/nuit0.webp',
  jour0: 'img/jour0.webp',
  masque: 'img/masque.webp'
}
const photosCartes = {}
let db = null
let messagePhotos = ''
const urls = {}
let avecBlob = 1
const FACES = {}
const COULEURS_CAMP = {
  v: ['#3f63b8', '#253c7c'],
  l: ['#b63a28', '#741c1a'],
  s: ['#6b41a8', '#41246f'],
  a: ['#1f8570', '#0f4f48']
}
function faceNeutre(id) {
  if (FACES[id]) return FACES[id]
  const c = carte(id)
  if (!c || ['fond', 'logo', 'capitaine'].includes(id)) return ''
  const dos = id === 'dos'
  const [a, b] = dos ? ['#2c3768', '#1a2145'] : COULEURS_CAMP[c.camp] || ['#8a6a34', '#543c1b']
  const an = ''
  return (FACES[id] =
    'data:image/svg+xml;base64,' +
    btoa(
      `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 256 256"><defs><radialGradient id="g" cx=".5" cy=".42" r=".78"><stop stop-color="${a}"/><stop offset="1" stop-color="${a}"/></radialGradient></defs><rect width="256" height="256" fill="url(#g)"/>${an}${dos ? '<circle cx="128" cy="128" r="30" fill="#f0c44a"/>' : `<g transform="translate(58 62) scale(.547)"><path d="${ICON[c.icon] || ''}" fill="#000" fill-opacity=".28"/></g><g transform="translate(58 58) scale(.547)"><path d="${ICON[c.icon] || ''}" fill="#f8ecca"/></g>`}</svg>`
    ))
}

function vue(id) {
  const d = photosCartes[id] || ''
  if (!d) return faceNeutre(id)
  const c = urls[id]
  if (c && c.d === d && c.b === avecBlob) return c.u
  let u = d
  if (avecBlob)
    try {
      const [t, x] = d.split(',')
      const b = atob(x)
      const n = new Uint8Array(b.length)
      for (let i = 0; i < b.length; i++) n[i] = b.charCodeAt(i)
      if (c && c.u !== c.d) setTimeout(() => URL.revokeObjectURL(c.u), 4000)
      u = URL.createObjectURL(new Blob([n], { type: t.slice(5).split(';')[0] }))
    } catch {
      u = d
    }
  urls[id] = { d, u, b: avecBlob }
  return u
}

const AUTRES = {
  fond: { id: 'fond', name: 'Décor du village', icon: 'moon-stars' },
  capitaine: { id: 'capitaine', name: 'Capitaine', icon: 'crown' },
  garde: { id: 'garde', name: 'Garde Champêtre', icon: 'cards' },
  dos: { id: 'dos', name: 'Dos des cartes', icon: 'cards' },
  logo: { id: 'logo', name: "Logo de l'accueil", icon: 'sparkle' },
  bat: { id: 'bat', name: 'Bâtiments', icon: 'house' },
  events: { id: 'events', name: 'Cartes Événement', icon: 'cards' }
}
const carte = id => role[id] || AUTRES[id]
const image = id => (vue(id) ? `<img src="${vue(id)}" alt="">` : icone(carte(id).icon))
const estCapitaine = k => note('cap')[0] === k
const magasin = m => db && db.transaction('p', m).objectStore('p')
const ecrireLocal = (id, u) =>
  new Promise(ok => {
    try {
      const q = u ? magasin('readwrite').put(u, id) : magasin('readwrite').delete(id)
      q.onsuccess = () => ok(1)
      q.onerror = () => ok(0)
    } catch {
      ok(0)
    }
  })
const photoValide = u => typeof u === 'string' && /^data:image\/jpeg;base64,[\w+/=]+$/.test(u)
const idConnu = k => !!carte(k) || /^x\d+$/.test(k) || ROLES_BASE.some(r => r.id === k)
function rafraichir() {
  if ($('dlg').open && $('ph-restore')) photos()
  if (!$('fx')) {
    if (partie.view === 'play') jouer(1)
    else composition()
  }
}

function etat() {
  const n = Object.keys(photosCartes).length
  const e = $('phs')
  if (e)
    e.textContent = n
      ? n + ' photo' + (n > 1 ? 's' : '') + ' sur cet appareil. Garde une sauvegarde dans un fichier.'
      : 'Les photos restent sur cet appareil.'
}

const garder = ecrireLocal
const lireLocal = k =>
  new Promise(ok => {
    try {
      const q = indexedDB.open('meneur-photos', 1)
      q.onupgradeneeded = () => q.result.createObjectStore('p')
      q.onerror = () => (k ? setTimeout(() => lireLocal(0).then(ok), 600) : ok())
      q.onsuccess = () => {
        db = q.result
        const c = magasin('readonly').openCursor()
        c.onerror = () => ok()
        c.onsuccess = () => {
          const x = c.result
          if (x) {
            if (idConnu(x.key) && photoValide(x.value) && !photosCartes[x.key]) photosCartes[x.key] = x.value
            x.continue()
          } else {
            if (Object.keys(photosCartes).length) rafraichir()
            ok()
          }
        }
      }
    } catch {
      ok()
    }
  })
const localPret = Promise.race([lireLocal(1), new Promise(ok => setTimeout(ok, 4000))])
let pile = []
let pileN = 0
async function plusieurs(fs) {
  pile = [...fs].filter(f => /^image\//.test(f.type) || !f.type)
  pileN = pile.length
  persister()
  trier()
}

async function trier() {
  if (!pile.length) {
    messagePhotos = pileN ? "C'est fait." : ''
    return photos()
  }
  let u
  try {
    u = await reduire(pile[0])
  } catch {
    pile.shift()
    return trier()
  }
  const l = [
    ...[...ROLES].sort((a, b) => (present(b.id) ? 1 : 0) - (present(a.id) ? 1 : 0)),
    AUTRES.dos,
    AUTRES.capitaine,
    AUTRES.garde,
    AUTRES.fond,
    AUTRES.bat,
    AUTRES.events
  ]
  const a = l.filter(x => !photosCartes[x.id])
  const b = l.filter(x => photosCartes[x.id])
  const ch = q =>
    `<div class="chips" style="margin:8px 0 16px">${q.map(x => `<button data-tri="${x.id}">${x.name}</button>`).join('')}</div>`
  trier.u = u
  ouvrir(
    'Qui est-ce ?',
    `<p>Photo ${pileN - pile.length + 1} sur ${pileN}</p><div class="qui"><img src="${u}" alt="Photo à classer"></div><div class="row" style="margin:0 0 12px"><button data-tri="">Passer cette photo</button></div>${ch(a)}${b.length ? `<p><b>Remplacer une photo</b></p>${ch(b)}` : ''}`
  )
  $('dlg').scrollTop = 0
}

$('dc').addEventListener('click', async e => {
  const b = e.target.closest('[data-tri]')
  if (!b || !trier.u) return
  const id = b.dataset.tri
  const u = trier.u
  trier.u = null
  if (id) {
    photosCartes[id] = u
    await garder(id, u)
  }
  pile.shift()
  await trier()
  if (!pile.length) {
    if (partie.view === 'setup') composition()
    else jouer(1)
  }
})
const reduire = (f, max = 900) =>
  new Promise((ok, no) => {
    const u = URL.createObjectURL(f)
    const im = new Image()
    im.onload = () => {
      const k = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight))
      const c = document.createElement('canvas')
      c.width = Math.round(im.naturalWidth * k)
      c.height = Math.round(im.naturalHeight * k)
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height)
      URL.revokeObjectURL(u)
      ok(c.toDataURL('image/jpeg', 0.82))
    }
    im.onerror = () => {
      URL.revokeObjectURL(u)
      no()
    }
    im.src = u
  })
function photos() {
  feuille = photos
  const y = $('dlg').open ? $('dlg').scrollTop : 0
  const l = [
    AUTRES.dos,
    AUTRES.fond,
    AUTRES.logo,
    AUTRES.capitaine,
    ...(partie.opt.garde ? [AUTRES.garde] : []),
    ...[...ROLES].sort((a, b) => (present(b.id) ? 1 : 0) - (present(a.id) ? 1 : 0)),
    ...(partie.opt.garde ? [] : [AUTRES.garde]),
    AUTRES.bat,
    AUTRES.events
  ]
  ouvrir(
    'Mes cartes',
    `<p>Choisis plusieurs photos d'un coup, ou une par une plus bas.</p><p id="phs" role="status"></p><p><a class="lk" href="https://loupgarou.fandom.com/fr/wiki/Liste_des_r%C3%B4les" target="_blank" rel="noopener">Voir toutes les cartes sur le wiki Loup-Garou</a></p><div class="ph one"><label>Ajouter plusieurs photos<input type="file" accept="image/*" multiple id="ph-multi" data-multi="1" aria-label="Ajouter plusieurs photos"></label>${Object.keys(photosCartes).length ? '<button data-menu="bk">Sauvegarder mes photos</button>' : ''}<label>Restaurer une sauvegarde<input type="file" accept=".json,application/json" id="ph-restore" data-rs="1" aria-label="Restaurer une sauvegarde de photos"></label></div>${messagePhotos ? `<p role="status"><b>${messagePhotos}</b></p>` : ''}${l.map(r => `<div class="ph"><span class="ic">${photosCartes[r.id] ? image(r.id) : icone(r.icon)}</span><b>${r.name}${r.id === 'dos' ? '<small>Une seule photo, collée derrière toutes les cartes.</small>' : r.id === 'fond' ? '<small>Une image de nuit pour le haut de la page.</small>' : r.id === 'logo' ? "<small>Clair sur fond noir. Il remplace le titre de l'accueil.</small>" : ''}${REPERES[r.id] ? `<small>${REPERES[r.id][0].toUpperCase() + REPERES[r.id].slice(1)}.</small>` : ''}</b>${photosCartes[r.id] ? `<button data-del="${r.id}">Retirer</button>` : ''}<label>${photosCartes[r.id] ? 'Changer' : 'Ajouter'}<input type="file" accept="image/*" id="ph-${r.id}" data-ph="${r.id}" aria-label="Photo : ${r.name}"></label></div>`).join('')}`
  )
  $('dlg').scrollTop = y
  etat()
}

let feuille = photos
function persister() {
  try {
    navigator.storage?.persist?.().catch(() => {})
  } catch {}
}

const manque = () => !Object.keys(photosCartes).some(k => role[k])
function boutonDl() {
  const m = manque()
  $('bdl').hidden = !Object.keys(photosCartes).length
  $('bjouer').hidden = m && !partie.hist.length
  if (m) $('bjour2').hidden = true
  $('bph').hidden = !m
  $('oc').classList.toggle('go', m)
  $('acht').textContent = m
    ? 'Charge tes cartes pour jouer. Une seule fois : elles restent sur cet appareil.'
    : "Le village s'endort. Toi, tu gardes les yeux ouverts."
}

$('bph').onclick = () => {
  messagePhotos = ''
  photos()
}
let urlDl = ''
$('bdl').onclick = async () => {
  const n = Object.keys(photosCartes).length
  const f = new Blob([JSON.stringify({ meneur: 1, photos: photosCartes })], { type: 'application/json' })
  const nom = 'photos-meneur.json'
  const m = $('ocm')
  if (urlDl) URL.revokeObjectURL(urlDl)
  urlDl = URL.createObjectURL(f)
  const lien = t => {
    m.innerHTML = `<a href="${urlDl}" download="${nom}">${t}</a>`
  }
  if (matchMedia('(pointer:coarse)').matches) {
    for (const type of ['application/json', 'text/plain']) {
      try {
        const x = new File([f], nom, { type })
        if (navigator.canShare?.({ files: [x] })) {
          await navigator.share({ files: [x] })
          m.textContent = 'Fichier prêt : ' + n + ' images.'
          return
        }
      } catch (e) {
        if (e.name === 'AbortError') {
          lien('Enregistrer photos-meneur.json')
          return
        }
      }
    }
    lien('Enregistrer photos-meneur.json')
    return
  }
  const a = document.createElement('a')
  a.href = urlDl
  a.download = nom
  document.body.append(a)
  a.click()
  a.remove()
  m.textContent = 'Fichier prêt : ' + n + ' images dans ' + nom + '.'
}
async function sauvegarde() {
  const f = new File([JSON.stringify({ meneur: 1, photos: photosCartes })], 'photos-meneur.json', {
    type: 'application/json'
  })
  try {
    if (navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f] })
    else {
      const a = document.createElement('a')
      a.href = URL.createObjectURL(f)
      a.download = f.name
      document.body.append(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(a.href), 9000)
    }
    messagePhotos = "Sauvegarde prête. Garde ce fichier pour remettre toutes tes photos d'un coup."
  } catch {
    messagePhotos = "La sauvegarde n'a pas été enregistrée."
  }
  photos()
}

async function vignettes() {
  try {
    const N = 'meneur-ouverture'
    const l = ['voyante', 'sorciere', 'cupidon', 'chasseur', 'loup']
    localStorage.removeItem('meneur-vignettes')
    if (!l.every(k => photosCartes[k])) {
      localStorage.removeItem(N)
      return
    }
    const cle = l.map(k => photosCartes[k].length).join()
    if (JSON.parse(localStorage.getItem(N) || '{}').k === cle) return
    const p = async k => {
      const i = new Image()
      i.src = photosCartes[k]
      await i.decode()
      const c = document.createElement('canvas')
      const q = Math.min(i.naturalWidth, i.naturalHeight)
      c.width = c.height = Math.min(860, q)
      const x = c.getContext('2d')
      x.imageSmoothingQuality = 'high'
      x.drawImage(i, (i.naturalWidth - q) / 2, (i.naturalHeight - q) / 2, q, q, 0, 0, c.width, c.width)
      return c.toDataURL('image/jpeg', 0.66)
    }
    const f = []
    for (const k of l) f.push(await p(k))
    localStorage.setItem(N, JSON.stringify({ k: cle, f }))
  } catch {}
}

function charge(t, n, sur) {
  const e = $('ld')
  if (!t) {
    e.classList.add('part')
    setTimeout(() => {
      if (e.classList.contains('part')) e.hidden = true
    }, 320)
    return
  }
  e.classList.remove('part')
  e.hidden = false
  $('ldt').textContent = t
  $('ldn').textContent = sur ? n + ' sur ' + sur : ''
  $('ldb').style.transform = `scaleX(${sur ? n / sur : 0.15})`
}

async function restaurer(f, muet) {
  if (!f) return
  let n = 0
  let lost = 0
  charge('Tes cartes arrivent sur la table')
  await imageSuivante()
  try {
    const o = JSON.parse(await f.text()).photos || {}
    const tt = Object.keys(o).length
    let vu = 0
    for (const k in o) {
      if (++vu % 3 === 0) {
        charge('Tes cartes arrivent sur la table', vu, tt)
        await new Promise(ok => setTimeout(ok, 0))
      }
      if (
        (ROLES_BASE.some(r => r.id === k) || carte(k)) &&
        typeof o[k] === 'string' &&
        /^data:image\/jpeg;base64,[\w+/=]+$/.test(o[k])
      ) {
        photosCartes[k] = o[k]
        n++
        if (!(await garder(k, o[k]))) lost++
      }
    }
  } catch {}
  charge('')
  setTimeout(vignettes, 1200)
  persister()
  messagePhotos = n
    ? n +
      ' photo' +
      (n > 1 ? 's remises' : ' remise') +
      ' en place.' +
      (lost ? ' Cet appareil refuse de les garder après la fermeture.' : '')
    : "Ce fichier n'est pas une sauvegarde de photos."
  if (!muet) photos()
  if (partie.view === 'setup') composition()
  else jouer(1)
}

$('dc').addEventListener('change', async e => {
  if (e.target.dataset.multi) return plusieurs(e.target.files)
  if (e.target.dataset.rs) return restaurer(e.target.files[0])
  const id = e.target.dataset.ph
  const f = e.target.files && e.target.files[0]
  if (!id || !f) return
  try {
    persister()
    photosCartes[id] = await reduire(f, id === 'fond' ? 1600 : 900)
    messagePhotos = (await garder(id, photosCartes[id]))
      ? ''
      : 'Photo ajoutée, mais cet appareil refuse de la garder après la fermeture.'
  } catch {
    messagePhotos = "Cette image n'a pas pu être lue. Essaie une autre photo."
  }
  if ($('dlg').open) feuille()
  if (partie.view === 'setup') composition()
  else jouer(1)
})
