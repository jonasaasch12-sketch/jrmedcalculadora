// =====================================================
// ADULTO · METABÓLICAS E ELETRÓLITOS (glicemia, potássio, cálcio, magnésio, bicarbonato)
// Grupo B do Guia da UPA 2026 (12/2026). Diluição de potássio pela concentração máxima da bula.
// =====================================================
const AD_MT_EV = "VIA ENDOVENOSA\n\n";

registrarMedicamentosAdulto({
    "ad_insulina_regular": {
        cat: "ad-cat-metabolico", nome: "Insulina Regular (Humana)", apres: "Frasco 100 UI/mL",
        kw: "insulina regular novolin r humulin r hiperglicemia diabetes descompensado escala hipercalemia",
        opcoes: [{ id: "escala", rotulo: "Escala SC" }, { id: "8", rotulo: "8 UI SC agora" }, { id: "hiperk", rotulo: "Hipercalemia" }],
        calc: (pac, op) => {
            if (op === "8") return { v: "8 UI SC", r: `VIA SUBCUTÂNEA\n\n1) INSULINA REGULAR 100 UI/ML: 8 UI, VIA SUBCUTÂNEA, AGORA (GLICEMIA > 250 MG/DL). GLICEMIA CAPILAR EM 1 A 2 HORAS.` };
            if (op === "hiperk") return { v: "10 UI EV + SG 10%", r: `${AD_MT_EV}1) INSULINA REGULAR 100 UI/ML: 10 UI, EV, AGORA.\n2) SORO GLICOSADO 10% 500 ML, EV, LOGO EM SEGUIDA (SE GLICEMIA < 250 MG/DL).\nGLICEMIA CAPILAR DE 1/1 HORA NAS PRÓXIMAS 4 A 6 HORAS.` };
            return { v: "Conforme glicemia", r: `VIA SUBCUTÂNEA\n\n1) INSULINA REGULAR 100 UI/ML, VIA SUBCUTÂNEA, CONFORME GLICEMIA CAPILAR DE 6/6 HORAS:\n- ATÉ 180 MG/DL: 0 UI\n- 181 A 200: 2 UI\n- 201 A 250: 4 UI\n- 251 A 300: 6 UI\n- 301 A 350: 8 UI\n- ACIMA DE 350: 10 UI E AVISAR O MÉDICO.\n2) SE GLICEMIA < 70 MG/DL: GLICOSE 50% 40 ML EV E AVISAR O MÉDICO.` };
        },
        detalhes: { indicacao: "Hiperglicemia no diabético (escala ou dose única de 8 UI) e hipercalemia (10 UI EV com glicose).", dose: "Escala e doses do Guia da UPA. Bula: dose individual (0,3 a 1 UI/kg/dia no tratamento); pode ser usada EV por profissional de saúde.", atencao: "Glicemia ≥ 500 ou HI: hidratar antes (SF 0,9%) e pensar em cetoacidose ou estado hiperosmolar. Hipercalemia: a insulina baixa o potássio em 15 a 30 minutos; sempre junto com glicose." },
        ficha: {
            apresentacoes: "Solução injetável 100 UI/mL, frasco de 10 mL; refis e canetas.",
            indicacoes: "Diabetes mellitus.",
            dose: "Individual. Tipo 1: 0,5 a 1 UI/kg/dia; tipo 2: começa mais baixo, 0,3 a 0,6 UI/kg/dia.",
            via: "Subcutânea; intravenosa em situações especiais, por profissional de saúde.",
            contraindicacoes: "Hipoglicemia; alergia à insulina humana.",
            efeitosAdversos: "Hipoglicemia, hipocalemia, lipodistrofia no local.",
            interacoes: "Betabloqueadores (mascaram a hipoglicemia); corticoides e diuréticos tiazídicos (aumentam a glicemia).",
            fonteRevisao: AD_UPA_FONTE("Novolin R (insulina regular)", "59 e 74")
        }
    },
    "ad_glicose_50": {
        cat: "ad-cat-metabolico", nome: "Glicose 50%", apres: "Ampola 10 mL (5 g)",
        kw: "glicose 50 glicose hipertonica hipoglicemia",
        calc: () => ({ v: "4 amp EV", r: `${AD_MT_EV}1) GLICOSE 50%: 4 AMPOLAS (40 ML = 20 G), EV EM BOLUS, AGORA. GLICEMIA CAPILAR EM 15 MINUTOS; REPETIR SE < 70 MG/DL.` }),
        detalhes: { indicacao: "Hipoglicemia moderada a grave (confuso, inconsciente ou sem via oral segura).", dose: "4 ampolas (20 g) EV em bolus (Guia da UPA). Bula: dose individual, só via intravenosa.", atencao: "Em etilista ou desnutrido, fazer tiamina junto. Solução hipertônica irrita a veia: usar veia calibrosa. Depois de acordar, oferecer alimento." },
        ficha: {
            apresentacoes: "Solução injetável 50% (500 mg/mL), ampola de 10 mL (5 g).",
            indicacoes: "Hipoglicemia; fonte de calorias.",
            dose: "Individual, conforme a glicemia.",
            via: "Só intravenosa.",
            contraindicacoes: "Hiperglicemia; hemorragia intracraniana ou intraespinhal; delirium tremens com desidratação; má absorção de glicose-galactose.",
            efeitosAdversos: "Flebite, hiperglicemia, hipocalemia.",
            fonteRevisao: AD_UPA_FONTE("Glicose (solução injetável)", "59 e 61")
        }
    },
    "ad_glucagon": {
        cat: "ad-cat-metabolico", nome: "Glucagon 1 mg", apres: "Frasco 1 mg (pó) + seringa com diluente",
        kw: "glucagon glucagen hipoglicemia sem acesso venoso intramuscular",
        calc: () => ({ v: "1 mg IM", r: `VIA INTRAMUSCULAR\n\n1) GLUCAGON 1 MG: RECONSTITUIR COM 1 ML DE ÁGUA PARA INJETÁVEIS (SERINGA QUE VEM NA CAIXA) E APLICAR 1 MG, VIA INTRAMUSCULAR, AGORA. SE NÃO MELHORAR EM 10 MINUTOS, FAZER GLICOSE EV. AO ACORDAR, DAR CARBOIDRATO VIA ORAL.` }),
        detalhes: { indicacao: "Hipoglicemia grave sem acesso venoso.", dose: "1 mg IM ou SC (bula e Whitebook). O Guia da UPA cita 1 a 2 mL; a bula e o Whitebook usam 1 mg, ficou 1 mg.", atencao: "Pouco efeito em jejum longo, etilista ou desnutrido (sem glicogênio). Se não responder em 10 minutos: glicose EV. Contraindicado no feocromocitoma." },
        ficha: {
            apresentacoes: "Pó liófilo 1 mg + seringa com diluente.",
            indicacoes: "Hipoglicemia grave.",
            dose: "Adulto: 1 mg.",
            via: "Intramuscular ou subcutânea. Reconstituir o pó com 1 mL de água para injetáveis.",
            contraindicacoes: "Alergia; feocromocitoma.",
            gestacao: "Categoria A: seguro na gestação. Amamentação: liberado (risco muito baixo).",
            idosos: "Sem restrições.",
            efeitosAdversos: "Náusea, vômito, taquicardia. Monitorar PA e FC em cardiopata.",
            interacoes: "Betabloqueadores; varfarina (aumenta o efeito).",
            fonteRevisao: `${AD_UPA_FONTE("Glucagon", "61")} Dose e reconstituição conferidas no Whitebook, telas enviadas pelo Dr. Jonas em 12/2026.`
        }
    },
    "ad_kcl_ev": {
        cat: "ad-cat-metabolico", nome: "Cloreto de Potássio 19,1% EV", apres: "Ampola 10 mL (2,56 mEq/mL = 25,6 mEq)",
        kw: "cloreto de potassio kcl 19,1 hipocalemia hipopotassemia reposicao venosa cetoacidose",
        opcoes: [
            { id: "perif", rotulo: "Acesso periférico" },
            { id: "central", rotulo: "Acesso central" },
            { id: "cad", rotulo: "Cetoacidose (K 3,3 a 5,2)" }
        ],
        calc: (pac, op) => {
            if (op === "central") return { v: "20 mL em 100 mL", r: `${AD_MT_EV}1) CLORETO DE POTÁSSIO 19,1%: 20 ML (51,2 MEQ) + 100 ML DE SF 0,9%, EV EM BOMBA DE INFUSÃO EM 4 HORAS (30 ML/H; 12,5 MEQ/H), POR ACESSO VENOSO CENTRAL. NUNCA EM BOLUS.\nMONITOR CARDÍACO CONTÍNUO. DOSAR POTÁSSIO AO FINAL.` };
            if (op === "cad") return { v: "10 mL por litro", r: `${AD_MT_EV}1) CLORETO DE POTÁSSIO 19,1%: 10 ML (25,6 MEQ) EM CADA 1.000 ML DO SORO DE HIDRATAÇÃO (SF 0,9%), NA VELOCIDADE DA HIDRATAÇÃO. NUNCA EM BOLUS.\nMANTER POTÁSSIO ENTRE 4 E 5 MEQ/L. SE K < 3,3: PARAR A INSULINA E REPOR POTÁSSIO ANTES.` };
            return { v: "10 mL em 500 mL", r: `${AD_MT_EV}1) CLORETO DE POTÁSSIO 19,1%: 10 ML (25,6 MEQ) + 490 ML DE SF 0,9% (50 MEQ/L), EV EM BOMBA DE INFUSÃO EM 2 HORAS (250 ML/H; 12,5 MEQ/H). NUNCA EM BOLUS.\nMONITOR CARDÍACO. DOSAR POTÁSSIO AO FINAL E REPETIR SE NECESSÁRIO.` };
        },
        detalhes: {
            indicacao: "Escolha no card: hipocalemia grave (K < 3) ou com sintomas, por acesso periférico ou central; leve a moderada (K 3 a 3,4) quando não der para usar via oral; prevenção de hipocalemia na cetoacidose diabética (K 3,3 a 5,2).",
            dose: "Hipocalemia: 20 a 60 mEq no total, no máximo 10 a 20 mEq/h. Periférico: 10 mL de KCl 19,1% em 490 mL de SF em 2 horas (50 mEq/L; 12,5 mEq/h). Central: 20 mL de KCl 19,1% em 100 mL de SF em 4 horas (12,5 mEq/h). Cetoacidose: 20 a 30 mEq em cada litro de hidratação; se K < 3,3, parar a insulina e repor 20 a 60 mEq até K ≥ 3,3 (Whitebook).",
            atencao: "Nunca EV direto (pode matar na hora). Acima de 10 mEq/h: preferir acesso central e ECG contínuo. Na hipocalemia, não diluir em SG 5%. Oligúria: risco de hipercalemia, usar doses baixas e dosar o potássio com frequência. Corrigir magnésio junto."
        },
        ficha: {
            apresentacoes: "Solução injetável: 10% (1 ampola de 10 mL = 13,4 mEq), 15% (20,1 mEq) e 19,1% (25,6 mEq).",
            indicacoes: "Hipocalemia moderada a grave; hipocalemia leve sem poder usar via oral; prevenção de hipocalemia na cetoacidose diabética.",
            dose: "20 a 60 mEq por reposição, depois repetir o exame. Cetoacidose: 20 a 30 mEq por litro de hidratação.",
            doseMaxima: "Velocidade de 10 a 20 mEq/h, nunca mais que isso. Concentração ideal de 30 a 40 mEq/L, máximo desejável de 80 mEq/L em veia periférica; mais concentrado só em acesso central com restrição de volume.",
            via: "Só intravenosa, diluída e em bomba. Não fazer IM.",
            diluicao: "SF 0,9%, SG 5% ou Ringer lactato (na hipocalemia, evitar SG 5%). Exemplos com 10%: 10 mL em 490 mL de SF em 1 hora (periférico); 20 mL em 100 mL de SF em 2 horas (central).",
            infusao: "Periférico: 10 mL de 19,1% em 500 mL a 250 mL/h (2 horas). Central: 20 mL de 19,1% em 120 mL a 30 mL/h (4 horas).",
            ajusteRenal: "Risco de hipercalemia na oligúria: tolerar hipocalemia leve ou repor por via oral; na grave, doses baixas e potássio dosado com frequência.",
            contraindicacoes: "Hipercalemia; insuficiência renal grave; insuficiência adrenal aguda; acidose metabólica descompensada.",
            efeitosAdversos: "Flebite e dor no local, hipercalemia, arritmia (infusão rápida).",
            interacoes: "IECA, BRA, diuréticos poupadores de potássio, AINEs, betabloqueadores, ciclosporina, tacrolimo e suplementos de potássio (hipercalemia); tiazídicos, corticoides e laxativos (perda de potássio).",
            fonteRevisao: `${AD_UPA_FONTE("Cloreto de Potássio 19,1% (Farmarin)", "73")} Diluições, velocidades e doses por situação: Whitebook, telas enviadas pelo Dr. Jonas em 12/2026.`
        }
    },
    "ad_slow_k": {
        cat: "ad-cat-metabolico", nome: "Cloreto de Potássio 600 mg (Slow-K)", apres: "Comprimido 600 mg (8 mEq)",
        kw: "slow k cloreto de potassio comprimido hipocalemia leve reposicao oral",
        calc: () => ({ v: "2 cp 8/8h", r: `USO ORAL\n\n1) CLORETO DE POTÁSSIO 600 MG (SLOW-K): 2 COMPRIMIDOS, VIA ORAL, DE 8/8 HORAS, DURANTE OU APÓS AS REFEIÇÕES, SENTADO E COM ÁGUA. NÃO PARTIR NEM MASTIGAR. DOSAR POTÁSSIO EM 3 A 5 DIAS.` }),
        detalhes: { indicacao: "Hipocalemia leve (K > 3,0) com via oral.", dose: "16 mEq 3 vezes ao dia (Guia da UPA: 10 a 20 mEq 2 a 4 vezes; bula: 5 a 12 comprimidos por dia para corrigir).", atencao: "Contraindicado na hipercalemia, doença renal grave, desidratação e obstrução digestiva. Irritação gástrica." },
        ficha: {
            apresentacoes: "Comprimido de liberação prolongada 600 mg (8 mEq de potássio).",
            indicacoes: "Prevenção e tratamento da deficiência de potássio.",
            dose: "Prevenção: 2 a 3 comprimidos por dia. Correção: 5 a 12 comprimidos por dia.",
            via: "Oral, inteiro, durante ou após as refeições.",
            contraindicacoes: "Hipercalemia; doença renal grave; doença de Addison; desidratação; queimaduras graves; obstrução ou úlcera digestiva; diarreia grave.",
            efeitosAdversos: "Náusea, dor abdominal, diarreia, úlcera esofágica ou intestinal (raro).",
            interacoes: "IECA, BRA, espironolactona, amilorida (hipercalemia); anticolinérgicos (trânsito lento).",
            fonteRevisao: AD_UPA_FONTE("Slow-K (cloreto de potássio)", "73")
        }
    },
    "ad_gluconato_calcio": {
        cat: "ad-cat-metabolico", nome: "Gluconato de Cálcio 10%", apres: "Ampola 10 mL (1 g)",
        kw: "gluconato de calcio gliconato hipocalcemia hipercalemia tetania",
        opcoes: [{ id: "hipoca", rotulo: "Hipocalcemia" }, { id: "hiperk", rotulo: "Hipercalemia" }, { id: "manut", rotulo: "Manutenção BIC" }],
        calc: (pac, op) => {
            if (op === "manut") return { v: "50 mL/h", r: `${AD_MT_EV}1) GLUCONATO DE CÁLCIO 10%: 11 AMPOLAS (110 ML = 11 G) + 1.000 ML DE SF 0,9%, EM BOMBA DE INFUSÃO A 50 ML/H. DOSAR CÁLCIO A CADA 4 A 6 HORAS.` };
            if (op === "hiperk") return { v: "1 amp em 10 min", r: `${AD_MT_EV}1) GLUCONATO DE CÁLCIO 10%: 1 AMPOLA (10 ML = 1 G) + 100 ML DE SF 0,9%, EV EM 10 MINUTOS, COM MONITOR. REPETIR EM 5 A 10 MINUTOS SE O ECG CONTINUAR ALTERADO.` };
            return { v: "1 a 2 amp em 20 min", r: `${AD_MT_EV}1) GLUCONATO DE CÁLCIO 10%: 1 A 2 AMPOLAS (10 A 20 ML = 1 A 2 G) + 100 ML DE SF 0,9%, EV EM 20 MINUTOS. REPETIR SE NECESSÁRIO.` };
        },
        detalhes: { indicacao: "Hipocalcemia sintomática; hipercalemia com ECG alterado (protege o coração, não baixa o potássio).", dose: "1 a 2 g em 20 minutos; manutenção 11 g em 1 litro a 50 mL/h (Guia da UPA). Bula americana: 1 a 2 g por dose, no máximo 200 mg/min; infusão 5,4 a 21,5 mg/kg/h.", atencao: "Não misturar com bicarbonato ou fosfato. Cuidado com digoxina (arritmia). Extravasamento lesa a pele. Não fazer IM." },
        ficha: {
            apresentacoes: "Solução injetável 10% (100 mg/mL; cerca de 0,46 mEq/mL de cálcio), ampola de 10 mL.",
            indicacoes: "Hipocalcemia aguda.",
            dose: "Bolus de 1 a 2 g, podendo repetir a cada 6 horas; infusão contínua de 5,4 a 21,5 mg/kg/h (bula americana).",
            doseMaxima: "Velocidade máxima de 200 mg/min.",
            via: "Só intravenosa (IM e SC contraindicadas).",
            diluicao: "SF 0,9% ou SG 5%: 10 a 50 mg/mL no bolus; 5,8 a 10 mg/mL na infusão contínua.",
            contraindicacoes: "Hipercalcemia; cálculo renal; fibrilação ventricular; insuficiência renal; uso de digitálicos (bula brasileira); alergia.",
            efeitosAdversos: "Bradicardia, hipotensão e arritmia se rápido; calor; necrose no extravasamento.",
            interacoes: "Digoxina (arritmia); ceftriaxona (precipita no mesmo acesso); bicarbonato e fosfato (precipitam).",
            fonteRevisao: `${AD_UPA_FONTE("Gliconato de Cálcio (Blau)", "73 e 74")} Dose e velocidade conferidas na bula americana (DailyMed, Calcium Gluconate, Fresenius Kabi).`
        }
    },
    "ad_magnesio_reposicao": {
        cat: "ad-cat-metabolico", nome: "Sulfato de Magnésio (Reposição)", apres: "Ampola 50% (10 mL = 5 g) ou 10% (10 mL = 1 g)",
        kw: "sulfato de magnesio hipomagnesemia reposicao magnesio",
        opcoes: [{ id: "grave", rotulo: "Grave (< 1,0)" }, { id: "leve", rotulo: "Leve (1,6 a 1,9)" }],
        calc: (pac, op) => op === "leve"
            ? { v: "2 g em 1 h", r: `${AD_MT_EV}1) SULFATO DE MAGNÉSIO 10%: 20 ML (2 G) + 100 ML DE SF 0,9%, EV EM 1 HORA.` }
            : { v: "5 g em 3 h", r: `${AD_MT_EV}1) SULFATO DE MAGNÉSIO 50%: 10 ML (5 G) + 1.000 ML DE SF 0,9%, EV EM 3 HORAS. DOSAR MAGNÉSIO DEPOIS.` },
        detalhes: { indicacao: "Hipomagnesemia (e na hipocalemia que não corrige).", dose: "Grave: 5 g em 1 litro em 3 horas (bula). Leve: 1 a 2 g em 1 a 2 horas (Guia da UPA). O guia usa 4 a 8 g em 12 a 24 horas no grave.", atencao: "Contraindicado na insuficiência renal e cardíaca graves e na insuficiência respiratória grave. Sinais de excesso: perda do reflexo patelar, sonolência, depressão respiratória (antídoto: gluconato de cálcio)." },
        ficha: {
            apresentacoes: "Solução injetável 10%, 20% e 50%, ampolas de 10 mL.",
            indicacoes: "Hipomagnesemia; anticonvulsivante (eclâmpsia); nutrição parenteral.",
            dose: "Deficiência grave: 5 g em 1 litro de SG 5% ou SF 0,9% em 3 horas; leve: 1 g IM a cada 6 horas.",
            doseMaxima: "40 g por dia.",
            via: "Intravenosa diluída ou intramuscular.",
            contraindicacoes: "Comprometimento cardíaco e renal; hipermagnesemia; insuficiência respiratória grave.",
            efeitosAdversos: "Rubor, calor, hipotensão, hiporreflexia, depressão respiratória (dose alta).",
            interacoes: "Bloqueadores neuromusculares (potencializa); bloqueadores de cálcio.",
            fonteRevisao: AD_UPA_FONTE("Sulfato de Magnésio", "73")
        }
    },
    "ad_bicarbonato_ev": {
        cat: "ad-cat-metabolico", nome: "Bicarbonato de Sódio 8,4%", apres: "Ampola 10 mL (1 mEq/mL)",
        kw: "bicarbonato de sodio 8,4 acidose metabolica hipercalemia",
        calc: pac => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("o bicarbonato");
            const meq = Math.round(p);
            return { v: `${meq} mEq EV`, r: `${AD_MT_EV}1) BICARBONATO DE SÓDIO 8,4% (1 MEQ/ML): ${meq} ML (${meq} MEQ = 1 MEQ/KG), EV LENTO, EM ACESSO SEPARADO DO CÁLCIO.` };
        },
        detalhes: { indicacao: "Hipercalemia com acidose metabólica grave.", dose: "1 mEq/kg EV (Guia da UPA e bula).", atencao: "Não misturar com cálcio (precipita). Hipernatremia, sobrecarga de volume, hipocalemia. Contraindicado na alcalose e na hipocalemia." },
        ficha: {
            apresentacoes: "Solução injetável 8,4% (1 mEq/mL), ampolas de 10 mL e frascos de 250 mL.",
            indicacoes: "Acidose metabólica grave, parada cardíaca prolongada, hipercalemia com acidose.",
            dose: "1 mEq/kg EV, repetir conforme a gasometria.",
            via: "Intravenosa lenta.",
            contraindicacoes: "Edema; alcalose; perda de cloreto por vômito ou sonda; hipocalemia; gestação (categoria C).",
            efeitosAdversos: "Hipernatremia, alcalose, hipocalemia, sobrecarga de volume, necrose no extravasamento.",
            interacoes: "Cálcio e catecolaminas (incompatíveis no mesmo acesso).",
            fonteRevisao: AD_UPA_FONTE("Bicarbonato de Sódio", "74")
        }
    }
});
