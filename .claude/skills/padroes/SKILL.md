---
name: padroes
description: Padrões de organização do código do JR MED - onde cada coisa fica, nomes, ordem dos scripts, arquivo novo, dados que entram em HTML, CSS e padrão visual, recurso "só no teste" e a conferência automática de padrões. Use SEMPRE antes de criar, mover ou apagar arquivo, criar função ou variável global, mexer em index.html, sw.js, CSS, cores ou layout, criar um recurso preso ao teste, ou quando o pedido for organizar, padronizar, limpar ou refatorar o código.
---

# Padrões do código

O JR MED é HTML, CSS e JavaScript puros, **sem etapa de montagem e sem frameworks**: o arquivo do
repositório é o arquivo que o médico recebe. Isso deixa o projeto simples de publicar, e traz três
consequências que explicam quase todas as regras abaixo:

1. Os scripts são clássicos e **dividem as mesmas variáveis globais**. Dois arquivos com o mesmo
   nome de função: o segundo apaga o primeiro, sem aviso.
2. **A ordem dos `<script>` no `index.html` importa.**
3. O mesmo código roda em `/` (oficial) e em `/teste/`. Caminho absoluto quebra uma das duas.

## Ordem dos scripts

Mapa dos arquivos: seção "Estrutura" do `CLAUDE.md`. O que já foi combinado para cada tela: `.claude/rules/`.

`base` → `voltar` → `modo-teste` → `registro` → categorias de remédio → `menu` → `grupos` → `fontes` → `cadastro` → `digital` → `app` → `painel-menu` →
`formularios` → `atalhos` → `atalhos-busca` → `condutas.js` → condutas → `inicio` → páginas da tela inicial (`procedimentos`, `pressao-arterial`,
`calculadoras`, `sala-vermelha`, `vacinas`) → `busca` → `adulto/porta` → `firebase` (módulo).

## Arquivo novo

- (Adulto é diferente: `ADULTO_ARQUIVOS` em `adulto/porta.js` e `ARQUIVOS_ADULTO` no `sw.js`, nunca no `index.html`.)
- `.js` ou `.css` novo entra em **três lugares**: `index.html`, `ARQUIVOS_ESSENCIAIS` do `sw.js`, e
  o número de `CACHE_NOME` sobe. Arquivo apagado sai dos três.
- Caminhos sempre relativos: `js/app.js`, nunca `/js/app.js`.
- Um arquivo por categoria de remédio e um por doença. Não criar pasta nova sem combinar.
- Arquivo de rascunho, relatório ou teste solto não entra no repositório (ele é público).

## Nomes

- Em português, sem acento nos identificadores: `calcularTudo`, `filtrarMedicas`.
- Antes de criar função, constante ou variável no topo de um arquivo, procurar se o nome já existe:
  `git grep -n -w "nomeNovo"`.
- Constantes de configuração em MAIÚSCULAS: `MAX_BOTOES_GRUPO`, `VERSAO_TERMOS`.
- Ids de card e de conduta: minúsculas com sublinhado.
- Chaves de armazenamento no aparelho: sempre com o prefixo `jrmed_` (`jrmed_tema`, `jrmed_perfil`).

## Dados que entram em HTML

Todo texto que vem **do banco, do usuário ou do armazenamento do aparelho** passa por
`escaparHtml()` antes de entrar em `innerHTML`. Um cadastro com código no lugar do nome já foi um
risco real na tela de usuários.

- Preferir `innerText` ou `textContent` quando não precisa de HTML (é assim que o resultado do cálculo entra na tela).
- Usar `escaparHtml()` (js/app.js). Não criar outra função de escape: já existem quatro com o mesmo
  papel (`escaparHtml`, `escPerfil`, `escCond` e uma local no `firebase.js`).
- Em `onclick="funcao('${x}')"`, o `x` só pode ser um id gerado pelo app.
- Nunca executar texto vindo do banco como código (`eval`, `new Function`). O remédio da equipe é
  calculado por uma regra simples (fator × peso, arredondamento, teto) exatamente por isso.

## Recurso só no teste

- A trava fica **no código**: uma constante `ALGO_LIBERADO = false` combinada com `MODO_TESTE`, como em
  `VENTILACAO_LIBERADA` (medicamentos/menu.js). Esconder só com CSS não protege nada.
- Dado clínico (card, texto de conduta, cálculo) não tem trava automática: escrever "só no teste" no
  commit não prende nada. Se precisa ficar só no teste, precisa de `if`.
- Ao liberar: trocar a constante, corrigir os comentários que diziam "só no teste" e a regra da tela.
- Para saber o que está preso hoje, olhar o código, não uma lista: `git grep -n -E "(LIBERAD|MODO_TESTE)" -- "*.js"`.

## CSS e padrão visual

- Os arquivos entram em camadas (ordem na "Estrutura" do `CLAUDE.md`) e o último, `css/padrao.css`, decide. **Aparência nova: só nele**, com as variáveis
  `--p-*` (claro e escuro juntos). As camadas antigas ainda fazem efeito no que o padrão não cobre: não acrescentar nada nelas. Para achar onde uma
  regra está: `git grep -n "seletor" -- "*.css"`. Não criar arquivo de estilo novo: o conferir-padroes reprova (regras visual-*).
