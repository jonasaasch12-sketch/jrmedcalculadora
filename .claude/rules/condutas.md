---
paths:
  - "condutas/**"
---

# Arquivos da pasta condutas/

Padrão de toda conduta (blocos, passos, escrita, escores, fontes): skill `conduta` (ler antes de mexer no conteúdo).

- **condutas.js + condutas.css:** o motor da área Condutas. Nos arquivos escreve-se "aba Diagnóstico/Emergência/Ambulatório"; na tela o
  app troca sozinho por "bloco 🔎/🚨/🏠" (`textoVisualAntigo`).
- **ventilacao.js** (`destaque: true` = 1ª da lista; botão na RSI): tela de ventilador no estilo de um monitor de UTI, **sem marca**. Standby
  (neonato/pediátrico, peso, idade, motivo, modo ★) → curvas animadas (pulmão simulado de 1 compartimento, só ilustrativo), monitor, alarmes, teclas
  (toca → − + → Confirmar), Modos, Pausa insp./exp.; guia abaixo (por que, metas, gasometria, DOPE). Valores iniciais e alarmes de faixa vêm de `vmConfig()`.
  `ferramentaTopo` = ferramenta sempre visível, fora das seções. Fontes: PALICC-2, PEMVECC, Consenso SBP/AMIB, MS 2014 (RN), PALS (FR por idade).
  O Ti da criança (fora asma e bronquiolite) está **sem fonte**.
- **exantematicas.js:** guia de identificação clicável + varicela; fotos em `FOTOS_EXANTEMA` (img/exantemas/; DermNet com `fonte: "dermnet"`).
  **pele_bacteriana.js** acrescenta as de img/pele/ no mesmo `FOTOS_EXANTEMA` (chaves `pele_*`). Regra de licença das fotos: skill `conduta`.
- **reanimacao_neonatal.js** (≥ 34 semanas): Diretrizes PRN-SBP 2026; avaliação ao nascer clicável, SpO₂ alvo e 9 passos (destino, estímulo/cordão, passos iniciais,
  FC, VPP, cânula com tabela de tamanho/marca, massagem 3:1, adrenalina, volume). Cards `adrenalina_rn_iv`, `adrenalina_rn_tot` e `sf_expansao_rn` (medicamentos/pals.js).
- **mordeduras.js** (raiva e tétano): Guia de Vigilância em Saúde 2024 (MS). Fluxogramas clicáveis `raiva_pep` (animal + acidente + profilaxia anterior +
  imunodeprimido) e `tetano_ferimento` (Quadro 4), também em Calculadoras. Cards `vacina_raiva`, `vacina_raiva_reexposicao` (dias 0 e 3), `sar_raiva` (40 UI/kg),
  `ighar_raiva` (20 UI/kg), `sat_tetano` (5.000 UI), `ighat_tetano` (250 UI), em Especialidades.
- **intoxicacoes.js:** Guia Prático SBP Toxicologia nº 1 (2018). Bloco inicial (carvão, observação, internação clicável) + um bloco por medicamento
  (paracetamol, ibuprofeno, nafazolina/efedrina, anti-histamínicos, hioscina, anticonvulsivantes, salbutamol). Nomograma de Rumack-Matthew clicável
  (`ferramentaNomogramaParacetamol`, também em Calculadoras). Cards `nac_ev` e `nac_vo` (Toxicologia; na Sala vermelha, junto com o carvão).
  **Só no teste:** `INTOXICACOES_LIBERADA = false` (medicamentos/menu.js).
