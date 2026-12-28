---
name: adulto
description: Parte ADULTO do JR MED (remédios, doses, condutas, telas e testes do adulto). Use SEMPRE que o pedido falar em adulto, paciente adulto, prescrição de adulto, a seção "Em breve" do adulto, ou quando for criar algo novo fora da pediatria. Garante que nada do adulto se misture com a pediatria.
---

# Parte adulto

As regras ficam na seção "Parte ADULTO" do `CLAUDE.md`. Esta skill é o passo a passo. A ideia que manda em tudo:
**o adulto é um app dentro do app, com dados, menu, receita, atalhos e testes próprios.** Um card de adulto nunca pode
aparecer numa tela de criança, nem o contrário.

## Antes de começar qualquer pedido

1. Ler a seção "Parte ADULTO" do `CLAUDE.md` (pastas, nomes, pontos de contato com a pediatria).
2. Rodar `node testes/verificar.js` e guardar o resultado: a pediatria tem de continuar "✅ Tudo certo", sem receita mudada.
3. Conferir que nenhuma outra sessão está mexendo nos mesmos arquivos agora (perguntar ao Dr. Jonas se houver dúvida).

## Aparência: a mesma da pediatria

Regra "PADRÃO ÚNICO" do `CLAUDE.md` (seção "Padrão visual"): o site tem um padrão só. Tela do adulto = cópia da tela equivalente da pediatria
(fonte, layout, ordem das partes, receita, botões, celular e computador); muda só a fonte dos dados. Antes de entregar, foto das duas lado a lado.
O Dr. Jonas não deve precisar ditar padrão de tela de novo.

## Onde cada coisa fica

| O quê | Onde |
|---|---|
| Registro (já existe) | `adulto/medicamentos/registro.js`: `farmaciaAdulto` e `registrarMedicamentosAdulto` |
| Remédios do adulto | `adulto/medicamentos/<categoria>.js`, com `registrarMedicamentosAdulto({...})` → `farmaciaAdulto` |
| Menu do adulto | `adulto/menu.js` (`categoriasAdulto`) |
| Condutas do adulto | `adulto/condutas/<doenca>.js` |
| Porta do adulto | `adulto/porta.js`: único arquivo do adulto na abertura (`ADULTO_LIBERADO`, `ADULTO_AREAS_PRONTAS`, `ADULTO_ARQUIVOS`, `abrirAdulto`); carrega o resto depois da tela inicial |
| Tela do adulto | `adulto/adulto.js`: `#aplicativo-adulto`, cópia da tela da pediatria com as mesmas classes e ids `ad-` (`abrirAdulto(area)`, `ADULTO_AREAS`). Cada item do bloco Adulto abre DIRETO a sua tela: nada de página intermediária |
| Aparência | a da pediatria, copiada na hora por `adultoCopiarEstilos()` (`ADULTO_TROCAS_CSS`). Não escrever CSS do adulto |
| Testes | `testes/verificar-adulto.js` e `testes/referencia-doses-adulto.json` |

- Arquivo novo do adulto: em `ADULTO_ARQUIVOS` (adulto/porta.js, na ordem certa) **e** em `ARQUIVOS_ADULTO` do `sw.js`, subindo o `CACHE_NOME`. **Nunca no `index.html`** (deixaria a abertura lenta; o teste reprova).
- Área nova: em `ADULTO_AREAS` (na tela dela) **e** em `ADULTO_AREAS_PRONTAS` (adulto/porta.js).
- `calc(paciente)` → `{ v, r }`, com `paciente = { peso, idade, clcr, gestante }` (todos opcionais, números; gestante true/false).
  Dose que depende de um dado que não veio: `r` = "ATENÇÃO: Insira ...".
- Ids com o prefixo `ad_` (ex.: `ad_dipirona_cp`), para nunca coincidir com um id da pediatria.
- Variáveis e funções novas com nome de adulto (`...Adulto`). Antes de criar, `git grep -n -w "nome"`.
- **Nunca** gravar em `farmaciaJR`, `categorias`, `carrinhoPrescricao`, `GRUPOS_CARDS` ou `instanciasRenderizadas`.

