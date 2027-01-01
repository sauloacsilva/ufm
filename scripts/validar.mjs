import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Script, runInNewContext } from 'node:vm'

const root = fileURLToPath(new URL('../public/', import.meta.url))
const read = (file) => readFileSync(resolve(root, file), 'utf8')
function check(path, source = 'index.html') {
  if (/^(https?:|mailto:|tel:|data:|#)/.test(path)) return
  const file = resolve(root, dirname(source), path.split(/[?#]/)[0])
  assert(
    file.startsWith(root) && statSync(file, { throwIfNoEntry: false })?.isFile(),
    source + ' → ' + path,
  )
}
const pages = readdirSync(root).filter((f) => f.endsWith('.html'))
for (const file of pages) {
  const html = read(file)
  for (const [, path] of html.matchAll(/(?:src|href)="([^"]+)"/g)) check(path, file)
  if (file !== 'diversificadas.html') {
    assert(html.includes('data-page="' + file.slice(0, -5) + '"'), file)
    assert(html.includes('js/portal.js'), file)
  }
}
for (const file of readdirSync(root + 'css')) {
  const source = 'css/' + file
  for (const [, path] of read(source).matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) check(path, source)
}
for (const file of readdirSync(root + 'js')) new Script(read('js/' + file), { filename: file })
const source = ['config', 'areas', 'catalogo', 'equipe']
  .map((f) => read('conteudo/' + f + '.js'))
  .join('\n;')
const { portal, areas, equipe, indicacoes } = runInNewContext(
  source + '\n;({portal,areas,equipe,indicacoes})',
  {},
  { timeout: 1000 },
)
check(portal.simbolo)
const imagens = new Set()
function individual(path) {
  assert(path && !imagens.has(path), 'Imagem ausente ou repetida ' + path)
  check(path)
  imagens.add(path)
}
for (const marca of portal.rodape) individual(marca.foto)
const unidades = [...read('index.html').matchAll(/data-photo="([^"]+)"/g)]
assert.equal(unidades.length, portal.unidades.length)
for (const [, foto] of unidades) individual(foto)
for (const item of portal.menu) check(item.link)
for (const slug of portal.unidades) check(slug + '.html')
const ids = new Set()
assert.equal(new Set(areas.map((a) => a.slug)).size, areas.length, 'Área duplicada')
for (const area of areas) {
  check(area.slug + '.html')
  individual(area.photo)
  for (const m of area.materials) {
    assert(Number.isSafeInteger(m.id) && !ids.has(m.id), 'Identificador inválido ou repetido ' + m.id)
    ids.add(m.id)
    assert(m.type && m.title && m.body, area.slug)
    if (m.year) {
      assert(m.edition && m.image && m.url, m.title)
      check(m.image)
      check(m.url)
    }
  }
}
for (const item of indicacoes) {
  assert(['Site', 'Livro', 'Recurso'].includes(item.type) && item.url, item.title)
  check(item.url)
  individual(item.capa.imagem)
  assert(['logo', 'pronta', 'ilustracao'].includes(item.capa.modo || 'pronta'), item.title)
}
for (const person of equipe) {
  if (person.foto) check(person.foto)
  if (person.curriculo) check(person.curriculo)
}
console.log(
  pages.length,
  'páginas,',
  areas.length,
  'áreas,',
  ids.size,
  'materiais,',
  indicacoes.length,
  'indicações e',
  equipe.length,
  'perfis verificados.',
)
