// Cada área contém nome, desenho do ícone e, quando houver, exemplos de materiais.
const areas = [
['Português',
'<path d="M32 17Q20 9 5 13v37q15-4 27 4 12-8 27-4V13q-15-4-27 4v37M12 22l13 2m-13 6 13 2m-13 6 13 2m14-16 13-2m-13 10 13-2m-13 10 13-2"/>',
['Perguntas que abrem a leitura','Escolham um conto e escrevam três perguntas sobre o desfecho. Separem as que pedem localização de informação das que exigem inferência. Reescrevam uma delas para que os alunos precisem justificar a resposta com uma pista do texto.'],
['O que o narrador não contou','Leia um conto até o momento do conflito. Em duplas, os alunos escrevem dois finais possíveis e sublinham uma pista que sustente cada um. Leia o final original e peça que cada dupla explique qual pista mudou de sentido.'],
['Diário de duas colunas','Divida a página entre “Trecho do texto” e “O que pensei”. Modele uma anotação em voz alta. Na roda de leitura, compare interpretações diferentes do mesmo trecho e retome as palavras que deram origem a cada uma.']],
['Matemática',
'<rect x="8" y="6" width="48" height="52" rx="6"/><path d="M32 6v52M8 32h48M14 19h12m-6-6v12m18-6h12M16 41l8 8m0-8-8 8m22-6h12m-12 5h12"/>',
],
['Inglês',
'<path d="M36 41H23L10 52l2-13Q5 36 5 29V18Q5 9 15 9h24q9 0 9 9v6M14 32l7-14 7 14m-11-5h8"/><path d="M44 25h7q9 0 9 9v8q0 6-5 8l2 8-10-7h-4q-9 0-9-9v-8q0-9 10-9Z M40 34h14m-7-4v4m4 0q-2 9-10 11m2-8q3 6 10 8"/>',
['Apoios para a fala','Em duplas, simulem uma entrevista sobre preferências. Repitam a tarefa com cartões de imagens e inícios de frases. Identifiquem qual apoio ajudou a manter a conversa e planejem quando retirá-lo.'],
['Our class favorites','Apresente imagens de frutas e modele “Do you like bananas?”. Em pares, os alunos entrevistam três colegas usando “Yes, I do” ou “No, I don’t”. Reúnam as respostas em um gráfico e convidem cada dupla a apresentar uma descoberta em inglês.'],
['Ensaio em pares','Antes de uma apresentação, ofereça dois minutos de ensaio. Um colega escuta e aponta uma frase clara. Na segunda rodada, troquem os papéis e acrescentem um detalhe novo à fala.']],
['Arte',
'<path d="M32 6C16 6 5 18 5 33s12 25 25 25q10 0 7-9t9-9q13 1 13-11C59 15 45 6 32 6Z"/><circle cx="18" cy="26" r="4"/><circle cx="31" cy="17" r="4"/><circle cx="45" cy="23" r="4"/><circle cx="19" cy="41" r="4"/>',
['Mediação de imagens','Observem uma obra por um minuto em silêncio. Registrem descrições e interpretações em cores diferentes. Formulem perguntas que convidem a turma a relacionar uma interpretação a um detalhe visual.'],
['Texturas do cotidiano','Distribua papel e giz de cera. Mostre como registrar por fricção a textura de uma folha caída. Cada aluno coleta três texturas, recorta as formas e monta uma paisagem. Na exposição, peça que expliquem como criaram contraste.'],
['Curadoria da turma','Organize trios para escolher duas produções com uma relação de cor, linha ou tema. Cada trio escreve uma legenda explicando a escolha. Compare como novas combinações mudam a leitura dos trabalhos.']],
['Ciências Humanas',
'<circle cx="32" cy="28" r="22"/><path d="M10 28h44M32 6c-15 8-15 36 0 44 15-8 15-36 0-44ZM15 15q17 9 34 0M15 41q17-9 34 0M32 50v8M20 58h24"/>',
['Fontes e memória local','Comparem duas fotografias de uma rua em épocas diferentes. Listem o que é visível e o que precisa de confirmação. Planejem uma entrevista com um morador para investigar uma das hipóteses.'],
['Mapa afetivo da escola','Percorram a escola observando pontos de referência. Em grupos, desenhem uma planta simples e criem uma legenda para locais de encontro, estudo e descanso. Troquem mapas e verifiquem se outro grupo consegue localizar os espaços.'],
['Linha do tempo comentada','Distribua cartões com acontecimentos da história da escola. Peça que os ordenem e indiquem a fonte de cada data. Marque com uma interrogação os pontos que ainda precisam de pesquisa.']],
['Ciências da Natureza',
'<path d="M7 56 37 26M15 48C3 14 39 20 55 6q6 51-40 42ZM25 38V26m0 12h14"/>',
['Da curiosidade à investigação','Reúnam perguntas dos estudantes sobre plantas. Escolham uma que permita observação direta e definam o que variar, o que manter constante e como registrar evidências. Comparem os planos em duplas.'],
['Onde a água evapora mais rápido?','Coloque volumes iguais de água em dois recipientes idênticos, um ao sol e outro à sombra. Marque os níveis e registre previsões. Retome no dia seguinte e compare os níveis, discutindo quais outras condições podem ter interferido.'],
['Prever, observar e explicar','Antes de uma demonstração, recolha previsões individuais com uma justificativa. Durante a observação, peça registros sem interpretações. Ao final, cada estudante revisa a explicação usando um dado observado.']],
['Educação Física',
'<circle cx="42" cy="10" r="5"/><path d="m9 27 10-11 15 4 8 11 13-7M34 20 23 37l14 5 6 15M23 37l-7 10H5M6 34h7"/>',
['Participação nos jogos','Descrevam quem costuma tocar na bola em uma partida. Criem duas alterações nas regras que ampliem as oportunidades de participação e definam como observar seus efeitos sem expor alunos.'],
['Desafio dos passes','Em pequenos círculos, proponha passar uma bola leve por todos sem repetir participantes. Deixe o grupo escolher entre rolar e lançar. Na segunda rodada, mudem a distância. Conversem sobre quais ajustes ajudaram a incluir todos.'],
['Pausas de estratégia','Interrompa o jogo por um minuto para cada equipe identificar uma dificuldade e combinar uma mudança. Retome e peça um exemplo concreto do efeito dessa decisão.']],
['Biblioteca',
'<path d="M4 54h56M8 12h10v42H8zM18 7h12v47H18zM32 16l11-3 11 38-11 3zM8 21h10m0 22h12m7-9 11-3"/>',
['Diversidade do acervo','Selecionem dez livros da estante mais procurada. Mapeiem gêneros, autorias e protagonistas. Identifiquem ausências e preparem uma exposição com obras menos conhecidas que ampliem essa seleção.'],
['Encontro com três livros','Organize mesas de poesia, aventura e quadrinhos. Em rodadas de oito minutos, os alunos exploram capas e trechos. Cada um escolhe um livro e prepara uma recomendação curta com uma pista sobre o público que poderia gostar da obra.'],
['Correio literário','Disponibilize fichas com “Recomendo este livro para quem…” e “Uma passagem que me marcou…”. Coloque as fichas junto aos livros e reserve um momento para leitores responderem às recomendações.']],
['Educadores de Apoio',
'<circle cx="32" cy="16" r="8"/><path d="M17 53v-9q0-13 15-13t15 13v9M16 14a7 7 0 1 0 0 14M48 14a7 7 0 1 1 0 14M16 34Q5 34 5 45v4M48 34q11 0 11 11v4"/>',
['Planejamento colaborativo','Escolham uma atividade da próxima semana. Identifiquem barreiras na leitura das instruções, no uso dos materiais e na forma de resposta. Distribuam as responsabilidades de apoio e combinem como observar a autonomia.'],
['Reconto em diferentes formatos','Leia uma narrativa curta e disponibilize cenas ilustradas com descrição oral. Convide a turma a ordenar os acontecimentos. Cada aluno pode narrar, apontar ou desenhar a sequência. Observe se identifica o problema e a solução.'],
['Roteiro visual de tarefas','Apresente a tarefa em três passos com texto e imagem. Permita que o estudante marque cada etapa concluída e indique onde precisa de ajuda. Revise o roteiro com ele após o uso.']],
['Iniciação Científica',
'<path d="M31 56V29M31 29Q7 32 7 9q24-1 24 20ZM31 40q0-25 26-25 0 25-26 25ZM13 56h38"/>',
['Projetos interdisciplinares','Escolham um problema observado na escola. Cada área propõe uma pergunta e uma evidência de aprendizagem. Reúnam as contribuições em um produto comum e negociem dois critérios para avaliá-lo.'],
['Menos desperdício na escola','Mapeiem onde sobram folhas de papel. Em equipes, estimem a quantidade descartada em um dia e criem uma proposta de reúso. Apresentem as ideias e escolham uma para testar durante uma semana. Comparem os registros.'],
['Estações de projeto','Monte três estações para investigar, criar e revisar uma ideia. Os grupos circulam deixando um registro em cada etapa. Na volta, cada equipe escolhe uma sugestão recebida e explica como vai incorporá-la.']],
['Ensino Religioso',
'<path d="M6 9h34v25H21L10 44V34H6ZM46 22h12v25h-5v9l-11-9H26v-7M15 18h16M15 25h9"/>',
['Diálogo e diversidade','Compare duas descrições de uma celebração. Identifique expressões que indicam julgamento e reescreva o texto com a equipe em linguagem respeitosa.'],
['Celebrações da comunidade','Apresente registros de festas religiosas e não religiosas do município. Em grupos, identifiquem os espaços, os símbolos e os participantes de cada festa. Organizem um mural com as descobertas.'],
['Perguntas anônimas','Recolha perguntas sobre tradições e modos de vida sem solicitar relatos de crenças pessoais. Escolha uma pergunta com a turma e consultem fontes de diferentes comunidades.']],
['Laboratório de Aprendizagem',
'<path d="M5 32l13-7 13 7v16l-13 7-13-7ZM5 32l13 7 13-7M18 39v16M34 8l14 22H20Z"/><circle cx="47" cy="45" r="11"/>',
['Materiais manipuláveis','Resolva uma tarefa com blocos e depois com desenhos. Compare os registros com a equipe e discuta o que cada representação revela sobre o raciocínio do estudante.'],
['Construções em dupla','Um estudante monta uma figura com peças geométricas e a descreve sem mostrá-la. O colega tenta reproduzi-la. Comparem as figuras e revisem as instruções.'],
['Registro de estratégias','Ao terminar uma atividade, peça a cada grupo um desenho da solução. Troquem os registros e verifiquem se outra equipe consegue repetir o procedimento.']],
['Recomposição das Aprendizagens',
'<path d="M5 53h17V40h17V27h18M8 32 33 7M15 7h18v18"/>',
['Análise de respostas','Examine respostas anônimas a uma mesma questão. Identifique o que os estudantes já dominam e escolha uma habilidade para retomar em pequenos grupos.'],
['Localizar informações no texto','Apresente um aviso da escola. Peça à turma que identifique a data e o local do evento e destaque as pistas usadas. Retome as dificuldades e proponha outro aviso para leitura individual.'],
['Bilhete de saída','Proponha uma questão curta sobre a habilidade trabalhada. Use as respostas para planejar a próxima aula e acompanhe o progresso com uma tarefa semelhante.']],
['História de Pernambuco',
'<path d="M5 22 32 6l27 16ZM8 50h48M4 57h56M13 28v16M26 28v16M38 28v16M51 28v16"/>',
['Fontes para a história local','Escolham uma fotografia antiga de um município pernambucano. Investiguem autoria, data e finalidade. Discutam quais grupos aparecem na imagem e quais vozes faltam.'],
['Olinda em dois tempos','Compare imagens de uma mesma rua de Olinda em épocas diferentes. Peça à turma que identifique mudanças nas construções, nos transportes e nos usos da rua. Criem legendas com as evidências observadas.'],
['Mapa de memórias','Marquem no mapa do município lugares citados em relatos de moradores. Comparem as memórias com fotografias e jornais locais. Registrem a origem de cada informação.']]
]