## Doses

- Fontes, nesta ordem (seção "Parte ADULTO" do `CLAUDE.md`): 1) bula do profissional do fabricante, lida no Consulta Remédios; 2) Ministério da Saúde
  (Formulário Terapêutico Nacional, RENAME, PCDT); 3) diretrizes das sociedades brasileiras; 4) PubMed (estudos grandes e robustos primeiro), DailyMed, NICE, OMS para conferir. Whitebook só com print do Dr. Jonas.
- Site que bloqueia acesso automático (Anvisa, BVS, fabricantes): não insistir nem contornar; pedir o PDF ao Dr. Jonas.
- Fontes divergem: mostrar as duas e perguntar. Não inventar dose, teto, intervalo nem ajuste renal: perguntar.
- Texto com palavras nossas, sem copiar trechos ou tabelas das fontes; `fonteRevisao` com nome e data da consulta.
- Tramadol cápsula: a receita termina em "SE DOR.", sem a frase do máximo por dia (pedido do Dr. Jonas, 12/2026; 1 cápsula de 6/6 h = 200 mg, metade do máximo). O máximo fica na ficha e no "atenção" do card. Codeína 30 mg: a receita termina em "SE DOR INTENSA."; o "menor tempo possível, risco de dependência" fica só no "atenção" do card (pedido do Dr. Jonas, 12/2026). Tramadol injetável (sem "não passar de 400 mg por dia") e paracetamol + codeína (sem "usar o menor tempo possível"): mesma regra, aviso só no card. Paracetamol 500 e 750 mg: a frase do máximo de comprimidos por dia continua na receita. Salbutamol spray para casa (alta da asma e da DPOC): 10 jatos de 4/4 h por 2 dias, depois de 6/6 h por mais 3 dias, total de 5 dias, 2 frascos (240 jatos; frasco de 200). Dose escolhida pelo Dr. Jonas (12/2026), acima da bula: o card avisa no "atenção".
- Card novo sempre com ficha completa tirada da bula (mesma regra da pediatria).
- Recusa (contraindicação, ClCr baixo, gestação): texto começa com `ATENÇÃO:` e sem a linha da via, para o app travar o Copiar.

## Só no teste

- `ADULTO_LIBERADO = false` (com `MODO_TESTE`): no oficial o bloco continua "Em breve". Trava no código, não só no CSS.
- Para liberar: o Dr. Jonas pede, troca-se `ADULTO_LIBERADO` em `adulto/porta.js` **e** no `sw.js` (o teste acusa se ficarem diferentes) e atualiza-se o `CLAUDE.md`.
  A partir daí, falha em `verificar-adulto.js` ou `conferir-padroes.js` no oficial **bloqueia a publicação inteira** (pediatria junto): avisar o Dr. Jonas.

## Antes de publicar

1. `node testes/verificar.js` (pediatria): nenhuma receita mudada.
2. `node testes/verificar-adulto.js` (dose nova de propósito: `--atualizar` e mostrar o diff de `testes/referencia-doses-adulto.json`).
   Reprova também "undefined"/"null"/"NaN" escrito num card (passo 3b). `.map(x => funcao(x))`, nunca `.map(funcao)` quando a função tem 2 parâmetros.
3. `node testes/conferir-padroes.js`: sem desvio novo.
4. Fotos (skill `testar-tela`) do Início e da Prescrição da pediatria, para ver que nada mudou, e da tela do adulto.
5. Publicar pela skill `publicar` (teste primeiro).

- **Escolha de via no card (EV | IM):** `opcoes: [{ id, rotulo }]` no card → `calc(paciente, opcao)`. Os botões são os MESMOS da pediatria (card agrupado:
  `.med-card-grupo .grupo-vias` / `.grupo-via`, dois botões largos logo abaixo do nome; pedido do Dr. Jonas, 12/2026).

