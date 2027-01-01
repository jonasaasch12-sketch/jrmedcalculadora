# JR MED — Manual & Calculadora de Bolso (pediatria)

App de prescrição pediátrica do Dr. Jonas Raasch, publicado em jrmedprescricao.com.br
(GitHub Pages, branch `main`). HTML/CSS/JS puro, **sem build e sem frameworks**: o que
está no repositório é exatamente o que vai para o ar. Login e dados da equipe via Firebase.

## Regras de trabalho (combinadas com o Dr. Jonas)

- **Duas versões do site:**
  - `main` → jrmedprescricao.com.br (oficial, toda a equipe)
  - `teste` → jrmedprescricao.com.br/teste/ (versão de teste: faixa vermelha, só administradores)
- **Toda mudança vai primeiro para o teste**: commit no branch de trabalho → PR para `teste` →
  merge (squash). O Dr. Jonas testa no celular dele.
- **Liberar para todos** só quando ele pedir ("pode liberar"): PR `teste` → `main`, merge com
  **merge commit** (não squash, para as duas branches não divergirem).
- Publicação automática: `.github/workflows/publicar.yml` (GitHub Actions) monta os dois
  endereços a cada push na `main` ou na `teste`, e não publica se `testes/verificar.js` falhar na `main`.
- O banco de dados (Firebase) é o **mesmo** nas duas versões: remédios da equipe e fichas
  editados no teste valem no oficial. Só o código fica separado.
- **Sempre rodar `node testes/verificar.js` antes de publicar.** Se a mudança de dose foi
  intencional, rodar `node testes/verificar.js --atualizar` e conferir o diff de
  `testes/referencia-doses.json`: ele mostra exatamente quais receitas mudaram.
- Doses: seguir o **Whitebook** (prioridade) e as diretrizes da **SBP**. Não inventar dose.
  Na dúvida, perguntar. Conteúdo do Manual HIAS (2017) é a referência mais antiga.
- **PubMed (conector da sessão), em qualquer assunto** (pediatria e adulto; pedido do Dr. Jonas, 12/2026): dar prioridade aos estudos **grandes e robustos**,
  nesta ordem: diretrizes e consensos → revisões sistemáticas e metanálises (Cochrane primeiro) → ensaios clínicos randomizados grandes, multicêntricos →
  grandes coortes. Relato de caso, série pequena, estudo em animal ou in vitro e opinião: só quando não houver nada melhor, e dizendo isso.
  Preferir os mais recentes (últimos 5 a 10 anos) e buscar com o filtro de tipo de publicação (ex.: `Meta-Analysis[Publication Type]`,
  `Systematic Review[Publication Type]`, `Randomized Controlled Trial[Publication Type]`, `Practice Guideline[Publication Type]`).
  Ao usar um estudo, dizer o tipo, o tamanho (n) e o ano. PubMed serve para evidência e condutas; a dose do card continua vindo da bula/diretriz.
- Texto técnico, igual à fonte. Na pediatria, ignorar a parte de adultos dos materiais enviados (a parte adulto tem regras próprias, abaixo).
- Tudo o que o Dr. Jonas lê é SEMPRE em português, linguagem simples (ele é médico, não programador): respostas, avisos de andamento no meio do trabalho, perguntas e explicações. Nunca em inglês (pedido dele, 12/2026).
- **Rodar também `node testes/conferir-padroes.js`** antes de publicar: confere a organização (cards, condutas, nomes,
  caminhos, versões). Desvio novo falha; os que já existiam estão em `testes/padroes-conhecidos.json` (fila de arrumação).

- **Mudança enviada por outra pessoa (TI; pedido do Dr. Jonas, 12/2026):** nada entra sem relatório com imagens de antes e depois, dizendo na prática o que muda,
  se alguma dose mudou e se há erro, e sem o sim dele. Ele não avalia código. Passo a passo: skill `auditoria`.

## Skills: o passo a passo de cada tipo de tarefa

As regras deste arquivo valem sempre. O **como fazer**, passo a passo, fica nas skills em `.claude/skills/<nome>/SKILL.md`
(o Claude Code carrega sozinho quando a tarefa pede; também dá para chamar com `/nome`). Outra ferramenta de IA: ler o `AGENTS.md`.

| Skill | Quando usar |
|---|---|
| `publicar` | commit, pedido de mudança, levar para o teste, "pode liberar", desfazer publicação |
| `remedio` | criar ou alterar card de remédio, dose, teto, receita, fonte, menu |
| `conduta` | criar ou alterar conduta, passos, critérios de internação, escores, fontes |
| `padroes` | arquivo novo, nomes, HTML com dados, CSS e padrão visual, recurso só no teste, limpeza |
| `seguranca` | Firebase, regras do banco, login, dados pessoais, Termos e Privacidade |
| `auditoria` | revisar, auditar, comparar teste e oficial, sem alterar nada |
| `testar-tela` | abrir o app no navegador desta máquina e tirar fotos (celular e computador) |
| `adulto` | qualquer coisa da parte ADULTO (remédios, condutas, telas, testes): nunca misturar com a pediatria |

Regra nova combinada com o Dr. Jonas: escrever aqui e na skill da área, no mesmo pedido de mudança.

## Estrutura