const formacoesMatematica = [
  {
    "id": 202601,
    "edition": "I",
    "title": "Avaliação e proficiência",
    "body": "A formação relacionou a Teoria de Resposta ao Item (TRI) e a Taxonomia de Bloom ao planejamento da recomposição das aprendizagens. O encontro incluiu uma sequência sobre áreas de figuras planas e uma oficina com Plickers.",
    "url": "https://script.google.com/macros/s/AKfycbyfyIAy8MtVjmLo3trRUHT7VVaTJZNu22s3epWtleSiiA6z7G5nMIh5LRLISIhvgp25/exec",
    "image": "matematica-2026-i.webp"
  },
  {
    "id": 202602,
    "edition": "II",
    "title": "Elaboração de itens",
    "body": "O encontro abordou a estrutura de itens de avaliação e apresentou uma experiência com robótica e Matemática. A pauta incluiu o uso do banco de questões, de simulados e de planilhas de correção.",
    "url": "https://drive.google.com/file/d/1gxApIRwy8GV67nOuyY9hoAoevsckRvQY/view?usp=drive_link",
    "image": "matematica-2026-ii.webp"
  },
  {
    "id": 202603,
    "edition": "III",
    "title": "Da fração à proporção",
    "body": "A formação explorou a passagem das frações à proporcionalidade por meio da resolução de problemas. Os participantes discutiram a gamificação e as orientações do currículo, com propostas de jogos e atividades para a sala de aula.",
    "url": "https://drive.google.com/file/d/1vKpZIcb72CGfJsr4NDnC7BWcfKc8-QNI/view?usp=drive_link",
    "image": "matematica-2026-iii.webp"
  }
]

