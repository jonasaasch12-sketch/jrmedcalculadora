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

function adMidazolamSed(pac, op) {
    const p = adultoPeso(pac); if (!p) return adultoPedePeso("o midazolam");
    /* protocolo de SRI e sedoanalgesia contínua do Dr. Jonas (12/2026) */
    if (op === "iot") { const i = adSedFaixa(p, 0.1, 0.3, 5, "MG", false); return { v: adSedV(i, false), r: `VIA ENDOVENOSA\n\n1) MIDAZOLAM 5 MG/ML (PURO): FAZER ${adSedLinha(i)} EV EM BOLUS, NA INDUÇÃO (INÍCIO MAIS LENTO, 60 A 90 SEGUNDOS; RISCO DE HIPOTENSÃO).` }; }
    if (op === "bic") { const b = adBic(p, 0.02, 0.1, 1, "MG"); return { v: b.v, r: `VIA ENDOVENOSA\n\n1) MIDAZOLAM 5 MG/ML: 20 ML (100 MG) + 80 ML DE SF 0,9% (1 MG/ML), EM BOMBA DE INFUSÃO. CORRER ${b.ml} (${b.q} = ${b.kg}). RESERVAR PARA SEDAÇÃO PROFUNDA OU REFRATÁRIA.` }; }
    const red = adSedRed(pac), i = adSedFaixa(p, 0.02, 0.05, 1, "MG", red);
    return { v: adSedV(i, true), r: `VIA ENDOVENOSA\n\n1) MIDAZOLAM 5 MG/ML: ASPIRAR 3 ML (15 MG) E COMPLETAR COM 12 ML DE SF 0,9% (1 MG/ML). FAZER ${adSedLinha(i)} EV LENTO${red ? AD_SED_RED_TXT : ""}.${adSedMais(p, 0.05, 1, 15)}\n2) REPIQUE, SE PRECISAR: 1 A 2 ML (1 A 2 MG) A CADA 2 A 3 MINUTOS.` };
}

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
    /* sedação para procedimento (protocolo de sedoanalgesia do Dr. Jonas, 12/2026): 3 mL (15 mg) + 12 mL de SF = 1 mg/mL; mL para baixo em 0,1 */
    "ad_midazolam_5": {
        cat: "ad-cat-neuro", nome: "Midazolam 5 mg IM ou EV (Dormonid)", apres: "Ampola 5 mg/mL",
        kw: "midazolam dormonid benzodiazepinico agitacao psicomotora sedacao intramuscular endovenoso",
        opcoes: [{ id: "im", rotulo: "IM" }, { id: "ev", rotulo: "EV" }, { id: "sed", rotulo: "Sedação para procedimento" }, { id: "iot", rotulo: "IOT (indutor alternativo)" }, { id: "bic", rotulo: "Bomba (sedação contínua)" }],
        calc: (pac, opcao) => opcao === "sed" || opcao === "iot" || opcao === "bic" ? adMidazolamSed(pac, opcao) : opcao === "ev"
            ? { v: "5 mg EV", r: `VIA ENDOVENOSA\n\n1) MIDAZOLAM 5 MG/ML: 1 ML (5 MG), EV EM BOLUS LENTO, AGORA. MONITORAR A RESPIRAÇÃO.` }
            : { v: "5 mg IM", r: `VIA INTRAMUSCULAR\n\n1) MIDAZOLAM 5 MG/ML: 1 ML (5 MG), IM, AGORA. MONITORAR A RESPIRAÇÃO.` },
        detalhes: { indicacao: "Agitação psicomotora grave; sedação para procedimento.", dose: "5 mg IM ou EV lento (manual do PS; bula: dose individualizada até a sedação). Sedação para procedimento: diluído a 1 mg/mL, 0,02 a 0,05 mg/kg, repique 1 a 2 mg a cada 2 a 3 minutos (protocolo de sedoanalgesia do Dr. Jonas; ACEP 2014). Intubação (indutor alternativo, protocolo de SRI do Dr. Jonas, 12/2026): 0,1 a 0,3 mg/kg puro. Bomba: 100 mg em 100 mL (1 mg/mL), 0,02 a 0,1 mg/kg/h, só para sedação profunda ou refratária (PADIS 2018: preferir propofol ou dexmedetomidina).", atencao: "O manual escreve ampola 5 mg/5 mL; a ampola do Dormonid é 5 mg/mL: 5 mg = 1 mL. Depressão respiratória e apneia: oxímetro e ventilação à mão. Intoxicação por álcool: não usar." },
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
    },

    // ---------- Guia da UPA 2026: neuro e psiquiatria ----------
    "ad_cinarizina_25": {
        cat: "ad-cat-neuro", nome: "Cinarizina 25 mg (Stugeron)", apres: "Comprimido 25 mg",
        kw: "cinarizina stugeron vertigem tontura labirintite",
        calc: pac => adultoAvisoIdade(pac, 18, "Cinarizina") || { v: "1 cp 8/8h", r: `${AD_NEU_UO}1) CINARIZINA 25 MG ------------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 8/8 HORAS, APÓS AS REFEIÇÕES, POR 5 DIAS.` },
        detalhes: { indicacao: "Vertigem e tontura (distúrbios do equilíbrio).", dose: "25 mg de 8/8 horas por 3 a 7 dias (Guia da UPA e bula: 25 mg 3 vezes ao dia ou 75 mg 1 vez ao dia).", atencao: "Dá sono. Uso longo em idoso: parkinsonismo e depressão." },
        ficha: {
            apresentacoes: "Comprimido 25 mg e 75 mg.",
            indicacoes: "Distúrbios do equilíbrio (vertigem, tontura, zumbido), profilaxia de enxaqueca e de cinetose.",
            dose: "Equilíbrio e enxaqueca: 25 mg 3 vezes ao dia ou 75 mg 1 vez ao dia. Cinetose: 25 mg meia hora antes da viagem, repetir de 6/6 horas.",
            via: "Oral, de preferência após as refeições.",
            contraindicacoes: "Alergia à cinarizina.",
            efeitosAdversos: "Sonolência, ganho de peso, dispepsia; uso prolongado em idoso: sintomas extrapiramidais e depressão.",
            interacoes: "Álcool, sedativos e antidepressivos tricíclicos (mais sono).",
            fonteRevisao: AD_UPA_FONTE("Stugeron (cinarizina)", "87 e 88")
        }
    },
    "ad_cefalium": {
        cat: "ad-cat-neuro", nome: "Cefalium (Di-hidroergotamina + Dipirona + Cafeína + Metoclopramida)", apres: "Comprimido 1 + 450 + 75 + 10 mg",
        kw: "cefalium diidroergotamina ergotamina dipirona cafeina metoclopramida enxaqueca cefaleia",
        calc: pac => adultoAvisoIdade(pac, 18, "Cefalium") || { v: "1 cp 6/6h", r: `${AD_NEU_UO}1) CEFALIUM ---------------------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, SE DOR DE CABEÇA, PODENDO REPETIR DE 6/6 HORAS. NO MÁXIMO 6 COMPRIMIDOS POR DIA E NO MÁXIMO 10 DIAS SEGUIDOS. NÃO TOMAR BEBIDA ALCOÓLICA.` },
        detalhes: { indicacao: "Crise de enxaqueca.", dose: "1 comprimido de 6/6 horas, se dor (Guia da UPA; bula: 1 a 2 no início da crise, depois 1 a cada 30 minutos até 6 por dia).", atencao: "Tem ergotamínico: contraindicado com doença coronariana, hipertensão não controlada, doença vascular periférica, rim ou fígado graves, gestação, e junto com triptanos, macrolídeos ou antifúngicos azólicos (ergotismo). Alergia a dipirona." },
        ficha: {
            apresentacoes: "Comprimido di-hidroergotamina 1 mg + dipirona 450 mg + cafeína 75 mg + metoclopramida 10 mg.",
            indicacoes: "Crise de enxaqueca e outras cefaleias vasculares.",
            dose: "1 a 2 comprimidos ao primeiro sinal da crise; sem melhora, 1 comprimido a cada 30 minutos.",
            doseMaxima: "6 comprimidos por dia; no máximo 10 dias seguidos.",
            via: "Oral.",
            contraindicacoes: "Alergia aos componentes ou a outros ergotamínicos; diabetes; hipertensão não controlada; insuficiência hepática ou renal grave; doença vascular periférica; infarto, angina e doença isquêmica do coração; gestação e amamentação; uso de vasoconstritores, macrolídeos ou antifúngicos azólicos; álcool.",
            efeitosAdversos: "Náusea, sonolência, inquietação, formigamento nas extremidades; sintomas extrapiramidais (metoclopramida).",
            interacoes: "Triptanos, macrolídeos, inibidores de protease, azólicos (ergotismo grave); álcool; neurolépticos.",
            fonteRevisao: AD_UPA_FONTE("Cefalium", "87")
        }
    },
    "ad_amitriptilina_25": {
        cat: "ad-cat-neuro", nome: "Amitriptilina 25 mg", apres: "Comprimido 25 mg",
        kw: "amitriptilina amytril tryptanol antidepressivo triciclico depressao ansiedade dor cronica insonia",
        calc: pac => adultoAvisoIdade(pac, 18, "Amitriptilina") || { v: "1 cp à noite", r: `${AD_NEU_UO}1) AMITRIPTILINA 25 MG ---------------------- 30 CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, À NOITE, ANTES DE DORMIR. RETORNAR À UNIDADE DE SAÚDE EM ATÉ 3 SEMANAS PARA REAVALIAÇÃO.` },
        detalhes: { indicacao: "Início de tratamento de depressão/ansiedade com insônia, até a consulta na unidade básica.", dose: "25 mg à noite (Guia da UPA; bula: adulto ambulatorial 75 mg por dia, ou 50 a 100 mg à noite; idoso 10 a 50 mg por dia).", atencao: "Contraindicada no infarto recente (30 dias), com IMAO e com cisaprida. Sono, boca seca, constipação, hipotensão postural. Risco grande na superdose: receita para poucos dias." },
        ficha: {
            apresentacoes: "Comprimido 10, 25 e 75 mg.",
            indicacoes: "Depressão; enurese noturna.",
            dose: "Depressão (adulto em ambulatório): 75 mg por dia em tomadas divididas, até 150 mg; ou 50 a 100 mg à noite. Manutenção 50 a 100 mg à noite. Idoso e adolescente: 10 a 50 mg por dia.",
            via: "Oral, de preferência à noite.",
            contraindicacoes: "Alergia; uso de IMAO; uso de cisaprida; infarto do miocárdio nos últimos 30 dias.",
            idosos: "Mais sensíveis: 10 a 50 mg por dia.",
            efeitosAdversos: "Sonolência, boca seca, constipação, retenção urinária, visão borrada, ganho de peso, hipotensão postural, arritmia; ideação suicida no início (jovens).",
            interacoes: "IMAO (contraindicado); ISRS, tramadol (síndrome serotoninérgica); álcool e sedativos; antiarrítmicos e remédios que prolongam o QT.",
            fonteRevisao: AD_UPA_FONTE("Amytril (amitriptilina)", "88 e 94")
        }
    },
    "ad_fluoxetina_20": {
        cat: "ad-cat-neuro", nome: "Fluoxetina 20 mg", apres: "Cápsula 20 mg",
        kw: "fluoxetina prozac daforin isrs antidepressivo depressao ansiedade",
        calc: pac => adultoAvisoIdade(pac, 18, "Fluoxetina") || { v: "1 cáps de manhã", r: `${AD_NEU_UO}1) FLUOXETINA 20 MG ------------------------- 30 CÁPS\nTOMAR 1 CÁPSULA, VIA ORAL, PELA MANHÃ. RETORNAR À UNIDADE DE SAÚDE EM ATÉ 3 SEMANAS PARA REAVALIAÇÃO.` },
        detalhes: { indicacao: "Início de tratamento de depressão, até a consulta na unidade básica.", dose: "20 mg pela manhã (Guia da UPA e bula: 20 mg por dia na depressão).", atencao: "Efeito em 2 a 4 semanas. Contraindicada com IMAO (esperar 14 dias; ao contrário, 5 semanas). Pode piorar ansiedade no início; vigiar ideação suicida." },
        ficha: {
            apresentacoes: "Cápsula 10 e 20 mg; comprimido; solução oral 20 mg/mL.",
            indicacoes: "Depressão, bulimia nervosa, TOC, transtorno disfórico pré-menstrual.",
            dose: "Depressão: 20 mg por dia. TOC: 20 a 60 mg por dia. Bulimia: 60 mg por dia.",
            doseMaxima: "Acima de 80 mg por dia não foi estudado.",
            via: "Oral, com ou sem alimento.",
            contraindicacoes: "Alergia; uso de IMAO (até 14 dias depois de parar o IMAO); tioridazina e pimozida.",
            efeitosAdversos: "Náusea, insônia, ansiedade, cefaleia, disfunção sexual, hiponatremia, sangramento.",
            interacoes: "IMAO, tramadol, triptanos, linezolida (síndrome serotoninérgica); AINEs, AAS e anticoagulantes (sangramento); tamoxifeno; antiarrítmicos.",
            fonteRevisao: AD_UPA_FONTE("Daforin (fluoxetina)", "91 e 94")
        }
    },
    "ad_citalopram_20": {
        cat: "ad-cat-neuro", nome: "Citalopram 20 mg", apres: "Comprimido 20 mg",
        kw: "citalopram cipramil isrs antidepressivo depressao panico ansiedade",
        calc: pac => adultoAvisoIdade(pac, 18, "Citalopram") || { v: "1 cp/dia", r: `${AD_NEU_UO}1) CITALOPRAM 20 MG ------------------------- 30 CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, À NOITE, ANTES DE DORMIR. RETORNAR À UNIDADE DE SAÚDE EM ATÉ 3 SEMANAS PARA REAVALIAÇÃO.` },
        detalhes: { indicacao: "Início de tratamento de depressão ou ansiedade, até a consulta na unidade básica.", dose: "20 mg 1 vez ao dia (Guia da UPA e bula: 20 mg por dia, até 40 mg; idoso 10 a 20 mg; pânico começa com 10 mg na 1ª semana).", atencao: "Prolonga o QT: não usar com QT longo congênito, pimozida ou IMAO. Idoso: no máximo 20 mg." },
        ficha: {
            apresentacoes: "Comprimido 20 mg (sulcado) e 40 mg.",
            indicacoes: "Depressão, transtorno do pânico, TOC.",
            dose: "Depressão e TOC: 20 mg por dia. Pânico: 10 mg por dia na 1ª semana, depois 20 a 30 mg.",
            doseMaxima: "40 mg por dia; acima de 65 anos, 20 mg.",
            via: "Oral, 1 vez ao dia, com ou sem alimento.",
            contraindicacoes: "Alergia; uso de IMAO (inclusive linezolida e selegilina); pimozida; síndrome do QT longo congênito ou QT longo conhecido.",
            idosos: "Começar com metade da dose; no máximo 20 mg.",
            efeitosAdversos: "Náusea, sonolência, insônia, sudorese, disfunção sexual, hiponatremia, prolongamento do QT.",
            interacoes: "IMAO (contraindicado); outros que prolongam o QT; tramadol, triptanos; anticoagulantes e AINEs; omeprazol e cimetidina (aumentam o nível).",
            fonteRevisao: AD_UPA_FONTE("Cipramil (citalopram)", "91 e 95")
        }
    },
    "ad_carbamazepina_200": {
        cat: "ad-cat-neuro", nome: "Carbamazepina 200 mg", apres: "Comprimido 200 mg",
        kw: "carbamazepina tegretol abstinencia alcoolica alcool anticonvulsivante neuralgia trigemeo",
        calc: pac => adultoAvisoIdade(pac, 18, "Carbamazepina") || { v: "1 cp 12/12h", r: `${AD_NEU_UO}1) CARBAMAZEPINA 200 MG --------------------- 30 CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, DURANTE OU APÓS AS REFEIÇÕES, ATÉ A CONSULTA COM O PSIQUIATRA. NÃO TOMAR BEBIDA ALCOÓLICA.` },
        detalhes: { indicacao: "Abstinência alcoólica leve, na alta (com tiamina), até a consulta com o psiquiatra.", dose: "200 mg de 12/12 horas (Guia da UPA; a bula traz a abstinência alcoólica entre as indicações e começa a epilepsia com 100 a 200 mg 1 a 2 vezes ao dia).", atencao: "Contraindicada com bloqueio AV, doença grave do sangue ou da medula, porfiria e IMAO. Interage com muitos remédios (anticoncepcional perde efeito). Lesões de pele graves: parar." },
        ficha: {
            apresentacoes: "Comprimido 200 mg; comprimido de liberação prolongada 200 e 400 mg; suspensão oral.",
            indicacoes: "Epilepsia, neuralgia do trigêmeo, mania aguda e transtorno bipolar, síndrome de abstinência alcoólica, diabetes insípido central, neuropatia diabética dolorosa.",
            dose: "Epilepsia: 100 a 200 mg 1 a 2 vezes ao dia, aumentar aos poucos até 800 a 1.200 mg por dia. Neuralgia do trigêmeo: 200 a 400 mg por dia no início, até 200 mg 3 a 4 vezes ao dia.",
            doseMaxima: "Neuralgia: 1.200 mg por dia; epilepsia: até 1.600 a 2.000 mg por dia em alguns casos.",
            via: "Oral, durante ou após as refeições.",
            contraindicacoes: "Alergia à carbamazepina ou a tricíclicos; bloqueio atrioventricular ou doença grave do coração; doença da medula óssea ou do sangue; porfiria hepática; uso de IMAO.",
            idosos: "Começar com dose menor (100 mg de 12/12 horas).",
            efeitosAdversos: "Tontura, sonolência, ataxia, náusea, hiponatremia, leucopenia; reações graves de pele (Stevens-Johnson), anemia aplástica e agranulocitose (raras).",
            interacoes: "Indutor enzimático: reduz anticoncepcional, varfarina, outros anticonvulsivantes; macrolídeos, fluconazol, verapamil e diltiazem aumentam o nível; IMAO (contraindicado).",
            fonteRevisao: AD_UPA_FONTE("Tegretol (carbamazepina)", "93 e 94")
        }
    },

    "ad_fenobarbital_ev": {
        cat: "ad-cat-neuro", nome: "Fenobarbital Injetável (Fenocris)", apres: "Ampola 200 mg/2 mL (100 mg/mL)",
        kw: "fenobarbital fenocris gardenal injetavel barbiturico anticonvulsivante estado de mal epileptico convulsao crise convulsiva",
        opcoes: [{ id: "mal", rotulo: "Estado de mal epiléptico" }, { id: "crise", rotulo: "Crise convulsiva aguda" }],
        calc: (pac, op) => op === "crise"
            ? { v: "100 mg EV/IM", r: `VIA ENDOVENOSA\n\n1) FENOBARBITAL 100 MG/ML: 1 ML (100 MG), EV LENTO (NO MÁXIMO 60 MG/MIN) OU IM, AGORA. PODE REPETIR SE NECESSÁRIO, ATÉ NO MÁXIMO 400 MG EM 24 HORAS.\nMONITORAR PA E RESPIRAÇÃO.` }
            : { v: "200 mg EV", r: `VIA ENDOVENOSA\n\n1) FENOBARBITAL 100 MG/ML: 2 ML (200 MG), EV DIRETO LENTO, EM NO MÍNIMO 4 MINUTOS (NO MÁXIMO 60 MG/MIN), AGORA. PODE REPETIR DE 6/6 HORAS SE NECESSÁRIO.\nMONITORAR PA, RESPIRAÇÃO E FUNÇÃO CARDÍACA; REAVALIAR O EFEITO APÓS 15 MINUTOS.` },
        detalhes: {
            indicacao: "Escolha no card: estado de mal epiléptico (depois do benzodiazepínico e da fenitoína) ou crise convulsiva aguda.",
            dose: "Estado de mal epiléptico: 200 a 320 mg EV, repetir de 6/6 horas se preciso; o card usa 200 mg (1 ampola). Crise convulsiva aguda: 30 a 120 mg IM ou EV, repetir se preciso, no máximo 400 mg em 24 horas; o card usa 100 mg (Whitebook).",
            atencao: "Depressão respiratória e hipotensão, sobretudo junto com benzodiazepínico: ter material de via aérea pronto. Velocidade máxima de 60 mg/min. IM: músculo grande, menos de 5 mL de cada lado. Gestação: contraindicado (categoria X). Idoso: dose menor. Receita de controle especial (C1)."
        },
        ficha: {
            apresentacoes: "Solução injetável 100 mg/mL, ampola de 2 mL. Comprimidos de 50 e 100 mg; solução oral 40 mg/mL.",
            indicacoes: "Crise convulsiva; estado de mal epiléptico; epilepsia; medicação pré-anestésica.",
            dose: "Estado de mal: 200 a 320 mg EV, repetir de 6/6 horas se necessário. Crise aguda: 30 a 120 mg IM ou EV, repetir se necessário. Pré-anestésico: 100 a 200 mg IM 60 a 90 minutos antes. Via oral (epilepsia): 2 a 3 mg/kg/dia.",
            doseMaxima: "Crise aguda: 400 mg em 24 horas.",
            via: "Intravenosa direta lenta ou intramuscular profunda (EV só quando necessário: inconsciência ou sem outra via).",
            infusao: "No máximo 60 mg/min.",
            gestacao: "Categoria X: contraindicado. Amamentação: contraindicado.",
            idosos: "Potencialmente inadequado; se precisar, dose menor.",
            efeitosAdversos: "Sonolência, depressão respiratória, hipotensão; reações de pele graves; comportamento ou ideação suicida.",
            interacoes: "Álcool, benzodiazepínicos e outros depressores do SNC (depressão respiratória); reduz o efeito de anticoncepcionais, varfarina e corticoides.",
            fonteRevisao: "Dose, via e cuidados: Whitebook, telas enviadas pelo Dr. Jonas em 12/2026 (a bula do fenobarbital injetável não trazia a posologia na Consulta Remédios)."
        }
    },
    "ad_fenitoina_ev": {
        cat: "ad-cat-neuro", nome: "Fenitoína Injetável (Hidantal)", apres: "Ampola 250 mg/5 mL (50 mg/mL)",
        kw: "fenitoina hidantal injetavel anticonvulsivante estado de mal epileptico convulsao crise convulsiva hemorragia subaracnoidea",
        opcoes: [{ id: "ataque", rotulo: "Ataque 15 mg/kg" }, { id: "adicional", rotulo: "Dose adicional 5 mg/kg" }, { id: "manut", rotulo: "Manutenção 100 mg 8/8h" }],
        calc: (pac, op) => {
            if (op === "manut") return { v: "100 mg EV 8/8h", r: `VIA ENDOVENOSA\n\n1) FENITOÍNA 50 MG/ML: 2 ML (100 MG) + 100 ML DE SF 0,9%, EV EM 20 A 30 MINUTOS, DE 8/8 HORAS. COMEÇAR 8 A 12 HORAS APÓS O ATAQUE.` };
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("a fenitoína");
            if (op === "adicional") {
                const ad = Math.min(Math.round(p * 5 / 50) * 50, 500);
                return { v: `${ad} mg EV`, r: `VIA ENDOVENOSA\n\n1) FENITOÍNA 50 MG/ML: ${adultoNumBR(ad / 50)} ML (${ad} MG = 5 MG/KG) + 100 ML DE SF 0,9% (NUNCA EM SORO GLICOSADO), EV EM NO MÍNIMO 20 MINUTOS (NO MÁXIMO 50 MG/MIN), SE A CRISE CONTINUAR APÓS O ATAQUE. MONITOR CARDÍACO E PA.` };
            }
            const mg = Math.min(Math.round(p * 15 / 50) * 50, 1500), min = Math.ceil(mg / 50);
            return { v: `${mg} mg EV`, r: `VIA ENDOVENOSA\n\n1) FENITOÍNA 50 MG/ML: ${adultoNumBR(mg / 50)} ML (${mg} MG = 15 MG/KG) + 100 ML DE SF 0,9% (NUNCA EM SORO GLICOSADO), EV EM ${Math.max(min, 30)} A 60 MINUTOS (NO MÁXIMO 50 MG/MIN), COM MONITOR CARDÍACO E PA. USAR LOGO APÓS PREPARAR.` };
        },
        detalhes: { indicacao: "Estado de mal epiléptico depois do benzodiazepínico; convulsão na hemorragia subaracnóidea.", dose: "Ataque 10 a 15 mg/kg EV em 30 a 60 minutos (bula e Whitebook); o card usa 15 mg/kg. Se a crise continuar: dose adicional de 5 a 10 mg/kg (o card usa 5 mg/kg). O Guia da UPA usa 20 mg/kg: acima da bula e do Whitebook, ficou 15. Manutenção: 100 mg de 6/6 ou 8/8 horas, começando 8 a 12 horas depois do ataque (máximo 600 mg/dia). Nível terapêutico: 10 a 20 mcg/mL (total) ou 1 a 2 mcg/mL (livre), corrigir pela albumina.", atencao: "Infusão rápida causa hipotensão e arritmia: no máximo 50 mg/min, com monitor. Só em SF 0,9% (precipita no soro glicosado). Contraindicada no bloqueio AV de 2º/3º grau, bloqueio sinoatrial, bradicardia sinusal e Adams-Stokes. Não usar na abstinência alcoólica. Albumina baixa aumenta o risco de intoxicação. Atenção à flebite." },
        ficha: {
            apresentacoes: "Solução injetável 50 mg/mL, ampola de 5 mL (250 mg).",
            indicacoes: "Estado de mal epiléptico; crises tônico-clônicas e parciais; crises na neurocirurgia.",
            dose: "Estado de mal: ataque de 10 a 15 mg/kg EV em 30 minutos; dose adicional de 5 a 10 mg/kg se preciso. Manutenção: 100 mg EV de 6/6 ou 8/8 horas, 8 a 12 horas após o ataque.",
            doseMaxima: "Manutenção: 600 mg/dia.",
            via: "Intravenosa lenta (preferida) ou intramuscular.",
            diluicao: "Só em SF 0,9% (é mais estável em soro salino). Ataque: 15 a 30 mL em 100 mL de SF em 30 a 60 minutos. Manutenção: 2 mL em 100 mL de SF em 20 a 30 minutos. Usar filtro de 0,22 micra; lavar a veia com SF antes e depois.",
            infusao: "No máximo 50 mg por minuto no adulto.",
            contraindicacoes: "Reação grave prévia a hidantoínas; injetável: Adams-Stokes, bloqueio AV de 2º ou 3º grau, bloqueio sinoatrial, bradicardia sinusal.",
            efeitosAdversos: "Hipotensão e arritmia (infusão rápida), flebite e síndrome da luva roxa, nistagmo, ataxia, exantema grave.",
            interacoes: "Muitas. Reduz o efeito de anticoncepcionais, albendazol, mebendazol, ivabradina, lamotrigina, topiramato, ciclosporina, varfarina e corticoides. Aumentam o nível da fenitoína: topiramato, cimetidina, omeprazol, fluoxetina, amiodarona, fluconazol.",
            fonteRevisao: `${AD_UPA_FONTE("Hidantal injetável (fenitoína)", "89")} Doses, diluição e cuidados conferidos no Whitebook, telas enviadas pelo Dr. Jonas em 12/2026.`
        }
    },
    "ad_clorpromazina_im": {
        cat: "ad-cat-neuro", nome: "Clorpromazina Injetável (Amplictil)", apres: "Ampola 25 mg/5 mL",
        kw: "clorpromazina amplictil antipsicotico agitacao psicomotora surto psicotico intramuscular",
        calc: pac => {
            const idoso = adultoIdade(pac) !== null && adultoIdade(pac) >= 65;
            return idoso
                ? { v: "12,5 mg IM", r: `VIA INTRAMUSCULAR\n\n1) CLORPROMAZINA 25 MG/5 ML: 2,5 ML (12,5 MG), IM PROFUNDO, AGORA (IDOSO: METADE DA DOSE). PACIENTE DEITADO E PA DEPOIS.` }
                : { v: "25 mg IM", r: `VIA INTRAMUSCULAR\n\n1) CLORPROMAZINA 25 MG/5 ML: 1 AMPOLA (25 MG), IM PROFUNDO, AGORA. PODE REPETIR EM 1 A 4 HORAS SE PRECISO. PACIENTE DEITADO E PA DEPOIS.` };
        },
        detalhes: { indicacao: "Agitação psicomotora, surto psicótico.", dose: "25 mg IM (Guia da UPA; bula: 25 a 100 mg IM, repetir em 1 a 4 horas; idoso ou debilitado: 1/2 a 1/3 da dose).", atencao: "Hipotensão postural (manter deitado), sedação, sintomas extrapiramidais. Contraindicada no glaucoma de ângulo fechado, retenção urinária e com levodopa. Evitar na intoxicação alcoólica e na abstinência (baixa o limiar convulsivo)." },
        ficha: {
            apresentacoes: "Solução injetável 5 mg/mL, ampola de 5 mL (25 mg); comprimidos 25 e 100 mg; gotas 40 mg/mL.",
            indicacoes: "Psicoses, agitação, náusea e vômito, soluço incoercível.",
            dose: "IM: 25 a 100 mg, repetir em 1 a 4 horas até controlar; depois passar para via oral.",
            via: "Intramuscular profunda.",
            idosos: "1/2 a 1/3 da dose do adulto.",
            contraindicacoes: "Glaucoma de ângulo fechado; risco de retenção urinária; uso com levodopa.",
            efeitosAdversos: "Hipotensão, sedação, distonia aguda, acatisia, boca seca, prolongamento do QT, síndrome neuroléptica maligna.",
            interacoes: "Álcool e depressores do SNC; anti-hipertensivos; levodopa; drogas que alongam o QT.",
            fonteRevisao: AD_UPA_FONTE("Amplictil injetável (clorpromazina)", "94 e 95")
        }
    },
    "ad_olanzapina_im": {
        cat: "ad-cat-neuro", nome: "Olanzapina Injetável (Zyprexa IM)", apres: "Frasco 10 mg (pó)",
        kw: "olanzapina zyprexa im antipsicotico agitacao surto psicotico mania esquizofrenia",
        opcoes: [{ id: "10", rotulo: "10 mg (psicose/mania)" }, { id: "demencia", rotulo: "2,5 mg (demência)" }],
        calc: (pac, op) => op === "demencia"
            ? { v: "2,5 mg IM", r: `VIA INTRAMUSCULAR\n\n1) OLANZAPINA 10 MG: RECONSTITUIR COM 2,1 ML DE ÁGUA PARA INJEÇÃO E APLICAR 0,5 ML (2,5 MG), IM, AGORA.` }
            : { v: "10 mg IM", r: `VIA INTRAMUSCULAR\n\n1) OLANZAPINA 10 MG: RECONSTITUIR COM 2,1 ML DE ÁGUA PARA INJEÇÃO E APLICAR TODO O FRASCO (10 MG), IM, AGORA. SE PRECISO, MAIS 10 MG APÓS 2 HORAS E MAIS 10 MG 4 HORAS DEPOIS (MÁXIMO 30 MG/DIA).` },
        detalhes: { indicacao: "Agitação na esquizofrenia ou na mania (10 mg) e na demência (2,5 mg).", dose: "10 mg IM (Guia da UPA e bula); 2ª dose após 2 horas e 3ª após mais 4 horas; máximo 30 mg/dia. Demência: 2,5 mg.", atencao: "Não misturar na seringa com diazepam ou haloperidol. Não associar com benzodiazepínico parenteral (hipotensão, depressão respiratória). Menores de 18 anos: contraindicada." },
        ficha: {
            apresentacoes: "Pó para solução injetável 10 mg (reconstituir com 2,1 mL de água = 5 mg/mL).",
            indicacoes: "Controle rápido da agitação na esquizofrenia, na mania e na demência.",
            dose: "Psicose ou mania: 10 mg IM, mais até 10 mg após 2 horas e até 10 mg após mais 4 horas. Demência: 2,5 mg.",
            doseMaxima: "30 mg por dia.",
            via: "Só intramuscular. Usar até 1 hora depois de reconstituir.",
            contraindicacoes: "Alergia à olanzapina; menores de 18 anos.",
            idosos: "Demência: 2,5 mg (aumento de mortalidade com antipsicóticos na demência).",
            efeitosAdversos: "Sonolência, hipotensão postural, bradicardia, tontura.",
            interacoes: "Benzodiazepínicos parenterais (hipotensão, depressão respiratória); álcool; anti-hipertensivos.",
            fonteRevisao: AD_UPA_FONTE("Zyprexa IM (olanzapina)", "95")
        }
    },
    "ad_nimodipino_30": {
        cat: "ad-cat-neuro", nome: "Nimodipino 30 mg", apres: "Comprimido 30 mg",
        kw: "nimodipino oxigen nimotop hemorragia subaracnoidea vasoespasmo",
        calc: () => ({ v: "2 cp 4/4h", r: `${AD_NEU_UO}1) NIMODIPINO 30 MG: 2 COMPRIMIDOS (60 MG), VIA ORAL OU PELA SONDA, DE 4/4 HORAS, 1 HORA ANTES OU 2 HORAS DEPOIS DA DIETA. SUSPENDER SE PAS < 90.` }),
        detalhes: { indicacao: "Prevenção do vasoespasmo na hemorragia subaracnóidea.", dose: "60 mg de 4/4 horas (Guia da UPA e bula: 6 × 60 mg ao dia por via oral; a bula começa com a solução EV e depois passa para via oral).", atencao: "Hipotensão: reduzir ou suspender. Contraindicado na insuficiência hepática. Rifampicina e anticonvulsivantes indutores reduzem o efeito." },
        ficha: {
            apresentacoes: "Comprimido revestido 30 mg; solução para infusão.",
            indicacoes: "Hemorragia subaracnóidea (aneurismática ou traumática); alterações cerebrais do envelhecimento.",
            dose: "HSA: solução EV por 5 a 14 dias, depois 60 mg 6 vezes ao dia (4/4 horas) por 7 dias.",
            via: "Oral, longe das refeições; intervalo mínimo de 4 horas entre as doses.",
            contraindicacoes: "Alergia ao nimodipino; insuficiência hepática.",
            ajusteHepatico: "Contraindicado na insuficiência hepática; na cirrose reduzir pela pressão.",
            efeitosAdversos: "Hipotensão, cefaleia, rubor, taquicardia.",
            interacoes: "Anti-hipertensivos (somam); rifampicina, fenitoína, carbamazepina e fenobarbital (reduzem muito o efeito).",
            fonteRevisao: AD_UPA_FONTE("Oxigen (nimodipino)", "89")
        }
    }
});