```
index.html                 telas (login, cabeçalho, painel, modais) + lista de <script>
                           Página inicial pública (#paginaInicialPublica): redesenho institucional em 12/2026 (pedido do Dr. Jonas; sem nome pessoal na página pública, logo verde-azulado mantido, vídeo ocultado até nova gravação). O script do <head>
                           põe html.pagina-publica-ativa (e html.verificando-acesso se o aparelho já entrou antes) e traz pubAtualizarDemo() (exemplo interativo de dipirona com a fórmula SBP de dip_gts: 0,6 gota/kg, teto 40 gotas, mínimo 5 kg).
                           Números da página: sempre "Mais de N", redondo e abaixo do real no oficial (data-conta; pedido do Dr. Jonas, 12/2026; conferir-padroes acusa se passar). Não anunciar o que não foi conferido.
                           Aparência nova em css/padrao.css (seção 18, só variáveis --p-*). Textos para buscadores (título, descrição, JSON-LD); telas internas com data-nosnippet.
                           Arquivos antigos de vídeo (video/apresentacao.mp4 e testes/video-fonte/) permanecem no repositório para regravação futura.
css/estilo.css             aparência base (inclui tema escuro: html[data-theme="dark"])
css/visual.css             camada visual "profissional" (tokens, Inter, cabeçalho, menu de configurações)
css/layout-b.css           Layout B (proposta do Figma): barra lateral de ícones, faixa do paciente, cards um embaixo do outro,
                           receita fixa à direita (≥1280px); celular: cabeçalho azul-marinho, chips de categoria,
                           barra inferior. Carregado por último. Texto da receita lido com textoDaCaixa() (js/base.js)
css/padrao.css             PADRÃO VISUAL ÚNICO (12/2026, demonstração aprovada pelo Dr. Jonas): cores --p-* (claro e escuro no mesmo lugar), cabeçalho,
                           barra de baixo única (Início · Prescrição · Condutas · Receita · Menu), faixa do paciente, botões, campos, cards, condutas e páginas.
                           Carregado por último. Os visuais A/B/C/D (temas-teste.css) foram apagados. Limpeza das camadas antigas (12/2026): saiu o que o padrao.css já sobrepunha
                           (1.464 declarações, 302 regras, 118 !important), conferido tela a tela sem nenhuma mudança visual. O que sobrou nelas ainda vale; mudar aparência = só no padrao.css
js/base.js                 auxiliares usados nos cálculos (recHead, round05, ceftriaxona)
js/modo-teste.js           versão de teste: faixa, selo e bloqueio de quem não é admin
medicamentos/registro.js   registrarMedicamentos(): cria farmaciaJR, detalhesMedicacoes, fichasPadrao
medicamentos/<categoria>.js um arquivo por categoria (cat: "cat-<categoria>")
medicamentos/menu.js       árvore do menu: categoria → seções → ids dos remédios (ordem de exibição)
medicamentos/sinais-vitais.js  categoria "Sinais Vitais" (logo depois de Exame Físico; separada de Exames a pedido do Dr. Jonas, 12/2026): quadro só para conferir
                           (referencia: true) com FC e FR normais pela idade. FR: SBP DC Terapia Intensiva 2017; FC: tabela enviada pelo Dr. Jonas
medicamentos/exames.js     categoria "Exames: Valores Normais": quadro do hemograma pela idade (referencia: true; js/app.js desenha sem Copiar/+ Receita/ficha). Fonte: PNCQ
                           (Wintrobe e Fleury); plaquetas de 2 a 13 anos pela 2ª tabela do PNCQ. Idade exata de virada já entra na faixa seguinte
medicamentos/grupos.js     cards agrupados (GRUPOS_CARDS): na Prescrição, um card só por remédio (ceftriaxona, cefalexina, amoxicilina, amoxi+clav) com
                           botões de via e doenças (começa em branco; via com uma opção só já marca o card, ex.: ondansetrona EV/IM; até 5 doenças = botões, mais = lista, em ordem alfabética; `variantes` = 2ª fila "Frasco / via"); a receita é a do
                           card da doença escolhida + linha "DOSE: X MG/KG/DOSE". Os cards por doença seguem em farmaciaJR (condutas usam)
medicamentos/fontes.js     FONTES_CARDS: fonte da dose de cada card (quadro "📚 Dose preconizada" abaixo do nome; não entra na receita).
                           Ordem: FONTES_CARDS → ficha.fonteRevisao → sigla do info. Sem fonte: "⚠️ Fonte ainda não registrada" (só no teste; no oficial, só a dose). Não inventar fonte
js/app.js                  renderização, busca, cálculo, alergias, carrinho/receita, tema, fonte; no computador, Tab na idade vai para a busca (Shift+Tab volta)
js/formularios.js          modais (cadastro da equipe, categorias, ficha) + inicialização (no final)
js/cadastro.js             cadastro profissional (nome, atividade, CRM/COREN/CRF+UF ou faculdade+formatura, aceite);
                           pendenciaPerfil() decide quando pedir "Complete seu cadastro"
js/digital.js              celular: desbloqueio com digital/rosto (WebAuthn, só no aparelho); computador: sessão sai após 1 h sem uso (firebase.js)
js/atalhos.js              ⚡ Atalhos por cima do prontuário (Document Picture-in-Picture, Chrome/Edge no computador):
                           exame físico ♂/♀ e orientações de alta (1 clique = copiado), "meus atalhos" (localStorage), calculadora (peso + busca)
                           com "+ Receita" na MESMA receita do app (carrinhoPrescricao; textoReceitaCompleta/viaDaReceita em app.js). Liberado para todos em 11/2026 (ATALHOS_LIBERADOS = true)
                           "Meus atalhos" (+ Adicionar atalho → Do sistema = card / Texto meu = modelo livre, ex.: prontuário do hospital) salvos NA CONTA:
                           Firestore `atalhos_usuarios/{uid}` (window.JRAtalhos em firebase.js; precisa da regra publicada no console; sem ela, localStorage).
                           Aba "Prescrição pronta" ({tipo:"kit", nome, ids}, até 15 cards): só copia com PESO e IDADE; texto = textoReceitaDeItens() (app.js).
                           Gravação espera a leitura da conta (atalhosProntos/atalhosGravando) para não apagar o que acabou de ser salvo. Limite 30 atalhos × 5000 letras. Aviso "não coloque dados de pacientes". Termos (item 5) e Privacidade já citam os atalhos.
                           Tablet (Android/iPad, ehTablet()): não há janela por cima de outro app → abre num PAINEL à direita dentro do app
                           (iframe sem src, abrirPainelAtalhos; ✕ fecha). Celular: botão não aparece.
                           Termos e Privacidade na versão 2027-01 (sugestões e erros reportados): VERSAO_TERMOS (js/cadastro.js) é igual à versão escrita no topo de termos.html e privacidade.html
js/painel-menu.js          ☰ MENU "Painel organizado" (opção 1, escolhida pelo Dr. Jonas em 12/2026): conta (nome, profissão, registro, e-mail → Meus dados), Trocar senha, Preferências (tema claro/escuro/automático,
                           tamanho do texto, digital no celular), Ferramentas (#cfgFerramentas: atalhos, instalar), Ajuda (sugerir, reportar erro, fontes, novidades, contato), Equipe (só admin) e Sair fixo embaixo.
                           HTML em #menu-geral (index.html), FORA do #aplicativo-principal, com as janelas da conta: abre por cima da tela em que a pessoa está, sem trocar de tela. Item novo = botão num .mn-grupo com data-mn.
                           Não repetir no menu o que já está na tela inicial (Início e Condutas saíram). No adulto fica verde (classe cor-adulto). Novidades = lista NOVIDADES: acrescentar a cada liberação, só o que está no oficial.
                           SUGESTÕES (pedido do Dr. Jonas, 12/2026): o profissional sugere medicação, calculadora, conduta... ou reporta erro; o admin responde em "Sugestões recebidas" ("Adicionei" / "Em análise" / "Não vai entrar",
                           com resposta e nome para a busca) e quem enviou é avisado DENTRO do app (bolinha no Menu + quadro na tela inicial, #inicioAviso). Firestore `sugestoes` (window.JRSugestoes em firebase.js; precisa da regra publicada no console).
                           Liberado para todos em 12/2026 (SUGESTOES_LIBERADO = true). Entra em "Baixar meus dados" e some ao excluir a conta. Não há aviso por e-mail nem com o app fechado (precisaria de servidor).
                           Fez algo que alguém sugeriu? Lembrar o Dr. Jonas de tocar em "Adicionei".
js/atalhos-busca.js        ATALHOS "UMA BUSCA SÓ" (ideia 1; 01/2027, só no teste: ATALHOS_BUSCA_LIBERADA = false; no oficial continua a janela de js/atalhos.js). O Dr. Jonas achou a janela antiga "meio Windows 95".
                           Entre três desenhos experimentou primeiro a barra de botões (ideia 3, #563) e trocou por esta: a barra **ocupava muito espaço sobre o prontuário e tampava os ícones** do hospital.
                           Regra que ficou: **diminuída, a janela tampa o mínimo possível** (240 × 52 por dentro, o menor que o Chrome aceita; a faixa com o endereço e o X é do navegador e não dá para tirar; instalar como
                           aplicativo foi descartado por ele: os outros médicos não saberiam). Aberta (360 × 560): peso, idade (dias/meses/anos) e busca no alto; exame físico, orientações de alta e meus atalhos no meio;
                           receita fixa embaixo. Diminuída: um campo de busca e o número de itens da receita. **Copiou, diminui sozinha**, com aviso verde, para o prontuário ficar livre na hora de colar.
                           win.resizeTo só funciona logo depois de clique ou tecla. Peso e idade são os MESMOS do app (#pesoInput/#idadeInput), porque a receita é a mesma. "Novo paciente" confirma quando há receita.
                           Dados, limites e gravação de "meus atalhos" continuam em js/atalhos.js.
                           **Cor "azul forte"** (escolha do Dr. Jonas entre três tons, 01/2027: "as cores ficaram muito claras"; o cinza-claro sumia no monitor apagado do hospital): alto e botões principais em azul cheio,
                           os outros em azul médio com contorno, **nunca botão só cinza-claro sobre branco**. Variáveis --p-at-* em css/padrao.css (claro e escuro), copiadas para a janela por ATB_CORES: cor nova usada no
                           ATB_CSS entra nessa lista. Peso e idade ficam em laranja-claro enquanto faltam.
                           Busca própria com as regras fixas da busca: ATB_MESMO (o mesmo remédio em vários cards = uma vez só, um botão por apresentação/doença já com a dose) e ATB_SINONIMOS (fala comum → seção).
                           **Card novo de remédio que já existe em outra via/doença: acrescentar em ATB_MESMO; seção nova no menu: linha em ATB_SINONIMOS** (conferir-padroes confere: geral-atalhos).
                           O navegador lembra o tamanho em que a janela foi fechada (fechou diminuída = reabre diminuída). Tablet: painel à direita, com ✕.
js/inicio.js + css/inicio.css  🏠 TELA INICIAL depois do login (liberada para todos em 11/2026: INICIO_LIBERADO = true): estilo "Apple" (ícones SVG de traço,
                           listas com ›), blocos Pediatria (Prescrição, Condutas, Sala vermelha, Procedimentos, Calculadoras, Exame físico e orientações, Calendário vacinal, Atalhos; Emergência saiu em 11/2026, pedido do Dr. Jonas) e Adulto ("Em breve"),
                           Prescrições prontas (kits dos atalhos) e Recentes (localStorage jrmed_recentes; embrulha adicionarAoCarrinho/abrirConduta).
                           firebase.js chama aoEntrarNoApp()/aoSairDoApp(). Volta: logotipo/nome "JR MED" clicável (tarja e páginas), aba 🏠 no celular.
                           O adulto tem os PRÓPRIOS atalhos (adulto/atalhos.js, decisão do Dr. Jonas).
                           **Sem menu lateral na tela inicial** (pedido do Dr. Jonas, 12/2026: repetia o que já está nos blocos): no computador o conteúdo fica centralizado, até 1200px;
                           "Sair da conta" fica no botão Menu. Não recriar a lateral: item novo entra só nos blocos (INICIO_PEDIATRIA / INICIO_ADULTO).
js/procedimentos.js        📝 Descrição de procedimentos (tela inicial → Pediatria): modelos de texto para o prontuário (PL, CVC, IOT, intraósseo,
                           drenagem torácica, toracocentese, paracentese, recepção do RN, politrauma ABCDE, sutura, cateterismo vesical); campos {{rótulo}}, {{?rótulo}} (opcional),
                           {{rótulo|opção|opção}} ou {{=nome}} (conta feita pela função calc do modelo), \\n = quebra de linha; em vermelho até
                           preencher; "Copiar texto" espera: enquanto faltar campo obrigatório, mostra "Faltam N campos" e leva ao que falta. Página própria como Prescrição/Condutas (subtítulo do app, "🏠 Início"). Lista em ordem alfabética. Nada é salvo. Liberado para todos em 11/2026 (PROCEDIMENTOS_LIBERADO = true)
js/calculadoras.js         🧮 Calculadoras e escores (tela inicial → Pediatria): os escores e as ferramentas que já existem nas condutas, num lugar só,
                           em ÍCONES por área (CALC_TEMAS: Respiratório, Neurologia e trauma, Infecção e febre, Hidratação e metabólico, Emergência, Cardiovascular, Neonatologia;
                           12/2026), nome do escore em MAIÚSCULAS e negrito e a finalidade embaixo (nome no formato "ESCORE: finalidade"), com busca. NADA É COPIADO: CALCULADORAS aponta { conduta, escore: id } ou { ferramenta: "função" };
                           o escore é desenhado com htmlEscore() com id "calc_<id>". Peso/idade da página escrevem em #pesoInput/#idadeInput.
                           Escore ou ferramenta nova numa conduta? Acrescentar em CALCULADORAS e o id numa área de CALC_TEMAS. Balanço hídrico mora aqui (calcBalancoHidrico).
                           Botão "📖 Abrir a conduta". Mesma página dos procedimentos (procModoPagina). Liberado para todos em 11/2026 (CALCULADORAS_LIBERADO = true)
js/pressao-arterial.js     🩺 PA por percentil (item de Calculadoras e escores, calcPressaoArterial): tabelas AAP 2017 (PA_AAP2017, 1 a 17 anos, transcrição do
                           pacote pedbp) + altura pelo LMS do CDC 2000 (PA_ALTURA_LMS); coluna = percentil de altura mais próximo. Classificação da tabela 3 da AAP:
                           1–12 anos pelo percentil ou valor de adulto (o menor); ≥ 13 anos 120/80, 130/80, 140/90
js/sala-vermelha.js        🚨 Sala vermelha (tela inicial → Pediatria, abaixo de Condutas): abre numa GRADE de partes (um botão por bloco de SV_BLOCOS, `id` + `t`; 12/2026, mesmo layout
                           da Sala vermelha do adulto, peças sva-* do css/padrao.css); tocar abre só aquela parte ("‹ Todas as partes" e o voltar do celular voltam à grade). Pelo peso/idade, com a SEQUÊNCIA RÁPIDA DE INTUBAÇÃO em passos (posicionar → pré-oxigenar → material →
                           pré-medicação → analgesia → sedação → bloqueio neuromuscular; bloco com `passos`, indicação/contraindicação de cada droga em SV_INDICACAO,
                           da tabela de SRI do Dr. Jonas), PCR e arritmias, "Arritmias com pulso" (fluxogramas de taquicardia e bradicardia do PALS,
                           instável × estável, bloco com `fluxo: true` → svFluxoArritmias, doses dos cards),
                           choque, anafilaxia, crise convulsiva, hipoglicemia e antídotos (naloxona, flumazenil). NENHUMA DOSE AQUI: SV_BLOCOS lista ids de cards e chama o calc() deles.
                           Só a energia do desfibrilador/cardioversão é conta própria (PALS/AHA 2020, svEnergia): tabela choque a choque (1º 2 J/kg, 2º 4 J/kg, 3º em diante ≥ 4 J/kg até
                           10 J/kg ou 200 J), com o que fazer depois de cada choque (adrenalina após o 2º, amiodarona/lidocaína após o 3º).
                           "Como fazer" sempre visível em cada item (SV_PREPARO: diluição tirada do texto do card; pedido do Dr. Jonas: ver sem clicar).
                           Idade em dias/meses/anos (svIdadeAnos, igual à Prescrição); uma coluna, até 1200px e centralizada no computador; nome do remédio grande e a dose
                           logo abaixo numa etiqueta na cor do bloco (escolha do Dr. Jonas). Liberada para todos em 11/2026 (SALA_VERMELHA_LIBERADA = true)
js/vacinas.js              💉 Calendário vacinal (tela inicial → Pediatria, antes de Atalhos): calendário SBP 2026/2027 em VACINAS_SBP (m = mês em que a dose
                           é devida; ate = some depois dessa idade, ex.: rotavírus aos 8 meses; opcional = ○ da tabela). Pela idade, marca o que já deveria ter
                           sido tomado; o que for desmarcado entra no texto "ORIENTAÇÕES (VACINAÇÃO)" para copiar. Nada é salvo.
                           Abre em TABELA igual à da SBP (VAC_LINHAS × VAC_COLUNAS; bolinha verde = devida, toque = vermelha/em atraso, cinza = idade não chegou;
                           rola até a coluna da idade; ocupa a tela toda no computador); botão "Lista" mostra a versão em lista. Liberado para todos em 11/2026 (VACINAS_LIBERADO = true)
js/busca.js                🔎 Busca geral da caixinha do Início (#inicioBusca): sugere enquanto digita, no site todo — páginas, cards, condutas,
                           SEÇÕES de dentro das condutas (calculadora/ferramenta sobe na lista; escore também), seções do menu da Prescrição e, onde existem,
                           Calculadoras e Procedimentos. Índice montado na 1ª busca (remonta se a equipe acrescentar remédios). Tocar leva direto ao lugar
                           (conduta aberta já na seção; card filtrado pelo nome: filtrarMedicas também casa data-nome). Setas, Enter e Esc funcionam.
js/firebase.js             login e Firestore (módulo); sem e-mail de confirmação (suspenso: não chegava), o cadastro pede o e-mail 2x; grava cada acesso em `usuarios/{uid}` (tela 👥 Usuários, só admin;
                           precisa da regra da coleção `usuarios` publicada no console do Firebase)
                           **Ninguém entra com cadastro incompleto (pedido do Dr. Jonas, 12/2026):** o app só abre com o cadastro completo conferido no servidor (`conferirCadastro`) ou guardado completo no aparelho.
                           Servidor fora e aparelho sem cópia completa → tela "Sem conexão com o servidor" (não abre). Exceção: sem internet e só faltando o aceite dos Termos novos. O que falta sai de um lugar só:
                           `faltasPerfil()`/`situacaoPerfil()` (js/cadastro.js), usado na entrada, na lista de Usuários ("Falta: ...", filtros Incompletos / Falta aceitar os Termos) e na planilha. Campo novo obrigatório no
                           formulário (`lerFormPerfil`) = acrescentar em `faltasPerfil`. `acessos` conta só quem abriu o app; quem parou no cadastro ou foi barrado no teste entra na lista com 0.
                           **Entrar com o Google (12/2026):** celular e tablet, sempre. No computador o botão fica escondido (computador do hospital: a conta Google continuaria aberta no navegador
                           depois do "Sair") e só aparece se a pessoa marcar "Este computador é só meu" (localStorage jrmed_pc_pessoal; googlePermitido() no <head> do index.html, classe html.google-permitido;
                           textos com-google/sem-google). Administrador no computador: só e-mail e senha, sempre (recusarAdminGoogle). Computador não marcado não guarda o e-mail de quem entrou.
                           Conta criada só com o Google: "Esqueci minha senha" cria a senha do JR MED. Mudou a tela de login? Manter essas quatro regras.
                           **ACESSOS DA EQUIPE (pedido do Dr. Jonas, 12/2026):** Menu → Usuários cadastrados → "Acesso: ... Mudar": Comum, Equipe ou Administrador. Só a conta dele (o dono, EMAILS_ADMIN) dá e tira acesso.
                           Administrador = tudo menos dar acesso; Equipe = entra no /teste/ e lê as sugestões, sem editar e sem ver cadastros (NIVEIS_ACESSO). Firestore `acessos_equipe/{uid}` ({nivel, desde}; precisa da regra publicada).
                           Nunca pôr e-mail de outra pessoa no código (o repositório é público). Tela que depende do acesso: window.usuarioEhAdmin (administrador) ou window.usuarioVeSugestoes (qualquer um da equipe); a trava de verdade é a regra.
privacidade.html, termos.html  Política de Privacidade e Termos de Uso (LGPD; contato jrmedprescricao@gmail.com). Mudou o texto?
                           Subir VERSAO_TERMOS em js/cadastro.js (todos aceitam de novo). "Meus dados" (ver/corrigir/baixar/excluir) em js/firebase.js
sw.js                      modo offline (rede primeiro)
testes/verificar.js        verificação automática das doses (só precisa de Node); bloqueia a publicação se falhar na main
testes/conferir-padroes.js conferência da organização (cards, condutas, nomes, caminhos, versões); desvios antigos em testes/padroes-conhecidos.json
.claude/skills/            skills: passo a passo de cada tipo de tarefa. AGENTS.md aponta as mesmas regras para outras ferramentas de IA
condutas/condutas.js       área 📖 Condutas (aba ao lado de 💊 Prescrição)
condutas/ventilacao.js     "Ventilação mecânica" (destaque: true = 1ª da lista; botão na 💉 RSI): tela de ventilador estilo Mindray SV300/SV800 (sem marca):
                           standby (neonato/pediátrico, peso, idade, motivo, modo ★) → curvas animadas (pulmão simulado de 1 compartimento, ilustrativo),
                           monitor, alarmes, teclas (toca → − + → Confirmar), Modos, Pausa insp./exp.; guia abaixo (por que, metas, gasometria, DOPE).
                           Valores iniciais e alarmes de faixa vêm de vmConfig(). ferramentaTopo = ferramenta fora das seções (sempre visível).
                           Fontes: PALICC-2, PEMVECC, Consenso SBP/AMIB, MS 2014 (RN), PALS (FR por idade). Ti da criança (fora asma/bronquiolite) sem fonte
condutas/exantematicas.js  categoria "Doenças exantemáticas": guia de identificação clicável + varicela; fotos reais em FOTOS_EXANTEMA
                           (img/exantemas/). Só foto com licença livre e crédito: DermNet (CC BY-NC-ND 4.0, `fonte: "dermnet"`:
                           arquivo original, sem corte, com marca d'água, crédito "Image sourced from DermNet" + link) ou Wikimedia/CDC
condutas/pele_bacteriana.js infecções de pele (SBP 2022): acrescenta fotos DermNet de img/pele/ no mesmo FOTOS_EXANTEMA (chaves pele_*)
condutas/reanimacao_neonatal.js  "Reanimação Neonatal (≥34 semanas)" (categoria Neonatologia): Diretrizes PRN-SBP 2026; avaliação ao nascer clicável, SpO₂ alvo,
                           9 passos (destino, estímulo/cordão, passos iniciais, FC, VPP, cânula com tabela de tamanho/marca, massagem 3:1, adrenalina, volume).
                           Cards adrenalina_rn_iv, adrenalina_rn_tot e sf_expansao_rn (medicamentos/pals.js, PALS → Reanimação Neonatal) valem em todas as versões;
                           a conduta liberada para todos em 11/2026 (REANIMACAO_NEONATAL_LIBERADA = true em medicamentos/menu.js)
condutas/mordeduras.js     "Mordeduras: raiva e tétano" (Trauma e Emergência): Guia de Vigilância em Saúde 2024 (MS). Fluxogramas clicáveis raiva_pep (animal + acidente +
                           profilaxia anterior + imunodeprimido) e tetano_ferimento (Quadro 4), também em Calculadoras. Cards vacina_raiva, vacina_raiva_reexposicao (dias 0 e 3), sar_raiva (40 UI/kg), ighar_raiva (20 UI/kg),
                           sat_tetano (5.000 UI), ighat_tetano (250 UI) em Especialidades → "Mordeduras: Raiva e Tétano". Liberada para todos em 12/2026 (MORDEDURAS_LIBERADA = true, menu.js)
condutas/intoxicacoes.js   "Intoxicações por medicamentos" (Trauma e Emergência): Guia Prático SBP Toxicologia nº 1 (2018). Bloco inicial (carvão, observação, internação clicável)
                           + um bloco por medicamento (paracetamol, ibuprofeno, nafazolina/efedrina, anti-histamínicos, hioscina, anticonvulsivantes, salbutamol).
                           Nomograma de Rumack-Matthew clicável (ferramentaNomogramaParacetamol, também em Calculadoras). Cards nac_ev e nac_vo (Especialidades → Toxicologia;
                           na Sala vermelha, junto com o carvão). Só no teste: INTOXICACOES_LIBERADA = false (menu.js)
condutas/<doenca>.js       uma doença por arquivo: registrarConduta({...}); as medicações
                           são ids de cards (farmaciaJR), a dose nunca é repetida na conduta
```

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

