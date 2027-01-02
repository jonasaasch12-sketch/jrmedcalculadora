# JR MED — Manual & Calculadora de Bolso (pediatria)

App de prescrição pediátrica do Dr. Jonas Raasch, publicado em jrmedprescricao.com.br
(GitHub Pages, branch `main`). HTML/CSS/JS puro, **sem build e sem frameworks**: o que
está no repositório é exatamente o que vai para o ar. Login e dados da equipe via Firebase.

## Regras de trabalho (combinadas com o Dr. Jonas)

- Tudo o que o Dr. Jonas lê é SEMPRE em português, linguagem simples (ele é médico, não programador): respostas, avisos de andamento no meio do trabalho,
  perguntas e explicações. Nunca em inglês.
- **Duas versões do site:** `main` → jrmedprescricao.com.br (oficial, toda a equipe); `teste` → jrmedprescricao.com.br/teste/ (faixa vermelha, só a equipe autorizada).
- **Toda mudança vai primeiro para o teste:** branch de trabalho → pedido de mudança para `teste` → junção (squash). O Dr. Jonas testa no celular dele.
- **Oficial só quando ele disser "pode liberar"**, sem exceção (decisão de 01/2027: vale também para card criado ou ajustado durante uma conduta).
  Pedido `teste` → `main`, com **merge commit** (não squash, para as duas branches não divergirem).
- O banco de dados (Firebase) é o **mesmo** nas duas versões: remédios da equipe e fichas editados no teste valem no oficial. Só o código fica separado.
- **Antes de publicar, sempre:** `node testes/verificar.js` (doses; se falhar na `main`, nada é publicado) e `node testes/conferir-padroes.js` (organização).
  Dose mudou de propósito: `node testes/verificar.js --atualizar` e conferir o diff de `testes/referencia-doses.json`, que mostra exatamente quais receitas mudaram.
- **Fonte na pediatria: a SBP vem primeiro** (decisão do Dr. Jonas, 01/2027). Dose: SBP → Whitebook. Idade mínima e dose máxima: SBP → bula. O Manual HIAS (2017) é a
  referência mais antiga. **Não inventar dose**; na dúvida, perguntar. Vale para card novo ou alterado a pedido: card que já existe não muda sozinho.
- **PubMed (conector da sessão), em qualquer assunto** (pediatria e adulto): prioridade aos estudos **grandes e robustos**, nesta ordem: diretrizes e consensos →
  revisões sistemáticas e metanálises (Cochrane primeiro) → ensaios clínicos randomizados grandes, multicêntricos → grandes coortes. Relato de caso, série pequena,
  estudo em animal ou in vitro e opinião: só quando não houver nada melhor, e dizendo isso. Preferir os últimos 5 a 10 anos e buscar com o filtro de tipo
  (`Meta-Analysis[Publication Type]`, `Systematic Review[Publication Type]`, `Randomized Controlled Trial[Publication Type]`, `Practice Guideline[Publication Type]`).
  Ao usar um estudo, dizer o tipo, o tamanho (n) e o ano. PubMed serve para evidência e condutas; a dose do card continua vindo da bula/diretriz.
- Texto técnico, igual à fonte. Na pediatria, ignorar a parte de adultos dos materiais enviados (a parte adulto tem regras próprias, abaixo).
- **Mudança enviada por outra pessoa (TI):** nada entra sem relatório com imagens de antes e depois, dizendo na prática o que muda, se alguma dose mudou e se há erro,
  e sem o sim dele. Ele não avalia código. Passo a passo: skill `auditoria`.

## Onde está cada regra

**Skills = o passo a passo de cada tarefa** (`.claude/skills/<nome>/SKILL.md`; o Claude Code carrega quando a tarefa pede, ou com `/nome`):

| Skill | Quando usar |
|---|---|
| `publicar` | commit, pedido de mudança, levar para o teste, "pode liberar", desfazer publicação |
| `remedio` | criar ou alterar card de remédio, dose, teto, receita, fonte, menu |
| `conduta` | criar ou alterar conduta, passos, critérios de internação, escores, fontes |
| `padroes` | arquivo novo, nomes, HTML com dados, CSS e padrão visual, página nova, botão "voltar", recurso só no teste, limpeza |
| `seguranca` | Firebase, regras do banco, login, dados pessoais, Termos e Privacidade |
| `auditoria` | revisar, auditar, comparar teste e oficial, sem alterar nada |
| `testar-tela` | abrir o app no navegador desta máquina e tirar fotos (celular e computador) |
| `adulto` | qualquer coisa da parte ADULTO (remédios, condutas, telas, testes): nunca misturar com a pediatria |

**Regras de cada tela = o que já foi combinado para ela** (`.claude/rules/`; carregam sozinhas ao abrir o arquivo; se não carregarem, ler antes de mexer):

| Arquivo | Tela |
|---|---|
| `atalhos.md` | Atalhos por cima do prontuário |
| `tela-inicial.md` | Início, busca geral, procedimentos, calculadoras, pressão arterial, vacinas |
| `sala-vermelha.md` | Sala vermelha da pediatria |
| `conta-e-menu.md` | login, cadastro, acessos da equipe, Menu, sugestões, Termos |
| `pagina-publica.md` | página pública (antes do login) |
| `medicamentos.md` | arquivos especiais de `medicamentos/` (menu, grupos, fontes, sinais vitais, exames) |
| `condutas.md` | motor das condutas e as condutas com ferramenta própria |

