// =====================================================
// ADULTO · NEUROLÓGICAS E PSIQUIÁTRICAS — cat: "ad-cat-neuro" (12/2026, pedido do Dr. Jonas: "pegar todo o material de dose" do manual do PS).
// Doses e durações: Manual de Prescrição Pronto Socorro (Medroute, p. 75 a 82), enviado pelo Dr. Jonas. Ficha: bula via Consulta Remédios.
// Sumatriptano 6 mg SC ficou de fora: a bula da apresentação injetável não foi encontrada.
// =====================================================
const AD_NEU_CR = "via Consulta Remédios, consultada em 12/2026";
const AD_NEU_PS = "Manual de Prescrição Pronto Socorro (Medroute, p. 75 a 82), enviado pelo Dr. Jonas em 12/2026";
const AD_NEU_UO = "USO ORAL\n\n";
const AD_NEU_FONTE = (bula) => `Dose e duração: ${AD_NEU_PS}. Ficha: bula ${bula}, ${AD_NEU_CR}.`;

const AD_FICHA_DIAZEPAM = {
    apresentacoes: "Comprimido 5 e 10 mg; ampola 10 mg/2 mL (5 mg/mL).",
    indicacoes: "Ansiedade, agitação, abstinência alcoólica, espasmo muscular, convulsão.",
    dose: "Oral: 5 a 10 mg por dose, 5 a 20 mg por dia. EV: 2 a 20 mg conforme a indicação; agitação 0,1 a 0,2 mg/kg.",
    doseMaxima: "Oral: 20 mg por dia (ansiedade).",
    via: "Oral; EV lenta (0,5 a 1 mL por minuto); IM.",
    contraindicacoes: "Alergia a benzodiazepínicos; insuficiência respiratória grave; insuficiência hepática grave; apneia do sono; miastenia; glaucoma de ângulo fechado.",
    gestacao: "Categoria C; não amamentar.",
    idosos: "Doses menores; EV com extremo cuidado (apneia).",
    ajusteRenal: "Sem ajuste.",
    ajusteHepatico: "Grave: evitar. Leve a moderada: menor dose.",
    efeitosAdversos: "Sonolência, ataxia, confusão, amnésia, hipotensão, depressão respiratória; flebite (EV rápido).",
    interacoes: "Álcool, opioides e outros depressores do SNC; fluconazol, omeprazol, cimetidina (mais efeito); rifampicina, carbamazepina (menos)."
};