## Padrão das condutas (definido pelo Dr. Jonas)

- **[Aposentado em 11/2026] Visual "referência clínica"**: hoje `CONDUTAS_VISUAL_NOVO = false`; teste e oficial usam a estrutura oficial com o estilo Apple (css/inicio.css, html.estilo-apple). Texto antigo abaixo só como histórico.
- **Visual "referência clínica" — (histórico)** (Dr. Jonas ainda não quis liberar, 11/2026): `CONDUTAS_VISUAL_NOVO = MODO_TESTE` em
  condutas/condutas.js põe a classe `html.cond-visual-novo`; todo o CSS novo (fim de condutas.css) vale só com ela. No oficial fica o visual
  anterior (índice colorido, blocos com ícone, "Abrir tudo"; regras em temas-teste.css/visual.css com `:not(.cond-visual-novo)`), e
  `textoVisualAntigo()` troca "aba Diagnóstico" por "bloco 🔎" no texto. Para liberar: trocar a constante para `true`.
  Visual novo: página branca, uma cor de
  destaque (`--cond-acento`, verde-petróleo), **sem emoji nos títulos** (o `icone` das seções e dos blocos não aparece; `semEmoji()` limpa o título),
  **cada bloco vira uma aba** (Diagnóstico | Emergência | Ambulatório; nome curto por `nomeAbaBloco()` ou `aba: "..."` no bloco) e as seções
  abrem e fecham com + e −. Texto que remete a outra parte da conduta diz "aba Diagnóstico/Emergência/Ambulatório" (não "bloco 🔎").