**Regra nova combinada com o Dr. Jonas: escrever num lugar só**, no mesmo pedido de mudança: o da skill ou da tela. Aqui só entra o que vale para qualquer tarefa.
Regra que mudou: trocar o texto antigo, não acrescentar outro embaixo. Sem histórico (isso fica no Git). Outra ferramenta de IA: ler o `AGENTS.md`.

## Estrutura

| Onde | O que tem |
|---|---|
| `index.html` | telas (página pública, login, início, app, janelas) e a lista de `<script>` |
| `css/` | `estilo` → `condutas/condutas.css` → `visual` → `layout-b` → `inicio` → `padrao`, nesta ordem. Mudar aparência: só em `padrao.css`, o último |
| `js/base.js`, `js/modo-teste.js` | auxiliares dos cálculos (`recHead`, `round05`, `textoDaCaixa`); versão de teste (`MODO_TESTE`, faixa, bloqueio) |
| `medicamentos/` | um arquivo por categoria (`cat: "cat-<categoria>"`), mais `registro.js`, `menu.js`, `grupos.js`, `fontes.js` |
| `condutas/` | `condutas.js` (motor) e um arquivo por doença; as medicações são ids de cards, a dose nunca é repetida |
| `js/app.js` | cards, busca, cálculo, alergias, receita, tema. No computador, Tab na idade vai para a busca |
| `js/formularios.js` | janelas da equipe (remédio, categorias, ficha) e a inicialização, no final |
| `js/cadastro.js`, `js/digital.js`, `js/firebase.js` | cadastro; digital no celular; login e banco (módulo) |
| `js/inicio.js`, `js/busca.js`, `js/voltar.js` | tela inicial; busca geral; botão "voltar" |
| `js/procedimentos.js`, `js/calculadoras.js`, `js/pressao-arterial.js`, `js/sala-vermelha.js`, `js/vacinas.js` | páginas abertas pela tela inicial |
| `js/atalhos.js`, `js/atalhos-busca.js`, `js/painel-menu.js` | Atalhos; Menu, novidades e sugestões |
| `adulto/` | parte adulto (seção própria, abaixo) |
| `sw.js` | modo offline (rede primeiro) |
| `testes/`, `.github/workflows/publicar.yml` | conferências automáticas; publicação automática a cada junção na `main` ou na `teste` |

- **A ordem dos `<script>` no index.html importa:** base → registro → categorias → menu → app → formularios (lista completa na skill `padroes`).
  Os scripts são clássicos (não módulos) e compartilham variáveis globais (`farmaciaJR`, `categorias`...).
- **Arquivo novo de .js/.css** (do adulto: `adulto/porta.js`): acrescentar no `index.html` **e** em `ARQUIVOS_ESSENCIAIS` do `sw.js`, e subir `CACHE_NOME`. O teste acusa se faltar.
- **Caminhos sempre relativos** (`js/app.js`, nunca `/js/app.js`), para o mesmo código funcionar na raiz e em `/teste/`.

## Dose e receita: o que não pode falhar (pediatria)

Passo a passo e modelo do card: skill `remedio`. Estas valem em qualquer arquivo que mostre dose:

- **Idade do paciente: SEMPRE por `idadeComoAnos()`** (js/app.js; `idadeAnosCurta()` para preencher campo "Idade (anos)"). Nunca ler `#idadeInput` direto: ignora a caixinha
  dias/meses/anos ("3 meses" viraria 3 anos e a trava não funcionaria). Tela que mostra dose e precisa se refazer: escutar o aviso `jr-paciente`
  (sai de `calcularTudo()` a cada mudança de peso, idade, caixinha ou "Novo paciente"). O verificar.js reprova quem ler direto.
- **Todo card trava abaixo da idade mínima e não passa da dose máxima da fonte.** Card que já tem trava ou limite não se mexe (foi o Dr. Jonas que pôs).
  Nunca um corte fixo menor que o da fonte. Teto com `Math.min(...)` *depois* do arredondamento.
- **Receita: a 1ª linha é a via, sem nada antes dela** (nem emoji, nem título): é por ela que a receita completa agrupa os itens.
- **Card que não prescreve** (idade ou peso fora da indicação): o texto começa com `ATENÇÃO:` (falta dado: `Insira`/`Digite`) e não leva linha de via; o app trava Copiar e + Receita.
  Nunca aviso de contraindicação + receita no mesmo texto.
- **Card novo sempre com ficha completa**, só com o que a fonte traz. Sem a bula completa, avisar o Dr. Jonas e pedir o PDF.

## Parte ADULTO (estrutura vazia criada em 12/2026; só no teste)

**Estrutura pronta, ainda sem nenhum remédio nem conduta.** No teste, cada item do bloco Adulto da tela inicial que já existe abre
**direto** a sua tela, sem página intermediária (pedido do Dr. Jonas, 12/2026): hoje só "Prescrição" → Prescrição do adulto (`abrirAdulto("prescricao")`,
adulto/adulto.js, ainda vazia). Os outros itens ficam "Em breve". Área nova: uma entrada em `ADULTO_AREAS` (adulto/adulto.js) e em `ADULTO_AREAS_PRONTAS` (adulto/porta.js) com a mesma chave do `d` do item
em `INICIO_ADULTO`; `adultoTemArea()` decide o que fica clicável. No oficial continua só o bloco "Em breve" (`INICIO_ADULTO`, js/inicio.js). A parte adulto é construída **separada da pediatria**:
o maior risco é um card ou uma receita de adulto aparecer numa tela de criança, ou o contrário. Passo a passo: skill `adulto`.

