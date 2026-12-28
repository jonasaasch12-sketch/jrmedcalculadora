// =====================================================
// ADULTO · RESPIRATÓRIO — cat: "ad-cat-respiratorio" (12/2026, pedido do Dr. Jonas: "pegar todo o material de dose" do manual do PS).
// Doses e durações: Manual de Prescrição Pronto Socorro (Medroute, p. 10 a 27), enviado pelo Dr. Jonas. Ficha: bula via Consulta Remédios.
// Quando o manual passa do limite da bula, fica a bula e o caso vai para o Dr. Jonas decidir (fenoterol, oximetazolina, anti-histamínico de 12/12 h).
// =====================================================
const AD_RSP_CR = "via Consulta Remédios, consultada em 12/2026";
const AD_RSP_PS = "Manual de Prescrição Pronto Socorro (Medroute, p. 10 a 27), enviado pelo Dr. Jonas em 12/2026";
const AD_RSP_UO = "USO ORAL\n\n";
const AD_RSP_INAL = "USO INALATÓRIO\n\n";
const AD_RSP_NASAL = "USO NASAL\n\n";
const AD_RSP_NEB = "NEBULIZAÇÃO\n\n";
const AD_RSP_FONTE = (bula) => `Dose e duração: ${AD_RSP_PS}. Ficha: bula ${bula}, ${AD_RSP_CR}.`;

/* Fichas repetidas por mais de um card (mesmo remédio, duração diferente por doença) */
const AD_FICHA_AMOXCLAV = {
    apresentacoes: "Comprimido revestido 875 mg + 125 mg (Clavulin BD).",
    indicacoes: "Infecções por bactérias sensíveis: vias aéreas (faringite, sinusite, pneumonia, exacerbação da DPOC), otite, pele, urina.",
    dose: "1 comprimido de 12/12 horas, no início da refeição. Não passar de 14 dias sem reavaliar.",
    via: "Oral; engolir inteiro (pode partir ao meio).",
    intervalo: "12/12 horas.",
    contraindicacoes: "Alergia a betalactâmicos (penicilinas, cefalosporinas); icterícia ou lesão hepática prévia com amoxicilina-clavulanato.",
    gestacao: "Evitar, sobretudo no 1º trimestre, salvo necessidade. Pode ser usado na amamentação.",
    ajusteRenal: "TFG ≥ 30 mL/min: sem ajuste. TFG < 30 mL/min: o comprimido de 875 mg não é recomendado.",
    ajusteHepatico: "Cautela; monitorar a função hepática.",
    efeitosAdversos: "Diarreia (muito comum), candidíase, náusea, vômito; raros: anafilaxia, colite pseudomembranosa, hepatotoxicidade, reações cutâneas graves.",
    interacoes: "Probenecida, alopurinol (rash), anticoncepcional oral, varfarina/acenocumarol (INR), metotrexato, micofenolato."
};
const AD_FICHA_LEVO = {
    apresentacoes: "Comprimido 750 mg; bolsa injetável 5 mg/mL.",
    indicacoes: "Sinusite bacteriana aguda, pneumonia adquirida na comunidade, exacerbação de bronquite crônica, ITU complicada, pielonefrite.",
    dose: "Bula (oral): 750 mg 1 vez ao dia por 5 dias. O manual do PS usa 7 dias na pneumonia e na DPOC e 10 dias na sinusite.",
    via: "Oral.",
    intervalo: "24/24 horas.",
    contraindicacoes: "Alergia a quinolonas; epilepsia; tendinite prévia com quinolona; menores de 18 anos; gestação e amamentação (comprimido).",
    idosos: "Mais risco de tendinite e de QT longo.",
    ajusteRenal: "ClCr 20 a 49: 750 mg a cada 48 h. ClCr 10 a 19 ou diálise: 750 mg e depois 500 mg a cada 48 h.",
    ajusteHepatico: "Sem ajuste.",
    efeitosAdversos: "Prolongamento do QT, tendinite e ruptura de tendão (mais com corticoide e em idosos), colite por C. difficile, neuropatia, alteração da glicemia, convulsão, fotossensibilidade.",
    interacoes: "Ferro, antiácidos com Mg/Al e sucralfato (separar 2 h); AINEs e teofilina (convulsão); varfarina (INR); outros que prolongam o QT; antidiabéticos."
};
const AD_FICHA_AZITRO = {
    apresentacoes: "Comprimido revestido 500 mg.",
    indicacoes: "Pneumonia, bronquite e exacerbação da bronquite crônica, sinusite, faringite.",
    dose: "Bula: 500 mg 1 vez ao dia por 3 dias. O manual do PS usa 5 dias na DPOC e 7 dias na pneumonia (junto com a cefuroxima).",
    via: "Oral.",
    intervalo: "24/24 horas.",
    contraindicacoes: "Alergia a azitromicina, eritromicina ou outros macrolídeos.",
    gestacao: "Só em clara necessidade. Passa para o leite.",
    idosos: "Mesma dose; mais suscetíveis a torsades.",
    ajusteRenal: "Sem ajuste com TFG 10 a 80; cautela abaixo de 10.",
    ajusteHepatico: "Cautela em disfunção importante.",
    efeitosAdversos: "QT longo e torsades (raros), colite por C. difficile, hepatite, perda auditiva, piora da miastenia.",
    interacoes: "Antiácidos (não tomar junto); digoxina, colchicina, varfarina, ciclosporina, estatinas; ergotamínicos (não associar); outros que prolongam o QT."
};
const AD_FICHA_PREDNISOLONA40 = {
    apresentacoes: "Comprimido 5, 10, 20 e 40 mg (Predsim).",
    indicacoes: "Doenças alérgicas, respiratórias e outras que respondem a corticoide.",
    dose: "Bula: 5 a 60 mg por dia. Manual do PS: 40 mg 1 vez ao dia, de manhã (asma e DPOC 5 dias; faringite 4 dias).",
    doseMaxima: "80 mg por dia.",
    via: "Oral, de manhã.",
    contraindicacoes: "Alergia a corticoides; infecção não controlada; micose sistêmica.",
    gestacao: "Só com orientação médica.",
    idosos: "Cautela: mais efeitos adversos.",
    ajusteHepatico: "Pode ser preciso reduzir; na cirrose o efeito é maior.",
    efeitosAdversos: "Hiperglicemia, aumento do apetite, dispepsia, insônia, nervosismo, retenção de sódio, hipertensão.",
    interacoes: "AINEs e álcool (úlcera); antidiabéticos; diuréticos que perdem potássio; fenitoína, fenobarbital, carbamazepina e rifampicina (menos efeito). Contém lactose."
};