- 3 blocos, nesta ordem: **🔎 Diagnóstico e apresentação clínica** (azul) → **🚨 Condução na
  emergência / hospitalar** (vermelho) → **🏠 Ambulatório: casa e manutenção** (verde).
- **O diagnóstico vem SEMPRE primeiro** (1ª seção do 1º bloco). Depois: diferencial, fatores de
  risco, sinais vitais e, por último no bloco, a gravidade/escore.
- Seções são sanfona e **todas começam fechadas** (pedido do Dr. Jonas); quem quiser usa
  "Abrir tudo". O campo `aberta: true` ainda existe nos arquivos, mas é ignorado. Cada seção tem `resumo` de uma linha.
- **Critérios de internação = passo 1 da condução** (pedido do Dr. Jonas): logo depois da "⏱️ Linha do tempo", seção
  "🏥 Critérios de internação" com lista clicável (`escore` com `checklist: true`): 🔴 UTI (valor 2), 🟠 enfermaria (valor 1),
  🟢 "Nenhum critério" (valor 0); `classificar` pelo maior valor → UTI / Internar / Alta com retorno. Sinais de complicação
  entram nesse mesmo passo. Se a diretriz não traz lista formal, dizer na `nota` de onde os critérios vieram. Modelo: condutas/otite.js.
  Conduta sem passos numerados (asma, bronquiolite, pneumonia, diarreia): 1ª seção do bloco 🚨. Emergência (anafilaxia, TCE,
  queimados): o resumo avisa que não atrasa o tratamento imediato. CAD: não renumerada (o "Indica UTI?" fica no bloco 🔎).
  Gerador usado: valores 3 = UTI, 2 = enfermaria, 1 = considerar, 0 = nenhum.