## Fonte de conferência: manual do PS (12/2026)

- **Manual de Prescrição Pronto Socorro (Medroute)**, enviado pelo Dr. Jonas em 12/2026 ("pode usar e colocar como referência"): referência de **conferência**
  das doses e condutas do PS (e guia de quais remédios cada queixa usa). Citar no `fonteRevisao` (ex.: `AD_ALG_PS` em adulto/medicamentos/antialergicos.js).
  **Não copiar** texto, tabela nem modelo de receita (o manual proíbe reprodução); o PDF traz o nome e o CPF do Dr. Jonas: **nunca** pôr o arquivo no repositório.
  Divergiu da bula: mostrar as duas e perguntar.

## Um card por remédio e atalhos de sintomáticos (12/2026, pedido do Dr. Jonas)
- Mesmo remédio com outra dose, duração ou apresentação = **um card com botões**, montado em `adulto/medicamentos/unificar.js` (`adultoUnirCards`).
  Não reescrever dose lá: cada botão usa o card original do arquivo da categoria (o original sai de `farmaciaAdulto`). Oral com oral, injetável com injetável.
- Menu: `"ad_x@opção"` abre o card já no botão certo daquela seção. O teste acusa botão inexistente, card repetido na mesma seção e seção vazia.
- Sintomáticos de casa só nas categorias deles; na seção da doença, linha de atalho `ver: [[rótulo, categoria, nº da seção]]` (padrão visual: `.atalhos-secao`, css/padrao.css).
  Seções hospitalares mantêm os EV. Exceções: dengue (dipirona/paracetamol) e vertigem (Dramin).
- Sala vermelha do adulto: `adulto/sala-vermelha.js` (cópia da pediatria, `SVA_BLOCOS` com `"id@opção"` dos cards; nenhuma dose escrita lá). Card novo de emergência
  que deva aparecer nela: acrescentar o id no bloco certo de `SVA_BLOCOS`. PCR e arritmias seguem a diretriz AHA 2025 (PDFs do Dr. Jonas).
- Sala vermelha do adulto · **Sedação procedimentos** (12/2026): ícone próprio com o protocolo de sedoanalgesia do Dr. Jonas (ACEP 2014, ASA 2018); doses nos cards (opção "sed" em fentanil, propofol, etomidato e midazolam_5; "sed"/"cve"/"analg" na cetamina; ad_cetofol, ad_naloxona, ad_flumazenil); `paciente.sedReduzir` reduz a dose inicial 30 a 50%; volume arredondado para baixo em 0,1 mL (`adSedFaixa`, emergencia.js). **Intubação = protocolo de SRI do Dr. Jonas** (12/2026; SCCM 2023): etomidato 0,2–0,3, cetamina 1–2 (pura ou 10 mg/mL), propofol 1–2, midazolam 0,1–0,3 (indutor alternativo), succinilcolina 1–1,5 (frasco em 10 mL = 10 mg/mL), rocurônio 1–1,2 mg/kg; quadro grande em mL; último passo com botão para o ícone **Sedação contínua** (`svaSedContHtml`: bombas em mL/h pelo peso, opção "bic" em fentanil, morfina, propofol, midazolam e cetamina, card novo ad_dexmedetomidina; metas RASS/BPS/CPOT, PADIS 2018).

## Duas regras que o Dr. Jonas pediu para nunca esquecer (12/2026)
- **Tudo do adulto é verde**, sem exceção: Prescrição, condutas e também as páginas abertas dentro da tela inicial (Sala vermelha: `#tela-inicio.tela-adulto`
  no css/padrao.css) e os ícones de cada parte (nada de azul). Tela nova: tirar foto e conferir que não sobrou azul.
- **Voltar do celular = tela anterior**: cada tela dentro de uma página grava um passo no histórico e o popstate redesenha (modelo `svaPasso` em
  adulto/sala-vermelha.js). Testar: abrir parte → voltar → grade → voltar → tela inicial.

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