- Tema escuro: `html[data-theme="dark"]`. Toda cor nova precisa do par escuro.
- Ícones só de traço (`inIcone()`, `iconeCategoria()`, `<svg class="p-ic">`), **sem emoji em botão, aba ou menu** (emoji só no texto das condutas e dos cards).
  Botões e campos com 44 px de altura.
- No computador, a receita fica fixa à direita (≥ 1280px). Texto da receita na tela: ler com `textoDaCaixa()` (js/base.js).
- Cores combinadas com o Dr. Jonas (não inventar cor nova):

| Uso | Valor |
|---|---|
| Tarja do topo e botão principal | `#005eb8` (hover `#0a6fd6`), texto branco, cantos 10px, sem degradê e sem sombra forte |
| Logo "JR" | degradê de `#0f766e` a `#14b8a6` (não muda) |
| Fundo das telas | `#f2f4f7`; blocos e cartões brancos |
| Cartões | borda `#e3e7ec`, cantos 12 a 14px, sombra `0 10px 30px rgba(16,24,40,.08)` |
| Campos | borda `#cfd6de`, cantos 10px, foco com contorno azul fino |
| Texto | `#212b32` (título e corpo), `#5b6670` (legenda), fonte Inter |

- **Página nova aberta pela tela inicial** é uma página do app, como a Prescrição e as Condutas, não uma cópia da tela inicial: tarja azul com o
  logotipo e o subtítulo "Prescrição e condutas médicas" (nunca "Início"), sem menu lateral, só o botão "Início" (ícone de casa) para voltar; no celular, a aba
  Início da barra de baixo. Modelo: `js/procedimentos.js` (`procModoPagina()`, que grava o passo no histórico).
- Toda mudança de tela é testada no celular e no computador, no claro e no escuro: skill `testar-tela`.

## Botão "voltar" (regra do app inteiro)

O "voltar" do celular/tablet SEMPRE volta à tela anterior, em qualquer tela. Peça única: `js/voltar.js` (carregado logo depois de js/base.js).

1. **Janelas por cima** (receita, menu, fichas, cadastros, painel de atalhos, foto ampliada, janelas do adulto): automático. Um observador marca cada janela
   que abre como um passo; voltar fecha a janela; fechou no X, o passo sai do caminho. Janela nova com outra classe: acrescentar em `jrCamadasAbertas()`.
2. **Telas dentro de uma página da tela inicial** (calculadora aberta, procedimento aberto, parte da Sala vermelha, tabela/lista das vacinas), em js/inicio.js:
   a cada troca de tela, `paginaPasso(nome, dados)`; `PAGINAS[nome] = dados => redesenha` (dados `null` = 1ª tela); `paginaAtual = nome` ao abrir a página (depois do
   `mostrarInicio`); botão "‹ voltar à lista" = `paginaVoltarUm()`; aberta direto numa tela de dentro (busca do Início) = `paginaRaiz(nome, dados)`;
   "Início" = `voltarDaPagina()` (volta tudo).
3. Início ↔ Prescrição/Condutas: js/inicio.js. Conduta aberta: condutas/condutas.js. A Sala vermelha do adulto tem o próprio (`svaPasso`), no mesmo formato.

- Todo `popstate` novo começa com `if (typeof jrPopTratado === "function" && jrPopTratado()) return;` (o voltar só fechou uma janela).
- Tela ou janela nova: testar no celular antes de publicar (abrir → voltar → tem de aparecer a tela anterior).

## Comentários

- Explicar o **porquê**, e registrar o pedido com a data: `(pedido do Dr. Jonas, 10/2026)`.
- Comentário errado é pior que nenhum: mudou o comportamento, mudar o comentário junto.
- Dentro de função de uma linha (os `calc`), só `/* */`.
- Sem `console.log` nem `debugger` esquecidos (`console.warn` de falha pode ficar).

## A conferência automática

```bash
node testes/verificar.js          # doses, tetos, menu, arquivos, fotografia das receitas
node testes/conferir-padroes.js   # organização: cards, condutas, nomes, caminhos, versões
```

- As duas rodam antes de qualquer publicação. A primeira bloqueia a publicação automática; a segunda não.
- `conferir-padroes.js` separa desvio **novo** (falha) de desvio **conhecido** (a fila de arrumação,
  em `testes/padroes-conhecidos.json`). `--tudo` mostra a fila inteira.
- Apareceu desvio novo: corrigir. Só aceitar com `--atualizar` quando for de propósito, e dizer o
  motivo no commit.
- **Não arrumar desvio conhecido "de passagem".** Vários mudam texto de receita ou dependem de
  decisão clínica (fonte, teto, via). Perguntar ao Dr. Jonas e fazer num pedido só para isso.
- Regra nova combinada com ele: escrever num lugar só (skill da área ou `.claude/rules/` da tela) e, se der para conferir por
  programa, acrescentar em `testes/conferir-padroes.js`. Regra que mudou: trocar o texto antigo. O `CLAUDE.md` tem limite de tamanho, conferido ali.

## Organizar, limpar, refatorar

- Só a pedido. Um assunto por pedido de mudança.
- Nunca junto com mudança de dose ou de conduta: se a fotografia das receitas mudar numa limpeza, algo saiu errado.
- Antes de apagar código "morto", confirmar que nada usa: `git grep -n -w "nome"`.
- Mudou a estrutura (arquivo, pasta, constante de liberação): atualizar a regra (`CLAUDE.md`, skill ou
  `.claude/rules/`) no mesmo pedido. Se a regra e o código discordarem, vale o código, e a regra é corrigida.