- **Condução na emergência = passo a passo cronológico** (pedido do Dr. Jonas): 1ª seção "⏱️ Linha do
  tempo (resumo)" (`lista: "passos"`), depois uma seção por passo com `passo: N` (número em destaque),
  na ordem em que se faz: chegada/exames → hidratação → medicação... Cada passo diz o que fazer,
  em frases curtas e imperativas, com o card daquela etapa. Complicações "a qualquer momento" no fim.
- **Conduta com várias doenças = um bloco por doença, tudo da doença dentro dele** (pedido do Dr. Jonas, 10/2026, como o Whitebook;
  modelo: condutas/pele_bacteriana.js). Seções, nesta ordem: Apresentação clínica e sinais e sintomas (com foto) → Critérios diagnósticos
  (agentes e diferencial dentro) → Tratamento ambulatorial (só as medicações de casa) → Tratamento hospitalar (1º grupo "🏥 Critérios de
  internação" clicáveis da doença — `internacaoPele()` —, depois grupo "💉 Tratamento" com os cards EV) → Complicações. Sem bloco geral
  separado. O índice do topo vira a lista de doenças. **Repetir o mesmo card** em várias doenças quando a dose é a mesma; dose diferente = card próprio.
- **Padrão de escrita** (aprovado pelo Dr. Jonas, 10/2026; modelo: condutas/sinusite.js, com `padraoTexto: true`):
  - **Negrito só no rótulo do início do item**, uma vez, terminando em dois-pontos (`<strong>Exame de imagem:</strong> ...`);
    nas condutas com `padraoTexto: true` ele aparece em azul. **Nunca negrito no meio da frase.** Item sem rótulo, sem negrito.
  - **Lista dentro de um item:** `{ texto: "<strong>Rótulo:</strong> ...", sub: ["...", "..."] }` → subitens com › num quadro cinza.
    Nada de "•" digitado. **Não numerar** subitens (número parece ponto de escore).
  - **Ponto de atenção:** `{ alerta: "texto em minúscula..." }` → caixa amarela "⚠️ Atenção:". No máximo 1 ou 2 por seção, só o que muda conduta.
  - Itálico só em nome científico. Fonte entre parênteses no fim da frase. Legenda sem negrito.
  - Toda conduta tem `padraoTexto: true` (todas convertidas em 10/2026). Conduta nova já nasce no padrão.
- Escores clínicos (WDF, PRAM...) sempre **clicáveis** (`escore: {...}`), com soma automática.
  Resultado que muda a conduta pode mostrar os cards só quando indicados e as orientações para a família: `classificar` devolve
  `remedios` e `orientacoes` (e `final: true` quando decide antes de todos os itens). Modelo: raiva em condutas/mordeduras.js (pedido do Dr. Jonas, 12/2026).
- Ferramenta própria numa seção: `ferramenta: "<nomeDaFunção>"` (função global que devolve o HTML), ex.: boneco
  clicável de Lund-Browder em `condutas/queimados.js`.
- Medicações: linkar os cards; se a fonte diverge do card, **não mudar o card sem perguntar**.
  Quando o Dr. Jonas escolhe a dose do card (ex.: salbutamol peso/2, magnésio do serviço),
  a conduta passa a usar o card.
- Texto em português, técnico; fontes no final.
- Fontes numeradas e **citações clicáveis** (pedido do Dr. Jonas): `citacoes: { "SPP": 0, "AAP": [0, 1] }` no arquivo da conduta
  (sigla ou trecho do texto → índice em `fontes`). O texto vira link com o número; o clique rola até a fonte e a destaca
  (com "↩ voltar ao texto"). Fonte nova: acrescentar a sigla em `citacoes`. Não linka dentro de cards, ferramentas e botões.
- Categoria ou seção da Prescrição ligada a uma conduta: `conduta: "<id>"` (e `condutaNome` opcional) no menu.js põe o botão
  "📖 Conduta passo a passo" na tarja/título, que abre a conduta já no bloco "Condução..." (só onde a aba Condutas existe).
- **Condutas liberadas no oficial** (pedido do Dr. Jonas, 10/2026): `CONDUTAS_LIBERADAS = true` em `condutas/condutas.js`.
  Ventilação mecânica liberada para todos em 11/2026 (`VENTILACAO_LIBERADA = true` em `medicamentos/menu.js`), a pedido do Dr. Jonas. Conduta nova que ainda não foi conferida: mesma ideia (registrar só com `MODO_TESTE`).
- **Cards criados ou ajustados durante uma conduta podem ir direto para o oficial** (autorizado
  pelo Dr. Jonas): depois do teste, já fazer o PR `teste` → `main`. A conduta continua escondida.

A **ordem dos `<script>` no index.html importa**: base → registro → categorias → menu → app → formularios.
Os scripts são clássicos (não módulos) e compartilham variáveis globais (`farmaciaJR`, `categorias`...).

**Arquivo novo de .js/.css?** (do adulto: ver `adulto/porta.js`, seção "Parte ADULTO") Acrescentar no `index.html` **e** em `ARQUIVOS_ESSENCIAIS` do
`sw.js`, e subir o número de `CACHE_NOME`. O teste acusa se faltar.

Todos os caminhos são **relativos** (`js/app.js`, nunca `/js/app.js`), para o mesmo código
funcionar na raiz e em `/teste/`. `js/modo-teste.js` detecta `/teste/` (constante `MODO_TESTE`).

## Formato de um remédio (tudo num bloco só)

```js
"id_do_remedio": {
    cat: "cat-respiratorio",                 // categoria (= nome do arquivo)
    sub: "🏠 Uso Ambulatorial (Vias Orais)",
    kw: "palavras chave para a busca",
    nome: "Nome Comercial / Genérico", apres: "Concentração",
    info: "...", badge: "...", recLabel: "Texto para selecionar e copiar:",
    calc: (p, i) => ({ v: "dose curta (quadro azul)", r: `${recHead}1) NOME 100 MG/ML ------ 1 FR\nDAR X ML, VIA ORAL, DE 8/8 HORAS.` }),
    detalhes: { indicacao: "...", dose: "...", atencao: "..." },   // texto abaixo do nome
    ficha: { apresentacoes, indicacoes, dose, doseMaxima, via, intervalo, reconstituicao,
             diluicao, infusao, alertasPediatricos, contraindicacoes, efeitosAdversos,
             interacoes, ajusteRenal, ajusteHepatico, conservacao, fonteRevisao }
}
```

