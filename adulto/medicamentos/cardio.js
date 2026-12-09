// =====================================================
// ADULTO · CARDIOVASCULARES (crise hipertensiva, síndrome coronariana, edema agudo de pulmão, anticoagulação)
// Grupo B do Guia da UPA 2026 (12/2026). Dose do guia só quando cabe na bula; card por peso mostra diluição e mL/h.
// =====================================================
const AD_CV_UO = "USO ORAL\n\n";
const AD_CV_SL = "USO SUBLINGUAL\n\n";
const AD_CV_EV = "VIA ENDOVENOSA\n\n";
const AD_CV_SC = "VIA SUBCUTÂNEA\n\n";

registrarMedicamentosAdulto({
    "ad_captopril_25": {
        cat: "ad-cat-cardio", nome: "Captopril 25 mg", apres: "Comprimido 25 mg",
        kw: "captopril capoten ieca urgencia hipertensiva crise hipertensiva pressao alta",
        calc: () => ({ v: "1 cp VO agora", r: `${AD_CV_UO}1) CAPTOPRIL 25 MG: 1 COMPRIMIDO, VIA ORAL, AGORA. REAVALIAR A PRESSÃO EM 30 A 60 MINUTOS.` }),
        detalhes: { indicacao: "Urgência hipertensiva (PA ≥ 180/120 sem lesão de órgão-alvo).", dose: "25 mg via oral, agora (Guia da UPA; bula: na hipertensão grave, 25 mg 2 a 3 vezes ao dia sob controle). Meta: cerca de 160/100 em 24 a 48 horas.", atencao: "O guia também usa sublingual; a bula traz só via oral. Contraindicado na gestação, angioedema prévio com IECA e estenose bilateral de artéria renal. Hipercalemia." },
        ficha: {
            apresentacoes: "Comprimido 12,5, 25 e 50 mg.",
            indicacoes: "Hipertensão, insuficiência cardíaca, pós-infarto, nefropatia diabética.",
            dose: "Hipertensão: 25 mg 2 vezes ao dia ou 50 mg 1 vez ao dia; hipertensão grave: 25 mg 2 a 3 vezes ao dia, aumentando a cada 24 horas sob monitorização.",
            doseMaxima: "450 mg por dia (na hipertensão, em geral até 150 mg).",
            via: "Oral, 1 hora antes das refeições.",
            contraindicacoes: "Alergia ao captopril ou a outro IECA (angioedema); gestação.",
            efeitosAdversos: "Tosse seca, hipotensão, hipercalemia, piora da função renal, angioedema, alteração do paladar.",
            interacoes: "Diuréticos poupadores de potássio e suplementos de potássio; AINEs; lítio; alisquireno.",
            fonteRevisao: AD_UPA_FONTE("Capoten (captopril)", "21, 41 e 43")
        }
    },
    "ad_anlodipino_5": {
        cat: "ad-cat-cardio", nome: "Anlodipino 5 mg", apres: "Comprimido 5 mg",
        kw: "anlodipino norvasc bloqueador de calcio urgencia hipertensiva pressao alta",
        calc: () => ({ v: "1 cp VO agora", r: `${AD_CV_UO}1) ANLODIPINO 5 MG: 1 COMPRIMIDO, VIA ORAL, AGORA. REAVALIAR A PRESSÃO EM 30 A 60 MINUTOS.` }),
        detalhes: { indicacao: "Urgência hipertensiva (alternativa ao captopril).", dose: "5 mg via oral, agora (Guia da UPA e bula: 5 mg 1 vez ao dia, até 10 mg).", atencao: "Efeito lento (horas). Edema de tornozelo, cefaleia, rubor." },
        ficha: {
            apresentacoes: "Comprimido 2,5, 5 e 10 mg.",
            indicacoes: "Hipertensão e angina.",
            dose: "5 mg 1 vez ao dia, até 10 mg.",
            doseMaxima: "10 mg por dia.",
            via: "Oral, com ou sem alimento.",
            contraindicacoes: "Alergia a di-hidropiridinas.",
            idosos: "Sem ajuste.",
            ajusteRenal: "Sem ajuste.",
            ajusteHepatico: "Usar com cuidado.",
            efeitosAdversos: "Edema periférico, cefaleia, rubor, palpitação, tontura.",
            interacoes: "Sinvastatina (no máximo 20 mg); inibidores do CYP3A4 aumentam o nível.",
            fonteRevisao: AD_UPA_FONTE("Norvasc (anlodipino)", "21 e 41")
        }
    },
    "ad_furosemida_40_vo": {
        cat: "ad-cat-cardio", nome: "Furosemida 40 mg Comprimido", apres: "Comprimido 40 mg",
        kw: "furosemida lasix diuretico comprimido edema urgencia hipertensiva",
        calc: () => ({ v: "1 cp VO agora", r: `${AD_CV_UO}1) FUROSEMIDA 40 MG: 1 COMPRIMIDO, VIA ORAL, AGORA (SE HIPERVOLEMIA OU EDEMA).` }),
        detalhes: { indicacao: "Urgência hipertensiva com hipervolemia ou edema.", dose: "40 mg via oral, agora (Guia da UPA; bula: 20 a 80 mg por dia no início).", atencao: "Contraindicada na anúria, desidratação, hipocalemia ou hiponatremia graves e no pré-coma hepático." },
        ficha: {
            apresentacoes: "Comprimido 40 mg; solução injetável 10 mg/mL.",
            indicacoes: "Edema (cardíaco, renal, hepático) e hipertensão.",
            dose: "Adulto: início 20 a 80 mg por dia; manutenção 20 a 40 mg por dia.",
            via: "Oral, com o estômago vazio.",
            contraindicacoes: "Insuficiência renal com anúria; pré-coma ou coma hepático; hipocalemia ou hiponatremia graves; desidratação ou hipovolemia; alergia a furosemida ou sulfonamidas.",
            efeitosAdversos: "Hipocalemia, hiponatremia, desidratação, hipotensão, hiperuricemia, ototoxicidade.",
            interacoes: "Aminoglicosídeos (ototoxicidade); lítio; digoxina (hipocalemia); AINEs (menos efeito); corticoides.",
            fonteRevisao: AD_UPA_FONTE("Lasix (furosemida)", "43")
        }
    },
    "ad_furosemida_ev": {
        cat: "ad-cat-cardio", nome: "Furosemida Injetável (Lasix)", apres: "Ampola 20 mg/2 mL (10 mg/mL)",
        kw: "furosemida lasix injetavel endovenoso diuretico edema agudo de pulmao eap congestao ascite",
        opcoes: [{ id: "0.5", rotulo: "EAP 0,5 mg/kg" }, { id: "1", rotulo: "EAP 1 mg/kg" }, { id: "20", rotulo: "20 mg 8/8h" }],
        calc: (pac, op) => {
            if (op === "20") return { v: "20 mg EV 8/8h", r: `${AD_CV_EV}1) FUROSEMIDA 10 MG/ML: 2 ML (20 MG), EV LENTO (EM 1 A 2 MINUTOS), DE 8/8 HORAS.` };
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("a furosemida");
            const mgkg = op === "1" ? 1 : 0.5, mg = Math.round(p * mgkg), ml = mg / 10;
            return { v: `${mg} mg EV`, r: `${AD_CV_EV}1) FUROSEMIDA 10 MG/ML: ${adultoNumBR(ml)} ML (${mg} MG = ${adultoNumBR(mgkg)} MG/KG), EV LENTO, NO MÁXIMO 4 MG POR MINUTO (${Math.max(1, Math.ceil(mg / 4))} MINUTOS OU MAIS), AGORA. REAVALIAR DIURESE E PA.` };
        },
        detalhes: { indicacao: "Edema agudo de pulmão e congestão (0,5 a 1 mg/kg); ascite na cirrose (20 mg de 8/8 horas).", dose: "0,5 a 1 mg/kg EV em bolus; máximo 240 mg por dia (Guia da UPA). Bula: EV lento, no máximo 4 mg por minuto (2,5 mg/min se creatinina > 5).", atencao: "Não usar na hipovolemia, anúria ou hipocalemia grave. Dosar potássio e sódio." },
        ficha: {
            apresentacoes: "Solução injetável 10 mg/mL, ampola de 2 mL (20 mg); comprimido 40 mg.",
            indicacoes: "Edema quando a via oral não é possível ou é preciso efeito rápido (edema agudo de pulmão), hipertensão.",
            dose: "Guia da UPA: 0,5 a 1 mg/kg EV no edema agudo de pulmão; 20 mg EV de 8/8 horas na ascite.",
            doseMaxima: "Guia da UPA: 240 mg por dia.",
            via: "Intravenosa lenta (IM só em exceção; não serve para edema agudo de pulmão).",
            infusao: "No máximo 4 mg por minuto; creatinina > 5 mg/dL: no máximo 2,5 mg por minuto.",
            contraindicacoes: "Anúria; pré-coma ou coma hepático; hipocalemia ou hiponatremia graves; desidratação ou hipovolemia; alergia a furosemida ou sulfonamidas.",
            efeitosAdversos: "Hipocalemia, hiponatremia, hipovolemia, hipotensão, ototoxicidade (infusão rápida ou dose alta).",
            interacoes: "Aminoglicosídeos e outros ototóxicos; lítio; digoxina; AINEs.",
            fonteRevisao: AD_UPA_FONTE("Lasix (furosemida)", "40 e 58")
        }
    },
    "ad_nitroprussiato": {
        cat: "ad-cat-cardio", nome: "Nitroprussiato de Sódio (Nipride)", apres: "50 mg/2 mL",
        kw: "nitroprussiato nipride vasodilatador emergencia hipertensiva bic infusao continua edema agudo",
        calc: pac => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("o nitroprussiato");
            const mlh = d => adultoNumBR(d * p * 60 / 200);
            return { v: `${mlh(0.3)} mL/h`, r: `${AD_CV_EV}1) NITROPRUSSIATO DE SÓDIO 50 MG/2 ML: 1 AMPOLA + 248 ML DE SF 0,9% (200 MCG/ML), EM BOMBA DE INFUSÃO, FRASCO E EQUIPO PROTEGIDOS DA LUZ.\nINICIAR 0,3 MCG/KG/MIN = ${mlh(0.3)} ML/H. AUMENTAR AOS POUCOS A CADA 3 A 5 MINUTOS CONFORME A PA (PA INVASIVA OU A CADA 5 MINUTOS).\nDOSE HABITUAL ATÉ 5 MCG/KG/MIN = ${mlh(5)} ML/H. MÁXIMO 10 MCG/KG/MIN = ${mlh(10)} ML/H (NO MÁXIMO 10 MINUTOS NESSA DOSE).` };
        },
        detalhes: { indicacao: "Emergência hipertensiva (com lesão de órgão-alvo), edema agudo de pulmão hipertensivo, AVC hemorrágico com PA muito alta.", dose: "0,3 a 10 mcg/kg/min em bomba (Guia da UPA; bula americana: 0,5 a 10 mcg/kg/min, dose máxima por no máximo 10 minutos). Meta: baixar a PA 20 a 25% nas primeiras horas.", atencao: "Acima de 2 a 3 mcg/kg/min, por tempo longo ou no rim ruim: risco de intoxicação por cianeto (acidose, confusão). Só com monitorização contínua da PA. Proteger da luz." },
        ficha: {
            apresentacoes: "Pó liófilo 50 mg + diluente 2 mL; uso restrito a hospitais.",
            indicacoes: "Crises hipertensivas; redução controlada da PA; insuficiência cardíaca aguda com resistência vascular alta.",
            dose: "Início 0,3 mcg/kg/min, subindo aos poucos; dose habitual 0,5 a 10 mcg/kg/min.",
            doseMaxima: "10 mcg/kg/min, por no máximo 10 minutos; se a PA não controlar, parar.",
            via: "Intravenosa, só em infusão contínua com bomba.",
            diluicao: "Guia da UPA: 50 mg em 250 mL de SF 0,9% (cerca de 200 mcg/mL).",
            infusao: "mL/h = dose (mcg/kg/min) × peso × 60 ÷ 200.",
            contraindicacoes: "Alergia; hipertensão compensatória (coarctação, shunt arteriovenoso); atrofia óptica congênita ou ambliopia tabágica; insuficiência cardíaca aguda com resistência vascular baixa.",
            efeitosAdversos: "Hipotensão brusca, náusea, sudorese, cefaleia, palpitação; intoxicação por cianeto e tiocianato.",
            interacoes: "Outros anti-hipertensivos e sildenafil (hipotensão).",
            fonteRevisao: `Dose e preparo: ${AD_UPA}, p. 43, 58 e 89, conferidos com a bula americana (DailyMed, Sodium Nitroprusside, Mylan), consultada em 12/2026. Bula Nipride (Consulta Remédios, 12/2026): apresentação e contraindicações.`
        }
    },
    "ad_nitroglicerina_ev": {
        cat: "ad-cat-cardio", nome: "Nitroglicerina Injetável (Tridil)", apres: "Ampola 5 mg/mL (25 mg/5 mL ou 50 mg/10 mL)",
        kw: "nitroglicerina tridil nitrato venoso bic infusao angina iam sindrome coronariana edema agudo de pulmao",
        calc: () => ({ v: "1,5 mL/h", r: `${AD_CV_EV}1) NITROGLICERINA 5 MG/ML: 10 ML (50 MG) + 240 ML DE SG 5% OU SF 0,9% (200 MCG/ML), EM BOMBA DE INFUSÃO.\nINICIAR 5 MCG/MIN = 1,5 ML/H. AUMENTAR 5 MCG/MIN (1,5 ML/H) A CADA 3 A 5 MINUTOS CONFORME DOR E PA; ACIMA DE 20 MCG/MIN (6 ML/H), AUMENTAR 10 A 20 MCG/MIN.\nMÁXIMO 200 MCG/MIN = 60 ML/H.` }),
        detalhes: { indicacao: "Síndrome coronariana com dor persistente ou crise hipertensiva no infarto; edema agudo de pulmão.", dose: "Início 5 mcg/min (1,5 mL/h), até 200 mcg/min (60 mL/h) (Guia da UPA, edema agudo de pulmão, e bula do Tridil). Na síndrome coronariana o guia começa com 3 a 5 mL/h: acima da dose inicial da bula, ficou a bula.", atencao: "Não usar com PAS < 90, infarto de VD ou uso de sildenafil (24 h) ou tadalafila (48 h). Cefaleia é comum." },
        ficha: {
            apresentacoes: "Solução injetável 5 mg/mL, ampolas de 5 mL (25 mg) e 10 mL (50 mg).",
            indicacoes: "Angina instável, infarto, insuficiência cardíaca no infarto, hipertensão perioperatória.",
            dose: "Início 5 mcg/min; aumentar 5 mcg/min a cada 3 a 5 minutos até 20 mcg/min, depois de 10 em 10 (e de 20 em 20) conforme a resposta.",
            doseMaxima: "Guia da UPA: 200 mcg/min.",
            via: "Intravenosa, só diluída e em bomba (não fazer em bolus).",
            diluicao: "SG 5% ou SF 0,9%. 50 mg em 250 mL = 200 mcg/mL (tabela da bula); a concentração não deve passar de 400 mcg/mL.",
            infusao: "Com 200 mcg/mL: mL/h = mcg/min × 0,3.",
            contraindicacoes: "Alergia; hipotensão ou hipovolemia não corrigida; pericardite constritiva, tamponamento; hipertensão intracraniana; uso de sildenafil, vardenafila ou tadalafila.",
            efeitosAdversos: "Cefaleia, hipotensão, taquicardia reflexa, rubor, metemoglobinemia (dose alta).",
            interacoes: "Inibidores da fosfodiesterase-5 (hipotensão grave); heparina (pode reduzir o efeito); álcool.",
            fonteRevisao: AD_UPA_FONTE("Tridil (nitroglicerina)", "45, 47 e 58")
        }
    },
    "ad_metoprolol_ev": {
        cat: "ad-cat-cardio", nome: "Metoprolol Injetável (Seloken)", apres: "Ampola 5 mg/5 mL (1 mg/mL)",
        kw: "metoprolol seloken injetavel betabloqueador taquiarritmia fibrilacao atrial frequencia disseccao",
        calc: () => ({ v: "5 mg EV", r: `${AD_CV_EV}1) METOPROLOL 1 MG/ML: 5 ML (5 MG), EV LENTO (1 A 2 MG POR MINUTO), AGORA. PODE REPETIR A CADA 5 MINUTOS CONFORME A FREQUÊNCIA, ATÉ O TOTAL DE 15 MG.` }),
        detalhes: { indicacao: "Controle da frequência na taquiarritmia (fibrilação ou flutter com resposta rápida, sem insuficiência cardíaca) e emergência hipertensiva com taquicardia (dissecção de aorta).", dose: "5 mg EV lento, repetir a cada 5 minutos até 15 mg (Guia da UPA e bula: até 5 mg a 1 a 2 mg/min, em geral 10 a 15 mg no total).", atencao: "Não usar com FC < 45 a 50, PAS < 100, bloqueio AV de 2º/3º grau, choque, insuficiência cardíaca descompensada, broncoespasmo grave." },
        ficha: {
            apresentacoes: "Solução injetável 1 mg/mL, ampola 5 mL.",
            indicacoes: "Arritmias (taquicardia supraventricular, fibrilação atrial) e infarto agudo.",
            dose: "Arritmia: até 5 mg EV a 1 a 2 mg/min, repetir a cada 5 minutos; em geral 10 a 15 mg no total (20 mg ou mais raramente ajuda).",
            doseMaxima: "Em geral 15 mg.",
            via: "Intravenosa lenta.",
            contraindicacoes: "Alergia a betabloqueadores; bloqueio AV de 2º ou 3º grau; insuficiência cardíaca descompensada; bradicardia sinusal; doença do nó sinusal; choque cardiogênico; doença arterial periférica grave; no infarto: FC < 45, PR > 0,24 s ou PAS < 100.",
            efeitosAdversos: "Bradicardia, hipotensão, broncoespasmo, cansaço.",
            interacoes: "Verapamil e diltiazem EV (bloqueio e assistolia); amiodarona, digoxina (bradicardia); inibidores do CYP2D6.",
            fonteRevisao: AD_UPA_FONTE("Seloken injetável (metoprolol)", "54 e 55")
        }
    },
    "ad_metoprolol_vo": {
        cat: "ad-cat-cardio", nome: "Metoprolol (Tartarato) 25 mg", apres: "Comprimido 25 mg",
        kw: "metoprolol seloken tartarato betabloqueador infarto sindrome coronariana",
        calc: () => ({ v: "1 cp 12/12h", r: `${AD_CV_UO}1) METOPROLOL (TARTARATO) 25 MG: 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS (SE FC > 60, PAS > 100 E SEM SINAIS DE INSUFICIÊNCIA CARDÍACA).` }),
        detalhes: { indicacao: "Síndrome coronariana aguda, nas primeiras 24 horas, se não houver contraindicação.", dose: "25 mg de 12/12 horas (Guia da UPA: 25 a 50 mg 2 a 4 vezes ao dia; bula: após infarto, 200 mg por dia em 2 tomadas, alcançados aos poucos).", atencao: "Não iniciar com bradicardia, choque, insuficiência cardíaca grave, bloqueio AV ou broncoespasmo." },
        ficha: {
            apresentacoes: "Comprimido 25, 50 e 100 mg (tartarato).",
            indicacoes: "Hipertensão, angina, arritmias, manutenção após infarto, hipertireoidismo, profilaxia da enxaqueca.",
            dose: "Hipertensão, angina e arritmia: 100 a 200 mg por dia (1 ou 2 tomadas). Pós-infarto: 200 mg por dia em 2 tomadas.",
            via: "Oral, com o estômago vazio.",
            contraindicacoes: "Alergia a betabloqueadores; bloqueio AV de 2º ou 3º grau; insuficiência cardíaca descompensada; bradicardia; choque cardiogênico; doença do nó sinusal; doença arterial periférica grave.",
            ajusteRenal: "Sem ajuste.",
            ajusteHepatico: "Em geral sem ajuste.",
            efeitosAdversos: "Bradicardia, hipotensão, cansaço, extremidades frias, broncoespasmo.",
            interacoes: "Verapamil e diltiazem; amiodarona; inibidores do CYP2D6 (fluoxetina, paroxetina).",
            fonteRevisao: AD_UPA_FONTE("Seloken (metoprolol)", "46 e 47")
        }
    },
    "ad_aas_100": {
        cat: "ad-cat-cardio", nome: "Ácido Acetilsalicílico (AAS) 100 mg", apres: "Comprimido 100 mg",
        kw: "aas acido acetilsalicilico aspirina antiagregante infarto sindrome coronariana avc",
        opcoes: [{ id: "ataque", rotulo: "Ataque 300 mg" }, { id: "manut", rotulo: "Manutenção 100 mg" }],
        calc: (pac, op) => op === "manut"
            ? { v: "1 cp/dia", r: `${AD_CV_UO}1) ÁCIDO ACETILSALICÍLICO 100 MG: 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA.` }
            : { v: "3 cp agora", r: `${AD_CV_UO}1) ÁCIDO ACETILSALICÍLICO 100 MG: 3 COMPRIMIDOS (300 MG), VIA ORAL, MASTIGAR E ENGOLIR, AGORA.` },
        detalhes: { indicacao: "Síndrome coronariana aguda (já na suspeita) e AVC isquêmico (sem trombólise, ou 24 horas depois dela).", dose: "Ataque 300 mg mastigado; manutenção 100 mg por dia (Guia da UPA e bula: no infarto, 100 a 300 mg mastigados e depois 100 a 300 mg por dia).", atencao: "No AVC trombolisado: só depois de 24 horas. Contraindicado com sangramento ativo, úlcera, alergia a AAS ou asma com AINE." },
        ficha: {
            apresentacoes: "Comprimido 100 mg (comum ou gastrorresistente) e 300 mg.",
            indicacoes: "Infarto agudo e prevenção secundária; angina; AVC isquêmico e AIT; prevenção após procedimentos vasculares.",
            dose: "Infarto: 100 a 300 mg assim que houver suspeita (esmagado ou mastigado), depois 100 a 300 mg por dia.",
            via: "Oral.",
            contraindicacoes: "Alergia a salicilatos; asma ou alergia com AINE; úlcera aguda; tendência a sangramento; insuficiência hepática, renal ou cardíaca grave; metotrexato ≥ 15 mg por semana; 3º trimestre.",
            efeitosAdversos: "Dispepsia, sangramento digestivo, broncoespasmo em sensíveis.",
            interacoes: "Anticoagulantes, clopidogrel e trombolíticos (sangramento); AINEs (ibuprofeno reduz o efeito antiagregante); metotrexato.",
            fonteRevisao: AD_UPA_FONTE("Aspirina Prevent (ácido acetilsalicílico)", "45, 46, 50 e 89")
        }
    },
    "ad_clopidogrel_75": {
        cat: "ad-cat-cardio", nome: "Clopidogrel 75 mg", apres: "Comprimido 75 mg",
        kw: "clopidogrel plavix antiagregante infarto sindrome coronariana dupla antiagregacao",
        opcoes: [{ id: "300", rotulo: "Ataque 300 mg" }, { id: "75", rotulo: "75 mg (sem ataque)" }],
        calc: (pac, op) => op === "75"
            ? { v: "1 cp/dia", r: `${AD_CV_UO}1) CLOPIDOGREL 75 MG: 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA.` }
            : { v: "4 cp agora", r: `${AD_CV_UO}1) CLOPIDOGREL 75 MG: 4 COMPRIMIDOS (300 MG), VIA ORAL, AGORA. DEPOIS 75 MG 1 VEZ AO DIA.` },
        detalhes: { indicacao: "Síndrome coronariana aguda junto com o AAS. Acima de 75 anos com trombólise: 75 mg sem ataque.", dose: "Ataque 300 mg e depois 75 mg por dia (Guia da UPA e bula). O guia usa 600 mg se o cateterismo for em menos de 24 horas: dose fora da bula, não entrou.", atencao: "Contraindicado com sangramento ativo, hemorragia intracraniana e úlcera péptica. Omeprazol reduz o efeito (preferir pantoprazol)." },
        ficha: {
            apresentacoes: "Comprimido 75 mg.",
            indicacoes: "Síndrome coronariana aguda (com e sem supra), infarto e AVC recentes, doença arterial periférica, fibrilação atrial (quando não pode anticoagular).",
            dose: "SCA sem supra: ataque 300 mg e depois 75 mg por dia, com AAS. Infarto com supra: 75 mg por dia, com ou sem ataque, com AAS, com ou sem trombolítico.",
            via: "Oral, com ou sem alimento.",
            contraindicacoes: "Alergia; sangramento ativo (úlcera péptica, hemorragia intracraniana).",
            idosos: "Sem ajuste (no infarto com trombólise acima de 75 anos, o guia não faz ataque).",
            ajusteRenal: "Sem ajuste.",
            ajusteHepatico: "Sem ajuste.",
            efeitosAdversos: "Sangramento, dispepsia, diarreia, exantema; púrpura trombocitopênica trombótica (rara).",
            interacoes: "Omeprazol e esomeprazol (menos efeito); anticoagulantes, AAS, AINEs e ISRS (sangramento).",
            fonteRevisao: AD_UPA_FONTE("Plavix (clopidogrel)", "45 e 46")
        }
    },
    "ad_atorvastatina_80": {
        cat: "ad-cat-cardio", nome: "Atorvastatina 80 mg", apres: "Comprimido 80 mg",
        kw: "atorvastatina lipitor estatina alta potencia infarto sindrome coronariana",
        calc: () => ({ v: "1 cp/dia", r: `${AD_CV_UO}1) ATORVASTATINA 80 MG: 1 COMPRIMIDO, VIA ORAL, AGORA E DEPOIS 1 VEZ AO DIA.` }),
        detalhes: { indicacao: "Síndrome coronariana aguda (estatina de alta potência ainda na internação).", dose: "80 mg 1 vez ao dia (Guia da UPA e bula: 10 a 80 mg 1 vez ao dia).", atencao: "Contraindicada na doença hepática ativa, gestação e amamentação. Dor muscular: dosar CPK." },
        ficha: {
            apresentacoes: "Comprimido 10, 20, 40 e 80 mg.",
            indicacoes: "Dislipidemia e prevenção de eventos cardiovasculares.",
            dose: "10 a 80 mg 1 vez ao dia, a qualquer hora.",
            doseMaxima: "80 mg por dia (10 mg com ciclosporina e alguns antivirais).",
            via: "Oral, com ou sem alimento.",
            contraindicacoes: "Alergia; doença hepática ativa ou transaminases > 3 vezes o normal sem explicação; gestação, amamentação e mulher fértil sem contracepção.",
            ajusteRenal: "Sem ajuste.",
            efeitosAdversos: "Mialgia, aumento de transaminases, rabdomiólise (rara), dispepsia.",
            interacoes: "Ciclosporina, claritromicina, itraconazol, inibidores de protease (miopatia); genfibrozila.",
            fonteRevisao: AD_UPA_FONTE("Lípitor (atorvastatina)", "46 e 47")
        }
    },
    "ad_isordil_sl": {
        cat: "ad-cat-cardio", nome: "Dinitrato de Isossorbida 5 mg Sublingual (Isordil)", apres: "Comprimido sublingual 5 mg",
        kw: "isordil dinitrato de isossorbida nitrato sublingual angina dor toracica infarto",
        calc: () => ({ v: "1 cp SL", r: `${AD_CV_SL}1) DINITRATO DE ISOSSORBIDA 5 MG: 1 COMPRIMIDO SUBLINGUAL, AGORA, SE DOR TORÁCICA E PAS ≥ 90 MMHG.` }),
        detalhes: { indicacao: "Dor anginosa na síndrome coronariana.", dose: "5 mg sublingual (bula: 5 a 10 mg a cada 2 a 3 horas). O Guia da UPA repete a cada 5 minutos até 3 comprimidos: intervalo menor que o da bula, ficou a bula.", atencao: "Não usar com PAS < 90, infarto de VD, FC < 50 ou > 100, ou uso de sildenafil (24 h) ou tadalafila (48 h)." },
        ficha: {
            apresentacoes: "Comprimido sublingual 5 mg; comprimido oral 10 mg.",
            indicacoes: "Crise de angina e profilaxia; insuficiência cardíaca.",
            dose: "Sublingual: 5 a 10 mg a cada 2 a 3 horas na crise; 5 a 10 mg antes de esforço que cause angina.",
            via: "Sublingual: deixar dissolver embaixo da língua (cerca de 20 segundos).",
            contraindicacoes: "Alergia ao dinitrato de isossorbida.",
            efeitosAdversos: "Cefaleia, hipotensão, tontura, taquicardia reflexa.",
            interacoes: "Sildenafil, tadalafila e vardenafila (hipotensão grave); outros vasodilatadores e álcool.",
            fonteRevisao: AD_UPA_FONTE("Isordil (dinitrato de isossorbida)", "45 e 47")
        }
    },
    "ad_enoxaparina": {
        cat: "ad-cat-cardio", nome: "Enoxaparina (Clexane)", apres: "Seringa 100 mg/mL (20, 40, 60, 80 e 100 mg)",
        kw: "enoxaparina clexane heparina de baixo peso anticoagulacao sindrome coronariana tvp tep profilaxia",
        opcoes: [{ id: "pleno", rotulo: "Plena (1 mg/kg)" }, { id: "iamcsst", rotulo: "IAM com supra" }, { id: "profilaxia", rotulo: "Profilaxia 40 mg" }],
        calc: (pac, op) => {
            if (op === "profilaxia") return { v: "40 mg SC/dia", r: `${AD_CV_SC}1) ENOXAPARINA 40 MG: 1 SERINGA, VIA SUBCUTÂNEA, 1 VEZ AO DIA.` };
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("a enoxaparina");
            const idade = adultoIdade(pac), clcr = pac && Number(pac.clcr) > 0 ? Number(pac.clcr) : null;
            const ml = mg => adultoNumBR(mg / 100, 2);
            if (op === "iamcsst") {
                if (idade !== null && idade >= 75) {
                    const mg = Math.min(Math.round(p * 0.75), 75);
                    return { v: `${mg} mg SC 12/12h`, r: `${AD_CV_SC}1) ENOXAPARINA 100 MG/ML: ${ml(mg)} ML (${mg} MG = 0,75 MG/KG, MÁXIMO 75 MG NAS 2 PRIMEIRAS DOSES), VIA SUBCUTÂNEA, DE 12/12 HORAS. SEM BOLUS EV (75 ANOS OU MAIS).` };
                }
                const mg = Math.min(Math.round(p), 100);
                return { v: `30 mg EV + ${mg} mg SC`, r: `${AD_CV_EV}1) ENOXAPARINA 100 MG/ML: 0,3 ML (30 MG), EV EM BOLUS, AGORA.\n\n${AD_CV_SC}2) ENOXAPARINA 100 MG/ML: ${ml(mg)} ML (${mg} MG = 1 MG/KG, MÁXIMO 100 MG NAS 2 PRIMEIRAS DOSES), VIA SUBCUTÂNEA, 15 MINUTOS DEPOIS DO BOLUS E DE 12/12 HORAS.` };
            }
            if (clcr !== null && clcr < 30) {
                const mg = Math.round(p);
                return { v: `${mg} mg SC/dia`, r: `${AD_CV_SC}1) ENOXAPARINA 100 MG/ML: ${ml(mg)} ML (${mg} MG = 1 MG/KG), VIA SUBCUTÂNEA, 1 VEZ AO DIA (CLCR < 30).` };
            }
            const fator = idade !== null && idade > 75 ? 0.75 : 1, mg = Math.min(Math.round(p * fator), 100);
            return { v: `${mg} mg SC 12/12h`, r: `${AD_CV_SC}1) ENOXAPARINA 100 MG/ML: ${ml(mg)} ML (${mg} MG = ${adultoNumBR(fator, 2)} MG/KG${fator < 1 ? ", ACIMA DE 75 ANOS" : ""}${mg === 100 ? ", DOSE MÁXIMA" : ""}), VIA SUBCUTÂNEA, DE 12/12 HORAS.` };
        },
        detalhes: { indicacao: "Anticoagulação plena na síndrome coronariana, TVP/TEP e fibrilação atrial; profilaxia de trombose no paciente internado.", dose: "1 mg/kg SC de 12/12 horas (máximo 100 mg por dose); acima de 75 anos 0,75 mg/kg; ClCr < 30: 1 mg/kg 1 vez ao dia. IAM com supra: 30 mg EV + 1 mg/kg SC (75 anos ou mais: sem bolus, 0,75 mg/kg, no máximo 75 mg nas 2 primeiras doses). Profilaxia 40 mg por dia (Guia da UPA e bula).", atencao: "O card usa a idade e o ClCr da faixa do paciente. Contraindicada com sangramento ativo, AVC hemorrágico recente e plaquetopenia por heparina. No AVC isquêmico trombolisado: só depois de 24 horas." },
        ficha: {
            apresentacoes: "Seringas preenchidas 20 mg/0,2 mL, 40 mg/0,4 mL, 60 mg/0,6 mL, 80 mg/0,8 mL e 100 mg/1 mL.",
            indicacoes: "Profilaxia e tratamento de TVP/TEP, angina instável e IAM sem supra, IAM com supra, hemodiálise.",
            dose: "TVP/TEP: 1 mg/kg de 12/12 horas ou 1,5 mg/kg 1 vez ao dia. IAM com supra (< 75 anos): 30 mg EV + 1 mg/kg SC, depois 1 mg/kg de 12/12 horas (2 primeiras doses até 100 mg). ≥ 75 anos: sem bolus, 0,75 mg/kg de 12/12 horas (2 primeiras doses até 75 mg).",
            via: "Subcutânea (abdome, alternando os lados); bolus intravenoso só no IAM com supra.",
            contraindicacoes: "Alergia a enoxaparina, heparina ou outra HBPM; plaquetopenia induzida por heparina nos últimos 100 dias; sangramento ativo importante ou risco alto de sangramento, inclusive AVC hemorrágico recente.",
            ajusteRenal: "ClCr < 30: 1 mg/kg 1 vez ao dia no tratamento.",
            idosos: "IAM com supra ≥ 75 anos: 0,75 mg/kg sem bolus.",
            efeitosAdversos: "Sangramento, hematoma no local, plaquetopenia, aumento de transaminases.",
            interacoes: "AAS, clopidogrel, AINEs, outros anticoagulantes e trombolíticos (sangramento).",
            fonteRevisao: AD_UPA_FONTE("Clexane (enoxaparina)", "45, 47, 55 e 89")
        }
    },
    "ad_heparina_ev": {
        cat: "ad-cat-cardio", nome: "Heparina Não Fracionada EV (Plena)", apres: "Frasco 5.000 UI/mL (5 mL = 25.000 UI)",
        kw: "heparina nao fracionada hnf anticoagulacao plena bic infusao sindrome coronariana tep fibrilacao",
        calc: pac => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("a heparina");
            const ataqueBruto = Math.round(p * 60 / 100) * 100, ataque = Math.min(ataqueBruto, 4000);
            const uihBruto = Math.round(p * 12 / 10) * 10, uih = Math.min(uihBruto, 1000);
            const txA = ataque < ataqueBruto ? "DOSE MÁXIMA; 60 UI/KG PASSARIA DE 4.000 UI" : "60 UI/KG, MÁXIMO 4.000 UI";
            const txI = uih < uihBruto ? "DOSE MÁXIMA; 12 UI/KG/H PASSARIA DE 1.000 UI/H" : "12 UI/KG/H, MÁXIMO 1.000 UI/H";
            return { v: `${ataque.toLocaleString("pt-BR")} UI + ${adultoNumBR(uih / 100)} mL/h`, r: `${AD_CV_EV}1) HEPARINA 5.000 UI/ML: ${adultoNumBR(ataque / 5000, 2)} ML (${ataque.toLocaleString("pt-BR")} UI = ${txA}), EV EM BOLUS, AGORA.\n2) HEPARINA 5.000 UI/ML: 5 ML (25.000 UI) + 245 ML DE SG 5% (100 UI/ML), EM BOMBA DE INFUSÃO: ${adultoNumBR(uih / 100)} ML/H (${uih.toLocaleString("pt-BR")} UI/H = ${txI}).\nTTPA EM 6 HORAS E AJUSTAR PARA 1,5 A 2,5 VEZES O CONTROLE.` };
        },
        detalhes: { indicacao: "Anticoagulação plena (síndrome coronariana, TEP, fibrilação atrial), sobretudo se rim ruim ou chance de procedimento.", dose: "Ataque 60 UI/kg (máximo 4.000 UI) e 12 UI/kg/h (máximo 1.000 UI/h); TTPA 1,5 a 2,5 vezes o controle (Guia da UPA; bula: dose individual guiada pelo TTPA, plena 24.000 a 32.000 UI por dia).", atencao: "Preparo de 100 UI/mL é a sugestão do card (o guia não traz diluição; a bula prefere SG 5% ou Ringer). Antídoto: protamina 1 mg para cada 100 UI. Dosar plaquetas (plaquetopenia por heparina)." },
        ficha: {
            apresentacoes: "Frasco-ampola 5.000 UI/mL (5 mL); ampola SC 5.000 UI/0,25 mL.",
            indicacoes: "Tratamento e profilaxia de trombose e embolia, infarto, circulação extracorpórea e diálise.",
            dose: "Dose plena: 24.000 a 32.000 UI em 24 horas, de preferência em infusão contínua, guiada pelo TTPA; bolus inicial de 5.000 a 10.000 UI (bula). Guia da UPA: 60 UI/kg + 12 UI/kg/h.",
            via: "Intravenosa (bolus e infusão); a de 5.000 UI/0,25 mL é subcutânea.",
            diluicao: "Bula: SG 5% ou 10% ou Ringer são as soluções mais adequadas; inverter a bolsa pelo menos 6 vezes para misturar.",
            infusao: "Com 100 UI/mL: mL/h = UI/h ÷ 100.",
            contraindicacoes: "Alergia; plaquetopenia grave; endocardite bacteriana subaguda; suspeita de hemorragia intracraniana; sangramento ativo incontrolável; hemofilia; retinopatia; falta de condições para controlar a coagulação.",
            efeitosAdversos: "Sangramento, plaquetopenia induzida por heparina, hipercalemia, osteoporose (uso longo).",
            interacoes: "AAS, clopidogrel, AINEs, trombolíticos e anticoagulantes orais; nitroglicerina EV pode reduzir o efeito.",
            fonteRevisao: AD_UPA_FONTE("Heparina sódica", "45, 55 e 89")
        }
    }
});
