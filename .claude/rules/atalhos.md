---
paths:
  - "js/atalhos.js"
  - "js/atalhos-busca.js"
---

# Atalhos (janela por cima do prontuário)

Aprovado ou pedido pelo Dr. Jonas. Mudou o combinado: corrigir aqui no mesmo pedido.

## Como funciona (js/atalhos.js)

- Janela por cima do prontuário (Document Picture-in-Picture), no computador com Chrome ou Edge.
- **Tablet** (Android/iPad, `ehTablet()`): não há janela por cima de outro app, então abre num painel à direita dentro do app
  (iframe sem src, `abrirPainelAtalhos`; ✕ fecha). **Celular:** o botão não aparece.
- Exame físico ♂/♀ e orientações de alta (1 clique = copiado), meus atalhos e calculadora com "+ Receita" na **mesma** receita do app
  (`carrinhoPrescricao`; `textoReceitaCompleta`/`viaDaReceita` em js/app.js).
- **Meus atalhos** (Do sistema = card; Texto meu = modelo livre) são salvos na conta: Firestore `atalhos_usuarios/{uid}`
  (`window.JRAtalhos` em js/firebase.js; precisa da regra publicada; sem ela, `localStorage`). Limite: 30 atalhos × 5000 letras.
  Aviso "não coloque dados de pacientes". Os Termos (item 5) e a Privacidade citam os atalhos.
- **Prescrição pronta** (`{tipo:"kit", nome, ids}`, até 15 cards): só copia com peso e idade; texto = `textoReceitaDeItens()` (js/app.js).
- A gravação espera a leitura da conta (`atalhosProntos`/`atalhosGravando`) para não apagar o que acabou de ser salvo.

## Tela "uma busca só" (js/atalhos-busca.js; 01/2027)

Liberada para todos (`ATALHOS_BUSCA_LIBERADA = true`). js/atalhos.js guarda os dados, os limites e a janela antiga, desligada (só para poder voltar).

- **Diminuída, a janela tampa o mínimo possível:** com a faixa do endereço e o X (do navegador, não dá para tirar), fica com 248 × 100. É o piso do
  Chrome ao diminuir uma janela aberta, medido em 01/2027: `resizeTo`/`resizeBy` menores são ignorados. Abrindo outra janela já pequena chega a 90, mas
  ela pula para o canto de baixo da tela a cada vez: não vale. Uma barra com todos os botões foi testada e recusada: ocupava espaço sobre o prontuário e tampava os ícones do
  hospital. Instalar como aplicativo também foi descartado: os outros médicos não saberiam.
- **Aberta (360 × 560):** peso, idade (dias/meses/anos) e busca no alto; exame físico, orientações de alta e meus atalhos no meio; receita fixa
  embaixo. Diminuída: um campo de busca e o número de itens da receita.
- **Copiou, diminui sozinha**, com aviso verde, para o prontuário ficar livre na hora de colar.
- Peso e idade são os mesmos do app (`#pesoInput`/`#idadeInput`), porque a receita é a mesma. "Novo paciente" confirma quando há receita.
- **Cor "azul forte"** (escolhida entre três tons; o cinza-claro sumia no monitor apagado do hospital): alto e botões principais em azul cheio,
  os outros em azul médio com contorno, **nunca botão só cinza-claro sobre branco**. Peso e idade ficam em laranja-claro enquanto faltam.
  Variáveis `--p-at-*` em css/padrao.css (claro e escuro), copiadas para a janela por `ATB_CORES`: cor nova usada no `ATB_CSS` entra nessa lista.
- **Tab:** peso → idade → busca, sem parar em dias/meses/anos; Shift+Tab na busca volta para a idade (igual à Prescrição). Enter faz o mesmo caminho.
- **Movimento ao passar o mouse**, como na página pública: o botão sobe 2px e o ícone mexe (nada de sublinhado). Só com mouse (`hover:hover`).
- **Busca:** segue as "Regras fixas da busca" do CLAUDE.md. `ATB_MESMO` = o mesmo remédio em vários cards aparece uma vez só, com um botão por
  apresentação ou doença já com a dose. `ATB_SINONIMOS` = fala comum → seção do menu.
  **Card novo de remédio que já existe em outra via ou doença: pôr em `ATB_MESMO`. Seção nova no menu: linha em `ATB_SINONIMOS`.**
  (conferir-padroes confere: geral-atalhos.)
- `win.resizeTo` só funciona logo depois de clique ou tecla. O navegador lembra o tamanho em que a janela foi fechada (fechou diminuída,
  reabre diminuída). Relógio (`setTimeout`/`clearTimeout`) da janela: usar sempre o da própria janela.