- `calc(p, i)`: `p` = peso (kg, número), `i` = idade em anos (**texto**, pode ser `""`).
  Retorna `{ v, r }`. Sempre aplicar o **teto** com `Math.min(...)` *depois* do arredondamento.
- **Idade do paciente: SEMPRE por `idadeComoAnos()`** (js/app.js; `idadeAnosCurta()` para preencher campo "Idade (anos)"). Nunca ler `#idadeInput` direto: ignora a caixinha
  dias/meses/anos (12/2026: nas condutas "3 meses" virava 3 anos e a trava não funcionava). Tela que mostra dose e precisa se refazer: escutar o aviso `jr-paciente`
  (sai de `calcularTudo()` a cada mudança de peso, idade, caixinha ou "Novo paciente"). O teste (verificar.js, item 5) reprova quem ler direto.
- Receita (`r`): 1ª linha = via (`USO ORAL`, `VIA ENDOVENOSA`, `NEBULIZAÇÃO ...`, `ORIENTAÇÕES ...`):
  é por ela que a receita copiada agrupa os itens. **Nada antes da via** (nem emoji, nem título): sem ela, a receita
  completa põe o item em "USO ORAL". Receita de casa: em MAIÚSCULAS, padrão `1) NOME CONC ---- QTD`.
  Prescrição hospitalar: a via na 1ª linha e o preparo em frases.
