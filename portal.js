const types = ['Formação','Plano de aula','Sugestão metodológica']
const items = areas.flatMap(([area,icon,...entries],a)=>entries.map(([title,body],i)=>({id:a*3+i,a,area,title,body,type:types[i]})))
const mathArea=areas.findIndex(([name])=>name==='Matemática')
for(const entry of formacoesMatematica){
  items.push({...entry,a:mathArea,area:'Matemática',type:'Formação',year:2026})
}
const storageKey = 'ufm.salvos'
let saved = new Set()
try { saved = new Set(JSON.parse(localStorage.getItem(storageKey))) } catch {}
const arrow = '<svg viewBox="0 0 24 24"><path d="M3 12h18m-7-7 7 7-7 7"/></svg>'
const normalize = s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
const banner = document.querySelector('.hero, .banner')
banner.insertAdjacentHTML('afterbegin', `<header>
<a class="brand" href="index.html" aria-label="UFM, início"><span></span>UFM</a>
<nav id="menu" aria-label="Principal">
<a href="index.html">Início</a>
<a href="index.html#areas">Áreas de ensino</a>
<a href="ferramentas.html">Ferramentas</a>
<a href="sugestoes.html">Sugestões e indicações</a>
<a href="sobre.html">Sobre</a>
</nav>
<div class="actions">
<a href="busca.html" aria-label="Buscar materiais"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7.5"/><path d="m16 16 6 6"/></svg></a>
<a href="salvos.html"><svg viewBox="0 0 24 24"><path d="M5 21V4q0-2 2-2h10q2 0 2 2v17l-7-5z"/></svg>Salvos</a>
<button id="toggle" aria-label="Menu" aria-expanded="false" aria-controls="menu"><svg viewBox="0 0 24 24"><path d="M2 5h20M2 12h20M2 19h20"/></svg></button>
</div>
</header>`)
document.body.insertAdjacentHTML('beforeend',`<footer><img src="logos.png" alt="UFM, CGDE, GRE Metropolitana Norte e Secretaria de Educação do Governo de Pernambuco"></footer>`)
const files = areas.map(([name])=>normalize(name).replaceAll(' ','-')+'.html')
let file, area
let main = document.querySelector('main')
const header = document.querySelector('header')
const directoryURL = new URL('./',location.href)
const cleanURLs = location.hostname.endsWith('.pages.dev') || location.hostname.endsWith('.workers.dev')
function pageURL(name){
  return cleanURLs ? (name==='index.html' ? './' : name.replace(/\.html$/,'')) : name
}
function normalizeLinks(root){
  if(!cleanURLs)return
  for(const link of root.querySelectorAll('a[href]')){
    const [name,hash] = link.getAttribute('href').split('#')
    if(name.endsWith('.html'))link.href=pageURL(name)+(hash?'#'+hash:'')
  }
}
normalizeLinks(header)
const toggle = document.querySelector('#toggle')
function menu(open){
  toggle.setAttribute('aria-expanded',String(open))
  document.querySelector('nav').classList.toggle('open',open)
}
toggle.onclick=()=>menu(toggle.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!toggle.contains(e.target))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape' && toggle.getAttribute('aria-expanded')==='true'){menu(false);toggle.focus()}})
const iconFor=i=>`<svg aria-hidden="true" viewBox="0 0 64 64">${areas[i][1]}</svg>`
function renderFormations(){
  main.innerHTML='<a class="back" href="index.html#areas">← Todas as áreas</a><h2>Formações de 2026</h2>'+
    '<div class="tools formations">'+formacoesMatematica.map(m=>`
    <article id="material-${m.id}">
      <div class="tool-title">
        ${iconFor(mathArea)}
        <div><small>Matemática · 2026</small><h3>${m.edition} Formação</h3></div>
      </div>
      <div class="tool-body">
        ${m.image ? `<img src="${m.image}" alt="Capa da formação sobre ${m.title}">` :
          '<div class="restricted"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/></svg>Acesso com login</div>'}
        <p>${m.image ? '<strong>'+m.title+'</strong>':' '}${m.body}</p>
        <button data-save="${m.id}"></button>
        <a href="${m.url}" target="_blank" rel="noopener noreferrer" aria-label="Acessar material completo da ${m.edition} Formação">Acessar material completo</a>
      </div>
    </article>`).join('')+'</div>'
}
function renderArea(){
  document.querySelector('.heading').insertAdjacentHTML('beforeend',iconFor(area))
  if(area===mathArea)renderFormations()
  else main.innerHTML=`<a class="back" href="index.html#areas">← Todas as áreas</a>`+
    items.filter(m=>m.a===area).map(m=>`
    <article id="material-${m.id}">
      <small>${m.type} · Exemplo</small>
      <h2>${m.title}</h2><p>${m.body}</p>
      <button data-save="${m.id}"></button><button class="print">Imprimir</button>
      <div role="status"></div>
    </article>`).join('')
  for(const button of main.querySelectorAll('[data-save]')){
    const id=Number(button.dataset.save)
    button.onclick=()=>{
      if(saved.has(id))saved.delete(id)
      else saved.add(id)
      updateButtons()
      try{localStorage.setItem(storageKey,JSON.stringify([...saved]))}
      catch{button.parentElement.querySelector('[role=status]').textContent='Salvos disponíveis apenas nesta página.'}
    }
  }
  for(const button of main.querySelectorAll('.print')){
    button.onclick=()=>{
      button.parentElement.classList.add('printing')
      window.print()
    }
  }
  window.onafterprint=()=>main.querySelector('.printing')?.classList.remove('printing')
  updateButtons()

}
function updateButtons(){
  for(const button of main.querySelectorAll('[data-save]')){
    button.textContent=saved.has(Number(button.dataset.save))?'Remover dos salvos':'Salvar'
  }
}
function directory(state){
  const suggestions=file==='sugestoes.html'
  const favorites=file==='salvos.html'
  main.innerHTML=`<div class="filters">
    <input type="search" aria-label="Buscar" placeholder="Buscar por tema ou área…">
    <select aria-label="${suggestions?'Área':'Tipo de material'}"><option value="">${suggestions?'Todas as áreas':'Todos os tipos'}</option>
    ${(suggestions?areas.filter(a=>a.length>4).map(a=>a[0]):types).map(t=>'<option>'+t+'</option>').join('')}</select></div>
    <div id="results" aria-live="polite"></div>`
  const input=main.querySelector('input')
  const select=main.querySelector('select')
  input.value=state.query || ''
  select.value=state.filter || ''
  function refresh(){
    const matches=items.filter(m=>(!favorites||saved.has(m.id)) && (!suggestions||m.type===types[2]) &&
      (!select.value||select.value===(suggestions?m.area:m.type)) &&
      normalize([m.area,m.edition,m.type,m.year,m.title,m.body].join(' ')).includes(normalize(input.value)))
    main.querySelector('#results').innerHTML=matches.map(m=>
      `<a class="row" href="${pageURL(files[m.a])}#material-${m.id}">${iconFor(m.a)}<div><small>${m.area} · ${m.year ? m.edition+' Formação de '+m.year : m.type}</small>${m.title}</div>${arrow}</a>`).join('')||
      (favorites&&!items.some(m=>saved.has(m.id))?'<p>Use “Salvar” na página de uma disciplina para reunir seus materiais aqui.</p><a class="back" href="index.html#areas">Explorar áreas →</a>':'<p>Nenhum material encontrado. Experimente outro termo ou filtro.</p>')
  }
  input.oninput=select.onchange=refresh
  refresh()
  if(file==='busca.html')input.focus({preventScroll:true})
  normalizeLinks(main)
}
window.addEventListener('pageshow',()=>{
  try{saved=new Set(JSON.parse(localStorage.getItem(storageKey)))}catch{}
  updateButtons()
  menu(false)
})
function updateNavigation(){
  const current = area>=0 || location.hash==='#areas' ? pageURL('index.html')+'#areas' : pageURL(file)
  for(const link of header.querySelectorAll('nav a,.actions a')){
    const selected=link.href===new URL(current,directoryURL).href
    link.classList.toggle('active',selected && link.closest('nav')!==null)
    if(selected)link.setAttribute('aria-current',area>=0?'location':'page')
    else link.removeAttribute('aria-current')
  }
}
function render(state={}){
  file=main.dataset.page+'.html'
  area=files.indexOf(file)
  updateNavigation()
  if(file==='index.html'){
  const layout = [
    [0,'ink'],[1,'blue'],[6,'wide'],
    [2,'sky'],[7,'coral'],[4,'gray'],[5,'blue'],
    [3,'wide'],[8,'ink'],[9,'coral']
  ]
  document.querySelector('.mosaic').innerHTML=layout.map(([i,style])=>
    `<a class="tile ${style}" data-area="${i}" href="${files[i]}">
       ${iconFor(i)}<b>${areas[i][0]}</b><span>Ver materiais ${arrow}</span>
    </a>`).join('')
}else if(area>=0)renderArea()
else if(file==='sobre.html'){
  main.innerHTML=`<article><h2>O Portal do Professor da UFM</h2>
    <p>O Portal do Professor da UFM reúne os materiais das formações oferecidas pela CGDE da GRE Metropolitana Norte aos professores do Ensino Fundamental. Aqui, você pode retomar as discussões dos encontros e planejar como trabalhar com sua turma as propostas apresentadas.</p>
    <p>O acervo também inclui planos de aula, sugestões metodológicas e uma seleção de sites e materiais produzidos por outros educadores e instituições.</p>
    <h2>Como usar o acervo</h2>
    <p>Explore as dez áreas do portal ou use a lupa para buscar um tema. Ao escolher uma proposta, adapte as atividades ao ano escolar e às necessidades da sua turma.</p>
    <p>Use “Imprimir” para levar uma atividade à sala de aula ou “Salvar” para consultá-la depois no mesmo navegador.</p>
    <a class="back" href="index.html#areas">Conhecer as áreas ${arrow}</a></article>`
}else if(file!=='ferramentas.html') directory(state)
  normalizeLinks(main)
}

