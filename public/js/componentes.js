function renderFormations(materials) {
  main.innerHTML =
    '<a class="back" href="index.html#areas">← Todas as áreas</a>' +
    [...new Set(materials.map((m) => m.year))]
      .sort((a, b) => b - a)
      .map(
        (year) =>
          `<h2>${year}</h2>` +
          '<div class="tools formations">' +
          materials
            .filter((m) => m.year === year)
            .map(
              (m) => `
    <article id="material-${m.id}">
      <div class="tool-title">
        ${iconFor(area)}
        <h3>${m.edition} Formação</h3>
      </div>
      <div class="tool-body">
        <img src="${m.image}" alt="Capa da formação sobre ${m.title}">
        <p><strong>${m.title}</strong>${m.body}</p>
        <button data-save="${m.id}"></button>
        <a href="${m.url}" target="_blank" rel="noopener noreferrer" aria-label="Acessar material completo da ${m.edition} Formação">Acessar material completo</a>
      <div role="status"></div></div>
    </article>`,
            )
            .join('') +
          '</div>',
      )
      .join('')
}
function renderArea() {
  document.querySelector('.heading').insertAdjacentHTML('beforeend', iconFor(area))
  const materials = areas[area].materials
  const formations = materials.filter((m) => m.year)
  main.classList.toggle('formation-page', formations.length > 0)
  main.classList.toggle('page', !formations.length)
  if (formations.length) renderFormations(formations)
  else main.innerHTML = `<a class="back" href="index.html#areas">← Todas as áreas</a>`
  main.insertAdjacentHTML(
    'beforeend',
    materials
      .filter((m) => !m.year)
      .map(
        (m) => `
    <article id="material-${m.id}">
      <small>${m.type}${m.example ? ' · Exemplo' : ''}</small>
      <h2>${m.title}</h2><p>${m.body}</p>
      <button data-save="${m.id}"></button><button class="print">Imprimir</button>
      <div role="status"></div>
    </article>`,
      )
      .join(''),
  )
  for (const button of main.querySelectorAll('[data-save]')) {
    const id = Number(button.dataset.save)
    button.onclick = () => {
      if (saved.has(id)) saved.delete(id)
      else saved.add(id)
      updateButtons()
      try {
        localStorage.setItem(storageKey, JSON.stringify([...saved]))
      } catch {
        button.parentElement.querySelector('[role=status]').textContent =
          'Salvos disponíveis apenas nesta página.'
      }
    }
  }
  for (const button of main.querySelectorAll('.print')) {
    button.onclick = () => {
      button.parentElement.classList.add('printing')
      window.print()
    }
  }
  window.onafterprint = () => main.querySelector('.printing')?.classList.remove('printing')
  updateButtons()
}
function updateButtons() {
  for (const button of main.querySelectorAll('[data-save]')) {
    button.textContent = saved.has(Number(button.dataset.save)) ? 'Remover dos salvos' : 'Salvar'
  }
}
function catalog(state) {
  const input = main.querySelector('input')
  const select = main.querySelector('select')
  const buttons = main.querySelectorAll('[data-type]')
  const grid = main.querySelector('.catalog-grid')
  const modelo = main.querySelector('#modelo-livro')
  function montarCapa({ title, capa }) {
    const livro = modelo.content.firstElementChild.cloneNode(true)
    const imagem = livro.querySelector('img')
    const titulo = livro.querySelector('span')
    livro.dataset.modo = capa.modo || 'pronta'
    livro.style.backgroundColor = capa.fundo || '#fff'
    imagem.src = capa.imagem
    imagem.style.objectPosition = capa.posicao || 'center'
    titulo.textContent = capa.titulo ?? title
    titulo.hidden = capa.modo !== 'ilustracao'
    titulo.style.color = capa.cor || ''
    imagem.onerror = () => {
      imagem.hidden = true
      livro.style.backgroundColor = '#303777'
      titulo.hidden = false
      titulo.style.color = 'white'
    }
    return livro
  }
  const actions = { Livro: 'Ler livro', Site: 'Visitar site', Recurso: 'Abrir recurso' }
  const icons = {
    Livro: '<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
    Site: '<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>',
    Recurso: '<path d="M3 3h7v7H3zM3 14h7v7H3zM14 14h7v7h-7zM17.5 3v7M14 6.5h7"/>',
  }
  for (const name of [...new Set(indicacoes.map((m) => m.area))].sort()) {
    select.add(new Option(name, name))
  }
  input.value = state.query || ''
  select.value = state.filter || ''
  let type = state.category || ''
  function refresh() {
    for (const button of buttons)
      button.setAttribute('aria-pressed', String(button.dataset.type === type))
    const query = normalize(input.value)
    const matches = indicacoes.filter(
      (m) =>
        (!type || m.type === type) &&
        (!select.value || m.area === select.value) &&
        normalize([m.title, m.body, m.type, m.area].join(' ')).includes(query),
    )
    grid.innerHTML =
      matches
        .map(
          (m) => `
      <article class="catalog-card" data-kind="${m.type}">
        <div class="catalog-info">
          <small><svg aria-hidden="true" viewBox="0 0 24 24">${icons[m.type]}</svg>${m.type}</small>
          <h2>${m.title}</h2>
          <p>${m.body}</p>
          <a href="${m.url}" target="_blank" rel="noopener noreferrer" aria-label="${actions[m.type]} — ${m.title} (nova aba)">
            ${actions[m.type]}<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg>
          </a>
        </div>
      </article>`,
        )
        .join('') || '<p>Nenhuma indicação encontrada. Experimente outro termo ou filtro.</p>'
    grid.querySelectorAll('.catalog-card').forEach((card, i) => card.prepend(montarCapa(matches[i])))
  }
  for (const button of buttons)
    button.onclick = () => {
      type = button.dataset.type
      refresh()
    }
  input.oninput = select.onchange = refresh
  refresh()
}
function directory(state) {
  const favorites = file === 'salvos.html'
  main.innerHTML = `<div class="filters">
    <input type="search" aria-label="Buscar" placeholder="Buscar por tema ou área…">
    <select aria-label="Tipo de material"><option value="">Todos os tipos</option>
    ${types.map((t) => '<option>' + t + '</option>').join('')}</select></div>
    <div id="results" aria-live="polite"></div>`
  const input = main.querySelector('input')
  const select = main.querySelector('select')
  input.value = state.query || ''
  select.value = state.filter || ''
  function refresh() {
    const matches = items.filter(
      (m) =>
        (!favorites || saved.has(m.id)) &&
        (!select.value || select.value === m.type) &&
        normalize([m.area, m.edition, m.type, m.year, m.title, m.body].join(' ')).includes(
          normalize(input.value),
        ),
    )
    main.querySelector('#results').innerHTML =
      matches
        .map(
          (m) =>
            `<a class="row" href="${pageURL(files[m.a])}#material-${m.id}">${iconFor(m.a)}<div><small>${m.area} · ${m.year ? m.edition + ' Formação de ' + m.year : m.type}</small>${m.title}</div>${arrow}</a>`,
        )
        .join('') ||
      (favorites && !items.some((m) => saved.has(m.id))
        ? '<p>Use “Salvar” na página de uma disciplina para reunir seus materiais aqui.</p><a class="back" href="index.html#areas">Explorar áreas →</a>'
        : '<p>Nenhum material encontrado. Experimente outro termo ou filtro.</p>')
  }
  input.oninput = select.onchange = refresh
  refresh()
  if (file === 'busca.html') input.focus({ preventScroll: true })
  normalizeLinks(main)
}
window.addEventListener('pageshow', () => {
  try {
    saved = new Set(JSON.parse(localStorage.getItem(storageKey)))
  } catch {}
  updateButtons()
  menu(false)
})
function setupProfiles() {
  const dialog = main.querySelector('.profile')
  const portrait = dialog.querySelector('.portrait')
  const education = dialog.querySelector('.education')
  const resume = dialog.querySelector('.resume')
  const list = main.querySelector('.technicians')
  for (const { nome: name, foto, bio, formacao, curriculo } of [...equipe].sort((a, b) =>
    a.nome.localeCompare(b.nome, 'pt-BR'),
  )) {
    const button = document.createElement('button')
    button.type = 'button'
    button.setAttribute('aria-haspopup', 'dialog')
    button.textContent = name
    list.append(button)
    button.onclick = () => {
      dialog.querySelector('h2').textContent = name
      dialog.querySelector('.bio').textContent = bio
      portrait.textContent = name
        .split(' ')
        .map((part) => part[0])
        .join('')
      if (foto) {
        const photo = new Image()
        photo.alt = ''
        photo.onerror = () => photo.remove()
        photo.src = foto
        portrait.append(photo)
      }
      education.hidden = !formacao
      education.querySelector('p').textContent = formacao
      resume.hidden = !curriculo
      if (curriculo) resume.href = curriculo
      else resume.removeAttribute('href')
      dialog.showModal()
    }
  }
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return
    const { top, bottom, left, right } = dialog.getBoundingClientRect()
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom)
      dialog.close()
  })
}
