# Portal do Professor da UFM

A pasta `public/` contém o site pronto. Edite os arquivos diretamente, sem instalar pacotes ou compilar. Os HTML ficam no mesmo nível para manter as URLs existentes. A página `diversificadas.html` redireciona links antigos para Iniciação Científica.

## Prévia e verificação

Na raiz do projeto, execute `python3 -m http.server 8080 --bind 127.0.0.1 --directory public` e abra [a prévia local](http://127.0.0.1:8080/). Use Ctrl+C para encerrar.

Execute `node scripts/validar.mjs` antes de publicar. O teste verifica referências locais, sintaxe JavaScript, páginas e identificadores dos materiais. Ele não acessa sites externos. Confira também o menu, os filtros e os cartões no navegador.

## Onde editar

Todos os caminhos da tabela partem de `public/`.

| Alteração | Arquivo |
| --- | --- |
| Marca, menu, botão das áreas e rodapé | `conteudo/config.js` |
| Fonte, capa, cores e margens principais | `css/tema.css` |
| Estilos personalizados com prioridade na ordem de carregamento | `css/personalizar.css` |
| Cabeçalho, rodapé, impressão e páginas internas | `css/base.css` |
| Texto de abertura e cartões da CGDE | `index.html` e `css/inicio.css` |
| Áreas, ícones, ordem, imagens e materiais | `conteudo/areas.js` |
| Ferramentas e capturas | `ferramentas.html` e `imagens/ferramentas/` |
| Aparência de ferramentas e formações | `css/ferramentas.css` |
| Sugestões, capas e endereços | `conteudo/catalogo.js` e `css/catalogo.css` |
| Apresentação e coordenação | `sobre.html` |
| Técnicos, minibios, fotos e currículos | `conteudo/equipe.js` e `css/equipe.css` |
| Páginas das unidades | `uea.html`, `uei.html`, `ujc.html`, `relacoes-etnico-raciais.html` e `napse.html` |
| Navegação, histórico, cabeçalho e rodapé | `js/portal.js` |
| Busca, salvos, perfis, catálogo e materiais | `js/componentes.js` |

## Personalização

- Para trocar a imagem de uma área, salve a foto em `imagens/areas/` e defina, por exemplo, `photo: 'imagens/areas/minha-foto.webp'`. Com o campo vazio, o cartão usa o recorte original. A ordem dos objetos define o mosaico. Os estilos disponíveis são `ink`, `blue`, `coral`, `gray`, `sky` e `wide`. O último ocupa duas colunas.
- Para acrescentar uma área, copie um objeto de `areas.js` e um HTML de disciplina. Use o mesmo identificador em `slug`, no nome do arquivo sem extensão e em `data-page`. Ajuste o título e o H1 no HTML. Para renomear uma área sem mudar seu endereço, mantenha o identificador.
- Para cadastrar um material, copie um item de `materials`. Atribua um número inteiro único em `id` e preserve os existentes, pois os favoritos dependem deles. Retire `example: true` em conteúdo definitivo. Para uma formação com capa e link, siga o modelo de Matemática com `year`, `edition`, `image` e `url`. A página agrupa as formações por ano.
- Em uma indicação, use `logo` para uma imagem individual em uma capa branca ou `cover` para a posição de 1 a 9 na montagem original. O campo `type` aceita Livro, Site ou Recurso.
- Em cada perfil, preencha `nome`, `bio`, `foto`, `formacao` e `curriculo`. Use aspas vazias nos campos opcionais. Os nomes são ordenados automaticamente.
- Os caminhos usados nos arquivos de conteúdo partem de `public/`. Nos arquivos CSS, use `../imagens/`. O símbolo do cabeçalho usa um recorte do arquivo de logos em `.brand span`. Preserve a licença da fonte em `fontes/`.
- Para alterar apenas um cartão, escreva uma regra no fim de `css/personalizar.css`. Por exemplo, para mudar o tom de Matemática, use `.tile[data-area="matematica"] { --tone: #314496; }`.

## Publicação

Publique apenas o conteúdo de `public/`. No Cloudflare Pages, use `public` como diretório de saída. Com o Git conectado, nenhum comando de compilação é necessário. O fluxo do GitHub Pages valida o projeto e envia a mesma pasta. Em hospedagens estáticas, mantenha os nomes dos arquivos e suas subpastas.

Guarde fotos originais, referências e exportações locais fora de `public/`. A pasta local `originais/` e arquivos ZIP são ignorados pelo Git. Nenhum segredo deve estar em `public/`.