- **Card que não prescreve** (idade/peso fora da indicação): `r` começa com `ATENÇÃO:` (falta dado: `Insira`/`Digite`) e sem linha de via.
  O app então desliga Copiar e + Receita e o texto fica fora das prescrições prontas e da receita (`textoNaoPrescreve`/`travarBotoesCard` em js/base.js;
  pedido do Dr. Jonas, 12/2026). Nunca aviso de contraindicação + receita no mesmo texto.
- **Travas de idade e de dose (auditoria pedida pelo Dr. Jonas, 12/2026):** todo card tem que travar abaixo da idade mínima (`r` com `ATENÇÃO:`) e não passar da dose máxima.
  Fonte da trava: **SBP primeiro, bula depois** (a SBP não traz? vale a bula). **Card que já tem trava ou limite não se mexe** (foi o Dr. Jonas que pôs).
  **Teto = dose máxima por dia da doença/bula, e o máximo por dose quando a bula tiver** (ex.: amoxicilina 6 g/dia, 3 g por dose de 12/12h; paracetamol 1 g/dose e 4 g/dia):
  nunca um corte fixo menor, que segure a dose de quem precisa (a dose comum de adulto NÃO é teto). Card só de recém-nascido (reanimação neonatal, sepse neonatal)
  ou de faixa de idade (ITU < 2 meses) trava fora da faixa da fonte e manda usar o card da idade.
- `badgeSt` (selo fixo): **só em card de dose fixa**. Com ele o quadro azul não é recalculado.
- `campoExtra: { rotulo, unidade, placeholder, exemplo }`: caixinha própria no card, **no cabeçalho, ao lado do nome** (no lugar do quadro azul),
  ex.: HCO₃ da gasometria no `cad_bicarbonato`. O valor chega como 3º argumento do `calc(p, i, extra)` (texto; vazio = o card só pede o valor).
  Vale também no card dentro das condutas (htmlMedConduta). Os testes (verificar.js e conferir-padroes.js) usam o `exemplo` (padrão "4"). Pedido do Dr. Jonas, 11/2026.
- Comentários dentro de `calc` de uma linha: usar `/* */`, nunca `//`.
- **Card novo SEMPRE com ficha completa** (`ficha`; pedido do Dr. Jonas, 12/2026): preencher pela bula ou fonte lida, só com os campos que ela traz
  (nada inventado), e `fonteRevisao` com o nome da bula/diretriz e a data. Sem a bula completa, avisar o Dr. Jonas e pedir o PDF.
- Ficha completa: ordem de exibição fixa (em `renderizarBlocoFicha`), **fonte sempre por último**.
  Se o card tem ficha com dose, o texto abaixo do nome mostra "Ver 📋 Ficha completa".
  Fichas da equipe (Firestore `fichas_medicamentos`) têm prioridade sobre `ficha`.
- Injetáveis ganham a seringa 💉 automaticamente (pelo texto da receita).
  Seções hospitalares ganham 🏥 pelo nome ("hospitalar") ou pela lista `SECOES_HOSPITALARES` (js/app.js).
- **Menu organizado por doença dentro do sistema** (pedido do Dr. Jonas, 10/2026): ex.: 🫁 Respiratório → Bronquiolite,
  Crupe, Asma, Pneumonia, Faringoamigdalite, Otite média aguda... Doença com dose ou tempo de tratamento próprio ganha
  **card próprio** com o nome da doença (`amox_faringo`, `amox_oma`...), no arquivo do sistema; assim um card nunca muda
  por causa de outra doença. Sintomáticos (antitérmicos, antieméticos) ficam só em Sintomáticos (a conduta já os mostra).
  🦠 Antibióticos é a prateleira geral (amoxicilina comum, outros orais, hospitalares EV).