## Busca da Prescrição do adulto

A busca (`adultoFiltrar`, adulto/adulto.js; refeita a pedido do Dr. Jonas, 12/2026: "não está buscando com assertividade" e
"se eu coloco asma, tem que trazer as medicações indicadas para asma"): procura no nome, nas palavras-chave, na seção do menu (a doença), na categoria e na
**indicação** do card (`detalhes.indicacao` e `ficha.indicacoes`, de cada botão do card unido; contraindicação e atenção ficam de fora); palavra inteira ou começo
de palavra (nada de "asma" achar "plasma"); aceita erro de digitação (só quando nada casa certo) e a mesma raiz (hipertensão ↔ hipertensiva); sinônimos e siglas
do PS em `ADULTO_SINONIMOS` ("pressao alta" = hipertensão, "itu" = cistite/pielonefrite...); ordena por relevância (seção da doença e nome primeiro). Buscando, o menu some e aparece **uma lista com cada remédio uma vez só** (`#ad-buscaLista`; pedido do Dr. Jonas, 12/2026: o salbutamol aparecia 3 vezes, uma por seção), com as seções onde ele está numa linha pequena em cima (`data-onde`), e o card com botões **começa sem nada marcado** (chave `"id@?"`: quadro "—", texto "ATENÇÃO: Escolha uma das opções acima.", Copiar e + Receita travados até o toque); apagar a busca volta ao menu e a próxima busca começa em branco de novo. **O mesmo remédio em cards diferentes** (via ou apresentação: dipirona VO × injetável, cetoprofeno comprimido/LP/EV, adrenalina IM/PCR/bomba...) vira **um card só na busca** (`ADULTO_BUSCA_MESMO`, pedido do Dr. Jonas, 12/2026): 1ª fila = via/apresentação, 2ª fila = os botões do próprio card, tudo sem nada marcado (`adultoBuscaEsc`, à parte das escolhas do menu; opção escolhida na busca = chave `"id@!opção"`); só viram botão os cards que casaram com a busca. Associação (dipirona + orfenadrina) é outro remédio. No menu nada muda. **Remédio novo numa via que já existe em outro card: acrescentar em `ADULTO_BUSCA_MESMO`.** Volta à
ordem do menu quando a busca é apagada. **Sinônimos por seção** (`ADULTO_SINONIMOS_GRUPOS`, cerca de 700 jeitos de falar; pedido do Dr. Jonas, 12/2026: "um médico recém-formado pesquisa a doença, não lembra o remédio"): cada linha = jeitos de falar (leigo, sigla, termo técnico: "vômito/enjoo/náusea", "GECA/caganeira/piriri/diarreia", "ITU/ardência para urinar") → palavras do NOME DA SEÇÃO do menu, que pesam mais; o que foi digitado vale um pouco mais que o sinônimo; a seção cujo nome casa mais inteiro sobe ("Diarreia Aguda" antes de "Diarreia Infecciosa"); `ADULTO_FRASES_FIXAS` impede "depressão respiratória" de casar com depressão. **Seção nova no menu: acrescentar a linha dela em `ADULTO_SINONIMOS_GRUPOS`.** 3º campo opcional da linha = seção que vem primeiro quando empata (ex.: pressão alta → "urgencia hipertensiva": captopril antes do nitroprussiato, pedido do Dr. Jonas).

- **AGENTE DO ADULTO NÃO MEXE NA PEDIATRIA** (regra do Dr. Jonas, 12/2026: "aqui você é o agente do adulto... não é para mexer nada lá"): nenhum arquivo, nenhuma função
  e nenhum comportamento da pediatria muda por causa do adulto, nem em tempo de execução (não trocar função da pediatria, não fechar/abrir janela dela, não
  interceptar botão dela). Ideia da pediatria só quando o Dr. Jonas sugerir, e entra como **cópia própria no adulto** (nunca chamando a peça da pediatria que guarda dado ou estado).
  Os pontos de contato já combinados (index.html, sw.js, o bloco Adulto em js/inicio.js, css/padrao.css) só para ligar coisa do adulto. Precisou de mais: não fazer; dizer a ele o que fica de fora.