// Mantém os documentos HTML independentes e reutiliza o cabeçalho e o rodapé.
const pages = new Map()
function remember(doc,url){
  const content=doc.querySelector('main[data-page]')
  const titleBlock=doc.querySelector('.intro,.heading')
  if(!content || !titleBlock)throw new Error('Página incompleta')
  const page={title:doc.title,content:content.cloneNode(true),heading:titleBlock.cloneNode(true)}
  pages.set(url.pathname,page)
  return page
}
async function loadPage(url){
  if(pages.has(url.pathname))return pages.get(url.pathname)
  const response=await fetch(url)
  if(!response.ok)throw new Error('Página indisponível')
  const doc=new DOMParser().parseFromString(await response.text(),'text/html')
  return remember(doc,url)
}
function saveView(){
  history.replaceState({
    y:scrollY,
    query:main.querySelector('input')?.value,
    filter:main.querySelector('select')?.value
  },'')
}
function position(state,focus){
  const anchor=document.getElementById(location.hash.slice(1))
  if(anchor)anchor.classList.add("current-target")
  if(focus && file!=='busca.html'){
    const target=anchor || banner.querySelector('h1')
    target.tabIndex=-1
    target.focus({preventScroll:true})
  }
  if(state?.y!=null)window.scrollTo({top:state.y,behavior:'instant'})
  else if(anchor){
    // Para a seção de áreas, o CSS controla a rolagem e o movimento reduzido.
    anchor.scrollIntoView({behavior:focus && anchor.id==='areas' ? 'auto' : 'instant'})
  }
  else if(focus)window.scrollTo({top:0,behavior:'instant'})
}
let navigation=0
async function navigate(url,restore=false){
  const request=++navigation
  try{
    const page=await loadPage(url)
    if(request!==navigation)return
    if(!restore){
      saveView()
      if(url.href!==location.href)history.pushState(null,'',url)
    }
    const state=restore ? history.state : null
    if(file==='index.html' && page.content.dataset.page==='index'){
      menu(false)
      updateNavigation()
      position(state,true)
      return
    }
    const heading=page.heading.cloneNode(true)
    banner.className=heading.classList.contains('intro')?'hero':'banner'
    banner.lastElementChild.replaceWith(heading)
    main.replaceWith(page.content.cloneNode(true))
    main=document.querySelector('main')
    document.title=page.title
    menu(false)
    render(state || {})
    position(state,true)
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      main.animate([{opacity:.75},{opacity:1}],{duration:130})
  }catch(error){
    if(request===navigation){
      if(location.href===url.href)location.reload()
      else location.assign(url)
    }
  }
}
remember(document,new URL(location.href))
render(history.state || {})
position(history.state,false)
if(location.protocol.startsWith('http')){
  history.scrollRestoration='manual'
  const routes=new Set(['index.html','sobre.html','busca.html','salvos.html','sugestoes.html','ferramentas.html',...files].map(name=>new URL(pageURL(name),directoryURL).pathname))
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href]')
    if(!link || event.defaultPrevented || event.button!==0 || event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey || link.target || link.hasAttribute('download'))return
    const url=new URL(link.href)
    if(url.origin!==location.origin || !routes.has(url.pathname) || url.search)return
    event.preventDefault()
    navigate(url)
  })
  window.addEventListener('popstate',()=>navigate(new URL(location.href),true))
}