- **Fontes do adulto, nesta ordem** (decisão do Dr. Jonas, 12/2026; o Whitebook saiu da lista fixa: mandar print dá muito trabalho):
  1. **Bula do profissional de saúde do fabricante** (dose, ficha completa, ajuste renal/hepático, gestação). Leitura pelo **Consulta Remédios**
     (consultaremedios.com.br, liberado na rede); o Bulário da Anvisa e os sites dos fabricantes bloqueiam acesso automático: quando precisar da bula oficial
     ou da data dela, pedir o PDF ao Dr. Jonas (ou a liberação do site do fabricante, se ele deixar ler).
  2. **Ministério da Saúde:** Formulário Terapêutico Nacional, RENAME e PCDTs (gov.br lê; PDFs da BVS bloqueiam acesso automático → pedir o PDF).
  3. **Diretrizes brasileiras das sociedades de especialidade** (sobretudo nas condutas; liberar o site de cada uma quando precisar).
  4. **Evidência e fontes internacionais, para conferir:** PubMed (conector; estudos grandes e robustos primeiro, regra em "Regras de trabalho"),
     DailyMed, NICE, OMS (já liberados). Whitebook só quando o Dr. Jonas mandar o print.
  5. **Manual de Prescrição Pronto Socorro (Medroute)**, enviado pelo Dr. Jonas em 12/2026 ("pode usar e colocar como referência"): referência de **conferência**
     das doses e condutas do PS (e guia de quais remédios cada queixa usa). Citar no `fonteRevisao` (ex.: `AD_ALG_PS` em adulto/medicamentos/antialergicos.js).
     **Não copiar** texto, tabela nem modelo de receita (o manual proíbe reprodução); o PDF traz o nome e o CPF do Dr. Jonas: **nunca** pôr o arquivo no repositório.
     Divergiu da bula: mostrar as duas e perguntar.
  - Fontes divergem na dose: **não escolher sozinho**, mostrar as duas e perguntar. Não inventar dose; na dúvida, perguntar.
  - **Texto próprio, fonte citada:** dose é dado técnico, mas o texto das fontes tem dono. Escrever card e ficha com palavras nossas (padrão JR MED), sem copiar
    trechos nem tabelas, sem logotipo de ninguém; `fonteRevisao` com o nome e a data da consulta (ex.: "Bula Novalgina (Sanofi), via Consulta Remédios, consultada em 12/2026").
- **Pastas próprias:** `adulto/medicamentos/registro.js` (`farmaciaAdulto`, `registrarMedicamentosAdulto`, recusa id sem `ad_` ou repetido), `adulto/medicamentos/<categoria>.js`,
  `adulto/menu.js` (`categoriasAdulto`, vazio), `adulto/condutas/<doenca>.js` (pasta criada com a 1ª conduta), `adulto/porta.js` (`ADULTO_LIBERADO`, lista dos arquivos), `adulto/adulto.js` (a tela, `carrinhoAdulto`).
  **O Adulto não pesa na abertura (aprovado pelo Dr. Jonas, 12/2026):** o index.html carrega só `adulto/porta.js` (trava `ADULTO_LIBERADO`, áreas prontas em
  `ADULTO_AREAS_PRONTAS` e a lista `ADULTO_ARQUIVOS`). O resto entra depois que a tela inicial aparece (`adultoPreparar`, chamado em `mostrarInicio`), na ordem da lista:
  registro → categorias → unificar → menu → condutas → adulto.js → páginas. No oficial, antes de liberar, nada do adulto é baixado. Sem internet: `ARQUIVOS_ADULTO` do sw.js.
  **Arquivo novo do adulto: em `ADULTO_ARQUIVOS` (porta.js) e em `ARQUIVOS_ADULTO` (sw.js), nunca no index.html.** Tocou antes de carregar: aviso "Carregando..." e abre sozinho;
  falhou: "Tentar de novo" (continua de onde parou). Nada fora de `adulto/` pode contar com função ou dado do adulto na abertura, só com os da porta.
  **Nada de adulto em `medicamentos/` ou `condutas/`** (essas são da pediatria). Aparência: no `css/padrao.css` (não criar arquivo de estilo).
- **Dados próprios:** os remédios do adulto vão para `farmaciaAdulto` (com `registrarMedicamentosAdulto`), **nunca** para `farmaciaJR`.
  Menu próprio (`categoriasAdulto`), receita própria (`carrinhoAdulto`), atalhos próprios (decisão do Dr. Jonas). Ids com o prefixo `ad_`.
  Não reaproveitar variáveis da pediatria (`farmaciaJR`, `categorias`, `carrinhoPrescricao`, `GRUPOS_CARDS`, `instanciasRenderizadas`).
  Funções que só formatam texto (ex.: `escaparHtml`, `textoReceitaDeItens`) podem ser usadas pelos dois.
