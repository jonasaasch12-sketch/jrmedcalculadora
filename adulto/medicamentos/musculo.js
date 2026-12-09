// =====================================================
// ADULTO · MUSCULOESQUELÉTICAS — cat: "ad-cat-musculo" (12/2026, pedido do Dr. Jonas: "pegar todo o material de dose" do manual do PS).
// Doses e durações: Manual de Prescrição Pronto Socorro (Medroute, p. 58 a 63), enviado pelo Dr. Jonas. Ficha: bula via Consulta Remédios.
// =====================================================
const AD_MSK_CR = "via Consulta Remédios, consultada em 12/2026";
const AD_MSK_PS = "Manual de Prescrição Pronto Socorro (Medroute, p. 58 a 63 e 76), enviado pelo Dr. Jonas em 12/2026";
const AD_MSK_UO = "USO ORAL\n\n";
const AD_MSK_FONTE = (bula) => `Dose e duração: ${AD_MSK_PS}. Ficha: bula ${bula}, ${AD_MSK_CR}.`;

registrarMedicamentosAdulto({
    // ---------- Alta ----------
    "ad_naproxeno_500_12h": {
        cat: "ad-cat-musculo", nome: "Naproxeno 500 mg de 12/12 h", apres: "Comprimido 500 mg (Naprosyn)",
        kw: "naproxeno naprosyn flanax aine anti-inflamatorio lombalgia cervicalgia mialgia costocondrite gota",
        opcoes: [{ id: "4", rotulo: "4 dias" }, { id: "5", rotulo: "5 dias (gota)" }],
        calc: (pac, opcao) => adultoAvisoIdade(pac, 12, "Naproxeno 500 mg") || { v: "1 cp 12/12h", r: `${AD_MSK_UO}1) NAPROXENO 500 MG ------------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, COM ALIMENTO, DE 12/12 HORAS, POR ${opcao === "5" ? 5 : 4} DIAS.` },
        detalhes: { indicacao: "Lombalgia, cervicalgia, dorsalgia, mialgia, costocondrite (4 dias); crise de gota (5 dias).", dose: "500 mg de 12/12 horas (manual do PS; bula Naprosyn: 250 a 500 mg 2 vezes ao dia).", atencao: "Não usar com ClCr < 30, úlcera ou sangramento digestivo, insuficiência cardíaca grave. Evitar na gestação e amamentação." },
        ficha: {
            apresentacoes: "Comprimido 250 mg e 500 mg.",
            indicacoes: "Dor e inflamação musculoesquelética; gota aguda; dismenorreia.",
            dose: "250 ou 500 mg 2 vezes ao dia. Gota: 750 mg e depois 250 mg de 8/8 horas até ceder.",
            via: "Oral; não partir.",
            contraindicacoes: "Alergia a AINE ou AAS; úlcera ou sangramento digestivo; insuficiência cardíaca grave; ClCr < 30; menores de 2 anos.",
            gestacao: "Não usar salvo necessidade; não amamentar.",
            idosos: "Mais sangramento digestivo; cautela.",
            ajusteRenal: "ClCr < 30: contraindicado.",
            efeitosAdversos: "Dispepsia, azia, náusea; úlcera e sangramento; edema, hipertensão; tontura; rash.",
            interacoes: "Varfarina, antiagregantes, ISRS e outros AINEs; metotrexato; lítio; furosemida e betabloqueadores.",
            fonteRevisao: AD_MSK_FONTE("Naprosyn (naproxeno)")
        }
    },
    "ad_ciclobenzaprina_cafeina": {
        cat: "ad-cat-musculo", nome: "Ciclobenzaprina 5 mg + Cafeína (Miosan CAF)", apres: "Comprimido 5 mg + 30 mg",
        kw: "ciclobenzaprina miosan caf relaxante muscular contratura lombalgia cervicalgia mialgia",
        calc: pac => adultoAvisoIdade(pac, 15, "Ciclobenzaprina") || { v: "1 cp à noite", r: `${AD_MSK_UO}1) CICLOBENZAPRINA 5 MG + CAFEÍNA 30 MG (MIOSAN CAF) --- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, À NOITE, 1 VEZ AO DIA, POR 4 DIAS.` },
        detalhes: { indicacao: "Contratura muscular: lombalgia, cervicalgia, dorsalgia, mialgia.", dose: "5 mg à noite por 4 dias (manual do PS; bula: 20 a 40 mg por dia, máximo 60 mg).", atencao: "Sonolência e boca seca. Contraindicada em glaucoma, retenção urinária, arritmia, pós-infarto, hipertireoidismo e com IMAO. Síndrome serotoninérgica com ISRS e tramadol." },
        ficha: {
            apresentacoes: "Comprimido 5 + 30 mg e 10 + 60 mg (ciclobenzaprina + cafeína).",
            indicacoes: "Espasmo muscular agudo de origem musculoesquelética.",
            dose: "20 a 40 mg de ciclobenzaprina por dia, em 2 a 4 tomadas.",
            doseMaxima: "60 mg por dia; mais de 2 a 3 semanas só com acompanhamento.",
            via: "Oral.",
            contraindicacoes: "Glaucoma; retenção urinária; pós-infarto; arritmia, bloqueio ou insuficiência cardíaca; hipertireoidismo; IMAO nos últimos 14 dias.",
            gestacao: "Não recomendada.",
            idosos: "Cautela.",
            ajusteHepatico: "Leve: cautela. Moderada a grave: não recomendada.",
            efeitosAdversos: "Sonolência, tontura, boca seca; fadiga, cefaleia, visão turva; arritmia e síndrome serotoninérgica (incomuns).",
            interacoes: "Álcool e depressores do SNC; IMAO; ISRS, tricíclicos, tramadol, bupropiona (serotoninérgica); quinolonas (cafeína).",
            fonteRevisao: AD_MSK_FONTE("Miosan CAF")
        }
    },
    "ad_colchicina_05": {
        cat: "ad-cat-musculo", nome: "Colchicina 0,5 mg (Crise de Gota)", apres: "Comprimido 0,5 mg",
        kw: "colchicina colchis gota crise artrite gotosa acido urico",
        calc: () => ({ v: "2 cp + 1 cp", r: `${AD_MSK_UO}1) COLCHICINA 0,5 MG ------------------------ 1 CX\nTOMAR 2 COMPRIMIDOS AGORA E MAIS 1 COMPRIMIDO DEPOIS DE 1 HORA. DEPOIS, TOMAR 1 COMPRIMIDO DE 12/12 HORAS ATÉ A CRISE PASSAR.` }),
        detalhes: { indicacao: "Crise aguda de gota.", dose: "1 mg, mais 0,5 mg após 1 hora, depois 0,5 mg de 12/12 horas até ceder (manual do PS; bula: total da crise abaixo de 7 mg).", atencao: "TFG 30 a 59: 0,5 mg 1 vez ao dia; 15 a 29: a cada 2 a 3 dias; < 15: contraindicada. Claritromicina, cetoconazol, ciclosporina e ritonavir: toxicidade grave. Diarreia é o 1º sinal de toxicidade. Não começar nem mudar o alopurinol na crise." },
        ficha: {
            apresentacoes: "Comprimido 0,5 mg.",
            indicacoes: "Crise de gota; profilaxia de crises.",
            dose: "Crise: 0,5 a 1,5 mg e depois 0,5 mg a cada 1 a 2 horas até aliviar. Profilaxia: 0,5 mg 1 a 3 vezes ao dia.",
            doseMaxima: "Abaixo de 7 mg na crise.",
            via: "Oral.",
            contraindicacoes: "Doença grave gastrointestinal, hepática, renal ou cardíaca; gestação; TFG < 15.",
            gestacao: "Contraindicada.",
            idosos: "Mais sensíveis à toxicidade.",
            ajusteRenal: "TFG 30 a 59: 0,5 mg 1 vez ao dia. TFG 15 a 29: 0,5 mg a cada 2 a 3 dias.",
            efeitosAdversos: "Diarreia, vômito, náusea, cólica; depressão medular, miopatia, rabdomiólise.",
            interacoes: "Claritromicina, cetoconazol, itraconazol, ritonavir, ciclosporina (toxicidade fatal); estatinas e fibratos (rabdomiólise).",
            fonteRevisao: AD_MSK_FONTE("Colchicina")
        }
    },

    // ---------- No PS ----------
    "ad_diclofenaco_im": {
        cat: "ad-cat-musculo", nome: "Diclofenaco 75 mg IM (Voltaren)", apres: "Ampola 75 mg/3 mL",
        kw: "diclofenaco voltaren injetavel intramuscular aine lombalgia cervicalgia dor colica",
        calc: () => ({ v: "75 mg IM", r: `VIA INTRAMUSCULAR\n\n1) DICLOFENACO SÓDICO 75 MG/3 ML: APLICAR 1 AMPOLA, IM PROFUNDO NO GLÚTEO, AGORA.` }),
        detalhes: { indicacao: "Lombalgia, cervicalgia, dorsalgia no PS.", dose: "75 mg IM agora (manual do PS e bula).", atencao: "Só IM no glúteo (nunca no braço). Máximo 150 mg por dia e 2 dias de injetável. Contraindicado na suspeita de dengue, úlcera, insuficiência renal, hepática ou cardíaca grave e no 3º trimestre." },
        ficha: {
            apresentacoes: "Ampola 75 mg/3 mL (25 mg/mL).",
            indicacoes: "Dor e inflamação agudas; cólica renal e biliar.",
            dose: "75 mg IM 1 vez ao dia; casos graves, 2 ampolas no dia em glúteos diferentes.",
            doseMaxima: "150 mg por dia; injetável por no máximo 2 dias.",
            via: "Somente IM profunda no glúteo.",
            contraindicacoes: "Alergia a AINE ou AAS; úlcera ou sangramento digestivo; insuficiência hepática, renal ou cardíaca grave; 3º trimestre; suspeita de dengue.",
            gestacao: "Contraindicado no 3º trimestre e na amamentação.",
            idosos: "Menor dose possível.",
            efeitosAdversos: "Cefaleia, tontura, náusea, dispepsia, dor no local; graves: infarto, sangramento digestivo, hepatite, lesão renal, síndrome de Nicolau.",
            interacoes: "Lítio, digoxina, diuréticos, IECA, anticoagulantes, outros AINEs e corticoides, metotrexato, ciclosporina.",
            fonteRevisao: AD_MSK_FONTE("Voltaren injetável (diclofenaco)")
        }
    },
    "ad_tiocolchicosideo_im": {
        cat: "ad-cat-musculo", nome: "Tiocolchicosídeo 4 mg IM (Coltrax)", apres: "Ampola 4 mg/2 mL",
        kw: "tiocolchicosideo coltrax relaxante muscular intramuscular contratura lombalgia cervicalgia",
        calc: pac => adultoAvisoIdade(pac, 16, "Tiocolchicosídeo") || { v: "4 mg IM", r: `VIA INTRAMUSCULAR\n\n1) TIOCOLCHICOSÍDEO 4 MG/2 ML: APLICAR 1 AMPOLA, IM, AGORA.` },
        detalhes: { indicacao: "Lombalgia ou cervicalgia com contratura muscular.", dose: "4 mg IM agora (manual do PS; bula: 4 mg de 12/12 horas, até 5 dias).", atencao: "Contraindicado na gestação, amamentação e em mulher em idade fértil sem contracepção. Hepatite grave com AINE ou paracetamol: cautela." },
        ficha: {
            apresentacoes: "Ampola 4 mg/2 mL.",
            indicacoes: "Contratura muscular dolorosa.",
            dose: "4 mg IM de 12/12 horas.",
            doseMaxima: "8 mg por dia; no máximo 5 dias.",
            via: "Somente IM.",
            contraindicacoes: "Alergia a tiocolchicosídeo ou colchicina; gestação; amamentação; idade fértil sem contracepção (homens também, até 3 meses depois); menores de 16 anos.",
            gestacao: "Contraindicado (teratogênico em animais).",
            efeitosAdversos: "Sonolência, diarreia, dor de estômago; convulsão, hepatite; anafilaxia, síncope vasovagal, síndrome de Nicolau.",
            interacoes: "AINEs e paracetamol (hepatite); benzodiazepínicos.",
            fonteRevisao: AD_MSK_FONTE("Coltrax (tiocolchicosídeo)")
        }
    },

    // ---------- Guia da UPA 2026: relaxantes musculares e associações ----------
    "ad_ciclobenzaprina": {
        cat: "ad-cat-musculo", nome: "Ciclobenzaprina (Miosan)", apres: "Comprimido 5 mg ou 10 mg",
        kw: "ciclobenzaprina miosan relaxante muscular lombalgia torcicolo contratura",
        opcoes: [{ id: "10", rotulo: "10 mg" }, { id: "5", rotulo: "5 mg" }],
        calc: (pac, op) => adultoAvisoIdade(pac, 18, "Ciclobenzaprina") || { v: `1 cp ${op === "5" ? 5 : 10} mg à noite`, r: `${AD_MSK_UO}1) CLORIDRATO DE CICLOBENZAPRINA ${op === "5" ? 5 : 10} MG -------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, À NOITE, ANTES DE DORMIR, POR 5 DIAS.` },
        detalhes: { indicacao: "Contratura muscular (lombalgia, torcicolo).", dose: "5 ou 10 mg à noite por 5 dias (Guia da UPA; bula: 20 a 40 mg por dia em 2 a 4 tomadas).", atencao: "Máximo 60 mg por dia. Dá sono e boca seca. Contraindicada no glaucoma, retenção urinária, pós-infarto, arritmia, hipertireoidismo e com IMAO." },
        ficha: {
            apresentacoes: "Comprimido revestido 5 mg e 10 mg.",
            indicacoes: "Espasmo muscular de origem musculoesquelética.",
            dose: "20 a 40 mg por dia, em 2 a 4 tomadas.",
            doseMaxima: "60 mg por dia; mais de 2 a 3 semanas, só com acompanhamento.",
            via: "Oral.",
            contraindicacoes: "Alergia; glaucoma; retenção urinária; pós-infarto; arritmia, bloqueio ou insuficiência cardíaca; hipertireoidismo; IMAO nos últimos 14 dias.",
            idosos: "Mais sonolência e confusão.",
            efeitosAdversos: "Sonolência, boca seca, tontura, fadiga.",
            interacoes: "IMAO (contraindicado); álcool e depressores do SNC; tramadol e antidepressivos (síndrome serotoninérgica).",
            fonteRevisao: AD_UPA_FONTE("Miosan (ciclobenzaprina)", "98 a 101")
        }
    },
    "ad_dorflex": {
        cat: "ad-cat-musculo", nome: "Dipirona + Orfenadrina + Cafeína (Dorflex)", apres: "Comprimido 300 mg + 35 mg + 50 mg",
        kw: "dorflex dipirona orfenadrina cafeina relaxante muscular dor muscular lombalgia torcicolo",
        calc: pac => adultoAvisoIdade(pac, 18, "Dorflex") || { v: "2 cp 6/6h", r: `${AD_MSK_UO}1) DIPIRONA 300 MG + ORFENADRINA 35 MG + CAFEÍNA 50 MG (DORFLEX) --- 1 CX\nTOMAR 2 COMPRIMIDOS, VIA ORAL, DE 6/6 HORAS, SE DOR.` },
        detalhes: { indicacao: "Dor muscular e contratura (lombalgia, torcicolo).", dose: "2 comprimidos de 6/6 horas, se dor (Guia da UPA e bula: 1 a 2 comprimidos 3 a 4 vezes ao dia).", atencao: "Não passar de 8 comprimidos por dia. Contraindicado no glaucoma, retenção urinária, miastenia, obstrução intestinal e alergia à dipirona." },
        ficha: {
            apresentacoes: "Comprimido dipirona 300 mg + citrato de orfenadrina 35 mg + cafeína 50 mg; gotas.",
            indicacoes: "Dor associada a contratura muscular, inclusive cefaleia tensional.",
            dose: "1 a 2 comprimidos, 3 a 4 vezes ao dia.",
            via: "Oral, com meio a um copo de líquido.",
            contraindicacoes: "Alergia à dipirona ou pirazolonas (inclusive agranulocitose prévia); glaucoma; obstrução pilórica ou intestinal; acalasia; hipertrofia prostática ou obstrução vesical; miastenia gravis; porfiria; deficiência de G6PD.",
            efeitosAdversos: "Boca seca, sonolência, taquicardia, náusea; agranulocitose e queda da pressão (raros).",
            interacoes: "Álcool; clorpromazina (hipotermia); ciclosporina; metotrexato.",
            fonteRevisao: AD_UPA_FONTE("Dorflex (dipirona + orfenadrina + cafeína)", "99 e 100")
        }
    },
    "ad_dorilax": {
        cat: "ad-cat-musculo", nome: "Paracetamol + Carisoprodol + Cafeína (Dorilax)", apres: "Comprimido 350 mg + 150 mg + 50 mg",
        kw: "dorilax paracetamol carisoprodol cafeina relaxante muscular lombalgia torcicolo dor muscular",
        calc: pac => adultoAvisoIdade(pac, 18, "Dorilax") || { v: "2 cp 6/6h", r: `${AD_MSK_UO}1) PARACETAMOL 350 MG + CARISOPRODOL 150 MG + CAFEÍNA 50 MG (DORILAX) --- 1 CX\nTOMAR 2 COMPRIMIDOS, VIA ORAL, DE 6/6 HORAS, SE DOR.` },
        detalhes: { indicacao: "Dor muscular e contratura (lombalgia, torcicolo, trauma).", dose: "2 comprimidos de 6/6 horas, se dor (Guia da UPA e bula: 1 a 2 comprimidos 2 a 4 vezes ao dia).", atencao: "Máximo 8 comprimidos por dia. Não somar com outro remédio que tenha paracetamol. Contraindicado na miastenia, porfiria e discrasia sanguínea." },
        ficha: {
            apresentacoes: "Comprimido paracetamol 350 mg + carisoprodol 150 mg + cafeína 50 mg.",
            indicacoes: "Dor e contratura musculares.",
            dose: "1 a 2 comprimidos, 2 a 4 vezes ao dia.",
            doseMaxima: "8 comprimidos por dia.",
            via: "Oral, com líquido.",
            contraindicacoes: "Alergia aos componentes; miastenia gravis; discrasias sanguíneas; porfiria aguda intermitente; insuficiência hepática ou renal grave; menores de 12 anos.",
            efeitosAdversos: "Sonolência, tontura, náusea, taquicardia.",
            interacoes: "Álcool e depressores do SNC; outros remédios com paracetamol.",
            fonteRevisao: AD_UPA_FONTE("Dorilax (paracetamol + carisoprodol + cafeína)", "98 a 100")
        }
    },
    "ad_torsilax": {
        cat: "ad-cat-musculo", nome: "Carisoprodol + Diclofenaco + Paracetamol + Cafeína (Torsilax)", apres: "Comprimido 125 + 50 + 300 + 30 mg",
        kw: "torsilax tandrilax beserol carisoprodol diclofenaco paracetamol cafeina relaxante muscular lombalgia",
        calc: pac => adultoAvisoIdade(pac, 18, "Torsilax") || { v: "1 cp 12/12h", r: `${AD_MSK_UO}1) CARISOPRODOL 125 MG + DICLOFENACO 50 MG + PARACETAMOL 300 MG + CAFEÍNA 30 MG --- 10 CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, JUNTO DAS REFEIÇÕES, POR ATÉ 5 DIAS.` },
        detalhes: { indicacao: "Dor e contratura muscular com inflamação (lombalgia, torcicolo).", dose: "1 comprimido de 12/12 horas por até 5 dias (Guia da UPA; bula: 1 comprimido a cada 12 horas, no máximo a cada 8 horas, até 10 dias).", atencao: "Tem diclofenaco: mesmas contraindicações dos AINEs (úlcera, rim, coração, dengue, 3º trimestre). Não somar com outro paracetamol ou AINE." },
        ficha: {
            apresentacoes: "Comprimido carisoprodol 125 mg + diclofenaco sódico 50 mg + paracetamol 300 mg + cafeína 30 mg.",
            indicacoes: "Reumatismo, lombalgia, crise aguda de gota, contratura muscular e dor inflamatória.",
            dose: "1 comprimido a cada 12 horas; no máximo 1 a cada 8 horas (3 por dia). Sempre que possível, até 10 dias.",
            doseMaxima: "3 comprimidos por dia.",
            via: "Oral, inteiro, junto às refeições.",
            contraindicacoes: "Alergia aos componentes ou a AINE/AAS (asma, urticária, rinite); úlcera; insuficiência cardíaca, hepática ou renal grave; hipertensão grave; discrasias, porfiria, miastenia; gestação e amamentação; menores de 14 anos.",
            efeitosAdversos: "Dispepsia, náusea, sonolência, tontura; sangramento digestivo.",
            interacoes: "Anticoagulantes, outros AINEs, lítio, metotrexato, diuréticos; álcool e depressores do SNC.",
            fonteRevisao: AD_UPA_FONTE("Torsilax (carisoprodol + diclofenaco + paracetamol + cafeína)", "99 e 100")
        }
    },
    "ad_alginac": {
        cat: "ad-cat-musculo", nome: "Diclofenaco + Vitaminas B1, B6 e B12 (Alginac 1000)", apres: "Comprimido 50 mg + 50 mg + 50 mg + 1.000 mcg",
        kw: "alginac diclofenaco tiamina piridoxina cianocobalamina vitamina b dor lombalgia ciatalgia",
        calc: pac => adultoAvisoIdade(pac, 18, "Alginac") || { v: "1 cp 8/8h", r: `${AD_MSK_UO}1) DICLOFENACO SÓDICO 50 MG + VITAMINAS B1, B6 E B12 (ALGINAC 1000) --- 15 CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 8/8 HORAS, APÓS AS REFEIÇÕES, POR 5 DIAS.` },
        detalhes: { indicacao: "Lombalgia e lombociatalgia.", dose: "1 comprimido de 8/8 horas por 5 dias (Guia da UPA e bula: 1 comprimido 2 a 3 vezes ao dia).", atencao: "Tem diclofenaco: contraindicado na úlcera, sangramento, asma com AINE, insuficiência renal (ClCr abaixo de 30) ou hepática grave." },
        ficha: {
            apresentacoes: "Comprimido revestido diclofenaco sódico 50 mg + tiamina 50 mg + piridoxina 50 mg + cianocobalamina 1.000 mcg; liberação retardada; injetável.",
            indicacoes: "Dor e inflamação com componente neurítico (lombalgia, ciatalgia).",
            dose: "1 comprimido 2 a 3 vezes ao dia, após as refeições.",
            via: "Oral, inteiro, com líquido.",
            contraindicacoes: "Broncoespasmo, asma, rinite ou urticária com AINE; úlcera ou sangramento; sangramento cerebral; insuficiência renal grave (ClCr < 30) ou hepática grave; insuficiência cardíaca grave; 3º trimestre.",
            efeitosAdversos: "Dispepsia, náusea, dor abdominal, cefaleia, tontura.",
            interacoes: "Levodopa (piridoxina reduz o efeito); anticoagulantes; outros AINEs; lítio; metotrexato.",
            fonteRevisao: AD_UPA_FONTE("Alginac (diclofenaco + vitaminas do complexo B)", "98 e 101")
        }
    }
});
