const items = areas.flatMap(({ name, materials }, a) => materials.map((m) => ({ ...m, a, area: name })))
const types = [...new Set(items.map((m) => m.type))]
const storageKey = 'ufm.salvos'
let saved = new Set()
try {
  saved = new Set(JSON.parse(localStorage.getItem(storageKey)))
} catch {}
const arrow = '<svg viewBox="0 0 24 24"><path d="M3 12h18m-7-7 7 7-7 7"/></svg>'
const normalize = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
const banner = document.querySelector('.hero, .banner')
banner.insertAdjacentHTML(
  'afterbegin',
  `<header>
<a class="brand" href="index.html" aria-label="${portal.marca}, início"><img src="${portal.simbolo}" alt="">${portal.marca}</a>
<nav id="menu" aria-label="Principal">
${portal.menu.map(({ link, texto }) => `<a href="${link}">${texto}</a>`).join('')}
</nav>
<div class="actions">
<a href="busca.html" aria-label="Buscar materiais"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7.5"/><path d="m16 16 6 6"/></svg></a>
<a href="salvos.html"><svg viewBox="0 0 24 24"><path d="M5 21V4q0-2 2-2h10q2 0 2 2v17l-7-5z"/></svg>Salvos</a>
<button id="toggle" aria-label="Menu" aria-expanded="false" aria-controls="menu"><svg viewBox="0 0 24 24"><path d="M2 5h20M2 12h20M2 19h20"/></svg></button>
</div>
</header>`,
)
document.body.insertAdjacentHTML(
  'beforeend',
  `<footer><div class="marcas">${portal.rodape
    .map(
      ({ foto, nome, largura }) =>
        `<img src="${foto}" alt="${nome}" style="--largura:${(largura / 939) * 100}%;--proporcao:${largura}/144">`,
    )
    .join('')}</div></footer>`,
)
const files = areas.map((a) => a.slug + '.html')
let file, area
let main = document.querySelector('main')
const header = document.querySelector('header')
const directoryURL = new URL('./', location.href)
const cleanURLs = location.hostname.endsWith('.pages.dev') || location.hostname.endsWith('.workers.dev')
function pageURL(name) {
  return cleanURLs ? (name === 'index.html' ? './' : name.replace(/\.html$/, '')) : name
}
function normalizeLinks(root) {
  if (!cleanURLs) return
  for (const link of root.querySelectorAll('a[href]')) {
    const [name, hash] = link.getAttribute('href').split('#')
    if (name.endsWith('.html')) link.href = pageURL(name) + (hash ? '#' + hash : '')
  }
}
normalizeLinks(header)
const toggle = document.querySelector('#toggle')
function menu(open) {
  toggle.setAttribute('aria-expanded', String(open))
  document.querySelector('nav').classList.toggle('open', open)
}
toggle.onclick = () => menu(toggle.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', (e) => {
  if (!toggle.contains(e.target)) menu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    menu(false)
    toggle.focus()
  }
})
const iconFor = (i) => `<svg aria-hidden="true" viewBox="0 0 64 64">${areas[i].icon}</svg>`
function updateNavigation() {
  const current =
    area >= 0 || location.hash === '#areas' ? pageURL('index.html') + '#areas' : pageURL(file)
  for (const link of header.querySelectorAll('nav a,.actions a')) {
    const selected = link.href === new URL(current, directoryURL).href
    link.classList.toggle('active', selected && link.closest('nav') !== null)
    if (selected) link.setAttribute('aria-current', area >= 0 ? 'location' : 'page')
    else link.removeAttribute('aria-current')
  }
}
function render(state = {}) {
  file = main.dataset.page + '.html'
  area = files.indexOf(file)
  updateNavigation()
  if (file === 'index.html') {
    const mosaic = main.querySelector('#areas .mosaic')
    mosaic.innerHTML = areas
      .map(
        ({ style, slug, name }, i) =>
          `<a class="tile ${style}" data-area="${slug}" href="${files[i]}">
       ${iconFor(i)}<b>${name}</b><span>${portal.botaoArea} ${arrow}</span>
    </a>`,
      )
      .join('')
    const fotos = new Map(areas.map((a) => [a.slug, a]))
    for (const tile of main.querySelectorAll('.tile')) {
      const info = fotos.get(tile.dataset.area) || tile.dataset
      tile.style.setProperty(
        '--photo',
        'url(' + JSON.stringify(new URL(info.photo, directoryURL).href) + ')',
      )
      tile.style.setProperty('--posicao', info.position || 'center')
    }
  } else if (area >= 0) renderArea()
  else if (file === 'sobre.html') setupProfiles()
  else if (file === 'sugestoes.html') catalog(state)
  else if (['busca.html', 'salvos.html'].includes(file)) directory(state)
  normalizeLinks(main)
}