- **Card de adulto:** dose quase sempre fixa; pode depender de função renal (ClCr), peso real/ideal, gestação. Formato do `calc` do adulto (definido em 12/2026):
  `calc(paciente)` → `{ v, r }`, com `paciente = { peso, idade, clcr, gestante }` (todos opcionais: peso em kg e idade em anos como **número**, clcr em mL/min,
  gestante true/false). Faltou um dado de que a dose depende: `r` = "ATENÇÃO: Insira ...". Mesmas regras de receita (1ª linha = via), de ficha completa e de "card que não prescreve" (`ATENÇÃO:`).
- **Um card por remédio no adulto (pedido do Dr. Jonas, 12/2026, "muito card repetitivo"):** variantes do mesmo remédio (dose, duração, apresentação) viram um card
  com botões em `adulto/medicamentos/unificar.js` (`adultoUnirCards`): cada botão usa o card original (calc, indicação, ficha), escrito no arquivo da categoria, que sai
  de `farmaciaAdulto` depois de unido. Oral com oral, injetável com injetável. No menu, `"ad_x@opção"` abre o card já no botão daquela seção.
  **Sintomáticos de casa** (dor e febre, cólica e gases, náusea, alergia) ficam só nas categorias deles; nas seções de doença entra a linha de atalho
  `ver: [[rótulo, categoria, nº da seção]]`. Nas seções **hospitalares** os analgésicos e antieméticos EV continuam (parte do protocolo). Exceções: dengue
  (dipirona e paracetamol ficam: AINE contraindicado) e vertigem (Dramin é o tratamento).
- **Escolha de via no card (EV | IM):** `opcoes: [{ id, rotulo }]` no card → `calc(paciente, opcao)`. Os botões são os MESMOS da pediatria (card agrupado:
  `.med-card-grupo .grupo-vias` / `.grupo-via`, dois botões largos logo abaixo do nome; pedido do Dr. Jonas, 12/2026).
- **Aparência = a da pediatria** (regra "PADRÃO ÚNICO" em "Padrão visual"): a Prescrição do adulto copia a Prescrição da pediatria (faixa do paciente fixa no topo,
  menu de categorias, cards um embaixo do outro com as partes na mesma ordem, "Receita em construção" fixa à direita no computador), as Condutas do adulto
  copiam as da pediatria, e assim por diante. Separado é só o dado.
