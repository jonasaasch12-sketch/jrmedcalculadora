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
        kw: "nitroglicerina tridil nitrato venoso bic infusao angina iam sindrome coronariana edema agudo de pulmao insuficiencia cardiaca emergencia hipertensiva",
        opcoes: [
            { id: "angina", rotulo: "Angina / síndrome coronariana" },
            { id: "icc", rotulo: "ICC / edema agudo de pulmão" },
            { id: "has", rotulo: "Emergência hipertensiva" }
        ],
        calc: (pac, op) => {
            if (op === "icc") return { v: "3 mL/h", r: `${AD_CV_EV}1) NITROGLICERINA 5 MG/ML: 10 ML (50 MG) + 240 ML DE SG 5% OU SF 0,9% (200 MCG/ML), EM BOMBA DE INFUSÃO.\nINICIAR 10 MCG/MIN = 3 ML/H. AUMENTAR 5 A 10 MCG/MIN (1,5 A 3 ML/H) A CADA 3 A 5 MINUTOS, CONFORME RESPOSTA E PA.\nMÁXIMO 200 MCG/MIN = 60 ML/H.` };
            if (op === "has") return { v: "1,5 mL/h", r: `${AD_CV_EV}1) NITROGLICERINA 5 MG/ML: 10 ML (50 MG) + 240 ML DE SG 5% OU SF 0,9% (200 MCG/ML), EM BOMBA DE INFUSÃO.\nINICIAR 5 MCG/MIN = 1,5 ML/H. AUMENTAR 5 MCG/MIN (1,5 ML/H) A CADA 3 A 5 MINUTOS ATÉ 20 MCG/MIN (6 ML/H). SEM RESPOSTA, AUMENTAR 10 A 20 MCG/MIN (3 A 6 ML/H) A CADA 3 A 5 MINUTOS.\nMÁXIMO 200 MCG/MIN = 60 ML/H.` };
            return { v: "3 mL/h", r: `${AD_CV_EV}1) NITROGLICERINA 5 MG/ML: 10 ML (50 MG) + 240 ML DE SG 5% OU SF 0,9% (200 MCG/ML), EM BOMBA DE INFUSÃO.\nINICIAR 10 MCG/MIN = 3 ML/H. AUMENTAR 5 MCG/MIN (1,5 ML/H) A CADA 5 A 10 MINUTOS ATÉ 20 MCG/MIN (6 ML/H). SE A DOR PERSISTIR, AUMENTAR 10 A 20 MCG/MIN (3 A 6 ML/H) A CADA 3 A 5 MINUTOS.\nMÁXIMO 400 MCG/MIN = 120 ML/H.` };
        },
        detalhes: {
            indicacao: "Escolha no card: angina refratária ao nitrato sublingual na síndrome coronariana; insuficiência cardíaca e edema agudo de pulmão; emergência hipertensiva (2ª escolha depois do nitroprussiato).",
            dose: "Angina: início 5 a 10 mcg/min, até 400 mcg/min. ICC e edema agudo de pulmão: início 5 a 10 mcg/min, até 200 mcg/min. Emergência hipertensiva: início 5 mcg/min, até 200 mcg/min (Whitebook). O card usa 10 mcg/min (3 mL/h) na angina e na ICC, igual ao início de 3 a 5 mL/h do Guia da UPA.",
            atencao: "Não usar com PAS < 90, infarto de VD ou uso de sildenafil (24 h) ou tadalafila (48 h). Cefaleia é comum. Tolerância (taquifilaxia) em 24 a 48 horas de infusão: pode precisar subir a dose. Para baixar pós-carga ou PA com mais força, o nitroprussiato é melhor."
        },
        ficha: {
            apresentacoes: "Solução injetável 5 mg/mL, ampolas de 5 mL (25 mg) e 10 mL (50 mg).",
            indicacoes: "Angina refratária ao nitrato sublingual na síndrome coronariana; insuficiência cardíaca (inclusive no infarto); edema agudo de pulmão; emergência hipertensiva e hipertensão no intraoperatório (2ª escolha após nitroprussiato).",
            dose: "Angina: 5 a 10 mcg/min; subir 5 mcg/min a cada 5 a 10 minutos até 20, depois 10 a 20 mcg/min a cada 3 a 5 minutos. ICC: 5 a 10 mcg/min; subir 5 a 10 mcg/min a cada 3 a 5 minutos. Emergência hipertensiva: 5 mcg/min; subir 5 a cada 3 a 5 minutos até 20, depois 10 a 20.",
            doseMaxima: "Angina: 400 mcg/min. ICC e emergência hipertensiva: 200 mcg/min.",
            via: "Intravenosa, só diluída e em bomba (não fazer em bolus).",
            diluicao: "SG 5% ou SF 0,9%. 25 mg em 250 mL = 100 mcg/mL; 50 mg em 250 mL = 200 mcg/mL; 100 mg em 250 mL = 400 mcg/mL (concentração máxima). Preferir equipo sem PVC (o PVC absorve parte do remédio).",
            infusao: "Com 200 mcg/mL: mL/h = mcg/min × 0,3 (3 mL/h = 10 mcg/min; 6 mL/h = 20; 30 mL/h = 100; 60 mL/h = 200).",
            contraindicacoes: "Alergia; hipotensão ou hipovolemia não corrigida; anemia grave; glaucoma de ângulo fechado; trauma craniano ou hemorragia cerebral; pericardite constritiva, tamponamento, cardiomiopatia restritiva; uso de sildenafil, vardenafila, tadalafila ou lodenafila.",
            ajusteRenal: "Sem ajuste.",
            efeitosAdversos: "Cefaleia, tontura, hipotensão, taquicardia reflexa, rubor, metemoglobinemia (dose alta).",
            interacoes: "Inibidores da fosfodiesterase-5 (hipotensão grave); heparina (pode reduzir o efeito); álcool.",
            fonteRevisao: `${AD_UPA_FONTE("Tridil (nitroglicerina)", "45, 47 e 58")} Doses por indicação, diluições e cuidados: Whitebook, telas enviadas pelo Dr. Jonas em 12/2026.`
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
        opcoes: [{ id: "300", rotulo: "Fibrinólise: ataque 300 mg" }, { id: "angio", rotulo: "Angioplastia primária: 300 mg" }, { id: "75", rotulo: "Manutenção 75 mg/dia" }],
        calc: (pac, op) => {
            const idade = adultoIdade(pac);
            if (op === "75") return { v: "1 cp/dia", r: `${AD_CV_UO}1) CLOPIDOGREL 75 MG: 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, POR NO MÍNIMO 30 DIAS.` };
            if (op === "angio") return { v: "4 cp agora", r: `${AD_CV_UO}1) CLOPIDOGREL 75 MG: 4 COMPRIMIDOS (300 MG), VIA ORAL, AGORA (ANGIOPLASTIA PRIMÁRIA, QUALQUER IDADE). DEPOIS 75 MG 1 VEZ AO DIA, POR NO MÍNIMO 30 DIAS.` };
            if (idade !== null && idade >= 75) return { v: "1 cp (sem ataque)", r: `${AD_CV_UO}1) CLOPIDOGREL 75 MG: 1 COMPRIMIDO, VIA ORAL, AGORA E DEPOIS 1 VEZ AO DIA, POR NO MÍNIMO 30 DIAS (75 ANOS OU MAIS: SEM DOSE DE ATAQUE).` };
            return { v: "4 cp agora", r: `${AD_CV_UO}1) CLOPIDOGREL 75 MG: 4 COMPRIMIDOS (300 MG), VIA ORAL, AGORA. DEPOIS 75 MG 1 VEZ AO DIA, POR NO MÍNIMO 30 DIAS.` };
        },
        detalhes: { indicacao: "Síndrome coronariana aguda junto com o AAS. Escolha no card: fibrinólise (300 mg se menos de 75 anos; 75 mg sem ataque se 75 anos ou mais, o card trava sozinho pela idade), angioplastia primária (ataque em qualquer idade) ou manutenção.", dose: "Fibrinólise: 300 mg se < 75 anos; 75 mg se ≥ 75 anos. Angioplastia primária: 300 a 600 mg em qualquer idade (o card usa 300 mg, dose da bula). Manutenção: 75 mg 1 vez ao dia por no mínimo 30 dias (Whitebook e bula).", atencao: "Contraindicado com sangramento ativo, hemorragia intracraniana e úlcera péptica. Omeprazol reduz o efeito (preferir pantoprazol)." },
        ficha: {
            apresentacoes: "Comprimido 75 mg.",
            indicacoes: "Síndrome coronariana aguda (com e sem supra), infarto e AVC recentes, doença arterial periférica, fibrilação atrial (quando não pode anticoagular).",
            dose: "SCA sem supra: ataque 300 mg e depois 75 mg por dia, com AAS. Infarto com supra: 75 mg por dia, com ou sem ataque, com AAS, com ou sem trombolítico.",
            via: "Oral, com ou sem alimento.",
            contraindicacoes: "Alergia; sangramento ativo (úlcera péptica, hemorragia intracraniana).",
            idosos: "Na fibrinólise, 75 anos ou mais: sem dose de ataque (75 mg). Na angioplastia primária, ataque em qualquer idade.",
            ajusteRenal: "Sem ajuste.",
            ajusteHepatico: "Sem ajuste.",
            efeitosAdversos: "Sangramento, dispepsia, diarreia, exantema; púrpura trombocitopênica trombótica (rara).",
            interacoes: "Omeprazol e esomeprazol (menos efeito); anticoagulantes, AAS, AINEs e ISRS (sangramento).",
            fonteRevisao: `${AD_UPA_FONTE("Plavix (clopidogrel)", "45 e 46")} Doses por indicação e regra da idade: Whitebook, tela enviada pelo Dr. Jonas em 12/2026.`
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
        cat: "ad-cat-cardio", nome: "Dinitrato de Isossorbida (Isordil)", apres: "Comprimido sublingual 5 mg ou comprimido 10 mg",
        kw: "isordil dinitrato de isossorbida nitrato sublingual angina dor toracica infarto insuficiencia cardiaca icc profilaxia",
        opcoes: [
            { id: "crise", rotulo: "Crise de angina (SL)" },
            { id: "profsl", rotulo: "Profilaxia: antes do esforço (SL)" },
            { id: "profvo", rotulo: "Profilaxia: angina estável (VO)" },
            { id: "icca", rotulo: "ICC aguda" },
            { id: "iccc", rotulo: "ICC crônica (manutenção)" }
        ],
        calc: (pac, op) => {
            if (op === "profsl") return { v: "1 cp SL antes", r: `${AD_CV_SL}1) DINITRATO DE ISOSSORBIDA 5 MG: 1 COMPRIMIDO SUBLINGUAL ANTES DE ESFORÇO OU SITUAÇÃO QUE COSTUMA PROVOCAR DOR NO PEITO. PODE USAR 2 COMPRIMIDOS (10 MG) SE 1 NÃO BASTAR.` };
            if (op === "profvo") return { v: "1 cp 6/6h", r: `${AD_CV_UO}1) DINITRATO DE ISOSSORBIDA 10 MG: 1 COMPRIMIDO, VIA ORAL, DE 6 EM 6 HORAS, SEM MASTIGAR, COM UM POUCO DE ÁGUA, DE PREFERÊNCIA EM JEJUM. USO CONTÍNUO.` };
            if (op === "icca") return { v: "1 cp SL 2/2h", r: `${AD_CV_SL}1) DINITRATO DE ISOSSORBIDA 5 MG: 1 COMPRIMIDO SUBLINGUAL, AGORA E DE 2 EM 2 HORAS, SE PAS ≥ 90 MMHG.` };
            if (op === "iccc") return { v: "2 cp 6/6h", r: `${AD_CV_UO}1) DINITRATO DE ISOSSORBIDA 10 MG: 2 COMPRIMIDOS (20 MG), VIA ORAL, DE 6 EM 6 HORAS, SEM MASTIGAR. USO CONTÍNUO.` };
            return { v: "1 cp SL", r: `${AD_CV_SL}1) DINITRATO DE ISOSSORBIDA 5 MG: 1 COMPRIMIDO SUBLINGUAL, AGORA, SE DOR TORÁCICA E PAS ≥ 90 MMHG. PODE REPETIR DE 2 EM 2 OU DE 3 EM 3 HORAS.` };
        },
        detalhes: {
            indicacao: "Escolha a indicação no card: crise de angina (sublingual); profilaxia da angina estável, antes do esforço (sublingual) ou contínua (oral); insuficiência cardíaca aguda; insuficiência cardíaca crônica (manutenção).",
            dose: "Crise de angina: 5 a 10 mg sublingual a cada 2 a 3 horas (o comprimido oral não serve para crise). Profilaxia: 5 a 10 mg sublingual antes do esforço, ou 5 a 30 mg via oral de 6/6 horas. ICC aguda: 5 a 10 mg sublingual de 2/2 horas (ou 10 a 40 mg via oral de 6/6 horas). ICC crônica: começar com 5 a 10 mg sublingual de 2/2 horas e manter com 20 a 40 mg via oral de 6/6 horas.",
            atencao: "Não usar com PAS < 90, infarto de VD, FC < 50 ou > 100, ou uso de sildenafil (24 h) ou tadalafila (48 h). Medir a PA com frequência, principalmente após infarto recente. O Guia da UPA repete o sublingual a cada 5 minutos: intervalo menor que o da bula e do Whitebook, ficou o da bula."
        },
        ficha: {
            apresentacoes: "Comprimido sublingual 5 mg; comprimido oral 10 mg.",
            indicacoes: "Crise de angina; profilaxia da angina estável crônica; insuficiência cardíaca congestiva aguda e crônica.",
            dose: "Crise: 5 a 10 mg sublingual a cada 2 a 3 horas. Profilaxia: 5 a 10 mg sublingual antes do esforço ou 5 a 30 mg via oral de 6/6 horas. ICC aguda: 5 a 10 mg sublingual de 2/2 horas ou 10 a 40 mg via oral de 6/6 horas. ICC crônica: manutenção com 20 a 40 mg via oral de 6/6 horas.",
            via: "Sublingual: deixar dissolver embaixo da língua (cerca de 20 segundos). Oral: engolir sem mastigar, com um pouco de líquido, de preferência em jejum.",
            contraindicacoes: "Alergia ao dinitrato de isossorbida.",
            gestacao: "Categoria C: usar só se o benefício justificar. Amamentação: não se sabe se passa para o leite; decidir entre suspender a amamentação ou o remédio.",
            idosos: "Sem restrições específicas.",
            efeitosAdversos: "Cefaleia, hipotensão, tontura, taquicardia reflexa.",
            interacoes: "Sildenafil, tadalafila e vardenafila (hipotensão grave); outros vasodilatadores e álcool.",
            fonteRevisao: `${AD_UPA_FONTE("Isordil (dinitrato de isossorbida)", "45 e 47")} Doses por indicação: Whitebook, telas enviadas pelo Dr. Jonas em 12/2026.`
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
        cat: "ad-cat-cardio", nome: "Heparina Não Fracionada (EV e SC)", apres: "Frasco 5.000 UI/mL (5 mL = 25.000 UI); ampola SC 5.000 UI/0,25 mL",
        kw: "heparina nao fracionada hnf anticoagulacao plena bic infusao sindrome coronariana tep tvp trombose fibrilacao profilaxia subcutanea",
        opcoes: [
            { id: "tep", rotulo: "TEP / TVP" },
            { id: "sca", rotulo: "Angina instável / IAM sem supra" },
            { id: "iamcsst", rotulo: "IAM com supra + fibrinolítico" },
            { id: "anticoag", rotulo: "Anticoagulação (outras)" },
            { id: "prof", rotulo: "Profilaxia (SC)" }
        ],
        calc: (pac, op) => {
            if (op === "prof") return { v: "5.000 UI SC 8/8h", r: `USO SUBCUTÂNEO\n\n1) HEPARINA 5.000 UI/0,25 ML: 0,25 ML (5.000 UI), SUBCUTÂNEO, DE 8 EM 8 HORAS (OU DE 12 EM 12 HORAS), NO ABDOME, ALTERNANDO OS LADOS.` };
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("a heparina");
            const R = { tep: [80, null, 18, null], sca: [60, 5000, 12, 1000], iamcsst: [60, 4000, 12, 1000], anticoag: [80, 5000, 18, 1000] };
            const [bkg, bmax, ikg, imax] = R[op] || R.tep;
            const ataqueBruto = Math.round(p * bkg / 100) * 100, ataque = bmax ? Math.min(ataqueBruto, bmax) : ataqueBruto;
            const uihBruto = Math.round(p * ikg / 10) * 10, uih = imax ? Math.min(uihBruto, imax) : uihBruto;
            const fmt = x => x.toLocaleString("pt-BR");
            const txA = ataque < ataqueBruto ? `DOSE MÁXIMA; ${bkg} UI/KG PASSARIA DE ${fmt(bmax)} UI` : `${bkg} UI/KG${bmax ? ", MÁXIMO " + fmt(bmax) + " UI" : ""}`;
            const txI = uih < uihBruto ? `DOSE MÁXIMA; ${ikg} UI/KG/H PASSARIA DE ${fmt(imax)} UI/H` : `${ikg} UI/KG/H${imax ? ", MÁXIMO " + fmt(imax) + " UI/H" : ""}`;
            return { v: `${fmt(ataque)} UI + ${adultoNumBR(uih / 100)} mL/h`, r: `${AD_CV_EV}1) HEPARINA 5.000 UI/ML: ${adultoNumBR(ataque / 5000, 2)} ML (${fmt(ataque)} UI = ${txA}), EV EM BOLUS, AGORA.\n2) HEPARINA 5.000 UI/ML: 5 ML (25.000 UI) + 245 ML DE SG 5% (100 UI/ML), EM BOMBA DE INFUSÃO: ${adultoNumBR(uih / 100)} ML/H (${fmt(uih)} UI/H = ${txI}).\nTTPA DE 6 EM 6 HORAS E AJUSTAR PARA 1,5 A 2,5 VEZES O CONTROLE.` };
        },
        detalhes: {
            indicacao: "Escolha no card: TEP ou TVP; angina instável ou infarto sem supra; infarto com supra que recebeu fibrinolítico; outras anticoagulações plenas (como fibrilação atrial); profilaxia de TEP/TVP subcutânea.",
            dose: "TEP/TVP: 80 UI/kg em bolus e 18 UI/kg/h. Angina instável/IAM sem supra: 60 a 70 UI/kg (máximo 5.000 UI) e 12 a 15 UI/kg/h (máximo 1.000 UI/h); o card usa 60 e 12. IAM com supra + fibrinolítico: 60 UI/kg (máximo 4.000 UI) e 12 UI/kg/h (máximo 1.000 UI/h). Outras anticoagulações: 60 a 80 UI/kg (máximo 5.000 UI) e 12 a 18 UI/kg/h (máximo 1.000 UI/h); o card usa 80 e 18. Profilaxia: 5.000 UI SC de 8/8 ou 12/12 horas (Whitebook).",
            atencao: "TTPA de 6/6 horas, alvo 1,5 a 2,5 vezes o controle (TTPA de 50 a 70 segundos). Sangramento grave: parar a infusão e considerar protamina (1 mg neutraliza 100 UI). Suspender 6 horas antes de cirurgia grande. Dosar plaquetas (plaquetopenia por heparina). Na angioplastia primária a dose é da hemodinâmica, não entrou."
        },
        ficha: {
            apresentacoes: "Frasco-ampola 5.000 UI/mL (5 mL), uso EV; ampola 5.000 UI/0,25 mL, uso SC.",
            indicacoes: "Infarto agudo do miocárdio; TEP; TVP; anticoagulação; profilaxia de TVP.",
            dose: "TEP/TVP: 80 UI/kg + 18 UI/kg/h. Angina instável/IAM sem supra: 60 a 70 UI/kg (máx. 5.000 UI) + 12 a 15 UI/kg/h. IAM com supra + fibrinolítico: 60 UI/kg (máx. 4.000 UI) + 12 UI/kg/h. Anticoagulação: 60 a 80 UI/kg (máx. 5.000 UI) + 12 a 18 UI/kg/h. Profilaxia: 5.000 UI SC de 8/8 ou 12/12 horas.",
            doseMaxima: "Infusão: 1.000 UI/h na síndrome coronariana e na anticoagulação; depois, ajustar pelo TTPA.",
            via: "Intravenosa (bolus e infusão em bomba); subcutânea só a ampola de 5.000 UI/0,25 mL, sem diluir, no abdome alternando os lados.",
            diluicao: "25.000 UI (5 mL) em 245 mL de SG 5% ou SG 10% = 100 UI/mL.",
            infusao: "Com 100 UI/mL: mL/h = UI/h ÷ 100 (ex.: 70 kg a 18 UI/kg/h = 12,6 mL/h).",
            contraindicacoes: "Alergia; plaquetopenia grave ou trombocitopenia induzida por heparina prévia; endocardite bacteriana subaguda; suspeita de hemorragia intracraniana; sangramento ativo incontrolável; hemofilia e coagulopatias graves; insuficiência hepática ou renal grave; úlcera digestiva, hipertensão diastólica > 105 mmHg; retinopatia sem como controlar a coagulação. Gestantes, lactantes e neonatos: usar apresentação sem álcool benzílico.",
            ajusteRenal: "Sem ajuste.",
            efeitosAdversos: "Sangramento, plaquetopenia induzida por heparina, aumento de transaminases, hipercalemia, osteoporose (uso longo); hematoma no local da injeção SC.",
            interacoes: "AAS, clopidogrel, AINEs, trombolíticos e anticoagulantes orais; nitroglicerina EV pode reduzir o efeito.",
            fonteRevisao: `${AD_UPA_FONTE("Heparina sódica", "45, 55 e 89")} Doses por indicação, diluição e cuidados: Whitebook, telas enviadas pelo Dr. Jonas em 12/2026.`
        }
    },
    "ad_adenosina": {
        cat: "ad-cat-cardio", nome: "Adenosina (Adenocard)", apres: "Ampola 6 mg/2 mL (3 mg/mL)",
        kw: "adenosina adenocard taquicardia supraventricular tsv reversao qrs estreito",
        calc: () => ({ v: "6 mg EV bolus", r: `${AD_CV_EV}1) ADENOSINA 3 MG/ML: 2 ML (6 MG), EV EM BOLUS RÁPIDO (1 A 2 SEGUNDOS), EM VEIA CALIBROSA, SEGUIDO DE 20 ML DE SF 0,9% EM FLUSH E ELEVAÇÃO DO BRAÇO.\n2) SE NÃO REVERTER EM 1 A 2 MINUTOS: ADENOSINA 3 MG/ML 4 ML (12 MG), DO MESMO JEITO.` }),
        detalhes: { indicacao: "Taquicardia supraventricular estável, QRS estreito e regular, após manobra vagal.", dose: "6 mg em bolus rápido; se não reverter, 12 mg (AHA 2025: duas doses; o Guia da UPA permitia mais uma de 12 mg). Doses acima de 12 mg não são recomendadas (bula).", atencao: "Monitor e desfibrilador ao lado: pode dar pausa curta ou assistolia de segundos. Em acesso central ou transplantado cardíaco, 1 mg pode bastar (AHA 2025). Evitar na asma grave, bloqueio AV de 2º/3º grau e doença do nó sinusal sem marca-passo. Dipiridamol potencializa; cafeína e teofilina reduzem o efeito." },
        ficha: {
            apresentacoes: "Solução injetável 3 mg/mL, ampola de 2 mL (6 mg).",
            indicacoes: "Reversão de taquicardia supraventricular paroxística (inclusive com via acessória).",
            dose: "6 mg em bolus em 1 a 2 segundos; se não reverter em 1 a 2 minutos, 12 mg (AHA 2025).",
            doseMaxima: "12 mg por dose.",
            via: "Intravenosa direta, bolus rápido, seguido de flush de SF.",
            contraindicacoes: "Alergia; hipotensão; bloqueio AV de 2º ou 3º grau e doença do nó sinusal (sem marca-passo); asma ou DPOC com broncoespasmo; síndrome do QT longo.",
            efeitosAdversos: "Rubor, dispneia, dor ou aperto no peito, pausa sinusal ou bloqueio transitório, broncoespasmo.",
            interacoes: "Dipiridamol (aumenta o efeito: reduzir a dose); cafeína e teofilina (reduzem); carbamazepina (mais bloqueio).",
            fonteRevisao: `Dose: Diretriz AHA 2025 de RCP e Cuidados Cardiovasculares de Emergência, Parte 9 (Suporte Avançado de Vida do Adulto), material enviado pelo Dr. Jonas em 12/2026 (algoritmo de taquicardia com pulso). ${AD_UPA_FONTE("Adenocard (adenosina)", "53")}`
        }
    },
    "ad_amiodarona_ev": {
        cat: "ad-cat-cardio", nome: "Amiodarona Injetável", apres: "Ampola 150 mg/3 mL (50 mg/mL)",
        kw: "amiodarona ancoron atlansil injetavel antiarritmico taquicardia ventricular qrs largo fibrilacao atrial supraventricular cardioversao quimica pcr parada fibrilacao ventricular",
        opcoes: [
            { id: "supra", rotulo: "Arritmia supraventricular" },
            { id: "vent", rotulo: "Arritmia ventricular" },
            { id: "pcr", rotulo: "PCR (FV ou TV sem pulso)" }
        ],
        calc: (pac, op) => {
            if (op === "pcr") return { v: "300 mg bolus", r: `${AD_CV_EV}1) AMIODARONA 50 MG/ML: 6 ML (300 MG), EV EM BOLUS RÁPIDO, SEM DILUIR, AGORA.\n2) SE A FV OU TV SEM PULSO PERSISTIR APÓS NOVO CHOQUE OU VOLTAR: AMIODARONA 50 MG/ML 3 ML (150 MG), EV EM BOLUS.` };
            if (op === "vent") return { v: "150 mg + 24h", r: `${AD_CV_EV}1) AMIODARONA 50 MG/ML: 3 ML (150 MG) + 100 ML DE SG 5%, EV EM 10 MINUTOS, AGORA. PODE REPETIR SE NECESSÁRIO.\n2) AMIODARONA 50 MG/ML: 18 ML (900 MG) + 232 ML DE SG 5% (250 ML; 3,6 MG/ML), EM BOMBA DE INFUSÃO: 16,7 ML/H NAS PRIMEIRAS 6 HORAS (1 MG/MIN) E DEPOIS 8,3 ML/H NAS 18 HORAS SEGUINTES (0,5 MG/MIN).` };
            return { v: "150 mg + 24h", r: `${AD_CV_EV}1) AMIODARONA 50 MG/ML: 3 ML (150 MG) + 100 ML DE SG 5%, EV EM 10 A 30 MINUTOS, AGORA.\n2) AMIODARONA 50 MG/ML: 18 ML (900 MG) + 232 ML DE SG 5% (250 ML; 3,6 MG/ML), EM BOMBA DE INFUSÃO: 16,7 ML/H NAS PRIMEIRAS 6 HORAS (1 MG/MIN) E DEPOIS 8,3 ML/H NAS 18 HORAS SEGUINTES (0,5 MG/MIN).` };
        },
        detalhes: {
            indicacao: "Escolha no card: arritmia supraventricular (fibrilação atrial, taquicardia supraventricular, Wolff-Parkinson-White), arritmia ventricular (taquicardia de QRS largo estável) ou PCR em FV/TV sem pulso.",
            dose: "Supraventricular: ataque 150 mg em 10 a 30 minutos (ou 300 mg em 60 minutos, ou 5 mg/kg). Ventricular: ataque 150 mg em 10 minutos, repetir se preciso. Manutenção nas duas: 1 mg/min por 6 horas e 0,5 mg/min por 18 horas (opcional 10 a 20 mg/kg/dia, em geral 600 a 1.200 mg/dia). PCR: 300 mg em bolus, depois 150 mg se persistir (Whitebook, Guia da UPA e bula).",
            atencao: "Manutenção em 250 mL (3,6 mg/mL), como no Whitebook e no Guia da UPA: preferir acesso central. Em veia periférica, para reduzir flebite, pode diluir os 900 mg em 482 mL (500 mL; 1,8 mg/mL) e dobrar a velocidade (33,3 mL/h e depois 16,7 mL/h). Hipotensão e bradicardia. Só em SG 5%. Monitorar PA, FC e ECG."
        },
        ficha: {
            apresentacoes: "Solução injetável 50 mg/mL, ampola de 3 mL (150 mg).",
            indicacoes: "Taquicardia ventricular e supraventricular sintomáticas; arritmias do Wolff-Parkinson-White; FV e TV sem pulso refratárias ao choque.",
            dose: "Ataque: 150 mg em 10 minutos (ventricular) ou em 10 a 30 minutos (supraventricular; ou 300 mg em 60 minutos). Manutenção: 1 mg/min por 6 horas e 0,5 mg/min por 18 horas. PCR: 300 mg em bolus e mais 150 mg se persistir.",
            doseMaxima: "Em geral até 1.200 mg em 24 horas; velocidade inicial não deve passar de 30 mg/min.",
            via: "Intravenosa, em bomba de infusão (na PCR, em bolus sem diluir).",
            diluicao: "Só em SG 5%. Ataque: 150 a 300 mg em 100 mL. Manutenção: 900 mg em 232 mL (250 mL; 3,6 mg/mL), de preferência em acesso central; em veia periférica, 900 mg em 482 mL (1,8 mg/mL).",
            infusao: "Com 3,6 mg/mL: 1 mg/min = 16,7 mL/h; 0,5 mg/min = 8,3 mL/h. Com 1,8 mg/mL: 33,3 e 16,7 mL/h.",
            contraindicacoes: "Alergia (inclusive ao iodo); bradicardia sinusal, doença do nó sinusal ou bloqueio AV de 2º ou 3º grau sem marca-passo; hipotensão grave, choque, insuficiência respiratória grave; uso com remédios que causam torsades de pointes; doença da tireoide; gestação e amamentação. Na PCR por FV resistente ao choque, nenhuma contraindicação vale.",
            ajusteRenal: "Sem ajuste.",
            efeitosAdversos: "Hipotensão, bradicardia, flebite e reação no local, prolongamento do QT; náusea; uso longo: tireoide, pulmão, fígado, depósitos na córnea, fotossensibilidade, pele acinzentada.",
            interacoes: "Varfarina e digoxina (aumenta o nível); betabloqueadores e verapamil ou diltiazem (bradicardia); outros que alongam o QT; sinvastatina.",
            fonteRevisao: `Doses por indicação, diluição e cuidados: Whitebook, telas enviadas pelo Dr. Jonas em 12/2026. Conferido com ${AD_UPA}, p. 53 e 55, e com a bula americana (DailyMed, Amiodarone HCl injection, Fresenius Kabi), consultada em 12/2026.`
        }
    },
    "ad_diltiazem_ev": {
        cat: "ad-cat-cardio", nome: "Diltiazem Injetável", apres: "5 mg/mL (frasco 25 mg reconstituído em 5 mL)",
        kw: "diltiazem balcor injetavel bloqueador de calcio fibrilacao atrial flutter controle de frequencia tsv",
        opcoes: [{ id: "1", rotulo: "1ª dose 0,25 mg/kg" }, { id: "2", rotulo: "2ª dose 0,35 mg/kg" }, { id: "bic", rotulo: "Manutenção" }],
        calc: (pac, op) => {
            if (op === "bic") return { v: "5 a 10 mL/h", r: `${AD_CV_EV}1) DILTIAZEM 5 MG/ML: 25 ML (125 MG) + 100 ML DE SF 0,9% OU SG 5% (1 MG/ML), EM BOMBA DE INFUSÃO: 5 A 10 ML/H (5 A 10 MG/H), CONFORME A FREQUÊNCIA, POR ATÉ 24 HORAS.` };
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("o diltiazem");
            const mgkg = op === "2" ? 0.35 : 0.25, mg = Math.round(p * mgkg);
            return { v: `${mg} mg EV`, r: `${AD_CV_EV}1) DILTIAZEM 5 MG/ML: ${adultoNumBR(mg / 5)} ML (${mg} MG = ${adultoNumBR(mgkg, 2)} MG/KG), EV LENTO EM 2 MINUTOS, AGORA.${op === "2" ? "" : " SE NÃO CONTROLAR EM 15 MINUTOS: 2ª DOSE DE 0,35 MG/KG."}` };
        },
        detalhes: { indicacao: "Controle da frequência na fibrilação ou flutter atrial com resposta rápida e na TSV refratária à adenosina.", dose: "0,25 mg/kg em 2 minutos; se preciso, 0,35 mg/kg 15 minutos depois; manutenção 5 a 10 mg/h por até 24 horas (AHA 2025; Guia da UPA e bula: até 15 mg/h).", atencao: "Não usar com betabloqueador EV nas últimas horas, hipotensão, choque, insuficiência cardíaca descompensada, bloqueio AV, WPW ou taquicardia de QRS largo." },
        ficha: {
            apresentacoes: "Pó liófilo 25 mg ou 50 mg para solução injetável (5 mg/mL depois de reconstituído); comprimidos 30 e 60 mg.",
            indicacoes: "Fibrilação ou flutter atrial (controle da frequência) e reversão de TSV.",
            dose: "1ª dose 0,25 mg/kg em 2 minutos (cerca de 20 mg); 2ª dose 0,35 mg/kg em 2 minutos após 15 minutos (cerca de 25 mg); infusão 10 mg/h, de 5 a 15 mg/h.",
            doseMaxima: "Infusão: 15 mg/h, por no máximo 24 horas.",
            via: "Intravenosa.",
            diluicao: "125 mg em 100 mL de SF 0,9% ou SG 5% = 1 mg/mL (usar em 24 horas).",
            infusao: "Com 1 mg/mL: mL/h = mg/h.",
            contraindicacoes: "Doença do nó sinusal ou bloqueio AV de 2º/3º grau sem marca-passo; hipotensão grave ou choque cardiogênico; betabloqueador EV nas últimas horas; FA ou flutter com via acessória (WPW); taquicardia de QRS largo; alergia.",
            efeitosAdversos: "Hipotensão, bradicardia, bloqueio AV, rubor, piora da insuficiência cardíaca.",
            interacoes: "Betabloqueadores (bloqueio, assistolia); amiodarona e digoxina; inibidores do CYP3A4.",
            fonteRevisao: `Dose em bolus e infusão: Diretriz AHA 2025 de RCP e Cuidados Cardiovasculares de Emergência, Parte 9 (Suporte Avançado de Vida do Adulto), material enviado pelo Dr. Jonas em 12/2026 (tabela de controle da frequência na FA e no flutter). Preparo e 2ª dose: ${AD_UPA}, p. 53 a 55, conferidos com a bula americana (DailyMed, Diltiazem HCl injection, Hikma), consultada em 12/2026 (a bula do diltiazem injetável não está na Consulta Remédios).`
        }
    },
    "ad_verapamil_ev": {
        cat: "ad-cat-cardio", nome: "Verapamil Injetável", apres: "Ampola 5 mg/2 mL (2,5 mg/mL)",
        kw: "verapamil dilacoron injetavel bloqueador de calcio tsv taquicardia supraventricular fibrilacao atrial",
        calc: pac => {
            const lento = adultoIdade(pac) !== null && adultoIdade(pac) >= 65 ? "3" : "2";
            return { v: "5 mg EV", r: `${AD_CV_EV}1) VERAPAMIL 2,5 MG/ML: 2 ML (5 MG), EV LENTO EM NO MÍNIMO ${lento} MINUTOS, COM MONITOR E PA, AGORA.\n2) SE A RESPOSTA NÃO FOR ADEQUADA EM 30 MINUTOS: VERAPAMIL 2,5 MG/ML 4 ML (10 MG), EV LENTO DO MESMO JEITO.` };
        },
        detalhes: { indicacao: "TSV refratária à adenosina e controle da frequência na fibrilação ou flutter atrial (sem insuficiência cardíaca).", dose: "5 a 10 mg (0,075 a 0,15 mg/kg) em pelo menos 2 minutos (3 minutos no idoso); se preciso, 10 mg após 30 minutos (Guia da UPA e bula). O guia também cita infusão contínua (0,005 mg/kg/min): a bula não traz infusão, não entrou.", atencao: "Não usar com betabloqueador EV, hipotensão, choque, insuficiência cardíaca grave, bloqueio AV, WPW ou taquicardia de QRS largo." },
        ficha: {
            apresentacoes: "Solução injetável 2,5 mg/mL, ampola de 2 mL (5 mg); comprimidos 80, 120 e 240 mg.",
            indicacoes: "Taquiarritmias supraventriculares: reversão de TSV e controle da frequência na fibrilação ou flutter atrial.",
            dose: "5 a 10 mg (0,075 a 0,15 mg/kg) em bolus de pelo menos 2 minutos; repetir 10 mg (0,15 mg/kg) após 30 minutos se preciso.",
            via: "Intravenosa lenta, com ECG e PA contínuos.",
            idosos: "Injetar em pelo menos 3 minutos.",
            contraindicacoes: "Hipotensão grave ou choque cardiogênico; bloqueio AV de 2º/3º grau ou doença do nó sinusal sem marca-passo; insuficiência cardíaca grave; betabloqueador EV nas últimas horas; FA ou flutter com via acessória (WPW, LGL); taquicardia de QRS largo; alergia.",
            efeitosAdversos: "Hipotensão, bradicardia, bloqueio AV, assistolia, tontura.",
            interacoes: "Betabloqueadores; digoxina (aumenta o nível); amiodarona; inibidores do CYP3A4.",
            fonteRevisao: `Dose: ${AD_UPA}, p. 53 e 55, conferida com a bula americana (DailyMed, Verapamil HCl injection, Hospira), consultada em 12/2026 (a bula do verapamil injetável não está na Consulta Remédios).`
        }
    },
    "ad_alteplase": {
        cat: "ad-cat-cardio", nome: "Alteplase (Actilyse)", apres: "Frasco 50 mg (1 mg/mL reconstituído)",
        kw: "alteplase actilyse rtpa trombolise trombolitico avc isquemico tep embolia pulmonar iam infarto",
        opcoes: [{ id: "avc", rotulo: "AVC isquêmico" }, { id: "tep", rotulo: "TEP" }, { id: "iam", rotulo: "IAM (90 min)" }],
        calc: (pac, op) => {
            if (op === "tep") return { v: "10 mg + 90 mg/2h", r: `${AD_CV_EV}1) ALTEPLASE 1 MG/ML (RECONSTITUÍDA): 10 ML (10 MG) EV EM BOLUS EM 1 A 2 MINUTOS.\n2) EM SEGUIDA, ALTEPLASE 1 MG/ML: 90 ML (90 MG) EM BOMBA DE INFUSÃO EM 2 HORAS (45 ML/H). TOTAL 100 MG.` };
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("a alteplase");
            if (op === "iam") {
                if (p >= 65) return { v: "15 + 50 + 35 mg", r: `${AD_CV_EV}1) ALTEPLASE 1 MG/ML: 15 ML (15 MG) EV EM BOLUS.\n2) EM SEGUIDA, 50 ML (50 MG) EM 30 MINUTOS (100 ML/H).\n3) EM SEGUIDA, 35 ML (35 MG) EM 60 MINUTOS (35 ML/H). TOTAL 100 MG.` };
                const a = Math.min(Math.round(p * 0.75), 50), b = Math.min(Math.round(p * 0.5), 35);
                return { v: `15 + ${a} + ${b} mg`, r: `${AD_CV_EV}1) ALTEPLASE 1 MG/ML: 15 ML (15 MG) EV EM BOLUS.\n2) EM SEGUIDA, ${a} ML (${a} MG = 0,75 MG/KG) EM 30 MINUTOS (${a * 2} ML/H).\n3) EM SEGUIDA, ${b} ML (${b} MG = 0,5 MG/KG) EM 60 MINUTOS (${b} ML/H). TOTAL ${15 + a + b} MG.` };
            }
            const total = Math.min(Math.round(p * 0.9), 90), bolus = Math.round(total / 10), resto = total - bolus;
            return { v: `${total} mg total`, r: `${AD_CV_EV}1) ALTEPLASE 1 MG/ML: ${bolus} ML (${bolus} MG = 10% DA DOSE) EV EM BOLUS EM 1 MINUTO.\n2) EM SEGUIDA, ${resto} ML (${resto} MG) EM BOMBA DE INFUSÃO EM 60 MINUTOS (${resto} ML/H). TOTAL ${total} MG (0,9 MG/KG${total === 90 ? ", DOSE MÁXIMA" : ""}).\nPA ABAIXO DE 185/110 ANTES E ABAIXO DE 180/105 NAS 24 HORAS SEGUINTES. SEM ANTIAGREGANTE OU ANTICOAGULANTE POR 24 HORAS.` };
        },
        detalhes: { indicacao: "AVC isquêmico até 4 horas e 30 minutos do início; TEP com instabilidade; IAM com supra sem acesso ao cateterismo (até 6 horas no esquema de 90 minutos).", dose: "AVC: 0,9 mg/kg (máximo 90 mg), 10% em bolus e o resto em 60 minutos. TEP: 10 mg em bolus + 90 mg em 2 horas. IAM: 15 mg + 0,75 mg/kg em 30 min (até 50) + 0,5 mg/kg em 60 min (até 35) (Guia da UPA e bula).", atencao: "Conferir contraindicações (sangramento ativo, AVC hemorrágico prévio, AVC ou TCE recentes, cirurgia grande recente, PA não controlada). Monitorar sinais neurológicos e sangramento." },
        ficha: {
            apresentacoes: "Pó liófilo 10, 20 e 50 mg + diluente (1 mg/mL depois de reconstituído).",
            indicacoes: "IAM, embolia pulmonar maciça e AVC isquêmico agudo.",
            dose: "IAM até 6 h: 15 mg em bolus + 50 mg em 30 min + 35 mg em 60 min (abaixo de 65 kg: 0,75 mg/kg até 50 mg e 0,5 mg/kg até 35 mg). TEP: 10 mg em 1 a 2 min + 90 mg em 2 horas. AVC: 0,9 mg/kg (máximo 90 mg), 10% em bolus em 1 minuto e o resto em 60 minutos.",
            doseMaxima: "IAM e TEP: 100 mg; AVC: 90 mg.",
            via: "Intravenosa.",
            diluicao: "Reconstituir com o diluente que acompanha: 1 mg/mL (1 mL = 1 mg).",
            contraindicacoes: "Sangramento importante atual ou nos últimos 6 meses; coagulopatia; lesão do sistema nervoso central (tumor, aneurisma, cirurgia); hemorragia intracraniana atual ou prévia; hipertensão grave não controlada; cirurgia grande ou trauma recente; anticoagulante oral em uso com efeito.",
            efeitosAdversos: "Sangramento (inclusive intracraniano), arritmia de reperfusão, angioedema.",
            interacoes: "Anticoagulantes e antiagregantes (sangramento); IECA (angioedema).",
            fonteRevisao: `${AD_UPA_FONTE("Actilyse (alteplase)", "55, 56 e 89")} Dose no AVC conferida também com a bula americana (DailyMed, Activase), porque a bula na Consulta Remédios está incompleta nessa parte.`
        }
    },
    "ad_tenecteplase": {
        cat: "ad-cat-cardio", nome: "Tenecteplase (Metalyse)", apres: "Frasco 40 ou 50 mg (5 mg/mL reconstituído)",
        kw: "tenecteplase metalyse tnk trombolise trombolitico iam infarto com supra tep",
        calc: pac => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("a tenecteplase");
            const ml = p < 60 ? 6 : p < 70 ? 7 : p < 80 ? 8 : p < 90 ? 9 : 10;
            return { v: `${ml * 5} mg (${ml} mL)`, r: `${AD_CV_EV}1) TENECTEPLASE 5 MG/ML (RECONSTITUÍDA): ${ml} ML (${ml * 5} MG = ${(ml * 1000).toLocaleString("pt-BR")} U), EV EM BOLUS ÚNICO EM 5 A 10 SEGUNDOS, EM ACESSO SÓ COM SF 0,9%. LAVAR O ACESSO DEPOIS.` };
        },
        detalhes: { indicacao: "IAM com supra quando o cateterismo não sai a tempo (até 12 horas dos sintomas, porta-agulha até 30 minutos).", dose: "Por peso, em bolus único: < 60 kg 30 mg; 60 a 69 kg 35 mg; 70 a 79 kg 40 mg; 80 a 89 kg 45 mg; ≥ 90 kg 50 mg (Guia da UPA e bula).", atencao: "Junto com AAS, clopidogrel e anticoagulante. Conferir contraindicações da trombólise. Não misturar com SG no mesmo acesso." },
        ficha: {
            apresentacoes: "Pó liófilo 40 mg ou 50 mg + seringa com diluente (5 mg/mL depois de reconstituído).",
            indicacoes: "Trombólise no IAM com supra de ST.",
            dose: "Bolus único por peso: < 60 kg 30 mg (6 mL); 60 a < 70 kg 35 mg (7 mL); 70 a < 80 kg 40 mg (8 mL); 80 a < 90 kg 45 mg (9 mL); ≥ 90 kg 50 mg (10 mL).",
            doseMaxima: "50 mg (10.000 U).",
            via: "Intravenosa, bolus de 5 a 10 segundos.",
            diluicao: "Reconstituir com o diluente da seringa; incompatível com glicose.",
            contraindicacoes: "Sangramento importante atual ou nos últimos 6 meses; anticoagulante oral com efeito; lesão do sistema nervoso central; hipertensão grave não controlada; cirurgia grande, trauma ou TCE recentes; AVC hemorrágico ou de causa desconhecida.",
            efeitosAdversos: "Sangramento (inclusive intracraniano), arritmia de reperfusão, hipotensão.",
            interacoes: "Anticoagulantes e antiagregantes (sangramento).",
            fonteRevisao: AD_UPA_FONTE("Metalyse (tenecteplase)", "45 e 56")
        }
    },

    "ad_tranexamico_ev": {
        cat: "ad-cat-cardio", nome: "Ácido Tranexâmico Injetável (Transamin)", apres: "Ampola 250 mg/5 mL (50 mg/mL)",
        kw: "acido tranexamico transamin hemoblock injetavel ev antifibrinolitico sangramento hemorragia epistaxe fibrinolise reversao trombolitico",
        opcoes: [
            { id: "local", rotulo: "Sangramento (fibrinólise local)" },
            { id: "sistemica", rotulo: "Fibrinólise sistêmica (dose única)" },
            { id: "trombolitico", rotulo: "Reverter trombolítico" }
        ],
        calc: (pac, op) => {
            if (op === "trombolitico") {
                const p = adultoPeso(pac); if (!p) return adultoPedePeso("o ácido tranexâmico");
                const mg = Math.round(p * 10 / 50) * 50, min = Math.max(Math.ceil(mg / 50), 10);
                return { v: `${mg} mg EV`, r: `${AD_CV_EV}1) ÁCIDO TRANEXÂMICO 50 MG/ML: ${adultoNumBR(mg / 50)} ML (${mg} MG = 10 MG/KG) + 100 ML DE SF 0,9%, EV EM ${min} MINUTOS (NO MÁXIMO 50 MG/MIN), AGORA.` };
            }
            if (op === "sistemica") return { v: "1 g EV dose única", r: `${AD_CV_EV}1) ÁCIDO TRANEXÂMICO 50 MG/ML: 20 ML (1.000 MG) + 100 ML DE SF 0,9%, EV EM 20 MINUTOS (NO MÁXIMO 50 MG/MIN), DOSE ÚNICA.` };
            return { v: "1 g EV 8/8h", r: `${AD_CV_EV}1) ÁCIDO TRANEXÂMICO 50 MG/ML: 20 ML (1.000 MG) + 100 ML DE SF 0,9%, EV EM 20 MINUTOS (NO MÁXIMO 50 MG/MIN), DE 8/8 HORAS.` };
        },
        detalhes: {
            indicacao: "Escolha no card: sangramento por fibrinólise local (epistaxe, sangramento ginecológico, pós-operatório, hemorragia digestiva); fibrinólise sistêmica (dose única); reversão do efeito de um trombolítico.",
            dose: "Fibrinólise local: 500 a 1.000 mg EV lento 3 vezes ao dia (o card usa 1.000 mg); depois, se preciso, 25 a 50 mg/kg/dia em infusão; passando de 3 dias, trocar para via oral. Fibrinólise sistêmica: 1.000 mg dose única. Reversão de trombolítico: 10 mg/kg EV lento. Máximo 3 g/dia (até 4,5 g/dia em casos selecionados, com supervisão) (Whitebook).",
            atencao: "Nunca passar de 50 mg/min (1 mL/min da ampola). Também pode ser feito sem diluir, EV bem lento. Hematúria: risco de obstrução das vias urinárias por coágulo. Uso prolongado: exame oftalmológico."
        },
        ficha: {
            apresentacoes: "Solução injetável 50 mg/mL, ampola de 5 mL (250 mg). Comprimidos de 250 e 500 mg (ver o card oral).",
            indicacoes: "Hemorragias por hiperfibrinólise (local ou sistêmica): epistaxe, sangramento uterino, hemorragia pós-parto, hemorragia digestiva, cirurgias (cardíaca, ortopédica, urológica, ginecológica, otorrino, odontológica), hemofilia e doença de von Willebrand, angioedema hereditário; neutralização de trombolítico.",
            dose: "Fibrinólise local: 500 a 1.000 mg EV lento 3 vezes ao dia; depois 25 a 50 mg/kg/dia. Fibrinólise sistêmica: 1.000 mg dose única. Neutralização de trombolítico: 10 mg/kg. Prostatectomia: 25 a 50 mg/kg/dia EV. Hemofilia (extração dentária): 25 mg/kg/dia EV.",
            doseMaxima: "3 g/dia (até 4,5 g/dia em alguns casos, sob supervisão).",
            via: "Intravenosa lenta, sem diluir ou diluída.",
            diluicao: "SF 0,9%, SG 5% ou Ringer; volume conforme a necessidade de líquido do paciente.",
            infusao: "No máximo 50 mg/min (1 mL/min da ampola de 50 mg/mL).",
            contraindicacoes: "Alergia; doença tromboembólica ativa; coagulação intravascular disseminada (bula do ácido tranexâmico).",
            gestacao: "Categoria B. Amamentação: liberado (risco muito baixo).",
            idosos: "Sem restrições.",
            efeitosAdversos: "Náusea, vômito, diarreia; tontura e hipotensão se feito rápido; trombose (raro).",
            fonteRevisao: "Dose, diluição e cuidados: Whitebook, telas enviadas pelo Dr. Jonas em 12/2026 (a bula do ácido tranexâmico injetável não trazia a posologia na Consulta Remédios)."
        }
    },
    "ad_protamina": {
        cat: "ad-cat-cardio", nome: "Protamina (Antídoto da Heparina)", apres: "Ampola 50 mg/5 mL (10 mg/mL)",
        kw: "protamina cloridrato de protamina antidoto heparina sangramento reversao",
        calc: () => ({ v: "1 mg/100 UI", r: `VIA ENDOVENOSA\n\n1) PROTAMINA 10 MG/ML: 0,1 ML (1 MG) PARA CADA 100 UI DE HEPARINA A NEUTRALIZAR, EV LENTO EM 10 MINUTOS. MÁXIMO 5 ML (50 MG) POR VEZ. SE A QUANTIDADE DE HEPARINA NÃO FOR CONHECIDA: NO MÁXIMO 1 ML.` }),
        detalhes: { indicacao: "Sangramento grave ou hemorragia intracraniana em uso de heparina.", dose: "1 mL (10 mg) neutraliza 1.000 UI de heparina; máximo 50 mg em 10 minutos (Guia da UPA e bula).", atencao: "Injeção rápida: hipotensão, bradicardia e anafilaxia. Excesso de protamina também anticoagula. Neutraliza só parte da enoxaparina." },
        ficha: {
            apresentacoes: "Solução injetável 10 mg/mL (1.000 UI antiheparina por mL), ampola de 5 mL.",
            indicacoes: "Neutralização da heparina (superdosagem, sangramento, fim de circulação extracorpórea).",
            dose: "1 mL neutraliza 1.000 UI de heparina; dose conforme a heparina circulante e o tempo desde a última dose. Sem esse dado, não mais que 1 mL.",
            doseMaxima: "50 mg (5.000 UI) em cerca de 10 minutos.",
            via: "Intravenosa direta, lenta.",
            contraindicacoes: "Intolerância prévia à protamina.",
            efeitosAdversos: "Hipotensão, bradicardia, rubor, dispneia, anafilaxia (risco maior em quem usou insulina NPH ou alergia a peixe).",
            fonteRevisao: AD_UPA_FONTE("Cloridrato de Protamina", "89")
        }
    }
});