// Indicações temporárias. As capas de 1 a 9 seguem a ordem de leitura de capas-catalogo.webp.
const indicacoes = [
  {
    title:'O Alienista', type:'Livro', area:'Português', cover:1,
    body:'Machado de Assis', url:'https://pt.wikisource.org/wiki/O_Alienista'
  },
  {
    title:'IBGE Educa', type:'Site', area:'Ciências Humanas', logo:'ibge-educa.svg',
    body:'Mapas e dados sobre a população e o território brasileiro.', url:'https://educa.ibge.gov.br/'
  },
  {
    title:'GeoGebra', type:'Recurso', area:'Matemática', logo:'geogebra.png',
    body:'Construa figuras e explore ângulos e simetrias.', url:'https://www.geogebra.org/geometry?lang=pt'
  },
  {
    title:'MEC Livros', type:'Site', area:'Biblioteca', logo:'meclivros.png',
    body:'Leia gratuitamente obras literárias na biblioteca digital do Ministério da Educação.', url:'https://meclivros.mec.gov.br/'
  },
  {
    title:'PhET', type:'Recurso', area:'Ciências da Natureza', cover:4,
    body:'Simulações de física, química e biologia.', url:'https://phet.colorado.edu/pt_BR/'
  },
  {
    title:'Iracema', type:'Livro', area:'Português', cover:5,
    body:'José de Alencar', url:'https://pt.wikisource.org/wiki/Iracema'
  },
  {
    title:'Museu da Pessoa', type:'Site', area:'Ciências Humanas', cover:6,
    body:'Histórias de vida contadas por quem as viveu.', url:'https://museudapessoa.org/'
  },
  {
    title:'Portal da OBMEP', type:'Site', area:'Matemática', cover:7,
    body:'Videoaulas, exercícios e problemas resolvidos.', url:'https://portaldaobmep.impa.br/'
  },
  {
    title:'Dom Casmurro', type:'Livro', area:'Português', cover:8,
    body:'Machado de Assis', url:'https://pt.wikisource.org/wiki/Dom_Casmurro'
  },
  {
    title:'Stellarium Web', type:'Recurso', area:'Ciências da Natureza', cover:9,
    body:'Localize planetas e constelações no céu da sua cidade.', url:'https://stellarium.com/sky/'
  }
]
