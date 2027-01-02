---
paths:
  - "medicamentos/**"
---

# Arquivos especiais da pasta medicamentos/

Card de remédio: skill `remedio` (ler antes de mexer em qualquer dose).

- **registro.js:** `registrarMedicamentos()`; cria `farmaciaJR`, `detalhesMedicacoes` e `fichasPadrao`.
- **menu.js:** categoria → seções → ids, na ordem em que aparecem. Traz também as travas de liberação das condutas.
- **grupos.js** (`GRUPOS_CARDS`): na Prescrição, um card só por remédio (ceftriaxona, cefalexina, amoxicilina, amoxicilina + clavulanato), com botões de via e
  de doença. Começa em branco; via com uma opção só já marca o card (ex.: ondansetrona EV/IM). Até 5 doenças = botões; mais = lista; ordem alfabética.
  `variantes` = 2ª fila "Frasco / via". A receita é a do card da doença escolhida + linha "DOSE: X MG/KG/DOSE". Os cards por doença continuam em
  `farmaciaJR` (as condutas usam).
- **fontes.js** (`FONTES_CARDS`): fonte da dose de cada card, no quadro "📚 Dose preconizada" (não entra na receita). Ordem: `FONTES_CARDS` →
  `ficha.fonteRevisao` → sigla do `info`. Sem fonte: "⚠️ Fonte ainda não registrada" (só no teste; no oficial, só a dose). Não inventar fonte.
- **sinais-vitais.js:** quadro só para conferir (`referencia: true`: sem Copiar, + Receita nem ficha), com FC e FR normais pela idade. FR: SBP DC Terapia
  Intensiva 2017; FC: tabela enviada pelo Dr. Jonas. Categoria separada de Exames, logo depois de Exame Físico, a pedido dele.
- **exames.js:** hemograma normal pela idade (`referencia: true`). Fonte: PNCQ (Wintrobe e Fleury); plaquetas de 2 a 13 anos pela 2ª tabela do PNCQ.
  Bateu a idade de virada, já entra na faixa seguinte.