- **Cor do adulto = verde** (pedido do Dr. Jonas, 12/2026, para não confundir as áreas): a pediatria é azul; dentro de `#aplicativo-adulto` todo azul vira
  o verde do bloco Adulto da tela inicial (`--in-adu` #30b0a0), com o mesmo brilho, feito na cópia dos estilos (`adultoVerde`, adulto/adulto.js). Não pintar à mão.
  Vermelhos de alerta, cinzas e a cor de cada categoria ficam iguais. Tela nova do adulto já nasce verde por esse caminho.
  **Vale para TODA tela do adulto, sem exceção** (regra reforçada pelo Dr. Jonas, 12/2026: "nunca esqueça"), inclusive as páginas abertas dentro da tela inicial
  (Sala vermelha do adulto: classe `tela-adulto` em `#tela-inicio`, posta por `abrirSalaVermelhaAdulto` e tirada por `montarInicio`; o verde está no css/padrao.css)
  e os ícones/partes (nada de azul: Intubação e Sedação procedimentos ficaram verdes). Tela nova do adulto: tirar foto e conferir que não sobrou azul antes de publicar.
- **Dose de casa do adulto** (padrão do Dr. Jonas, 12/2026): a receita leva **uma dose fixa**, não a faixa da bula: 1 comprimido/cápsula/drágea por vez;
  gotas de dipirona e de paracetamol: 40 gotas. A faixa da bula fica só na ficha (no `detalhes.dose`: "padrão JR MED; bula: ..."). Remédio novo: seguir isso;
  se o padrão não couber (dose por peso, ClCr...), perguntar.
  - Tramadol cápsula: a receita termina em "SE DOR.", sem a frase do máximo por dia (pedido do Dr. Jonas, 12/2026; 1 cápsula de 6/6 h = 200 mg, metade do máximo). O máximo fica na ficha e no "atenção" do card. Codeína 30 mg: a receita termina em "SE DOR INTENSA."; o "menor tempo possível, risco de dependência" fica só no "atenção" do card (pedido do Dr. Jonas, 12/2026). Tramadol injetável (sem "não passar de 400 mg por dia") e paracetamol + codeína (sem "usar o menor tempo possível"): mesma regra, aviso só no card. Paracetamol 500 e 750 mg: a frase do máximo de comprimidos por dia continua na receita. Salbutamol spray para casa (alta da asma e da DPOC): 10 jatos de 4/4 h por 2 dias, depois de 6/6 h por mais 3 dias, total de 5 dias, 2 frascos (240 jatos; frasco de 200). Dose escolhida pelo Dr. Jonas (12/2026), acima da bula: o card avisa no "atenção".
- **Tela (12/2026):** a Prescrição do adulto é a **mesma tela da Prescrição da pediatria**, num contêiner próprio `#aplicativo-adulto` (adulto/adulto.js),
  com as mesmas peças e classes (tarja, faixa do paciente, menu lateral e fileira de categorias, `.med-card`, "Receita em construção", barra de baixo).
  Ids próprios com `ad-` (`#ad-app-container`, `#ad-modalCarrinho`...). **Não existe CSS do adulto:** na 1ª abertura, `adultoCopiarEstilos()` copia cada regra
  da Prescrição da pediatria trocando os ids (`ADULTO_TROCAS_CSS`); mudou a aparência da pediatria, muda a do adulto. Peça nova na tela do adulto:
  usar a classe da pediatria e, se ela tiver id próprio no CSS, pôr o par em `ADULTO_TROCAS_CSS`. O contêiner só existe enquanto está aberto (entra antes de
  `#aplicativo-principal`) e sai sozinho quando a tela inicial ou a pediatria aparecem. O Menu (configurações) da pediatria vem emprestado e volta ao fechar.
- **Só no teste até o Dr. Jonas liberar:** `ADULTO_LIBERADO = false` (adulto/porta.js **e** sw.js, sempre iguais; combinada com `MODO_TESTE` em `adultoAtivo()`). No oficial continua "Em breve":
  `abrirAdulto()` não faz nada e o bloco não tem botão.
- **Sala vermelha do adulto** (`adulto/sala-vermelha.js`, 12/2026; tela inicial → Adulto → "Sala vermelha", `ADULTO_AREAS.sala_vermelha`): cópia da Sala vermelha da pediatria
  (mesma página e classes `sv-*`/`fx-*`, ids próprios `svaPeso`/`data-sva-*`). SRI em passos, PCR (RCP de alta qualidade, choque a choque, assistolia/AESP, Hs e Ts),
  choque, anafilaxia, convulsão, hipoglicemia/hipercalemia. A página abre numa **grade de ícones**, um por parte (`SVA_PARTES`/`svaParte`: PCR, Taquicardia, Bradicardia, Pós-PCR, Intubação, Sedação contínua, Sedação procedimentos, Choque, Anafilaxia, Crise convulsiva, Hipoglicemia e hipercalemia; pedido do Dr. Jonas, 12/2026); tocar abre só aquela parte, com "‹ Todas as partes"; com a PCR rodando, uma faixa vermelha com o tempo leva de volta a ela (o som continua). PCR (opção C escolhida pelo Dr. Jonas, 12/2026):
  PCR = "Iniciar PCR" liga o cronômetro (tempo total e ciclo de 2 min), o **som de compressão a 120/min** ("tac" de madeira escolhido pelo Dr. Jonas, `svpTac`; Web Audio, `SVP_BPM`; para na checagem do ritmo), aviso aos 10 s e alarme com **bipe + voz** do próprio celular, automático (`SVP_VOZ`: "Dez segundos." / "Checar ritmo."; escolha do Dr. Jonas entre 4 opções, 12/2026; sem voz no aparelho, fica o bipe)
  e **alarme de checar o ritmo** aos 2 min (repete a cada 10 s até "Próximo ciclo"), vibração e **tela sempre acesa** (pedido do Dr. Jonas depois da 1ª PCR real, 12/2026: `svpManterTelaLigada` = wakeLock pedido de novo quando o celular solta (evento release, `visibilitychange`, `svpTique`) + reserva `svpVideoAcordado`: vídeo preto mudo de 1,5 KB em repetição, escondido (`.svp-acordado`), para iPhone/Android onde o wakeLock falha); **bipe alto** (mesmo pedido: `svpBipe` = 2 ondas quadradas agudas 2,6–3,4 kHz, faixa que o alto-falante do celular e o ouvido mais rendem, passando por saturação `svpSaidaBipe`; alarme = 4 bipes 3150/2600 Hz; aviso de 10 s = 2 bipes 3000 Hz); ciclos montados pela HISTÓRIA da parada (`svp.ritmos`, `svpCiclos`: trocou o ritmo na checagem, adrenalina e amiodarona continuam a contagem; pedido do Dr. Jonas), "marcar", bipe no volume máximo, painel "Remédios agora" (`svpPainelHtml`/`svpEstadoRem`: "✓ Feita" registra a hora em `svp.dados`; adrenalina a cada 4 min = ciclo sim, ciclo não (pedido do Dr. Jonas; `svpAdrDevida`: início do 2º ciclo depois da dose ou 4 min, o que vier antes): pisca laranja até 5 min, vermelho depois de 5 min ou quando é a 1ª; amiodarona/lidocaína pisca no choque certo: 3º choque, ou 2º choque quando a parada começou em assistolia/AESP e virou chocável ("Go to 5" do algoritmo AHA 2025; pergunta do Dr. Jonas); caindo no mesmo ciclo da adrenalina, amiodarona primeiro (logo após o choque); toque curto ao ficar devido),
  **Descrição da parada** (card abaixo da PCR, `svpDescHtml`/`svpDescTexto`; pedido do Dr. Jonas, 12/2026): texto pronto para o prontuário, montado com o que foi marcado (ritmos e mudanças, choques, doses "✓ Feita", tempo e ciclos), **sem horários** (escolha dele) e sem o parágrafo de cuidados pós-PCR; perguntas no fim (como terminou, respiração espontânea, ritmo pós, via aérea, confirmação do tubo por ausculta dos 4 pontos/capnografia/os dois, acesso, antiarrítmico, causa); texto em MAIÚSCULAS por padrão, com botão "Normal" (`svpCaixa`, escolha guardada no aparelho em `jrmed_svp_caixa`); dá para editar e copiar; nada da parada fica salvo. Cuidados pós-PCR em "Voltou a circulação". Taquicardia e bradicardia = pergunta por pergunta (SIM/NÃO). **Sedação procedimentos** (ícone próprio, 12/2026): protocolo de sedoanalgesia do Dr. Jonas (base ACEP 2014 e ASA 2018) em `svaSedacaoHtml`: SOAPME para marcar (capnografia "se disponível"), botão "Reduzir 30 a 50%" (manda `paciente.sedReduzir` para o card: dose inicial × 0,5 a × 0,7), procedimentos (`SVA_SED_PROC`), remédios e reversores; doses nos cards (opção "sed" em fentanil, propofol, etomidato, midazolam_5; "sed"/"cve"/"analg" na cetamina; cards novos ad_cetofol, ad_naloxona, ad_flumazenil), quadro grande em mL ("X mL da diluição" ou "X mL puro", pedido dele), volume arredondado **para baixo em 0,1 mL** (`adSedFaixa`, adulto/medicamentos/emergencia.js; pedido dele: "não tem como aspirar 1,75"). **Intubação = protocolo de SRI do Dr. Jonas** (12/2026; SCCM 2023): etomidato 0,2–0,3, cetamina 1–2 (pura ou 10 mg/mL), propofol 1–2, midazolam 0,1–0,3 (indutor alternativo), succinilcolina 1–1,5 (frasco em 10 mL = 10 mg/mL), rocurônio 1–1,2 mg/kg; quadro grande em mL; último passo com botão para o ícone **Sedação contínua** (`svaSedContHtml`: bombas em mL/h pelo peso, opção "bic" em fentanil, morfina, propofol, midazolam e cetamina, card novo ad_dexmedetomidina; metas RASS/BPS/CPOT, PADIS 2018). Taquicardia instável: sedação do protocolo (etomidato ou cetamina sem opioide; propofol se a pressão aguentar). Saiu da página: o som para (o tempo fica guardado em `svp`). Nenhuma dose escrita: `SVA_BLOCOS` lista
  `"id@opção"` de `farmaciaAdulto`. Sequência e energia: diretriz AHA 2025 (Partes 7, 9 e 11 e algoritmos, PDFs enviados pelo Dr. Jonas), com palavras nossas.
- **Busca da Prescrição do adulto** (`adultoFiltrar`, adulto/adulto.js; refeita a pedido do Dr. Jonas, 12/2026: "não está buscando com assertividade" e
  "se eu coloco asma, tem que trazer as medicações indicadas para asma"): procura no nome, nas palavras-chave, na seção do menu (a doença), na categoria e na
  **indicação** do card (`detalhes.indicacao` e `ficha.indicacoes`, de cada botão do card unido; contraindicação e atenção ficam de fora); palavra inteira ou começo
  de palavra (nada de "asma" achar "plasma"); aceita erro de digitação (só quando nada casa certo) e a mesma raiz (hipertensão ↔ hipertensiva); sinônimos e siglas
  do PS em `ADULTO_SINONIMOS` ("pressao alta" = hipertensão, "itu" = cistite/pielonefrite...); ordena por relevância (seção da doença e nome primeiro). Buscando, o menu some e aparece **uma lista com cada remédio uma vez só** (`#ad-buscaLista`; pedido do Dr. Jonas, 12/2026: o salbutamol aparecia 3 vezes, uma por seção), com as seções onde ele está numa linha pequena em cima (`data-onde`), e o card com botões **começa sem nada marcado** (chave `"id@?"`: quadro "—", texto "ATENÇÃO: Escolha uma das opções acima.", Copiar e + Receita travados até o toque); apagar a busca volta ao menu e a próxima busca começa em branco de novo. **O mesmo remédio em cards diferentes** (via ou apresentação: dipirona VO × injetável, cetoprofeno comprimido/LP/EV, adrenalina IM/PCR/bomba...) vira **um card só na busca** (`ADULTO_BUSCA_MESMO`, pedido do Dr. Jonas, 12/2026): 1ª fila = via/apresentação, 2ª fila = os botões do próprio card, tudo sem nada marcado (`adultoBuscaEsc`, à parte das escolhas do menu; opção escolhida na busca = chave `"id@!opção"`); só viram botão os cards que casaram com a busca. Associação (dipirona + orfenadrina) é outro remédio. No menu nada muda. **Remédio novo numa via que já existe em outro card: acrescentar em `ADULTO_BUSCA_MESMO`.** Volta à
  ordem do menu quando a busca é apagada. **Sinônimos por seção** (`ADULTO_SINONIMOS_GRUPOS`, cerca de 700 jeitos de falar; pedido do Dr. Jonas, 12/2026: "um médico recém-formado pesquisa a doença, não lembra o remédio"): cada linha = jeitos de falar (leigo, sigla, termo técnico: "vômito/enjoo/náusea", "GECA/caganeira/piriri/diarreia", "ITU/ardência para urinar") → palavras do NOME DA SEÇÃO do menu, que pesam mais; o que foi digitado vale um pouco mais que o sinônimo; a seção cujo nome casa mais inteiro sobe ("Diarreia Aguda" antes de "Diarreia Infecciosa"); `ADULTO_FRASES_FIXAS` impede "depressão respiratória" de casar com depressão. **Seção nova no menu: acrescentar a linha dela em `ADULTO_SINONIMOS_GRUPOS`.** 3º campo opcional da linha = seção que vem primeiro quando empata (ex.: pressão alta → "urgencia hipertensiva": captopril antes do nitroprussiato, pedido do Dr. Jonas).
- **Exame físico do adulto** (`adulto/medicamentos/exame_fisico.js`, 12/2026): 1ª categoria do menu (`ad-cat-exame-fisico`, "Avaliação Geral": `ad_exame_masculino` e `ad_exame_feminino`), texto = modelo do próprio Dr. Jonas (foto enviada), sem a parte de ouvidos (pedido dele). Abre também pela tela inicial → Adulto → "Exame físico e orientações" (`ADULTO_AREAS.exame`, `d: "exame"` em `INICIO_ADULTO`). Sinônimos "exame/prontuário" em `ADULTO_SINONIMOS_GRUPOS`.
- **Atalhos do adulto** (`adulto/atalhos.js`, 12/2026; pedido do Dr. Jonas: "a regra do atalho é a mesma da pediatria, porém com conteúdos, prescrições, exame físico, tudo voltado para o adulto. E cor também do adulto"): cópia da janela de Atalhos da pediatria (`js/atalhos.js`: janela por cima do prontuário no computador, painel à direita no tablet, não existe no celular), com os dados do adulto: exame físico ♂/♀ (`ad_exame_masculino`/`ad_exame_feminino`), calculadora (peso, idade, busca) com "+ Receita" na **receita do adulto** (`carrinhoAdulto`, a mesma da Prescrição do adulto; `adultoAtualizarReceita` atualiza a janela), "Meus atalhos" do adulto (Do sistema / Prescrição pronta / Texto meu) salvos **só no aparelho** (`localStorage` `jrmed_atalhos_meus_adulto`, à parte dos da pediatria; na conta precisaria mexer em js/firebase.js, que é da pediatria: perguntar antes). Sem "orientações de alta" (o adulto ainda não tem esses cards). **Verde:** o CSS da janela da pediatria (`ATALHOS_CSS`) passa por `adultoVerde`. **Busca = a da Prescrição do adulto** (`adultoRankear`, adulto/adulto.js, usada pelas duas): cada remédio uma vez, nada marcado (1ª fila = via/apresentação, 2ª fila = botões do card), aviso "N remédios...", sinônimos. Abre pela tela inicial → Adulto → "Atalhos" (`ADULTO_AREAS.atalhos`, item `so: "atalhos"` em `INICIO_ADULTO`, mostrado por `atalhosAdDisponivel()`). **Totalmente separado da pediatria** (regra abaixo): estilo (`ATALHOS_AD_CSS`), cópia (`atalhosAdCopiar`), limpeza da lista (`atalhosAdLimpar`), limites (`ATALHOS_AD_MAX*`) e tablet/celular (`adultoEhTablet`/`adultoEhCelular`) são cópias próprias; nada chama, troca ou fecha a janela de atalhos da pediatria. Painel do tablet = janela do adulto (`#ad-painelAtalhos`, classe `modal-overlay aberto`): o voltar do tablet já fecha esse tipo de janela sem mudar a pediatria. **Topo da janela** (pedido do Dr. Jonas, 12/2026: o "Diminuir" ficava escondido): só "JR MED", logo depois "↺ Novo paciente" e "Diminuir" ao lado, ✕ no fim; sem o nome "Atalhos". **Minimizada = estreita** (pedido dele: cobria muito o prontuário): janela no mínimo que o Chrome aceita para a janela por cima, **240 × 52 por dentro** (`win.resizeTo` somando a borda; menor que isso o Chrome não deixa), só a barra verde, sem faixa branca; painel do tablet 150 × 52; só "JR MED ▲" (e ✕ no tablet).
- **Testes próprios:** `node testes/verificar-adulto.js` (separação da pediatria, cálculo em 8 pacientes de teste, menu, fotografia em `testes/referencia-doses-adulto.json`;
  `--atualizar` aceita doses novas). Na publicação (`publicar.yml`, 12/2026), este teste e o conferir-padroes rodam no oficial e no teste como **aviso**; quando `ADULTO_LIBERADO` for true no oficial, a falha de um dos dois passa a **bloquear** sozinha. Rodar à mão antes de publicar. Enquanto o adulto não for liberado, um erro nele não pode travar a publicação da pediatria;
  `testes/verificar.js` (pediatria) não carrega nada de `adulto/`. Toda mudança no adulto confere também que a fotografia das doses da pediatria não mudou.
  Nenhuma tela mostra palavra de programação ("undefined", "null", "NaN"): o passo 3b do verificar-adulto monta a Prescrição do adulto inteira e reprova (pedido do Dr. Jonas,
  12/2026). Em `.map(...)`, chamar função de mais de um parâmetro como `x => funcao(x)`: o map manda também o número da posição, e foi isso que escreveu "undefined" em 289 cards.
- **AGENTE DO ADULTO NÃO MEXE NA PEDIATRIA** (regra do Dr. Jonas, 12/2026: "aqui você é o agente do adulto... não é para mexer nada lá"): nenhum arquivo, nenhuma função
  e nenhum comportamento da pediatria muda por causa do adulto, nem em tempo de execução (não trocar função da pediatria, não fechar/abrir janela dela, não
  interceptar botão dela). Ideia da pediatria só quando o Dr. Jonas sugerir, e entra como **cópia própria no adulto** (nunca chamando a peça da pediatria que guarda dado ou estado).
  Os pontos de contato já combinados (index.html, sw.js, o bloco Adulto em js/inicio.js, css/padrao.css) só para ligar coisa do adulto. Precisou de mais: não fazer; dizer a ele o que fica de fora.
- **Pontos de contato com a pediatria (os únicos que podem ser mexidos):** `index.html` (só `adulto/porta.js`, no fim), `sw.js` (arquivos novos e `CACHE_NOME`),
  `js/inicio.js` (o bloco Adulto abrir a página) e o `css/padrao.css`. Qualquer outra mudança em arquivo da pediatria: perguntar antes.
- **Sessões:** a parte adulto pode ser feita numa sessão do Claude Code separada. Não trabalhar nas duas sessões ao mesmo tempo nos mesmos arquivos:
  terminar e publicar no teste um pedido antes de começar outro na outra sessão.
- **Primeiro pedido (feito em 12/2026):** estrutura vazia (pastas, `farmaciaAdulto`, página com "Em breve", trava `ADULTO_LIBERADO`, teste próprio). Pediatria igual:
  verificar.js sem nenhuma receita mudada, conferir-padroes sem desvio novo, fotos da Prescrição e do Início (oficial) idênticas às de antes.

## Regras fixas da busca (pedidas pelo Dr. Jonas, 12/2026; valem SEMPRE, sem ele precisar repetir)

Toda busca de remédio do app (Prescrição do adulto, Prescrição da pediatria e qualquer busca nova) segue estas regras. Mudou ou criou uma busca: conferir uma a uma.
1. **Resultado começa no topo:** a cada busca nova a tela rola até o 1º resultado (nunca fica parada mostrando o fim da lista).
2. **Mais certeiro primeiro:** a seção da doença e o nome do remédio valem mais que a indicação; a seção cujo nome casa mais inteiro sobe; o que foi digitado vale mais que o sinônimo.
3. **Cada remédio aparece uma vez só:** nada de repetir o mesmo remédio por estar em várias seções, vias, concentrações ou apresentações. Um card, com botões.
4. **Nada vem marcado na busca:** o card mostra o nome e os botões (via/apresentação e depois dose/duração); Copiar e + Receita só funcionam depois da escolha.
5. **Busca pela doença:** digitar a doença traz os remédios indicados para ela (seção do menu + indicação do card; nunca pela contraindicação ou pelo "atenção").
6. **Sinônimos:** leigo, sigla e termo técnico levam à mesma seção (vômito/enjoo → antieméticos; GECA/caganeira → diarreia; ITU/ardência → cistite). Seção nova = linha nova de sinônimos.
7. **Palavra certa:** palavra inteira ou começo de palavra ("asma" não acha "plasma"); erro de digitação só quando nada casa certo.
8. **Na pressão alta, captopril antes do nitroprussiato** (casa antes do hospitalar quando a doença tem os dois e o Dr. Jonas pedir; marcar no 3º campo do sinônimo).
9. **Aviso no topo:** "N remédios, do mais parecido para o menos parecido".

**Regra geral por trás destas:** antes de fazer no adulto algo que já existe na pediatria (ou o contrário), ler a função equivalente INTEIRA e copiar também as
correções antigas dela (a volta ao topo já existia na pediatria e faltou no adulto). Pedido de ajuste do Dr. Jonas = regra escrita aqui e na skill da área no mesmo pedido de mudança.
Teste antes de publicar uma mudança na busca (celular, página rolada até o fim antes de digitar): "geca", "vomito", "asma", "pressao alta", "salbutamol", "dipirona",
"amoxilina" (erro de digitação), "itu", "plasma" → 1º resultado no topo da tela, certo, sem repetição e sem nada marcado.

## Padrão visual

**PADRÃO ÚNICO PARA ADULTO E PEDIATRIA (regra do Dr. Jonas; vale para toda tela nova, sem ele precisar ditar de novo):**
o site tem **um padrão só**. Fonte, cores, tamanhos, layout, peças da tela, ordem das partes de um card, receita, botões, textos de botão,
modo escuro, celular/tablet/computador: **tudo igual** na pediatria e no adulto. O que muda entre os dois são **só os dados**
(remédios, menu, receita, condutas: adulto em `adulto/`, pediatria em `medicamentos/` e `condutas/`) e a cor do adulto (verde).
- Tela nova: **copiar a tela equivalente que já existe** e trocar só a fonte dos dados. Antes de desenhar, tirar foto da tela equivalente e comparar lado a lado depois.
- Se a tela equivalente ainda não existe, usar as peças do `css/padrao.css` e o padrão das outras páginas; nada de estilo inventado.
- Mudança de aparência pedida numa parte vale para as duas, salvo se o Dr. Jonas disser o contrário.
- Na dúvida entre "igual à pediatria" e "melhor do meu jeito": igual à pediatria.
- Cor só pelas variáveis `--p-*` de `css/padrao.css` (claro e escuro juntos). Não criar arquivo de estilo. Ícones só de traço, **sem emoji em botão, aba ou menu**.
  Valores, página nova e peças: skill `padroes`.

**Botão "voltar" do celular/tablet volta SEMPRE à tela ANTERIOR, em qualquer tela** (regra do Dr. Jonas para todo o app). Tela ou janela nova: testar abrir → voltar no celular
antes de publicar; nunca sair do app nem pular para o Início. Como fazer: skill `padroes`.
