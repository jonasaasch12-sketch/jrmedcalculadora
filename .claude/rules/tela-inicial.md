---
paths:
  - "js/inicio.js"
  - "css/inicio.css"
  - "js/busca.js"
  - "js/voltar.js"
  - "js/procedimentos.js"
  - "js/calculadoras.js"
  - "js/pressao-arterial.js"
  - "js/vacinas.js"
---

# Tela inicial e páginas que ela abre

Padrão de página nova e botão "voltar": skill `padroes`.

## Tela inicial (js/inicio.js + css/inicio.css)

- Estilo "Apple": ícones de traço e listas com ›. Blocos Pediatria (`INICIO_PEDIATRIA`) e Adulto (`INICIO_ADULTO`), Prescrições prontas (kits dos
  atalhos) e Recentes (`localStorage` `jrmed_recentes`; embrulha `adicionarAoCarrinho`/`abrirConduta`).
- **Sem menu lateral** (pedido do Dr. Jonas: repetia os blocos). No computador o conteúdo fica centralizado, até 1200px. Item novo entra só nos blocos.
  "Sair da conta" fica no Menu. O bloco "Emergência" também saiu a pedido dele: não recriar.
- js/firebase.js chama `aoEntrarNoApp()`/`aoSairDoApp()`. Volta ao Início: logotipo "JR MED" clicável e a aba Início do celular.
- O adulto tem os próprios atalhos (adulto/atalhos.js).

## Busca geral do Início (js/busca.js, `#inicioBusca`)

- Sugere enquanto digita, no site todo: páginas, cards, condutas, **seções de dentro das condutas** (calculadora, ferramenta e escore sobem na
  lista), seções do menu da Prescrição, Calculadoras e Procedimentos.
- Índice montado na 1ª busca; remonta se a equipe acrescentar remédios. Tocar leva direto ao lugar: conduta aberta já na seção, card filtrado pelo
  nome (`filtrarMedicas` também casa `data-nome`). Setas, Enter e Esc funcionam.

## Descrição de procedimentos (js/procedimentos.js)

- Modelos de texto para o prontuário, em ordem alfabética. Nada é salvo.
- Campos: `{{rótulo}}`, `{{?rótulo}}` (opcional), `{{rótulo|opção|opção}}`, `{{=nome}}` (conta feita pela função `calc` do modelo);
  `\\n` = quebra de linha. Ficam em vermelho até preencher.
- "Copiar texto" espera: enquanto faltar campo obrigatório, mostra "Faltam N campos" e leva ao que falta.

## Calculadoras e escores (js/calculadoras.js)

- **Nada é copiado.** `CALCULADORAS` aponta `{ conduta, escore: id }` ou `{ ferramenta: "função" }`; o escore é desenhado com `htmlEscore()`, id `calc_<id>`.
  Peso e idade da página escrevem em `#pesoInput`/`#idadeInput`. Botão "📖 Abrir a conduta".
- **Escore ou ferramenta nova numa conduta: acrescentar em `CALCULADORAS` e pôr o id numa área de `CALC_TEMAS`** (ícones por área).
- Nome no formato "ESCORE: finalidade": o escore em maiúsculas e negrito, a finalidade embaixo. O balanço hídrico mora aqui (`calcBalancoHidrico`).

## PA por percentil (js/pressao-arterial.js, `calcPressaoArterial`, item das Calculadoras)

Tabelas AAP 2017 (`PA_AAP2017`, 1 a 17 anos, transcrição do pacote pedbp) e altura pelo LMS do CDC 2000 (`PA_ALTURA_LMS`); coluna = percentil de
altura mais próximo. Classificação da tabela 3 da AAP: 1 a 12 anos pelo percentil ou valor de adulto (o menor); ≥ 13 anos 120/80, 130/80, 140/90.

## Calendário vacinal (js/vacinas.js)

- Calendário SBP 2026/2027 em `VACINAS_SBP`: `m` = mês em que a dose é devida; `ate` = some depois dessa idade (ex.: rotavírus aos 8 meses);
  `opcional` = ○ da tabela.
- Pela idade, marca o que já deveria ter sido tomado; o que for desmarcado entra no texto "ORIENTAÇÕES (VACINAÇÃO)" para copiar. Nada é salvo.
- Abre em **tabela igual à da SBP** (`VAC_LINHAS` × `VAC_COLUNAS`): bolinha verde = devida, toque = vermelha (em atraso), cinza = idade não chegou.
  Rola até a coluna da idade e ocupa a tela toda no computador. Botão "Lista" mostra a versão em lista.