## Atalhos do adulto

- **Atalhos do adulto** (`adulto/atalhos.js`, 12/2026; pedido do Dr. Jonas: "a regra do atalho é a mesma da pediatria, porém com conteúdos, prescrições, exame físico, tudo voltado para o adulto. E cor também do adulto"): cópia da janela de Atalhos da pediatria (`js/atalhos.js`: janela por cima do prontuário no computador, painel à direita no tablet, não existe no celular), com os dados do adulto: exame físico ♂/♀ (`ad_exame_masculino`/`ad_exame_feminino`), calculadora (peso, idade, busca) com "+ Receita" na **receita do adulto** (`carrinhoAdulto`, a mesma da Prescrição do adulto; `adultoAtualizarReceita` atualiza a janela), "Meus atalhos" do adulto (Do sistema / Prescrição pronta / Texto meu) salvos **só no aparelho** (`localStorage` `jrmed_atalhos_meus_adulto`, à parte dos da pediatria; na conta precisaria mexer em js/firebase.js, que é da pediatria: perguntar antes). Sem "orientações de alta" (o adulto ainda não tem esses cards). **Verde:** o CSS da janela da pediatria (`ATALHOS_CSS`) passa por `adultoVerde`. **Busca = a da Prescrição do adulto** (`adultoRankear`, adulto/adulto.js, usada pelas duas): cada remédio uma vez, nada marcado (1ª fila = via/apresentação, 2ª fila = botões do card), aviso "N remédios...", sinônimos. Abre pela tela inicial → Adulto → "Atalhos" (`ADULTO_AREAS.atalhos`, item `so: "atalhos"` em `INICIO_ADULTO`, mostrado por `atalhosAdDisponivel()`). **Totalmente separado da pediatria** (regra abaixo): estilo (`ATALHOS_AD_CSS`), cópia (`atalhosAdCopiar`), limpeza da lista (`atalhosAdLimpar`), limites (`ATALHOS_AD_MAX*`) e tablet/celular (`adultoEhTablet`/`adultoEhCelular`) são cópias próprias; nada chama, troca ou fecha a janela de atalhos da pediatria. Painel do tablet = janela do adulto (`#ad-painelAtalhos`, classe `modal-overlay aberto`): o voltar do tablet já fecha esse tipo de janela sem mudar a pediatria. **Topo da janela** (pedido do Dr. Jonas, 12/2026: o "Diminuir" ficava escondido): só "JR MED", logo depois "↺ Novo paciente" e "Diminuir" ao lado, ✕ no fim; sem o nome "Atalhos". **Minimizada = estreita** (pedido dele: cobria muito o prontuário): janela no mínimo que o Chrome aceita para a janela por cima, **240 × 52 por dentro** (`win.resizeTo` somando a borda; menor que isso o Chrome não deixa), só a barra verde, sem faixa branca; painel do tablet 150 × 52; só "JR MED ▲" (e ✕ no tablet).

## Exame físico do adulto

- **Exame físico do adulto** (`adulto/medicamentos/exame_fisico.js`, 12/2026): 1ª categoria do menu (`ad-cat-exame-fisico`, "Avaliação Geral": `ad_exame_masculino` e `ad_exame_feminino`), texto = modelo do próprio Dr. Jonas (foto enviada), sem a parte de ouvidos (pedido dele). Abre também pela tela inicial → Adulto → "Exame físico e orientações" (`ADULTO_AREAS.exame`, `d: "exame"` em `INICIO_ADULTO`). Sinônimos "exame/prontuário" em `ADULTO_SINONIMOS_GRUPOS`.
