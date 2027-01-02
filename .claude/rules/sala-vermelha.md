---
paths:
  - "js/sala-vermelha.js"
---

# Sala vermelha da pediatria (js/sala-vermelha.js)

- **Nenhuma dose é escrita aqui.** `SV_BLOCOS` lista ids de cards e chama o `calc()` deles. Única conta própria: a energia do
  desfibrilador e da cardioversão (`svEnergia`, PALS/AHA 2020): 1º choque 2 J/kg, 2º 4 J/kg, 3º em diante ≥ 4 J/kg até 10 J/kg ou 200 J,
  com o que fazer depois de cada choque (adrenalina após o 2º, amiodarona ou lidocaína após o 3º).
- Abre numa **grade de partes**, um botão por bloco (`id` + `t`); tocar abre só aquela parte. "‹ Todas as partes" e o voltar do celular voltam à
  grade. Mesmas peças da Sala vermelha do adulto (`sva-*` em css/padrao.css).
- **Sequência rápida de intubação em passos** (bloco com `passos`): posicionar → pré-oxigenar → material → pré-medicação → analgesia → sedação →
  bloqueio neuromuscular. Indicação e contraindicação de cada droga em `SV_INDICACAO`, da tabela de SRI do Dr. Jonas.
- Outras partes: PCR e arritmias; "Arritmias com pulso" (fluxogramas do PALS, instável × estável, bloco com `fluxo: true` → `svFluxoArritmias`);
  choque; anafilaxia; crise convulsiva; hipoglicemia e antídotos.
- **"Como fazer" sempre visível** em cada item, sem clicar (pedido do Dr. Jonas): `SV_PREPARO`, com a diluição tirada do texto do card.
- Idade em dias/meses/anos (`svIdadeAnos`, igual à Prescrição). Uma coluna, até 1200px, centralizada no computador. Nome do remédio grande e a
  dose logo abaixo, numa etiqueta na cor do bloco (escolha do Dr. Jonas).