// Mantém os documentos HTML independentes e reutiliza o cabeçalho e o rodapé.
const pages = new Map()
function remember(doc, url) {
  const content = doc.querySelector('main[data-page]')
  const titleBlock = doc.querySelector('.intro,.heading')
  if (!content || !titleBlock) throw new Error('Página incompleta')
  const page = {
    title: doc.title,
    content: content.cloneNode(true),
    heading: titleBlock.cloneNode(true),
  }
  pages.set(url.pathname, page)
  return page
}
async function loadPage(url) {
  if (pages.has(url.pathname)) return pages.get(url.pathname)
  const response = await fetch(url)
  if (!response.ok) throw new Error('Página indisponível')
  const doc = new DOMParser().parseFromString(await response.text(), 'text/html')
  return remember(doc, url)
}
function saveView() {
  history.replaceState(
    {
      y: scrollY,
      query: main.querySelector('input')?.value,
      filter: main.querySelector('select')?.value,
      category: main.querySelector('[data-type][aria-pressed="true"]')?.dataset.type,
    },
    '',
  )
}
function position(state, focus) {
  const anchor = document.getElementById(location.hash.slice(1))
  if (anchor) anchor.classList.add('current-target')
  if (focus && file !== 'busca.html') {
    const target = anchor || banner.querySelector('h1')
    target.tabIndex = -1
    target.focus({ preventScroll: true })
  }
  if (state?.y != null) window.scrollTo({ top: state.y, behavior: 'instant' })
  else if (anchor) {
    // Para a seção de áreas, o CSS controla a rolagem e o movimento reduzido.
    anchor.scrollIntoView({
      behavior: focus && ['areas', 'cgde'].includes(anchor.id) ? 'auto' : 'instant',
    })
  } else if (focus) window.scrollTo({ top: 0, behavior: 'instant' })
}
let navigation = 0
async function navigate(url, restore = false) {
  const request = ++navigation
  try {
    const page = await loadPage(url)
    if (request !== navigation) return
    if (!restore) {
      saveView()
      if (url.href !== location.href) history.pushState(null, '', url)
    }
    const state = restore ? history.state : null
    if (file === 'index.html' && page.content.dataset.page === 'index') {
      menu(false)
      updateNavigation()
      position(state, true)
      return
    }
    const heading = page.heading.cloneNode(true)
    banner.className = heading.classList.contains('intro') ? 'hero' : 'banner'
    banner.lastElementChild.replaceWith(heading)
    main.replaceWith(page.content.cloneNode(true))
    main = document.querySelector('main')
    document.title = page.title
    menu(false)
    render(state || {})
    position(state, true)
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      main.animate([{ opacity: 0.75 }, { opacity: 1 }], { duration: 130 })
  } catch (error) {
    if (request === navigation) {
      if (location.href === url.href) location.reload()
      else location.assign(url)
    }
  }
}
remember(document, new URL(location.href))
render(history.state || {})
position(history.state, false)
if (location.protocol.startsWith('http')) {
  history.scrollRestoration = 'manual'
  const units = portal.unidades.map((slug) => slug + '.html')
  const routes = new Set(
    [
      'index.html',
      'sobre.html',
      'busca.html',
      'salvos.html',
      'sugestoes.html',
      'ferramentas.html',
      ...units,
      ...files,
    ].map((name) => new URL(pageURL(name), directoryURL).pathname),
  )
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]')
    if (
      !link ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      link.target ||
      link.hasAttribute('download')
    )
      return
    const url = new URL(link.href)
    if (url.origin !== location.origin || !routes.has(url.pathname) || url.search) return
    event.preventDefault()
    navigate(url)
  })
  window.addEventListener('popstate', () => navigate(new URL(location.href), true))
}