registrarMedicamentosAdulto({
    // ---------- Asma e DPOC: crise (hospitalar) ----------
    "ad_salbutamol_spray_crise": {
        cat: "ad-cat-respiratorio", nome: "Salbutamol Spray 100 mcg (Crise)", apres: "Aerossol 100 mcg/jato (Aerolin)",
        kw: "salbutamol aerolin spray bombinha crise asma dpoc broncoespasmo hospitalar",
        calc: () => ({ v: "4 a 10 jatos", r: `${AD_RSP_INAL}1) SALBUTAMOL SPRAY 100 MCG/JATO: FAZER 4 A 10 JATOS COM ESPAÇADOR, A CADA 20 MINUTOS NA PRIMEIRA HORA.` }),
        detalhes: { indicacao: "Crise de asma e exacerbação da DPOC no PS.", dose: "4 a 10 jatos a cada 20 minutos na 1ª hora (manual do PS).", atencao: "Dose de crise supervisionada, acima da dose de casa da bula (1 a 2 jatos, até 4 vezes ao dia). Tremor, taquicardia, hipocalemia." },
        ficha: {
            apresentacoes: "Aerossol 100 mcg por jato, 200 doses.",
            indicacoes: "Broncoespasmo na asma, bronquite crônica e enfisema.",
            dose: "Bula: 100 a 200 mcg (1 a 2 jatos) na crise, até 4 vezes ao dia. Manual do PS (crise no PS): 4 a 10 jatos a cada 20 minutos na 1ª hora.",
            via: "Inalatória, de preferência com espaçador.",
            contraindicacoes: "Alergia ao salbutamol.",
            gestacao: "Só se o benefício superar o risco.",
            efeitosAdversos: "Tremor, cefaleia, taquicardia; raros: hipocalemia, arritmia.",
            interacoes: "Betabloqueador não seletivo (não usar junto); diuréticos, xantinas e corticoides (monitorar potássio).",
            fonteRevisao: AD_RSP_FONTE("Aerolin spray (GSK)")
        }
    },
    "ad_salbutamol_neb": {
        cat: "ad-cat-respiratorio", nome: "Salbutamol Nebulização 5 mg/mL", apres: "Solução para nebulização 5 mg/mL (Aerolin)",
        kw: "salbutamol aerolin nebulizacao inalacao gotas crise asma dpoc hospitalar",
        calc: () => ({ v: "10 a 20 gts", r: `${AD_RSP_NEB}1) SALBUTAMOL 5 MG/ML: 10 A 20 GOTAS + 4 ML DE SF 0,9%, NEBULIZAR A CADA 20 MINUTOS NA PRIMEIRA HORA.` }),
        detalhes: { indicacao: "Crise de asma e exacerbação da DPOC no PS.", dose: "10 a 20 gotas (2,5 a 5 mg) em 4 mL de SF 0,9% a cada 20 minutos na 1ª hora (manual do PS; bula: 2,5 a 5 mg por nebulização).", atencao: "Diluir em soro fisiológico. Tremor, taquicardia, hipocalemia." },
        ficha: {
            apresentacoes: "Solução 5 mg/mL, frasco de 10 mL; flaconetes (Nebules) de 2,5 mL.",
            indicacoes: "Asma aguda grave; broncoespasmo que não responde ao tratamento habitual.",
            dose: "0,5 a 1 mL (2,5 a 5 mg) diluído em soro fisiológico, por nebulização.",
            doseMaxima: "40 mg por dia, só no hospital, em obstrução grave.",
            via: "Inalatória (nebulização).",
            diluicao: "SF 0,9% (o manual usa 4 mL).",
            contraindicacoes: "Alergia ao salbutamol.",
            gestacao: "Só se o benefício superar o risco.",
            efeitosAdversos: "Tremor, cefaleia, taquicardia, palpitação, câimbra; raros: hipocalemia, acidose láctica, arritmia.",
            interacoes: "Betabloqueador não seletivo; corticoides, xantinas e diuréticos (hipocalemia).",
            fonteRevisao: AD_RSP_FONTE("Aerolin Nebules / solução para nebulização (GSK)")
        }
    },
    "ad_ipratropio_spray_crise": {
        cat: "ad-cat-respiratorio", nome: "Ipratrópio Spray 20 mcg (Crise)", apres: "Aerossol 20 mcg/jato (Atrovent N)",
        kw: "ipratropio atrovent spray bombinha anticolinergico crise asma dpoc hospitalar",
        calc: () => ({ v: "4 a 10 jatos", r: `${AD_RSP_INAL}1) IPRATRÓPIO SPRAY 20 MCG/JATO: FAZER 4 A 10 JATOS COM ESPAÇADOR, A CADA 20 MINUTOS NA PRIMEIRA HORA.` }),
        detalhes: { indicacao: "Crise de asma e exacerbação da DPOC, junto com o beta-2.", dose: "4 a 10 jatos a cada 20 minutos na 1ª hora (manual do PS).", atencao: "O manual escreve 200 mcg/dose, mas o Atrovent N tem 20 mcg por jato (bula). Bula de manutenção: no máximo 12 jatos por dia." },
        ficha: {
            apresentacoes: "Aerossol 20 mcg por jato, 200 doses (Atrovent N).",
            indicacoes: "Broncoespasmo na DPOC e na asma.",
            dose: "Bula (manutenção): 2 jatos 4 vezes ao dia, no máximo 12 por dia. Manual do PS (crise): 4 a 10 jatos a cada 20 minutos na 1ª hora.",
            via: "Inalatória.",
            contraindicacoes: "Alergia à atropina ou derivados.",
            efeitosAdversos: "Cefaleia, tontura, boca seca, tosse, irritação da garganta; incomuns: visão turva, glaucoma, taquicardia.",
            interacoes: "Outros anticolinérgicos (uso prolongado junto não recomendado).",
            fonteRevisao: AD_RSP_FONTE("Atrovent / Atrovent N (Boehringer)")
        }
    },
    "ad_ipratropio_neb": {
        cat: "ad-cat-respiratorio", nome: "Ipratrópio Nebulização 0,25 mg/mL", apres: "Gotas 0,25 mg/mL (Atrovent)",
        kw: "ipratropio atrovent gotas nebulizacao inalacao anticolinergico crise asma dpoc hospitalar",
        calc: () => ({ v: "20 a 40 gts", r: `${AD_RSP_NEB}1) IPRATRÓPIO 0,25 MG/ML: 20 A 40 GOTAS + 4 ML DE SF 0,9%, NEBULIZAR A CADA 20 MINUTOS NA PRIMEIRA HORA.` }),
        detalhes: { indicacao: "Crise de asma e exacerbação da DPOC, junto com o beta-2.", dose: "20 a 40 gotas em 4 mL de SF 0,9% a cada 20 minutos na 1ª hora (manual do PS; bula: 40 gotas na crise).", atencao: "Com beta-2, risco de glaucoma agudo: proteger os olhos da névoa." },
        ficha: {
            apresentacoes: "Solução 0,25 mg/mL, frasco de 20 mL (1 mL = 20 gotas).",
            indicacoes: "Broncoespasmo da DPOC; com beta-2 na crise de asma e DPOC.",
            dose: "Bula: 40 gotas 3 a 4 vezes ao dia; na crise, 40 gotas repetidas até estabilizar. Acima de 2 mg por dia, só com supervisão.",
            via: "Inalatória (nebulização).",
            diluicao: "Diluir em SF 0,9% até 3 a 4 mL.",
            contraindicacoes: "Alergia à atropina ou derivados.",
            efeitosAdversos: "Cefaleia, tontura, boca seca, tosse; incomuns: visão turva, glaucoma agudo, taquicardia, broncoespasmo paradoxal.",
            interacoes: "Beta-2 (glaucoma agudo); outros anticolinérgicos.",
            fonteRevisao: AD_RSP_FONTE("Atrovent gotas (Boehringer)")
        }
    },
    "ad_prednisona_40_ps": {
        cat: "ad-cat-respiratorio", nome: "Prednisona 40 mg VO (no PS)", apres: "Comprimido 20 mg (Meticorten)",
        kw: "prednisona meticorten corticoide oral crise asma dpoc pronto socorro",
        calc: () => ({ v: "2 cp", r: `${AD_RSP_UO}1) PREDNISONA 20 MG: 2 COMPRIMIDOS (40 MG), VIA ORAL, AGORA.` }),
        detalhes: { indicacao: "Crise de asma e exacerbação da DPOC (via oral é a preferência).", dose: "40 mg VO agora (manual do PS; bula: 5 a 60 mg por dia).", atencao: "Sem via oral: hidrocortisona ou metilprednisolona EV." },
        ficha: {
            apresentacoes: "Comprimido 5 mg e 20 mg.",
            indicacoes: "Doenças respiratórias, alérgicas e outras que respondem a corticoide.",
            dose: "Bula: 5 a 60 mg por dia, de manhã. Manual do PS: 40 mg VO na crise.",
            via: "Oral.",
            contraindicacoes: "Micose sistêmica; alergia a corticoides.",
            gestacao: "Só com orientação. Passa para o leite.",
            ajusteHepatico: "Na cirrose o efeito é maior.",
            efeitosAdversos: "Retenção de sódio, hipertensão, hipocalemia, hiperglicemia, úlcera, alterações de humor, insônia.",
            interacoes: "Fenobarbital, fenitoína, rifampicina; diuréticos que perdem potássio; AINEs e álcool; anticoagulantes; antidiabéticos.",
            fonteRevisao: AD_RSP_FONTE("Meticorten (prednisona; Organon)")
        }
    },
    "ad_prednisolona_40_ps": {
        cat: "ad-cat-respiratorio", nome: "Prednisolona 40 mg VO (no PS)", apres: "Comprimido 40 mg (Predsim)",
        kw: "prednisolona predsim corticoide oral crise asma dpoc pronto socorro",
        calc: () => ({ v: "1 cp", r: `${AD_RSP_UO}1) PREDNISOLONA 40 MG: 1 COMPRIMIDO, VIA ORAL, AGORA.` }),
        detalhes: { indicacao: "Crise de asma e exacerbação da DPOC (alternativa à prednisona).", dose: "40 mg VO agora (manual do PS).", atencao: "Sem via oral: hidrocortisona ou metilprednisolona EV." },
        ficha: Object.assign({}, AD_FICHA_PREDNISOLONA40, { fonteRevisao: AD_RSP_FONTE("Predsim (prednisolona)") })
    },
    "ad_sulfato_magnesio_asma": {
        cat: "ad-cat-respiratorio", nome: "Sulfato de Magnésio 50% (Asma grave)", apres: "Ampola 50% (5 g/10 mL)",
        kw: "sulfato de magnesio 50% asma grave refrataria broncoespasmo endovenoso ev hospitalar",
        calc: () => ({ v: "4 mL EV", r: `VIA ENDOVENOSA\n\n1) SULFATO DE MAGNÉSIO 50%: 4 ML (2 G) + 100 ML DE SF 0,9%, EV EM 30 MINUTOS, AGORA.` }),
        detalhes: { indicacao: "Crise de asma ou DPOC refratária ao broncodilatador otimizado.", dose: "2 g (4 mL) em 100 mL de SF 0,9% em 30 minutos (manual do PS).", atencao: "Contraindicado em insuficiência renal, bloqueio cardíaco e hipermagnesemia. Hipotensão, rubor, depressão respiratória." },
        ficha: {
            apresentacoes: "Solução injetável 50% (500 mg/mL).",
            indicacoes: "Bula: hipomagnesemia, convulsões na eclâmpsia, uremia e tétano. Asma grave: indicação do manual do PS.",
            dose: "Manual do PS: 2 g EV em 30 minutos na asma refratária.",
            doseMaxima: "Bula: 40 g por prescrição.",
            via: "Intravenosa.",
            diluicao: "SF 0,9% ou SG 5% (o manual usa 100 mL).",
            infusao: "Bula: no máximo 4 mL por minuto da solução diluída. Manual: em 30 minutos.",
            contraindicacoes: "Comprometimento cardíaco ou renal; hipermagnesemia; insuficiência respiratória grave.",
            gestacao: "Categoria C; atravessa a placenta.",
            idosos: "Costuma precisar de dose menor (função renal).",
            ajusteRenal: "Eliminação só renal: risco de intoxicação.",
            efeitosAdversos: "Rubor, sudorese, hipotensão, hipotonia, depressão respiratória e do SNC.",
            interacoes: "Bloqueadores neuromusculares; depressores do SNC; digitálicos (cautela); aminoglicosídeos e tetraciclina.",
            fonteRevisao: AD_RSP_FONTE("Sulfato de magnésio 50% (Itopharma)")
        }
    },

    // ---------- Asma e DPOC: alta para casa ----------
    "ad_formoterol_budesonida_12_400": {
        cat: "ad-cat-respiratorio", nome: "Formoterol 12 + Budesonida 400 mcg (Alenia)", apres: "Cápsula inalatória 12/400 mcg",
        kw: "formoterol budesonida alenia capsula inalatoria asma dpoc manutencao alta",
        calc: () => ({ v: "1 inal 12/12h", r: `${AD_RSP_INAL}1) FORMOTEROL 12 MCG + BUDESONIDA 400 MCG (CÁPSULA INALATÓRIA) ---- 1 CX\nINALAR 1 CÁPSULA DE 12/12 HORAS, POR 30 DIAS. ENXAGUAR A BOCA COM ÁGUA DEPOIS DE CADA USO.` }),
        detalhes: { indicacao: "Alta da crise de asma (esquema mais caro).", dose: "1 inalação de 12/12 horas por 30 dias (manual do PS; bula: 1 a 2 vezes ao dia).", atencao: "Não engolir a cápsula. Revisar a técnica inalatória e retorno com pneumologista em 5 a 7 dias." },
        ficha: {
            apresentacoes: "Cápsulas inalatórias 12/400 mcg com inalador (também 6/100 e 6/200).",
            indicacoes: "Asma; DPOC (12/400 e 6/200).",
            dose: "Asma: 1 inalação 1 a 2 vezes ao dia (até 2 inalações 2 vezes ao dia). DPOC: 1 inalação 2 vezes ao dia.",
            via: "Inalatória: cápsula no inalador, furar, expirar, inspirar rápido e fundo, prender 10 segundos. Enxaguar a boca sem engolir.",
            contraindicacoes: "Alergia a formoterol, budesonida ou lactose; tuberculose pulmonar ativa.",
            gestacao: "Só com orientação médica.",
            idosos: "Sem ajuste.",
            efeitosAdversos: "Cefaleia, irritação da garganta, candidíase oral, palpitação, tremor, hipocalemia.",
            interacoes: "Betabloqueadores; IMAO e tricíclicos; cetoconazol, itraconazol e ritonavir (mais corticoide); diuréticos e xantinas (hipocalemia).",
            fonteRevisao: AD_RSP_FONTE("Alenia (Aché)")
        }
    },
    "ad_beclometasona_250": {
        cat: "ad-cat-respiratorio", nome: "Beclometasona 250 mcg Spray (Clenil HFA)", apres: "Aerossol 250 mcg/jato",
        kw: "beclometasona clenil hfa spray bombinha corticoide inalatorio asma dpoc manutencao alta",
        calc: () => ({ v: "1 jato 12/12h", r: `${AD_RSP_INAL}1) BECLOMETASONA 250 MCG/JATO (CLENIL HFA) ---- 1 FR\nFAZER 1 JATO DE 12/12 HORAS, POR 30 DIAS. ENXAGUAR A BOCA COM ÁGUA DEPOIS DE CADA USO.` }),
        detalhes: { indicacao: "Alta da crise de asma e da DPOC (esquema mais barato, com salbutamol).", dose: "1 jato de 12/12 horas por 30 dias (manual do PS; bula: 2 jatos de 12/12 horas).", atencao: "Não serve para a crise. Enxaguar a boca (candidíase)." },
        ficha: {
            apresentacoes: "Aerossol 50, 100, 200 e 250 mcg por jato, 200 doses.",
            indicacoes: "Tratamento e prevenção da asma e da bronquite (não é para crise).",
            dose: "Bula (250 mcg): 2 jatos de 12/12 horas. Manual do PS: 1 jato de 12/12 horas por 30 dias.",
            doseMaxima: "8 jatos (2.000 mcg) por dia.",
            via: "Inalatória; enxaguar a boca depois.",
            contraindicacoes: "Alergia a corticoides; tuberculose pulmonar; herpes simples; sensibilidade ao álcool (contém etanol).",
            gestacao: "Só com real necessidade.",
            ajusteRenal: "Sem ajuste.",
            ajusteHepatico: "Sem ajuste.",
            efeitosAdversos: "Faringite, rouquidão, candidíase oral; incomum: broncoespasmo paradoxal.",
            interacoes: "Ritonavir e cobicistate (mais efeito).",
            fonteRevisao: AD_RSP_FONTE("Clenil HFA (Chiesi)")
        }
    },
    "ad_salbutamol_spray_casa": {
        cat: "ad-cat-respiratorio", nome: "Salbutamol Spray 100 mcg (Alta)", apres: "Aerossol 100 mcg/jato (Aerolin)",
        kw: "salbutamol aerolin spray bombinha asma dpoc alta casa resgate",
        calc: () => ({ v: "10 jatos", r: `${AD_RSP_INAL}1) SALBUTAMOL SPRAY 100 MCG/JATO (AEROLIN) ---- 2 FR\nFAZER 10 JATOS DE 4/4 HORAS, POR 2 DIAS. DEPOIS, 10 JATOS DE 6/6 HORAS, POR MAIS 3 DIAS (TOTAL DE 5 DIAS). PARAR SE PALPITAÇÃO.` }),
        detalhes: { indicacao: "Alta da crise de asma e da DPOC (com a beclometasona).", dose: "10 jatos de 4/4 horas por 2 dias, depois de 6/6 horas por mais 3 dias; total de 5 dias (padrão JR MED; bula: 1 a 2 jatos, até 4 vezes ao dia).", atencao: "Dose acima da bula. Usar com espaçador. Tremor, palpitação e queda do potássio: cuidado no idoso, no cardiopata e com diurético. São 240 jatos: 2 frascos de 200." },
        ficha: {
            apresentacoes: "Aerossol 100 mcg por jato, 200 doses.",
            indicacoes: "Broncoespasmo na asma, bronquite crônica e enfisema.",
            dose: "Bula: 1 a 2 jatos, até 4 vezes ao dia.",
            via: "Inalatória.",
            contraindicacoes: "Alergia ao salbutamol.",
            efeitosAdversos: "Tremor, cefaleia, taquicardia; raros: hipocalemia, arritmia.",
            interacoes: "Betabloqueador não seletivo; diuréticos, xantinas e corticoides (potássio).",
            fonteRevisao: "Dose e duração: padrão JR MED, definido pelo Dr. Jonas em 12/2026. Ficha: bula Aerolin spray (GSK), via Consulta Remédios, consultada em 12/2026."
        }
    },
    "ad_prednisolona_40_5d": {
        cat: "ad-cat-respiratorio", nome: "Prednisolona 40 mg por 5 dias", apres: "Comprimido 40 mg (Predsim)",
        kw: "prednisolona predsim corticoide oral asma dpoc alta 5 dias dermatite atopica eczema",
        calc: () => ({ v: "1 cp", r: `${AD_RSP_UO}1) PREDNISOLONA 40 MG ------------------------ 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, PELA MANHÃ, POR 5 DIAS.` }),
        detalhes: { indicacao: "Alta da crise de asma e da DPOC; dermatite atópica refratária ao tratamento tópico.", dose: "40 mg 1 vez ao dia, de manhã, por 5 dias (manual do PS).", atencao: "Hiperglicemia em diabéticos." },
        ficha: Object.assign({}, AD_FICHA_PREDNISOLONA40, { fonteRevisao: AD_RSP_FONTE("Predsim (prednisolona)") })
    },

    // ---------- DPOC: antibiótico na exacerbação ----------
    "ad_amoxclav_875_dpoc": {
        cat: "ad-cat-respiratorio", nome: "Amoxicilina + Clavulanato 875/125 mg por 7 dias", apres: "Comprimido 875/125 mg (Clavulin BD)",
        kw: "amoxicilina clavulanato clavulin bd antibiotico dpoc exacerbacao abscesso dentario dente otite media",
        calc: () => ({ v: "1 cp 12/12h", r: `${AD_RSP_UO}1) AMOXICILINA 875 MG + CLAVULANATO 125 MG -------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, POR 7 DIAS.` }),
        detalhes: { indicacao: "Exacerbação da DPOC (piora da dispneia, mais secreção e escarro purulento); abscesso dentário; otite média aguda.", dose: "1 comprimido de 12/12 horas por 7 a 10 dias (manual do PS; o app usa 7 dias).", atencao: "TFG < 30: não usar o comprimido de 875 mg." },
        ficha: Object.assign({}, AD_FICHA_AMOXCLAV, { fonteRevisao: AD_RSP_FONTE("Clavulin BD (GSK)") })
    },
    "ad_levofloxacino_750_7d": {
        cat: "ad-cat-respiratorio", nome: "Levofloxacino 750 mg por 7 dias (DPOC/PAC)", apres: "Comprimido 750 mg",
        kw: "levofloxacino levaquin tavanic quinolona antibiotico dpoc pneumonia pac",
        calc: pac => adultoAvisoIdade(pac, 18, "Levofloxacino") || { v: "1 cp/dia", r: `${AD_RSP_UO}1) LEVOFLOXACINO 750 MG --------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, POR 7 DIAS.` },
        detalhes: { indicacao: "Exacerbação da DPOC; pneumonia (alergia a betalactâmico ou macrolídeo).", dose: "750 mg 1 vez ao dia por 7 dias (manual do PS; bula: 5 dias).", atencao: "Evitar como 1ª escolha (resistência e C. difficile). QT longo, tendinite. Ajustar se ClCr < 50." },
        ficha: Object.assign({}, AD_FICHA_LEVO, { fonteRevisao: AD_RSP_FONTE("Levofloxacino 750 mg") })
    },
    "ad_azitromicina_500_5d": {
        cat: "ad-cat-respiratorio", nome: "Azitromicina 500 mg por 5 dias", apres: "Comprimido 500 mg",
        kw: "azitromicina zitromax macrolideo antibiotico dpoc exacerbacao diarreia disenteria",
        calc: () => ({ v: "1 cp/dia", r: `${AD_RSP_UO}1) AZITROMICINA 500 MG ---------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, POR 5 DIAS.` }),
        detalhes: { indicacao: "Exacerbação da DPOC; diarreia infecciosa com sangue ou febre (disenteria).", dose: "500 mg 1 vez ao dia por 5 dias (manual do PS; bula: 3 dias).", atencao: "QT longo: cuidado com outros remédios que prolongam o QT." },
        ficha: Object.assign({}, AD_FICHA_AZITRO, { fonteRevisao: AD_RSP_FONTE("Azitromicina 500 mg") })
    },

    // ---------- Faringoamigdalite ----------
    "ad_penicilina_benzatina_faringo": {
        cat: "ad-cat-respiratorio", nome: "Penicilina Benzatina 1.200.000 UI (Faringite)", apres: "Frasco-ampola 1.200.000 UI (Benzetacil)",
        kw: "penicilina benzatina benzetacil injecao intramuscular faringoamigdalite bacteriana amigdalite",
        calc: () => ({ v: "1 FA IM", r: `VIA INTRAMUSCULAR\n\n1) PENICILINA G BENZATINA 1.200.000 UI: APLICAR 1 FRASCO-AMPOLA, IM PROFUNDO NO GLÚTEO, DOSE ÚNICA.` }),
        detalhes: { indicacao: "Faringoamigdalite bacteriana.", dose: "1.200.000 UI IM profundo, dose única (manual do PS e bula).", atencao: "Alergia a penicilina: não usar. Aspirar antes de injetar; injetar devagar." },
        ficha: {
            apresentacoes: "Suspensão injetável 1.200.000 UI (300.000 UI/mL), frasco-ampola de 4 mL.",
            indicacoes: "Faringite e pele por estreptococo do grupo A; sífilis; profilaxia da febre reumática.",
            dose: "Faringite: 1.200.000 UI IM, dose única. Sífilis recente: 2.400.000 UI.",
            via: "Somente IM profunda, quadrante superior lateral do glúteo. Agitar bem; aspirar antes de injetar.",
            contraindicacoes: "Alergia às penicilinas.",
            gestacao: "Só se necessário. Passa para o leite.",
            ajusteRenal: "Ajustar conforme a função renal (a bula não traz os valores).",
            efeitosAdversos: "Cefaleia, náusea, diarreia; incomuns: urticária, hipotensão, anafilaxia; raros: Stevens-Johnson, convulsão, lesão no local.",
            interacoes: "Metotrexato, probenecida, tetraciclinas, anticoncepcional, micofenolato.",
            fonteRevisao: AD_RSP_FONTE("Benzetacil (Eurofarma)")
        }
    },
    "ad_amoxclav_875_10d": {
        cat: "ad-cat-respiratorio", nome: "Amoxicilina + Clavulanato 875/125 mg por 10 dias", apres: "Comprimido 875/125 mg (Clavulin BD)",
        kw: "amoxicilina clavulanato clavulin bd antibiotico faringoamigdalite pneumonia pac sinusite pielonefrite diverticulite mordedura",
        calc: () => ({ v: "1 cp 12/12h", r: `${AD_RSP_UO}1) AMOXICILINA 875 MG + CLAVULANATO 125 MG -------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, POR 10 DIAS.` }),
        detalhes: { indicacao: "Faringoamigdalite bacteriana, pneumonia sem fator de risco, rinossinusite bacteriana, pielonefrite não complicada, ureterolitíase com infecção, diverticulite não complicada, mordedura de animal.", dose: "1 comprimido de 12/12 horas por 10 dias (manual do PS).", atencao: "Tomar no início da refeição. TFG < 30: não usar o comprimido de 875 mg." },
        ficha: Object.assign({}, AD_FICHA_AMOXCLAV, { fonteRevisao: AD_RSP_FONTE("Clavulin BD (GSK)") })
    },
    "ad_prednisolona_40_4d": {
        cat: "ad-cat-respiratorio", nome: "Prednisolona 40 mg por 4 dias (Faringite)", apres: "Comprimido 40 mg (Predsim)",
        kw: "prednisolona predsim corticoide faringoamigdalite amigdalite dor de garganta",
        calc: () => ({ v: "1 cp", r: `${AD_RSP_UO}1) PREDNISOLONA 40 MG ------------------------ 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, PELA MANHÃ, POR 4 DIAS.` }),
        detalhes: { indicacao: "Faringoamigdalite viral ou bacteriana.", dose: "40 mg 1 vez ao dia, de manhã, por 4 dias (manual do PS).", atencao: "Anti-histamínico e antitussígeno não ajudam na faringite." },
        ficha: Object.assign({}, AD_FICHA_PREDNISOLONA40, { fonteRevisao: AD_RSP_FONTE("Predsim (prednisolona)") })
    },
    "ad_flurbiprofeno_pastilha": {
        cat: "ad-cat-respiratorio", nome: "Flurbiprofeno 8,75 mg Pastilha (Strepsils)", apres: "Pastilha 8,75 mg",
        kw: "flurbiprofeno strepsils pastilha dor de garganta faringite resfriado",
        calc: pac => adultoAvisoIdade(pac, 12, "Strepsils") || { v: "1 past 6/6h", r: `${AD_RSP_UO}1) FLURBIPROFENO 8,75 MG PASTILHA (STREPSILS) ---- 1 CX\nDISSOLVER 1 PASTILHA DEVAGAR NA BOCA, A CADA 6 HORAS, SE DOR DE GARGANTA, POR NO MÁXIMO 3 DIAS.` },
        detalhes: { indicacao: "Dor de garganta (faringite, resfriado, influenza).", dose: "1 pastilha a cada 6 horas, por no máximo 3 dias (manual do PS; bula: a cada 3 a 6 horas, no máximo 5 por dia).", atencao: "É um AINE: evitar com úlcera, sangramento digestivo e insuficiência renal, hepática ou cardíaca grave. Mel-limão tem açúcar." },
        ficha: {
            apresentacoes: "Pastilha 8,75 mg (mel-limão com açúcar; laranja sem açúcar).",
            indicacoes: "Inflamação e dor de garganta.",
            dose: "1 pastilha a cada 3 a 6 horas.",
            doseMaxima: "5 pastilhas por dia; no máximo 3 dias.",
            via: "Oral: dissolver devagar na boca, sem mastigar.",
            contraindicacoes: "Alergia a AINE ou AAS; úlcera ou sangramento digestivo; insuficiência cardíaca, renal ou hepática grave; 3º trimestre; menores de 12 anos.",
            idosos: "Mais risco de sangramento digestivo.",
            efeitosAdversos: "Ardor na boca; tontura, cefaleia, náusea, úlcera oral; rara: anafilaxia.",
            interacoes: "Outros AINEs e AAS; anticoagulantes, antiagregantes, ISRS; diuréticos, lítio, metotrexato.",
            fonteRevisao: AD_RSP_FONTE("Strepsils (Reckitt)")
        }
    },

    // ---------- Influenza (alto risco) ----------
    "ad_oseltamivir_75": {
        cat: "ad-cat-respiratorio", nome: "Oseltamivir 75 mg (Tamiflu)", apres: "Cápsula 75 mg",
        kw: "oseltamivir tamiflu influenza gripe alto risco antiviral",
        calc: () => ({ v: "1 cáps 12/12h", r: `${AD_RSP_UO}1) OSELTAMIVIR 75 MG ------------------------ 1 CX\nTOMAR 1 CÁPSULA, VIA ORAL, DE 12/12 HORAS, POR 5 DIAS.` }),
        detalhes: { indicacao: "Influenza em paciente de alto risco (gestante, acima de 60 anos, comorbidades...).", dose: "75 mg de 12/12 horas por 5 dias (manual do PS e bula).", atencao: "Começar nas primeiras 48 horas. Ajustar pelo ClCr (ver ficha). Disponível de graça nas unidades de saúde." },
        ficha: {
            apresentacoes: "Cápsula 30, 45 e 75 mg.",
            indicacoes: "Tratamento e profilaxia da influenza.",
            dose: "Tratamento: 75 mg de 12/12 horas por 5 dias. Profilaxia: 75 mg 1 vez ao dia por 10 dias.",
            via: "Oral.",
            contraindicacoes: "Alergia ao oseltamivir.",
            gestacao: "Só com orientação médica.",
            idosos: "Sem ajuste.",
            ajusteRenal: "Tratamento: ClCr 30 a 60, 30 mg de 12/12 h; ClCr 10 a 30, 30 mg 1 vez ao dia; hemodiálise, 30 mg após cada sessão. (O manual do PS usa 75 mg 1 vez ao dia com TFG < 30.)",
            ajusteHepatico: "Sem ajuste na leve a moderada.",
            efeitosAdversos: "Náusea, vômito, cefaleia; raros: reação alérgica grave, hepatite, delírio, convulsão.",
            interacoes: "Sem interações relevantes descritas.",
            fonteRevisao: AD_RSP_FONTE("Tamiflu (Roche)")
        }
    },

    // ---------- Pneumonia adquirida na comunidade ----------
    "ad_cefuroxima_500": {
        cat: "ad-cat-respiratorio", nome: "Cefuroxima 500 mg", apres: "Comprimido 500 mg (Zinnat)",
        kw: "cefuroxima zinnat cefalosporina antibiotico pneumonia pac otite media",
        opcoes: [{ id: "7", rotulo: "7 dias (PAC)" }, { id: "10", rotulo: "10 dias (otite)" }],
        calc: (pac, opcao) => ({ v: "1 cp 12/12h", r: `${AD_RSP_UO}1) CEFUROXIMA 500 MG ------------------------ ${opcao === "10" ? 2 : 1} CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, POR ${opcao === "10" ? 10 : 7} DIAS.` }),
        detalhes: { indicacao: "Pneumonia com fator de risco, doença mais grave ou antibiótico nos últimos 3 meses (junto com azitromicina), 7 dias; otite média aguda com alergia a penicilina, 10 dias.", dose: "500 mg de 12/12 horas por 7 dias (manual do PS e bula).", atencao: "Alergia grave a betalactâmico: não usar." },
        ficha: {
            apresentacoes: "Comprimido revestido 250 mg e 500 mg; suspensão.",
            indicacoes: "Pneumonia, sinusite, exacerbação da DPOC, faringite, otite, ITU, pele.",
            dose: "Pneumonia: 500 mg de 12/12 horas, em geral por 7 dias.",
            via: "Oral.",
            contraindicacoes: "Alergia a cefalosporinas; alergia grave a outros betalactâmicos.",
            gestacao: "Só se o benefício superar o risco.",
            idosos: "Sem recomendação especial.",
            ajusteRenal: "Reduzir conforme o ClCr; removida na diálise.",
            efeitosAdversos: "Candidíase, cefaleia, diarreia, náusea; colite por C. difficile; reações cutâneas graves (raras).",
            interacoes: "Antiácidos (menos absorção); probenecida; anticoagulante oral (INR); anticoncepcional.",
            fonteRevisao: AD_RSP_FONTE("Zinnat (cefuroxima; Sandoz)")
        }
    },
    "ad_azitromicina_500_7d": {
        cat: "ad-cat-respiratorio", nome: "Azitromicina 500 mg por 7 dias (PAC)", apres: "Comprimido 500 mg",
        kw: "azitromicina zitromax macrolideo antibiotico pneumonia pac",
        calc: () => ({ v: "1 cp/dia", r: `${AD_RSP_UO}1) AZITROMICINA 500 MG ---------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, POR 7 DIAS.` }),
        detalhes: { indicacao: "Pneumonia com fator de risco, junto com a cefuroxima.", dose: "500 mg 1 vez ao dia por 7 dias (manual do PS; bula: 3 dias).", atencao: "QT longo." },
        ficha: Object.assign({}, AD_FICHA_AZITRO, { fonteRevisao: AD_RSP_FONTE("Azitromicina 500 mg") })
    },
    "ad_claritromicina_500": {
        cat: "ad-cat-respiratorio", nome: "Claritromicina 500 mg (PAC)", apres: "Comprimido 500 mg (Klaricid)",
        kw: "claritromicina klaricid macrolideo antibiotico pneumonia pac",
        calc: () => ({ v: "1 cp 12/12h", r: `${AD_RSP_UO}1) CLARITROMICINA 500 MG -------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, POR 7 DIAS.` }),
        detalhes: { indicacao: "Pneumonia sem comorbidade nem fator de risco.", dose: "500 mg de 12/12 horas por 7 dias (manual do PS).", atencao: "Muitas interações (sinvastatina, colchicina, midazolam oral, ergotamina: contraindicadas). QT longo." },
        ficha: {
            apresentacoes: "Comprimido 500 mg; suspensão 25 e 50 mg/mL.",
            indicacoes: "Infecções de vias aéreas (faringite, sinusite, bronquite, pneumonia), pele, micobacterioses.",
            dose: "Adultos: 500 mg de 12/12 horas (a página da bula lida não detalha a posologia do adulto).",
            via: "Oral.",
            contraindicacoes: "Alergia a macrolídeos; uso com cisaprida, pimozida, ergotamínicos, midazolam oral, colchicina, ticagrelor, ranolazina, lovastatina ou sinvastatina; QT longo ou arritmia ventricular; hipocalemia ou hipomagnesemia; insuficiência hepática grave com renal.",
            gestacao: "Não usar sem orientação médica (categoria D na bula).",
            ajusteRenal: "Cautela na insuficiência moderada a grave (ClCr < 30: metade da dose).",
            ajusteHepatico: "Cautela; parar se houver hepatite.",
            efeitosAdversos: "QT longo e torsades, diarreia por C. difficile, náusea, alteração do paladar, cefaleia.",
            interacoes: "Varfarina, rivaroxabana, apixabana, digoxina, hipoglicemiantes; rifampicina, carbamazepina e fenitoína (menos efeito).",
            fonteRevisao: AD_RSP_FONTE("Klaricid (claritromicina)")
        }
    },
    "ad_acetilcisteina": {
        cat: "ad-cat-respiratorio", nome: "Acetilcisteína (Fluimucil)", apres: "Granulado 600 mg ou xarope 40 mg/mL",
        kw: "acetilcisteina fluimucil mucolitico expectorante secrecao tosse pneumonia resfriado",
        opcoes: [{ id: "env", rotulo: "Envelope" }, { id: "xar", rotulo: "Xarope" }],
        calc: (pac, opcao) => opcao === "xar"
            ? { v: "15 mL/dia", r: `${AD_RSP_UO}1) ACETILCISTEÍNA XAROPE 40 MG/ML ------------ 1 FR\nTOMAR 15 ML, VIA ORAL, 1 VEZ AO DIA, POR 5 DIAS.` }
            : { v: "1 env/dia", r: `${AD_RSP_UO}1) ACETILCISTEÍNA 600 MG GRANULADO ----------- 1 CX\nDISSOLVER 1 ENVELOPE EM MEIO COPO DE ÁGUA E TOMAR 1 VEZ AO DIA, POR 5 DIAS.` },
        detalhes: { indicacao: "Secreção espessa: pneumonia, resfriado, sinusite, tosse.", dose: "600 mg (1 envelope ou 15 mL) 1 vez ao dia por 5 dias (manual do PS e bula).", atencao: "Não usar junto com antitussígeno. Granulado tem frutose." },
        ficha: {
            apresentacoes: "Granulado 600 mg (envelope de 5 g); xarope adulto 40 mg/mL.",
            indicacoes: "Expectorante na bronquite aguda e crônica, pneumonia, enfisema.",
            dose: "600 mg 1 vez ao dia, de preferência à noite, por 5 a 10 dias.",
            via: "Oral.",
            contraindicacoes: "Alergia à acetilcisteína; menores de 2 anos.",
            gestacao: "Só com orientação médica.",
            ajusteHepatico: "Cirrose grave: meia-vida maior.",
            efeitosAdversos: "Náusea, vômito, diarreia; menos comuns: cefaleia, taquicardia, exantema.",
            interacoes: "Antitussígenos (não associar); antibióticos orais (separar 2 horas); nitroglicerina (hipotensão); carvão ativado. Granulado: frutose; xarope: sorbitol e parabenos.",
            fonteRevisao: AD_RSP_FONTE("Fluimucil (Zambon)")
        }
    },

    // ---------- Resfriado e rinossinusite ----------
    "ad_lavagem_nasal_sf": {
        cat: "ad-cat-respiratorio", nome: "Lavagem Nasal com Soro Fisiológico 0,9%", apres: "SF 0,9%",
        kw: "lavagem nasal soro fisiologico sf congestao secrecao nasal resfriado sinusite rinite",
        calc: () => ({ v: "20 mL", r: `${AD_RSP_NASAL}1) SORO FISIOLÓGICO 0,9% ------------------- 1 FR\nLAVAR O NARIZ COM 20 ML EM CADA NARINA (SERINGA SEM AGULHA), 2 A 4 VEZES AO DIA, POR 5 DIAS. CABEÇA PARA A FRENTE, BOCA ABERTA, SEM FORÇAR.` }),
        detalhes: { indicacao: "Secreção e congestão nasal (resfriado, sinusite, influenza, asma).", dose: "20 mL 2 a 4 vezes ao dia por 5 dias (manual do PS).", atencao: "Não aplicar com muita pressão." },
        ficha: { apresentacoes: "Cloreto de sódio 0,9%.", indicacoes: "Higiene nasal.", dose: "20 mL 2 a 4 vezes ao dia.", via: "Nasal.", fonteRevisao: `${AD_RSP_PS}.` }
    },
    "ad_budesonida_nasal_50": {
        cat: "ad-cat-respiratorio", nome: "Budesonida Spray Nasal 50 mcg (Sinusite)", apres: "50 mcg/jato (Busonid)",
        kw: "budesonida busonid spray nasal 50 mcg sinusite rinossinusite resfriado tosse corticoide nasal",
        calc: () => ({ v: "2 jatos 12/12h", r: `${AD_RSP_NASAL}1) BUDESONIDA SPRAY NASAL 50 MCG/JATO ---------- 1 FR\nAPLICAR 2 JATOS EM CADA NARINA, DE 12/12 HORAS, POR 10 DIAS. AGITAR ANTES DE USAR.` }),
        detalhes: { indicacao: "Rinossinusite viral ou bacteriana, influenza e tosse.", dose: "1 a 2 jatos em cada narina de 12/12 horas por 10 dias (manual do PS; bula: 2 jatos 2 vezes ao dia).", atencao: "Máximo 4 jatos em cada narina por dia." },
        ficha: {
            apresentacoes: "Suspensão nasal 50 mcg por jato, 60 ou 120 doses.",
            indicacoes: "Rinite alérgica e não alérgica; polipose nasal.",
            dose: "2 jatos em cada narina 2 vezes ao dia ou 4 jatos em cada narina de manhã (400 mcg por dia).",
            doseMaxima: "400 mcg por dia.",
            via: "Nasal; agitar antes.",
            contraindicacoes: "Alergia à budesonida; menores de 6 anos.",
            gestacao: "Avaliar risco e benefício.",
            efeitosAdversos: "Epistaxe, cefaleia, candidíase; raros: Cushing, hiperglicemia.",
            interacoes: "Cetoconazol, itraconazol, claritromicina (mais corticoide); suco de toranja. Contém glicose.",
            fonteRevisao: AD_RSP_FONTE("Busonid (Aché)")
        }
    },
    "ad_oximetazolina_nasal": {
        cat: "ad-cat-respiratorio", nome: "Oximetazolina 0,5 mg/mL (Descongestionante)", apres: "Solução nasal 0,05% (Aturgyl, Afrin)",
        kw: "oximetazolina aturgyl afrin oxifrin descongestionante nasal congestao resfriado sinusite",
        calc: () => ({ v: "2 jatos 12/12h", r: `${AD_RSP_NASAL}1) OXIMETAZOLINA 0,5 MG/ML ------------------ 1 FR\nAPLICAR 2 JATOS EM CADA NARINA, DE 12/12 HORAS, SE CONGESTÃO NASAL INTENSA, POR NO MÁXIMO 3 DIAS.` }),
        detalhes: { indicacao: "Congestão nasal intensa (resfriado, sinusite, influenza).", dose: "2 jatos em cada narina de 12/12 horas por no máximo 3 dias (bula). O manual do PS usa 1 a 2 gotas manhã e noite por até 5 dias.", atencao: "Mais de 3 dias: congestão de rebote. Evitar em hipertensão, cardiopatia, glaucoma de ângulo fechado e com IMAO." },
        ficha: {
            apresentacoes: "Solução nasal 0,5 mg/mL (0,05%), 15 mL.",
            indicacoes: "Congestão nasal (resfriado, sinusite, alergia).",
            dose: "2 a 3 jatos em cada narina de 12/12 horas.",
            doseMaxima: "No máximo 3 dias de uso (bula).",
            via: "Nasal.",
            contraindicacoes: "Doença cardíaca, hipertensão, tireoide, diabetes, próstata (sem orientação); IMAO nas últimas 2 semanas; glaucoma de ângulo fechado; cirurgia de hipófise; menores de 6 anos.",
            gestacao: "Só com orientação médica.",
            efeitosAdversos: "Ardor e secura nasal, nervosismo, insônia, taquicardia, aumento da pressão.",
            interacoes: "Tricíclicos, maprotilina e IMAO.",
            fonteRevisao: `Bula Aturgyl (oximetazolina), ${AD_RSP_CR}. Uso no resfriado e sinusite: ${AD_RSP_PS}.`
        }
    },
    "ad_amoxicilina_875": {
        cat: "ad-cat-respiratorio", nome: "Amoxicilina 875 mg (Sinusite)", apres: "Comprimido 875 mg",
        kw: "amoxicilina amoxil antibiotico rinossinusite sinusite bacteriana",
        calc: () => ({ v: "1 cp 12/12h", r: `${AD_RSP_UO}1) AMOXICILINA 875 MG ----------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, POR 10 DIAS.` }),
        detalhes: { indicacao: "Rinossinusite bacteriana.", dose: "875 mg de 12/12 horas por 10 dias (manual do PS e bula).", atencao: "ClCr 10 a 30: no máximo 500 mg de 12/12 h." },
        ficha: {
            apresentacoes: "Comprimido 875 mg; cápsula 500 mg; suspensão.",
            indicacoes: "Otite, sinusite, faringite estreptocócica, pneumonia, ITU, H. pylori.",
            dose: "875 mg de 12/12 horas.",
            doseMaxima: "6 g por dia.",
            via: "Oral, no início da refeição.",
            contraindicacoes: "Alergia a betalactâmicos.",
            gestacao: "Se o benefício justificar. Pode amamentar.",
            idosos: "Mesma dose (ajustar ao rim).",
            ajusteRenal: "ClCr > 30: sem ajuste. 10 a 30: no máximo 500 mg de 12/12 h. < 10: 500 mg 1 vez ao dia.",
            efeitosAdversos: "Diarreia, náusea, rash; raros: anafilaxia, colite, hepatite, nefrite.",
            interacoes: "Probenecida; alopurinol (rash); anticoncepcional; varfarina (INR).",
            fonteRevisao: AD_RSP_FONTE("Amoxicilina 875 mg")
        }
    },
    "ad_levofloxacino_750_10d": {
        cat: "ad-cat-respiratorio", nome: "Levofloxacino 750 mg por 10 dias (Sinusite)", apres: "Comprimido 750 mg",
        kw: "levofloxacino quinolona antibiotico rinossinusite sinusite alergia penicilina",
        calc: pac => adultoAvisoIdade(pac, 18, "Levofloxacino") || { v: "1 cp/dia", r: `${AD_RSP_UO}1) LEVOFLOXACINO 750 MG --------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, POR 10 DIAS.` },
        detalhes: { indicacao: "Rinossinusite bacteriana com alergia a penicilina.", dose: "750 mg 1 vez ao dia por 10 dias (manual do PS; bula: 5 dias).", atencao: "QT longo, tendinite. Ajustar se ClCr < 50." },
        ficha: Object.assign({}, AD_FICHA_LEVO, { fonteRevisao: AD_RSP_FONTE("Levofloxacino 750 mg") })
    },

    // ---------- Tosse ----------
    "ad_cloperastina_xarope": {
        cat: "ad-cat-respiratorio", nome: "Cloperastina Xarope 3,54 mg/mL (Seki)", apres: "Xarope 3,54 mg/mL",
        kw: "cloperastina seki tilugen clope xarope tosse seca antitussigeno",
        calc: () => ({ v: "10 mL 8/8h", r: `${AD_RSP_UO}1) CLOPERASTINA 3,54 MG/ML XAROPE ------------ 1 FR\nTOMAR 10 ML, VIA ORAL, DE 8/8 HORAS, SE TOSSE SECA.` }),
        detalhes: { indicacao: "Tosse seca, sem catarro.", dose: "10 mL de 8/8 horas (manual do PS e bula).", atencao: "Não usar com acetilcisteína. Sonolência. Contém açúcar (diabéticos)." },
        ficha: {
            apresentacoes: "Xarope 3,54 mg/mL, 120 mL.",
            indicacoes: "Tosse seca sem produção de escarro.",
            dose: "10 mL 3 vezes ao dia (no mínimo 6 horas entre as doses).",
            via: "Oral.",
            contraindicacoes: "Alergia à cloperastina.",
            gestacao: "Evitar no 1º trimestre; não recomendada na amamentação.",
            efeitosAdversos: "Boca seca, sonolência; raros: anafilaxia, urticária.",
            interacoes: "Álcool, anti-histamínicos, anticolinérgicos e sedativos. Contém sacarose e parabenos.",
            fonteRevisao: AD_RSP_FONTE("Seki (Zambon)")
        }
    },
    "ad_pastilha_difenidramina": {
        cat: "ad-cat-respiratorio", nome: "Difenidramina + Cloreto de Amônio Pastilha (Benalet)", apres: "Pastilha 5 + 50 + 10 mg",
        kw: "benalet endcoff benatux pastilha difenidramina cloreto de amonio tosse garganta",
        calc: pac => adultoAvisoIdade(pac, 12, "Benalet") || { v: "1 past", r: `${AD_RSP_UO}1) DIFENIDRAMINA + CLORETO DE AMÔNIO + CITRATO DE SÓDIO (PASTILHA) ---- 1 CX\nDISSOLVER 1 PASTILHA DEVAGAR NA BOCA, SE TOSSE INTENSA. NO MÁXIMO 8 PASTILHAS POR DIA.` },
        detalhes: { indicacao: "Tosse e irritação da garganta.", dose: "1 pastilha se tosse intensa, no máximo 8 por dia (manual do PS e bula).", atencao: "Contraindicada em diabetes, insuficiência renal ou hepática grave e amamentação. Dá sono. Alguns sabores têm tartrazina." },
        ficha: {
            apresentacoes: "Pastilha: difenidramina 5 mg + cloreto de amônio 50 mg + citrato de sódio 10 mg.",
            indicacoes: "Complemento no tratamento da tosse, irritação de garganta e faringite.",
            dose: "1 pastilha quando necessário, no máximo 2 por hora.",
            doseMaxima: "8 pastilhas por dia.",
            via: "Oral: dissolver na boca.",
            contraindicacoes: "Alergia aos componentes; insuficiência renal ou hepática grave; diabetes; amamentação; menores de 12 anos.",
            gestacao: "Só se o benefício superar o risco; não no 3º trimestre.",
            idosos: "Pode ser preciso reduzir (sedação, confusão, hipotensão).",
            efeitosAdversos: "Sonolência, tontura, boca seca, náusea, cefaleia.",
            interacoes: "Outros produtos com difenidramina; IMAO; depressores do SNC e álcool; anticolinérgicos; não associar com codeína.",
            fonteRevisao: AD_RSP_FONTE("Benalet (Janssen)")
        }
    },

    // ---------- Guia da UPA 2026: respiratório ----------
    "ad_beclometasona_50": {
        cat: "ad-cat-respiratorio", nome: "Beclometasona 50 mcg Spray (Clenil HFA)", apres: "Aerossol 50 mcg/jato",
        kw: "beclometasona clenil 50 corticoide inalatorio asma manutencao",
        calc: () => ({ v: "2 jatos 12/12h", r: `${AD_RSP_INAL}1) BECLOMETASONA 50 MCG/JATO (CLENIL HFA) ----- 1 FR\nINALAR 2 JATOS DE 12/12 HORAS, TODOS OS DIAS (USO CONTÍNUO). ENXAGUAR A BOCA COM ÁGUA DEPOIS DE CADA USO.` }),
        detalhes: { indicacao: "Asma persistente leve: manutenção (com salbutamol para a crise).", dose: "2 jatos (100 mcg) de 12/12 horas (Guia da UPA; bula: adulto começa com 4 jatos de 12/12 horas, até 16 jatos por dia nos casos graves).", atencao: "Não serve para a crise. Enxaguar a boca depois (candidíase oral). Contraindicada na tuberculose pulmonar e no herpes simples." },
        ficha: {
            apresentacoes: "Aerossol 50, 100, 200 e 250 mcg por jato, frasco com 200 doses e inalador.",
            indicacoes: "Tratamento preventivo da asma.",
            dose: "Adulto (50 mcg/jato): 200 mcg (4 jatos) de 12/12 horas; casos graves 600 a 800 mcg por dia.",
            doseMaxima: "800 mcg por dia (16 jatos de 50 mcg).",
            via: "Inalatória oral (com espaçador ou inalador em L). Agitar e liberar 1 jato se ficou 3 dias sem uso.",
            contraindicacoes: "Alergia aos componentes ou a corticoides; herpes simples; tuberculose pulmonar (ativa ou inativa); sensibilidade ao álcool. Não trata a crise aguda.",
            efeitosAdversos: "Candidíase oral, rouquidão, irritação da garganta; broncoespasmo paradoxal (raro).",
            fonteRevisao: AD_UPA_FONTE("Clenil HFA (dipropionato de beclometasona)", "12 e 13")
        }
    },
    "ad_formoterol_budesonida_6": {
        cat: "ad-cat-respiratorio", nome: "Formoterol 6 + Budesonida 100 ou 200 mcg (Alenia)", apres: "Cápsula inalatória 6/100 ou 6/200 mcg",
        kw: "formoterol budesonida alenia 6 100 200 asma manutencao step 3 4",
        opcoes: [{ id: "100", rotulo: "6/100 mcg" }, { id: "200", rotulo: "6/200 mcg" }],
        calc: (pac, op) => { const b = op === "200" ? 200 : 100; return { v: "1 inal 12/12h", r: `${AD_RSP_INAL}1) FORMOTEROL 6 MCG + BUDESONIDA ${b} MCG (CÁPSULA INALATÓRIA) ---- 1 CX\nINALAR 1 CÁPSULA DE 12/12 HORAS, TODOS OS DIAS (USO CONTÍNUO). ENXAGUAR A BOCA COM ÁGUA DEPOIS DE CADA USO.` }; },
        detalhes: { indicacao: "Asma: manutenção (6/100 no degrau 3; 6/200 no degrau 4).", dose: "1 cápsula de 12/12 horas (Guia da UPA; bula: 1 a 2 cápsulas de 12/12 horas, no máximo 4 por dia na manutenção).", atencao: "Não engolir a cápsula. Na crise, a bula permite doses extras até 8 cápsulas por dia. Contraindicado na tuberculose pulmonar ativa." },
        ficha: {
            apresentacoes: "Cápsulas inalatórias 6/100, 6/200 e 12/400 mcg, com inalador.",
            indicacoes: "Asma (6/100, 6/200 e 12/400) e DPOC (6/200 e 12/400).",
            dose: "Asma, adulto: 1 a 2 cápsulas de 12/12 horas; na exacerbação, doses extras até 8 cápsulas por dia.",
            doseMaxima: "Manutenção: 4 cápsulas por dia; com resgate: 8 cápsulas por dia.",
            via: "Inalatória oral, com o inalador da caixa; tirar a cápsula do frasco só na hora de usar.",
            contraindicacoes: "Alergia ao formoterol, à budesonida ou à lactose; tuberculose pulmonar ativa; menores de 4 anos.",
            efeitosAdversos: "Tremor, palpitação, cefaleia, candidíase oral, rouquidão.",
            interacoes: "Betabloqueadores (reduzem o efeito); cetoconazol e itraconazol (aumentam a budesonida).",
            fonteRevisao: AD_UPA_FONTE("Alenia (formoterol + budesonida)", "12 a 14")
        }
    },
    "ad_amoxicilina_500": {
        cat: "ad-cat-respiratorio", nome: "Amoxicilina 500 mg", apres: "Cápsula ou comprimido 500 mg",
        kw: "amoxicilina 500 amoxil antibiotico faringite otite pneumonia dpoc sinusite",
        opcoes: [{ id: "10d", rotulo: "8/8h por 10 dias" }, { id: "14d", rotulo: "8/8h por 14 dias" }],
        calc: (pac, op) => { const d = op === "14d" ? 14 : 10; return { v: "1 cp 8/8h", r: `${AD_RSP_UO}1) AMOXICILINA 500 MG ----------------------- ${d * 3} CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 8/8 HORAS, POR ${d} DIAS.` }; },
        detalhes: { indicacao: "Faringoamigdalite estreptocócica, otite média, PAC leve e DPOC exacerbada (10 dias); rinossinusite bacteriana (14 dias).", dose: "500 mg de 8/8 horas por 10 ou 14 dias (Guia da UPA e bula: 500 mg de 8/8 horas).", atencao: "ClCr 10 a 30: no máximo 500 mg de 12/12 horas; abaixo de 10: 500 mg por dia. Alergia a penicilina: não usar." },
        ficha: {
            apresentacoes: "Cápsula 500 mg; comprimido 875 mg; suspensão oral.",
            indicacoes: "Infecções por germes sensíveis: vias aéreas, ouvido, urinárias, pele.",
            dose: "500 mg de 8/8 horas; infecção respiratória grave: até 3 g de 12/12 horas.",
            doseMaxima: "6 g por dia.",
            via: "Oral, de preferência nas refeições; cápsula inteira com água.",
            contraindicacoes: "Alergia a penicilinas ou cefalosporinas.",
            ajusteRenal: "ClCr 10 a 30: 500 mg de 12/12 horas no máximo; ClCr < 10: 500 mg por dia.",
            efeitosAdversos: "Diarreia, náusea, exantema; reação alérgica grave (rara).",
            interacoes: "Alopurinol (exantema); anticoagulantes orais (aumento do INR); metotrexato.",
            fonteRevisao: AD_UPA_FONTE("Amoxil (amoxicilina)", "14, 16, 19 e 69")
        }
    },
    "ad_levofloxacino_500_7d": {
        cat: "ad-cat-respiratorio", nome: "Levofloxacino 500 mg (PAC)", apres: "Comprimido 500 mg",
        kw: "levofloxacino 500 levaquin quinolona pneumonia pac",
        calc: pac => adultoAvisoIdade(pac, 18, "Levofloxacino") || { v: "1 cp/dia", r: `${AD_RSP_UO}1) LEVOFLOXACINO 500 MG --------------------- 7 CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, NO MESMO HORÁRIO, POR 7 DIAS.` },
        detalhes: { indicacao: "Pneumonia adquirida na comunidade leve (alternativa).", dose: "500 mg 1 vez ao dia por 7 dias (Guia da UPA e bula: 500 mg a cada 24 horas).", atencao: "Não usar em menor de 18 anos. Risco de tendinite e ruptura de tendão (mais em idoso e com corticoide), QT longo. Antiácido, ferro e zinco: 2 horas antes ou depois." },
        ficha: Object.assign({}, AD_FICHA_LEVO, {
            apresentacoes: "Comprimido 500 mg e 750 mg; bolsa injetável 5 mg/mL.",
            dose: "Bula (oral, 500 mg): 500 mg a cada 24 horas, com função renal normal. O Guia da UPA usa 7 dias na PAC leve.",
            ajusteRenal: "ClCr < 50: aumentar o intervalo conforme a bula (o comprimido de 500 mg não deve ser partido).",
            fonteRevisao: AD_UPA_FONTE("Levaquin (levofloxacino)", "20")
        })
    },
    "ad_levodropropizina": {
        cat: "ad-cat-respiratorio", nome: "Levodropropizina Xarope 6 mg/mL (Zyplo)", apres: "Xarope 6 mg/mL",
        kw: "levodropropizina zyplo antux xarope tosse seca",
        calc: pac => adultoAvisoIdade(pac, 12, "Levodropropizina na dose de adulto") || { v: "10 mL até 3x/dia", r: `${AD_RSP_UO}1) LEVODROPROPIZINA XAROPE 6 MG/ML ---------- 1 FR\nTOMAR 10 ML, VIA ORAL, SE TOSSE, ATÉ 3 VEZES AO DIA (INTERVALO MÍNIMO DE 6 HORAS), ENTRE AS REFEIÇÕES, POR ATÉ 7 DIAS.` },
        detalhes: { indicacao: "Tosse seca incômoda.", dose: "10 mL até 3 vezes ao dia, intervalo mínimo de 6 horas (bula). O Guia da UPA usa 15 mL de 6/6 horas: acima da bula, ficou a bula.", atencao: "No máximo 7 dias. Não usar com secreção brônquica abundante, insuficiência hepática grave, gestação e amamentação. Tem açúcar (diabético)." },
        ficha: {
            apresentacoes: "Xarope 6 mg/mL, frascos de 60, 120 e 200 mL.",
            indicacoes: "Tosse seca (não produtiva).",
            dose: "Adulto e maior de 12 anos: 10 mL até 3 vezes ao dia, intervalo mínimo de 6 horas.",
            doseMaxima: "30 mL (180 mg) por dia; no máximo 7 dias.",
            via: "Oral, entre as refeições, com o copo-medida.",
            contraindicacoes: "Alergia; redução dos movimentos ciliares; hipersecreção brônquica; insuficiência hepática grave; gestação e amamentação (só com orientação); uso prolongado.",
            efeitosAdversos: "Náusea, azia, diarreia, sonolência, cansaço, palpitação.",
            interacoes: "Sedativos e álcool (mais sonolência).",
            fonteRevisao: AD_UPA_FONTE("Zyplo (levodropropizina)", "16 e 17")
        }
    },
    "ad_ambroxol_xarope": {
        cat: "ad-cat-respiratorio", nome: "Ambroxol Xarope Adulto 30 mg/5 mL (Mucosolvan)", apres: "Xarope 6 mg/mL",
        kw: "ambroxol mucosolvan xarope expectorante mucolitico tosse secrecao",
        calc: pac => adultoAvisoIdade(pac, 12, "Ambroxol xarope adulto") || { v: "5 mL 8/8h", r: `${AD_RSP_UO}1) AMBROXOL XAROPE ADULTO 30 MG/5 ML -------- 1 FR\nTOMAR 5 ML, VIA ORAL, DE 8/8 HORAS, POR 5 DIAS.` },
        detalhes: { indicacao: "Tosse com secreção (expectorante); alivia a irritação da garganta.", dose: "5 mL de 8/8 horas por 5 dias (Guia da UPA e bula: 5 mL 3 vezes ao dia, até 14 dias).", atencao: "Contraindicado na intolerância à frutose. Parar se aparecer lesão de pele ou mucosa." },
        ficha: {
            apresentacoes: "Xarope adulto 6 mg/mL (30 mg/5 mL), 120 mL; xarope pediátrico; gotas.",
            indicacoes: "Doenças respiratórias com secreção espessa.",
            dose: "Adulto e maior de 12 anos: 5 mL 3 vezes ao dia (até 14 dias nas doenças agudas).",
            via: "Oral, com ou sem alimento.",
            contraindicacoes: "Alergia ao ambroxol; intolerância à frutose.",
            efeitosAdversos: "Náusea, alteração do paladar, dormência na boca e garganta; reação de pele grave (rara).",
            fonteRevisao: AD_UPA_FONTE("Mucosolvan (cloridrato de ambroxol)", "17")
        }
    },
    "ad_maresis": {
        cat: "ad-cat-respiratorio", nome: "Soro Fisiológico 0,9% Spray Nasal (Maresis)", apres: "Spray jato contínuo 100 mL",
        kw: "maresis soro fisiologico spray nasal lavagem jato continuo congestao",
        calc: () => ({ v: "1 jato", r: `${AD_RSP_NASAL}1) CLORETO DE SÓDIO 0,9% SPRAY NASAL (MARESIS) ---- 1 FR\nAPLICAR 1 JATO EM CADA NARINA, QUANTAS VEZES PRECISAR, PARA LIMPAR O NARIZ.` }),
        detalhes: { indicacao: "Congestão e secreção nasal (resfriado, sinusite, rinite).", dose: "1 jato em cada narina conforme a necessidade (Guia da UPA e bula: conforme a necessidade).", atencao: "Usar a válvula de adulto. Assoar o nariz depois, se preciso. Uso individual." },
        ficha: {
            apresentacoes: "Spray nasal de jato contínuo, cloreto de sódio 0,9%, 100 mL, com válvulas adulto e infantil.",
            indicacoes: "Higiene e descongestionamento nasal.",
            dose: "Aplicar nas narinas conforme a necessidade.",
            via: "Nasal.",
            contraindicacoes: "Alergia aos componentes.",
            fonteRevisao: AD_UPA_FONTE("Maresis (cloreto de sódio 0,9%)", "16")
        }
    },

    "ad_moxifloxacino_400": {
        cat: "ad-cat-respiratorio", nome: "Moxifloxacino 400 mg (Avalox)", apres: "Comprimido 400 mg",
        kw: "moxifloxacino avalox quinolona respiratoria pneumonia pac",
        calc: pac => adultoAvisoIdade(pac, 18, "Moxifloxacino") || { v: "1 cp/dia", r: `${AD_RSP_UO}1) MOXIFLOXACINO 400 MG --------------------- 7 CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, NO MESMO HORÁRIO, POR 7 DIAS.` },
        detalhes: { indicacao: "Pneumonia adquirida na comunidade leve (alternativa).", dose: "400 mg 1 vez ao dia por 7 dias (Guia da UPA; bula: 400 mg 1 vez ao dia, 10 dias na pneumonia, 7 na sinusite, 5 na bronquite).", atencao: "Não passar de 1 comprimido por dia. Contraindicado em menor de 18 anos, gestação e amamentação. QT longo, tendinite, piora da miastenia." },
        ficha: {
            apresentacoes: "Comprimido revestido 400 mg; solução injetável.",
            indicacoes: "Pneumonia adquirida na comunidade, sinusite aguda, exacerbação da bronquite crônica, infecções de pele, DIP não complicada, infecções intra-abdominais complicadas.",
            dose: "400 mg 1 vez ao dia. Duração: bronquite 5 dias; pneumonia 10 dias; sinusite 7 dias; pele não complicada 7 dias; DIP 14 dias.",
            doseMaxima: "400 mg por dia.",
            via: "Oral, com líquido, com ou sem alimento; não partir nem mastigar.",
            contraindicacoes: "Alergia a quinolonas; gestação e amamentação; menores de 18 anos.",
            idosos: "Sem ajuste de dose.",
            ajusteRenal: "Sem ajuste (inclusive em diálise).",
            ajusteHepatico: "Sem ajuste.",
            efeitosAdversos: "Náusea, diarreia, tontura, cefaleia; prolongamento do QT, tendinite e ruptura de tendão, neuropatia, alteração da glicemia, colite por C. difficile.",
            interacoes: "Antiácidos, ferro, zinco e sucralfato (tomar o moxifloxacino 4 horas antes ou 8 horas depois); outros remédios que prolongam o QT; varfarina.",
            fonteRevisao: AD_UPA_FONTE("Avalox (moxifloxacino)", "19")
        }
    }
});