registrarMedicamentosAdulto({
    // ---------- Agitação psicomotora (no PS) ----------
    "ad_diazepam_vo": {
        cat: "ad-cat-neuro", nome: "Diazepam VO (Agitação/Ansiedade)", apres: "Comprimido 5 mg ou 10 mg",
        kw: "diazepam valium benzodiazepinico agitacao psicomotora ansiedade crise oral",
        opcoes: [{ id: "5", rotulo: "5 mg" }, { id: "10", rotulo: "10 mg" }],
        calc: (pac, opcao) => adultoAvisoIdade(pac, 12, "Diazepam") || { v: `${opcao === "10" ? 10 : 5} mg`, r: `${AD_NEU_UO}1) DIAZEPAM ${opcao === "10" ? 10 : 5} MG: 1 COMPRIMIDO, VIA ORAL, AGORA. REAVALIAR.` },
        detalhes: { indicacao: "Agitação psicomotora (via oral é a preferência) e crise de ansiedade intensa.", dose: "5 a 10 mg VO; máximo 20 mg por dia (manual do PS e bula).", atencao: "Intoxicação por álcool: não usar benzodiazepínico (preferir haloperidol). Depressão respiratória com opioide." },
        ficha: Object.assign({}, AD_FICHA_DIAZEPAM, { fonteRevisao: AD_NEU_FONTE("Diazepam / Valium") })
    },
    "ad_clonazepam_vo": {
        cat: "ad-cat-neuro", nome: "Clonazepam VO (Rivotril)", apres: "Comprimido 0,5 mg ou gotas 2,5 mg/mL",
        kw: "clonazepam rivotril benzodiazepinico agitacao ansiedade crise panico gotas",
        opcoes: [{ id: "cp", rotulo: "Comprimido" }, { id: "gts", rotulo: "Gotas" }],
        calc: (pac, opcao) => opcao === "gts"
            ? { v: "5 gotas", r: `${AD_NEU_UO}1) CLONAZEPAM 2,5 MG/ML GOTAS: 5 GOTAS (0,5 MG), VIA ORAL, AGORA. REAVALIAR.` }
            : { v: "0,5 mg", r: `${AD_NEU_UO}1) CLONAZEPAM 0,5 MG: 1 COMPRIMIDO, VIA ORAL, AGORA. REAVALIAR.` },
        detalhes: { indicacao: "Crise de ansiedade intensa ou refratária; agitação psicomotora.", dose: "0,5 mg VO e reavaliar (manual do PS; bula: ansiedade 0,25 a 4 mg por dia). Gotas: 2,5 mg/mL, cada gota = 0,1 mg.", atencao: "O manual escreve gotas de 2 mg/mL; a bula do Rivotril é 2,5 mg/mL (5 gotas = 0,5 mg). Intoxicação por álcool: não usar." },
        ficha: {
            apresentacoes: "Comprimido 0,5 e 2 mg; gotas 2,5 mg/mL (1 gota = 0,1 mg).",
            indicacoes: "Transtorno do pânico, ansiedade, epilepsia.",
            dose: "Ansiedade: 0,25 a 4 mg por dia, em geral 0,5 a 1,5 mg por dia em 3 tomadas.",
            via: "Oral.",
            contraindicacoes: "Alergia; insuficiência respiratória grave; insuficiência hepática grave; glaucoma de ângulo fechado.",
            gestacao: "Só com indicação absoluta; suspender a amamentação.",
            idosos: "Menor dose.",
            ajusteHepatico: "Grave: contraindicado.",
            efeitosAdversos: "Sonolência, tontura, perda de coordenação, amnésia, reação paradoxal; dependência.",
            interacoes: "Álcool, opioides e depressores do SNC.",
            fonteRevisao: AD_NEU_FONTE("Rivotril (clonazepam)")
        }
    },
    "ad_alprazolam_05": {
        cat: "ad-cat-neuro", nome: "Alprazolam 0,5 mg (Frontal)", apres: "Comprimido 0,5 mg",
        kw: "alprazolam frontal benzodiazepinico ansiedade crise panico",
        calc: pac => adultoAvisoIdade(pac, 18, "Alprazolam") || { v: "0,5 mg", r: `${AD_NEU_UO}1) ALPRAZOLAM 0,5 MG: 1 COMPRIMIDO, VIA ORAL, AGORA. REAVALIAR.` },
        detalhes: { indicacao: "Crise de ansiedade intensa ou refratária.", dose: "0,5 mg VO e reavaliar (manual do PS; bula: 0,25 a 0,5 mg 3 vezes ao dia).", atencao: "Contraindicado com opioide (depressão respiratória) e na miastenia. Idoso: 0,25 mg." },
        ficha: {
            apresentacoes: "Comprimido 0,25, 0,5, 1 e 2 mg.",
            indicacoes: "Ansiedade; transtorno do pânico.",
            dose: "Ansiedade: 0,25 a 0,5 mg 3 vezes ao dia (0,5 a 4 mg por dia).",
            via: "Oral.",
            contraindicacoes: "Alergia; miastenia; glaucoma de ângulo fechado; menores de 18 anos; amamentação; uso com opioide.",
            gestacao: "Só com orientação.",
            idosos: "Começar com 0,25 mg 2 a 3 vezes ao dia.",
            efeitosAdversos: "Sedação, ataxia, prejuízo de memória, fala arrastada; abstinência com convulsão se parar de repente.",
            interacoes: "Álcool, opioides; cetoconazol, itraconazol, fluvoxamina, macrolídeos (mais efeito).",
            fonteRevisao: AD_NEU_FONTE("Frontal (alprazolam)")
        }
    },
    "ad_haloperidol_im": {
        cat: "ad-cat-neuro", nome: "Haloperidol 5 mg IM (Haldol)", apres: "Ampola 5 mg/mL",
        kw: "haloperidol haldol antipsicotico agitacao psicomotora intramuscular delirium intoxicacao alcool",
        calc: () => ({ v: "5 mg IM", r: `VIA INTRAMUSCULAR\n\n1) HALOPERIDOL 5 MG/ML: 1 ML (5 MG), IM, AGORA. PODE REPETIR APÓS 1 HORA SE NECESSÁRIO.` }),
        detalhes: { indicacao: "Agitação psicomotora; preferir na intoxicação por álcool.", dose: "5 mg IM (manual do PS e bula: 2,5 a 5 mg IM). O manual repete a cada 30 minutos até 30 mg por dia; a bula fala em repetir de hora em hora: ficou a bula.", atencao: "Extrapiramidal (distonia), QT longo, síndrome neuroléptica maligna. Contraindicado em Parkinson, coma e demência com corpos de Lewy. Idoso: dose menor." },
        ficha: {
            apresentacoes: "Ampola 5 mg/mL; comprimido 1 e 5 mg; gotas 2 mg/mL.",
            indicacoes: "Agitação psicomotora, psicose, delirium.",
            dose: "Agitação aguda: 2,5 a 5 mg IM; repetir de hora em hora se preciso (ou de 4/8 horas); passar para via oral assim que possível.",
            via: "IM (injetável).",
            contraindicacoes: "Coma; depressão do SNC por álcool ou outros; Parkinson; demência com corpos de Lewy; paralisia supranuclear progressiva.",
            gestacao: "Categoria C.",
            idosos: "Doses menores; mais mortalidade na demência.",
            efeitosAdversos: "Extrapiramidais, distonia, sedação, hipotensão; raros: síndrome neuroléptica maligna, QT longo, arritmia.",
            interacoes: "Remédios que prolongam o QT; cetoconazol, fluoxetina, paroxetina (mais efeito); carbamazepina, rifampicina (menos); levodopa.",
            fonteRevisao: AD_NEU_FONTE("Haloperidol")
        }
    },
    "ad_midazolam_5": {
        cat: "ad-cat-neuro", nome: "Midazolam 5 mg IM ou EV (Dormonid)", apres: "Ampola 5 mg/mL",
        kw: "midazolam dormonid benzodiazepinico agitacao psicomotora sedacao intramuscular endovenoso",
        opcoes: [{ id: "im", rotulo: "IM" }, { id: "ev", rotulo: "EV" }],
        calc: (pac, opcao) => opcao === "ev"
            ? { v: "5 mg EV", r: `VIA ENDOVENOSA\n\n1) MIDAZOLAM 5 MG/ML: 1 ML (5 MG), EV EM BOLUS LENTO, AGORA. MONITORAR A RESPIRAÇÃO.` }
            : { v: "5 mg IM", r: `VIA INTRAMUSCULAR\n\n1) MIDAZOLAM 5 MG/ML: 1 ML (5 MG), IM, AGORA. MONITORAR A RESPIRAÇÃO.` },
        detalhes: { indicacao: "Agitação psicomotora grave.", dose: "5 mg IM ou EV lento (manual do PS; bula: dose individualizada até a sedação).", atencao: "O manual escreve ampola 5 mg/5 mL; a ampola do Dormonid é 5 mg/mL: 5 mg = 1 mL. Depressão respiratória e apneia: oxímetro e ventilação à mão. Intoxicação por álcool: não usar." },
        ficha: {
            apresentacoes: "Ampola 5 mg/mL (3 mL = 15 mg; 10 mL = 50 mg).",
            indicacoes: "Sedação, pré-medicação, indução anestésica.",
            dose: "Individualizada até a sedação desejada; idosos 2 a 3 mg IM.",
            via: "EV lenta, IM.",
            contraindicacoes: "Alergia a benzodiazepínicos.",
            gestacao: "Não usar no 1º trimestre; suspender amamentação por 24 horas.",
            idosos: "Doses menores; mais eventos cardiorrespiratórios.",
            ajusteRenal: "Metabólito acumula na insuficiência grave.",
            ajusteHepatico: "Doses menores na cirrose.",
            efeitosAdversos: "Depressão respiratória, apneia, hipotensão, sedação prolongada, agitação paradoxal.",
            interacoes: "Cetoconazol, fluconazol, claritromicina, ritonavir, diltiazem (mais efeito); opioides e depressores do SNC.",
            fonteRevisao: AD_NEU_FONTE("Dormonid (midazolam)")
        }
    },
    "ad_diazepam_ev": {
        cat: "ad-cat-neuro", nome: "Diazepam 10 mg EV", apres: "Ampola 10 mg/2 mL (Compaz)",
        kw: "diazepam compaz benzodiazepinico agitacao psicomotora endovenoso",
        calc: () => ({ v: "10 mg EV", r: `VIA ENDOVENOSA\n\n1) DIAZEPAM 5 MG/ML: 2 ML (10 MG), EV LENTO (1 ML POR MINUTO), AGORA. MONITORAR A RESPIRAÇÃO.` }),
        detalhes: { indicacao: "Agitação psicomotora grave com acesso venoso.", dose: "10 mg EV lento (manual do PS; bula: agitação 0,1 a 0,2 mg/kg EV).", atencao: "Apneia e parada: reanimação à mão. Não misturar com outras soluções. Intoxicação por álcool: não usar." },
        ficha: Object.assign({}, AD_FICHA_DIAZEPAM, { fonteRevisao: AD_NEU_FONTE("Compaz injetável (diazepam)") })
    },

    // ---------- Ansiedade: alta ----------
    "ad_passiflora": {
        cat: "ad-cat-neuro", nome: "Passiflora + Crataegus + Salix (Pasalix)", apres: "Comprimido",
        kw: "passiflora pasalix calman fitoterapico ansiedade calmante",
        calc: pac => adultoAvisoIdade(pac, 12, "Pasalix") || { v: "1 cp 12/12h", r: `${AD_NEU_UO}1) PASSIFLORA + CRATAEGUS + SALIX (PASALIX) --- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, POR 3 DIAS.` },
        detalhes: { indicacao: "Alta após crise de ansiedade.", dose: "1 comprimido de 12/12 horas por 3 dias (manual do PS; bula: 1 a 2 comprimidos 1 a 2 vezes ao dia).", atencao: "Tem salgueiro (salicilato): não usar com AAS, anticoagulante, úlcera ou sangramento. Sonolência. Encaminhar para psicoterapia." },
        ficha: {
            apresentacoes: "Comprimido (passiflora 100 mg + crataegus 30 mg + salix 100 mg).",
            indicacoes: "Ansiedade leve, irritabilidade, insônia.",
            dose: "1 a 2 comprimidos, 1 a 2 vezes ao dia.",
            via: "Oral.",
            contraindicacoes: "Alergia (também a AAS); úlcera; distúrbio de coagulação ou sangramento; uso com AAS, anticoagulante ou digitálico; álcool.",
            gestacao: "Não usar.",
            efeitosAdversos: "Dor de estômago, sedação, tontura, sudorese; raros: náusea, cefaleia, taquicardia.",
            interacoes: "Barbitúricos; IMAO; anticoagulantes; metotrexato.",
            fonteRevisao: AD_NEU_FONTE("Pasalix")
        }
    },

    // ---------- Cefaleia: alta ----------
    "ad_sumatriptano_50": {
        cat: "ad-cat-neuro", nome: "Sumatriptano 50 mg (Imigran)", apres: "Comprimido 50 mg",
        kw: "sumatriptano imigran sumax triptano enxaqueca migranea crise",
        calc: pac => adultoAvisoIdade(pac, 18, "Sumatriptano") || { v: "1 cp na crise", r: `${AD_NEU_UO}1) SUMATRIPTANO 50 MG ---------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, NO INÍCIO DA CRISE INTENSA. SE MELHORAR E A DOR VOLTAR, PODE REPETIR APÓS 2 HORAS. NÃO TOMAR MAIS DE 4 COMPRIMIDOS EM 24 HORAS.` },
        detalhes: { indicacao: "Crise de enxaqueca intensa e refratária.", dose: "50 mg; repetir após 2 horas se a dor voltar; máximo 200 mg em 24 horas (manual do PS e bula).", atencao: "Contraindicado em coronariopatia, AVC, hipertensão não controlada, enxaqueca hemiplégica ou basilar, com IMAO e com ergotamina. Não recomendado acima de 65 anos. Não usar opioide na enxaqueca." },
        ficha: {
            apresentacoes: "Comprimido 50 e 100 mg.",
            indicacoes: "Crise de enxaqueca.",
            dose: "50 mg (alguns 100 mg); 2ª dose após 2 horas só se a 1ª ajudou e a dor voltou.",
            doseMaxima: "200 mg em 24 horas.",
            via: "Oral.",
            contraindicacoes: "Cardiopatia isquêmica; doença vascular periférica; AVC ou AIT; hipertensão não controlada; enxaqueca basilar ou hemiplégica; doença hepática grave; IMAO; ergotamina ou outro triptano em 24 horas.",
            gestacao: "Não recomendado; não amamentar por 12 horas.",
            idosos: "Não recomendado acima de 65 anos.",
            efeitosAdversos: "Tontura, sonolência, rubor, aperto no peito ou na garganta, náusea; raros: infarto, convulsão.",
            interacoes: "IMAO; ISRS e IRSN (síndrome serotoninérgica); ergotamina; outros triptanos.",
            fonteRevisao: AD_NEU_FONTE("Imigran (sumatriptano)")
        }
    },

    // ---------- Paralisia facial periférica ----------
    "ad_prednisona_bell": {
        cat: "ad-cat-neuro", nome: "Prednisona 60 mg com Redução (Paralisia de Bell)", apres: "Comprimido 20 mg (Meticorten)",
        kw: "prednisona meticorten corticoide paralisia facial periferica bell",
        calc: () => ({ v: "60 mg/dia", r: `${AD_NEU_UO}1) PREDNISONA 20 MG ------------------------- 2 CX\nTOMAR DE MANHÃ, 1 VEZ AO DIA:\nDIA 1 A 5: 3 COMPRIMIDOS (60 MG).\nDIA 6: 2 E MEIO COMPRIMIDOS (50 MG).\nDIA 7: 2 COMPRIMIDOS (40 MG).\nDIA 8: 1 E MEIO COMPRIMIDO (30 MG).\nDIA 9: 1 COMPRIMIDO (20 MG).\nDIA 10: MEIO COMPRIMIDO (10 MG).` }),
        detalhes: { indicacao: "Paralisia facial periférica (de Bell).", dose: "60 mg por 5 dias e redução de 10 mg por dia até o dia 10 (manual do PS; bula: 5 a 60 mg por dia).", atencao: "Começar até 72 horas. Proteger o olho (colírio lubrificante e pomada à noite). Caso grave ou suspeita de zóster: associar valaciclovir 1 g de 8/8 h por 7 dias." },
        ficha: {
            apresentacoes: "Comprimido 5 mg e 20 mg.",
            indicacoes: "Doenças inflamatórias, alérgicas e neurológicas que respondem a corticoide.",
            dose: "5 a 60 mg por dia, de manhã.",
            via: "Oral.",
            contraindicacoes: "Micose sistêmica; alergia a corticoides.",
            gestacao: "Avaliar risco e benefício; passa para o leite.",
            efeitosAdversos: "Hiperglicemia, retenção de líquido, hipertensão, hipocalemia, úlcera, insônia, alteração de humor.",
            interacoes: "Fenobarbital, fenitoína, rifampicina; diuréticos; anticoagulantes; AINEs; antidiabéticos.",
            fonteRevisao: AD_NEU_FONTE("Meticorten (prednisona)")
        }
    },
    "ad_hialuronato_colirio": {
        cat: "ad-cat-neuro", nome: "Colírio Lubrificante sem Conservante (Hyabak)", apres: "Hialuronato de sódio 0,15%, 10 mL",
        kw: "hyabak hialuronato colirio lubrificante olho seco paralisia facial bell lagoftalmo",
        calc: () => ({ v: "1 gota SN", r: `USO OFTÁLMICO\n\n1) HIALURONATO DE SÓDIO 0,15% COLÍRIO (HYABAK) --- 1 FR\nPINGAR 1 GOTA NO OLHO AFETADO SEMPRE QUE NECESSÁRIO, DURANTE O DIA.` }),
        detalhes: { indicacao: "Proteção do olho na paralisia facial (olho que não fecha); olho seco.", dose: "1 gota quantas vezes precisar (manual do PS e bula).", atencao: "Esperar 10 minutos entre colírios diferentes." },
        ficha: {
            apresentacoes: "Colírio 0,15%, 10 mL, sem conservante.",
            indicacoes: "Lubrificação ocular.",
            dose: "1 gota sempre que necessário.",
            via: "Oftálmica.",
            contraindicacoes: "Alergia.",
            efeitosAdversos: "Irritação leve, ardor, visão turva passageira.",
            fonteRevisao: AD_NEU_FONTE("Hyabak")
        }
    },
    "ad_retinol_pomada_oftalmica": {
        cat: "ad-cat-neuro", nome: "Retinol Pomada Oftálmica (Epitezan)", apres: "Pomada 3,5 g",
        kw: "epitezan retinol vitamina a pomada oftalmica paralisia facial bell olho",
        calc: () => ({ v: "à noite", r: `USO OFTÁLMICO\n\n1) ACETATO DE RETINOL POMADA OFTÁLMICA (EPITEZAN) --- 1 BISNAGA\nAPLICAR 1 CM NO OLHO AFETADO ANTES DE DORMIR.` }),
        detalhes: { indicacao: "Paralisia facial com o olho que não fecha (proteção noturna).", dose: "Antes de dormir (manual do PS; bula: 1 cm 3 a 4 vezes ao dia).", atencao: "O Epitezan tem cloranfenicol: evitar uso longo (raro: anemia aplástica)." },
        ficha: {
            apresentacoes: "Pomada: retinol 10.000 UI/g + aminoácidos + metionina + cloranfenicol 5 mg/g, 3,5 g.",
            indicacoes: "Lesões da córnea e conjuntiva; proteção ocular.",
            dose: "1 cm no saco conjuntival 3 a 4 vezes ao dia.",
            via: "Oftálmica.",
            contraindicacoes: "Alergia; germes resistentes ao cloranfenicol.",
            efeitosAdversos: "Infecção por germes não sensíveis; raros: aplasia medular (cloranfenicol).",
            fonteRevisao: AD_NEU_FONTE("Epitezan")
        }
    },

    // ---------- Vertigem periférica ----------
    "ad_flunarizina_10": {
        cat: "ad-cat-neuro", nome: "Flunarizina 10 mg (Vertix)", apres: "Comprimido 10 mg",
        kw: "flunarizina vertix vertigem labirintite tontura",
        calc: () => ({ v: "1 cp/dia", r: `${AD_NEU_UO}1) FLUNARIZINA 10 MG ------------------------ 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, À NOITE, 1 VEZ AO DIA, POR 7 DIAS.` }),
        detalhes: { indicacao: "Vertigem periférica (labirintite).", dose: "10 mg 1 vez ao dia por 7 dias (manual do PS e bula: 10 mg à noite).", atencao: "Excluir causa central (HINTS). Sonolência; extrapiramidal em idosos. Contraindicada em Parkinson e depressão grave. Dramin B6 se tontura ou enjoo." },
        ficha: {
            apresentacoes: "Comprimido 10 mg; gotas 5 mg/mL.",
            indicacoes: "Vertigem; profilaxia de enxaqueca.",
            dose: "10 mg à noite (até 10 mg 2 vezes ao dia).",
            via: "Oral.",
            contraindicacoes: "Alergia a flunarizina ou cinarizina; AVC agudo; doença cardíaca descompensada; parkinsonismo; depressão grave.",
            gestacao: "Não recomendada.",
            idosos: "Mais risco extrapiramidal.",
            ajusteHepatico: "Considerar redução.",
            efeitosAdversos: "Sonolência, astenia, visão turva, ganho de peso; extrapiramidal; depressão.",
            interacoes: "Álcool e depressores do SNC; anticonvulsivantes; betabloqueadores; amiodarona.",
            fonteRevisao: AD_NEU_FONTE("Vertix (flunarizina)")
        }
    }
});