- **Sem repetição no menu para a mesma finalidade** (pedido do Dr. Jonas): cada card aparece numa seção só.
  Repetir em outra seção só quando lá ele serve para outra coisa (ex.: ivermectina em Pele = sarna; em Parasitoses = verme).
- Novo remédio: criar o bloco no arquivo da categoria **e** colocar o id em `medicamentos/menu.js`.
  Se tiver teto de dose, acrescentar em `TETOS` (testes/verificar.js).

## Padrão visual (combinado com o Dr. Jonas, 11/2026)

**PADRÃO ÚNICO PARA ADULTO E PEDIATRIA (regra do Dr. Jonas, 12/2026; vale para toda tela nova, sem ele precisar ditar de novo):**
o site tem **um padrão só**. Fonte, cores, tamanhos, layout, peças da tela, ordem das partes de um card, receita, botões, textos de botão,
modo escuro, celular/tablet/computador: **tudo igual** na pediatria e no adulto. O que muda entre os dois são **só os dados**
(remédios, menu, receita, condutas: adulto em `adulto/`, pediatria em `medicamentos/` e `condutas/`).
- Tela nova (adulto ou pediatria): **copiar a tela equivalente que já existe** (ex.: Prescrição do adulto = Prescrição da pediatria; Condutas do adulto =
  Condutas da pediatria) e trocar só a fonte dos dados. Antes de desenhar, tirar foto da tela equivalente e comparar lado a lado depois.
- Se a tela equivalente ainda não existe, usar as peças do `css/padrao.css` e o padrão das outras páginas; nada de estilo inventado.
- Qualquer mudança de aparência pedida numa parte vale para as duas (mudar no `css/padrao.css`, que serve às duas), salvo se o Dr. Jonas disser o contrário.
- Na dúvida entre "igual à pediatria" e "melhor do meu jeito": igual à pediatria.

Todas as telas (login, início, prescrição, condutas e as próximas) seguem o mesmo padrão. Ao criar tela nova, usar estes valores; não inventar cor nova.

- **Página nova aberta pela tela inicial** (pedido do Dr. Jonas, 11/2026): é uma página do app, igual à Prescrição e às Condutas,
  e NÃO uma cópia da tela inicial. Mesma tarja azul com o logotipo JR e o subtítulo "Prescrição e condutas médicas" (nunca "Início"),
  só o botão "Início" (ícone de casa) para voltar (no celular, a aba Início da barra de baixo).
  Modelo: `js/procedimentos.js` (`procModoPagina()`, que grava o passo {modo: "pagina"} no histórico para o "voltar" do celular/tablet
  voltar à tela inicial em vez de sair do app; o "🏠 Início" da página chama `voltarDaPagina()` em js/inicio.js).
- **Botão "voltar" do celular/tablet volta SEMPRE à tela ANTERIOR, em qualquer tela** (regra do Dr. Jonas, 12/2026, para todo o app, sem ele precisar pedir de novo;
  "independente da página que eu abrir ou que eu estiver"). Peça única: `js/voltar.js` (carregado logo depois de js/base.js).
  1. **Janelas por cima** (receita, menu, fichas, cadastros, painel de atalhos, foto ampliada, janelas do adulto): AUTOMÁTICO, um observador marca cada janela que abre
     como um passo; voltar fecha a janela; fechou no X, o passo sai do caminho. Janela nova com outra classe: acrescentar em `jrCamadasAbertas()`.
  2. **Telas dentro de uma página da tela inicial** (calculadora aberta, procedimento aberto, parte da Sala vermelha, tabela/lista das vacinas): a cada troca de tela,
     `paginaPasso(nome, dados)`; `PAGINAS[nome] = dados => redesenha` (dados null = 1ª tela); `paginaAtual = nome` ao abrir a página (depois do `mostrarInicio`);
     botão "‹ voltar à lista" = `paginaVoltarUm()`; aberta direto numa tela de dentro (busca do Início) = `paginaRaiz(nome, dados)`; "Início" = `voltarDaPagina()` (volta tudo). js/inicio.js.
  3. Início ↔ Prescrição/Condutas (js/inicio.js) e conduta aberta (condutas/condutas.js). A Sala vermelha do adulto tem o próprio (`svaPasso`), no mesmo formato.
  - Todo `popstate` novo começa com `if (typeof jrPopTratado === "function" && jrPopTratado()) return;` (o voltar só fechou uma janela).
  - **Tela ou janela nova: testar o voltar no celular antes de publicar** (abrir → voltar → tem que aparecer a tela anterior, nunca sair do app nem pular para o Início).

- **Tarja azul no topo:** `#005eb8` (faixa do cabeçalho da Prescrição e da tarja do login). Texto da tarja em branco.
- **Botão principal:** azul sólido `#005eb8` (hover `#0a6fd6`), cantos 10px, sem degradê e sem sombra forte.
- **Logo:** "JR" em quadrado verde-azulado (gradiente de `#0f766e` a `#14b8a6`). Não mudar a cor do logo.
- **Fundo das telas:** cinza claro `#f2f4f7` (login e início). Blocos e cartões brancos.
- **Cartões:** fundo branco, borda `#e3e7ec`, cantos 12–14px, sombra suave (`0 10px 30px rgba(16,24,40,.08)`).
- **Campos:** borda `#cfd6de`, cantos 10px; foco com contorno azul fino.
- **Texto:** `#212b32` para título e corpo; `#5b6670` para legenda. Fonte Inter.
- **Um padrão só (12/2026):** tudo isso mora em `css/padrao.css`, como variáveis `--p-*` (com a versão escura no mesmo bloco). Tela nova usa as variáveis e as peças
  de lá; **não criar outro arquivo de estilo** nem pôr cor escrita à mão no padrão. Ícones só de traço (`inIcone()`, `iconeCategoria()`, `<svg class="p-ic">`),
  **sem emoji em botão, aba ou menu** (emoji só no texto das condutas e dos cards). Botões e campos com 44 px de altura. A conferência de padrões reprova
  arquivo de estilo novo, emoji em botão e cor fora das variáveis (regras visual-*).

## Testar a tela

Skill `testar-tela`: `node .claude/skills/testar-tela/scripts/tela.js --ajuda`. Ela sobe um servidor local, abre o
Chromium (Playwright), simula a entrada (o login do Firebase não carrega no ambiente de teste) e tira fotos no celular
e no computador, na versão oficial (`/`) e na de teste (`--teste`).
