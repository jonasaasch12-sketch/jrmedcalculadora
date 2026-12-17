// =====================================================
// ADULTO · EMERGÊNCIA (intubação em sequência rápida, bradicardia instável, choque)
// Grupo B do Guia da UPA 2026 (12/2026). Cards por peso: sem peso, não prescrevem. Bombas: mL/h já calculado.
// Bula de uso hospitalar que a Consulta Remédios não traz completa: conferida na bula americana (DailyMed), citada na ficha.
// =====================================================
const AD_EM_EV = "VIA ENDOVENOSA\n\n";
/* "X ML/H" a partir de mcg/kg/min, com a concentração em mcg/mL */
const adultoMlh = (dose, peso, mcgMl) => adultoNumBR(dose * peso * 60 / mcgMl);

/* SEDAÇÃO PARA PROCEDIMENTO (12/2026): protocolo de sedoanalgesia para procedimentos na sala vermelha, feito pelo Dr. Jonas
   (base: ACEP 2014 e ASA 2018). Volume arredondado PARA BAIXO em 0,1 mL (pedido dele: "não tem como aspirar 1,75 mL");
   a dose escrita é a do volume aspirado. paciente.sedReduzir (idoso, cardiopata, hepatopata, nefropata ou instável):
   dose INICIAL 30 a 50% menor (início da faixa × 0,5; fim da faixa × 0,7). O repique não muda. */
const AD_SED_FONTE = "Protocolo de Sedoanalgesia para Procedimentos na Sala Vermelha (material do Dr. Jonas, 12/2026), com base em ACEP 2014 (Godwin e cols., Ann Emerg Med 2014;63:247) e ASA 2018 (Anesthesiology 2018;128:437).";
const adSedMl = (q, conc) => Math.floor(q / conc * 10 + 1e-6) / 10;
function adSedFaixa(peso, a, b, conc, un, reduzir) {
    const f1 = reduzir ? 0.5 : 1, f2 = reduzir ? 0.7 : 1;
    const m1 = adSedMl(peso * a * f1, conc), m2 = adSedMl(peso * b * f2, conc), q = m => adultoNumBR(m * conc, 1);
    const kg = n => adultoNumBR(n, 2), ka = a * f1, kb = b * f2;
    if (m1 === m2) return { ml: `${adultoNumBR(m1)} ML`, q: `${q(m1)} ${un}`, kg: `${kg(ka)}${ka === kb ? "" : " A " + kg(kb)} ${un}/KG` };
    return { ml: `${adultoNumBR(m1)} A ${adultoNumBR(m2)} ML`, q: `${q(m1)} A ${q(m2)} ${un}`, kg: `${kg(ka)} A ${kg(kb)} ${un}/KG`, m2 };
}
/* a dose passa do volume da seringa preparada: avisar */
const adSedMais = (peso, b, conc, total) => adSedMl(peso * b, conc) > total ? ` PASSA DE ${total} ML: PREPARAR 2 SERINGAS.` : "";
/* quadro grande do card de sedação: o VOLUME a fazer (pedido do Dr. Jonas, 12/2026: "tem que aparecer já o mL"); diluído = "da diluição" */
const adSedV = (f, diluido) => `${f.ml.replace(/ A /g, " a ").replace("ML", "mL")} ${diluido ? "da diluição" : "puro"}`;
/* INTUBAÇÃO (SRI) e BOMBA de sedação contínua: protocolo do Dr. Jonas "SRI e Sedoanalgesia Contínua em Ventilação Mecânica" (12/2026;
   base SCCM 2023, PADIS 2018 e MS/AMIB 2021). Mesmo padrão da sedação: quadro grande em mL, volume para baixo em 0,1 mL. */
const AD_SRI_FONTE = "Protocolo de SRI e Sedoanalgesia Contínua em Ventilação Mecânica (material do Dr. Jonas, 12/2026), com base em SCCM 2023 (Acquisto e cols., Crit Care Med 2023;51:1411), PADIS 2018 (Devlin e cols., Crit Care Med 2018;46:e825) e Diretrizes MS/CONITEC/AMIB 2021.";
/* bomba: faixa de dose/kg/h → faixa em mL/h (para baixo em 0,1) */
function adBic(peso, a, b, conc, un) {
    const m = d => Math.floor(d / conc * 10 + 1e-6) / 10, m1 = m(peso * a), m2 = m(peso * b);
    return { ml: `${adultoNumBR(m1)} A ${adultoNumBR(m2)} ML/H`, v: `${adultoNumBR(m1)} a ${adultoNumBR(m2)} mL/h`, kg: `${adultoNumBR(a, 2)} A ${adultoNumBR(b, 2)} ${un}/KG/H`, q: `${adultoNumBR(m1 * conc, 1)} A ${adultoNumBR(m2 * conc, 1)} ${un}/H` };
}
const adSedRed = pac => !!(pac && pac.sedReduzir);
const AD_SED_RED_TXT = " (DOSE REDUZIDA: IDOSO, CARDIOPATA, HEPATOPATA, NEFROPATA OU INSTÁVEL)";
/* linha "FAZER x ML (y = z/KG)" */
const adSedLinha = f => `${f.ml} (${f.q} = ${f.kg})`;

registrarMedicamentosAdulto({
    "ad_fentanil_ev": {
        cat: "ad-cat-emergencia", nome: "Fentanil Injetável", apres: "50 mcg/mL (ampola 2 mL, frasco 10 mL)",
        kw: "fentanil fentanila fentanest opioide intubacao sequencia rapida iot pre tratamento analgesia sedacao",
        opcoes: [{ id: "iot", rotulo: "IOT 3 mcg/kg" }, { id: "analg", rotulo: "Analgesia 1,5 mcg/kg" }, { id: "sed", rotulo: "Sedação para procedimento" }, { id: "bic", rotulo: "Bomba (sedação contínua)" }],
        calc: (pac, op) => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("o fentanil");
            if (op === "sed") {
                const red = adSedRed(pac), i = adSedFaixa(p, 0.5, 1, 10, "MCG", red), rp = adSedFaixa(p, 0.25, 0.5, 10, "MCG", false);
                return { v: adSedV(i, true), r: `${AD_EM_EV}1) FENTANIL 50 MCG/ML: ASPIRAR 2 ML (100 MCG) E COMPLETAR COM 8 ML DE SF 0,9% (10 MCG/ML). FAZER ${adSedLinha(i)} EV LENTO, 2 A 3 MINUTOS ANTES DO HIPNÓTICO${red ? AD_SED_RED_TXT : ""}.${adSedMais(p, 1, 10, 10)}\n2) REPIQUE, SE PRECISAR: ${adSedLinha(rp)} A CADA 3 A 5 MINUTOS.` };
            }
            const mcgkg = op === "analg" ? 1.5 : 3, mcg = Math.round(p * mcgkg / 5) * 5;
            if (op === "bic") {
                const b = adBic(p, 0.7, 2, 10, "MCG");
                return { v: b.v, r: `${AD_EM_EV}1) FENTANIL 50 MCG/ML: 20 ML (1.000 MCG) + 80 ML DE SF 0,9% (10 MCG/ML), EM BOMBA DE INFUSÃO. CORRER ${b.ml} (${b.q} = ${b.kg}), TITULANDO PELA DOR (BPS < 5 OU CPOT < 3).` };
            }
            return { v: `${adultoNumBR(mcg / 50)} mL puro`, r: `${AD_EM_EV}1) FENTANIL 50 MCG/ML: ${adultoNumBR(mcg / 50)} ML (${mcg} MCG = ${adultoNumBR(mcgkg)} MCG/KG), EV LENTO, ${op === "analg" ? "AGORA (ANTES DA CARDIOVERSÃO OU DO MARCA-PASSO)." : "3 MINUTOS ANTES DA INDUÇÃO."}` };
        },
        detalhes: { indicacao: "Pré-tratamento da intubação (3 mcg/kg), analgesia antes de cardioversão ou marca-passo (1,5 mcg/kg) e sedação para procedimento.", dose: "3 mcg/kg na IOT e 1,5 mcg/kg na analgesia (Guia da UPA; bula: 2 a 20 mcg/kg como parte da anestesia). Sedação para procedimento: diluído a 10 mcg/mL, 0,5 a 1 mcg/kg 2 a 3 minutos antes do hipnótico, repique 0,25 a 0,5 mcg/kg a cada 3 a 5 minutos (protocolo de sedoanalgesia do Dr. Jonas; ACEP 2014). Idoso, cardiopata, hepatopata, nefropata ou instável: 30 a 50% menos. Bomba (protocolo do Dr. Jonas, 12/2026; PADIS 2018): 1.000 mcg em 100 mL (10 mcg/mL), 0,7 a 2 mcg/kg/h.", atencao: "Depressão respiratória e rigidez torácica (injetar devagar). Material de via aérea pronto. Antídoto: naloxona." },
        ficha: {
            apresentacoes: "Solução injetável 50 mcg/mL: ampolas de 2 e 5 mL, frasco de 10 mL.",
            indicacoes: "Analgesia e componente da anestesia geral; pré-medicação.",
            dose: "Pré-medicação: 50 a 100 mcg IM. Anestesia: dose baixa 2 mcg/kg; moderada 2 a 20 mcg/kg.",
            via: "Intravenosa lenta ou intramuscular.",
            contraindicacoes: "Intolerância ao fentanil ou a outros opioides.",
            idosos: "Usar doses menores.",
            efeitosAdversos: "Depressão respiratória, rigidez muscular, bradicardia, hipotensão, náusea.",
            interacoes: "Benzodiazepínicos e outros depressores (depressão respiratória); inibidores do CYP3A4; IMAO.",
            fonteRevisao: AD_UPA_FONTE("Fentanest (fentanil)", "22, 52 e 54")
        }
    },
    "ad_etomidato": {
        cat: "ad-cat-emergencia", nome: "Etomidato (Hypnomidate)", apres: "Ampola 20 mg/10 mL (2 mg/mL)",
        kw: "etomidato hypnomidate indutor intubacao sequencia rapida iot hipotenso sedacao procedimento cardioversao",
        opcoes: [{ id: "iot", rotulo: "IOT (indução)" }, { id: "sed", rotulo: "Sedação para procedimento" }],
        calc: (pac, op) => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("o etomidato");
            if (op === "sed") {
                const red = adSedRed(pac), i = adSedFaixa(p, 0.1, 0.15, 2, "MG", red), rp = adSedFaixa(p, 0.05, 0.05, 2, "MG", false);
                return { v: adSedV(i, false), r: `${AD_EM_EV}1) ETOMIDATO 2 MG/ML (PURO): FAZER ${adSedLinha(i)} EV EM 30 A 60 SEGUNDOS${red ? AD_SED_RED_TXT : ""}.\n2) REPIQUE, SE PRECISAR: ${adSedLinha(rp)} A CADA 3 A 5 MINUTOS.` };
            }
            const i = adSedFaixa(p, 0.2, 0.3, 2, "MG", false);
            return { v: adSedV(i, false), r: `${AD_EM_EV}1) ETOMIDATO 2 MG/ML (PURO): FAZER ${adSedLinha(i)} EV EM BOLUS, NA INDUÇÃO.` };
        },
        detalhes: { indicacao: "Indutor da intubação, sobretudo no paciente hipotenso ou instável.", dose: "0,3 mg/kg (Guia da UPA; bula americana: 0,2 a 0,6 mg/kg, usual 0,3). Idoso: 0,15 a 0,2 mg/kg (bula); o card usa 0,2 a partir de 65 anos. Sedação para procedimento (cardioversão no instável): 0,1 a 0,15 mg/kg, repique 0,05 mg/kg a cada 3 a 5 minutos (protocolo de sedoanalgesia do Dr. Jonas; ACEP 2014). Sozinho não tira a dor. Intubação no app (protocolo de SRI do Dr. Jonas, 12/2026; SCCM 2023): 0,2 a 0,3 mg/kg puro.", atencao: "Mioclonias, dor na injeção, supressão adrenal transitória (evitar repetir; cuidado no choque séptico)." },
        ficha: {
            apresentacoes: "Solução injetável 2 mg/mL, ampola de 10 mL.",
            indicacoes: "Indução da anestesia geral.",
            dose: "Adulto: 0,2 a 0,6 mg/kg, usual 0,3 mg/kg (bula americana). Idoso: dose única de 0,15 a 0,2 mg/kg.",
            via: "Intravenosa, em 30 a 60 segundos. Não misturar com outros produtos.",
            contraindicacoes: "Alergia ao etomidato.",
            idosos: "0,15 a 0,2 mg/kg.",
            efeitosAdversos: "Mioclonia, dor no local, náusea e vômito, supressão adrenal transitória.",
            interacoes: "Outros sedativos e opioides (somam o efeito).",
            fonteRevisao: `${AD_UPA_FONTE("Hypnomidate (etomidato)", "22")} Dose do adulto conferida na bula americana (DailyMed, Amidate), porque a bula brasileira só traz a dose do idoso.`
        }
    },
    "ad_cetamina": {
        cat: "ad-cat-emergencia", nome: "Cetamina Injetável", apres: "50 mg/mL (frasco 10 mL)",
        kw: "cetamina quetamina ketamina escetamina ketamin ketalar indutor intubacao sequencia rapida broncoespasmo asma choque sedacao procedimento analgesia subdissociativa",
        opcoes: [{ id: "racemica", rotulo: "Cetamina (racêmica)" }, { id: "escet", rotulo: "Escetamina (Ketamin)" },
            { id: "sed", rotulo: "Sedação 1 a 1,5 mg/kg" }, { id: "cve", rotulo: "Cardioversão 0,5 a 1 mg/kg" }, { id: "analg", rotulo: "Analgesia 0,15 a 0,3 mg/kg" },
            { id: "bic", rotulo: "Bomba (sedação contínua)" }],
        calc: (pac, op) => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("a cetamina");
            if (op === "sed" || op === "cve" || op === "analg") {
                /* protocolo de sedoanalgesia: racêmica diluída a 10 mg/mL; escetamina = metade da dose */
                const red = adSedRed(pac), [a, b, ra, rb, tempo, rep] = op === "sed" ? [1, 1.5, 0.5, 0.5, "EV EM 60 SEGUNDOS", "A CADA 5 A 10 MINUTOS"]
                    : op === "cve" ? [0.5, 1, 0.5, 0.5, "EV EM 60 SEGUNDOS", "A CADA 5 A 10 MINUTOS"] : [0.15, 0.3, 0.15, 0.15, "EV LENTO, EM 3 A 5 MINUTOS", "DEPOIS DE 15 A 20 MINUTOS"];
                const i = adSedFaixa(p, a, b, 10, "MG", red), rp = adSedFaixa(p, ra, rb, 10, "MG", false), es = adSedFaixa(p, a / 2, b / 2, 10, "MG", red);
                return { v: adSedV(i, true), r: `${AD_EM_EV}1) CETAMINA (RACÊMICA) 50 MG/ML: ASPIRAR 2 ML (100 MG) E COMPLETAR COM 8 ML DE SF 0,9% (10 MG/ML). FAZER ${adSedLinha(i)} ${tempo}${red ? AD_SED_RED_TXT : ""}.${adSedMais(p, b, 10, 10)}\n2) REPIQUE, SE PRECISAR: ${adSedLinha(rp)} ${rep}.\n3) SE FOR ESCETAMINA (KETAMIN), MESMA DILUIÇÃO: METADE DA DOSE, ${adSedLinha(es)}.` };
            }
            if (op === "bic") {
                const b = adBic(p, 0.1, 0.5, 2, "MG");
                return { v: b.v, r: `${AD_EM_EV}1) CETAMINA (RACÊMICA) 50 MG/ML: 4 ML (200 MG) + 96 ML DE SF 0,9% (2 MG/ML), EM BOMBA DE INFUSÃO. CORRER ${b.ml} (${b.q} = ${b.kg}), COMO ADJUVANTE (POUPA OPIOIDE E SEDATIVO).` };
            }
            /* protocolo: racêmica 1 a 2 mg/kg, pura (50 mg/mL) ou diluída a 10 mg/mL; escetamina = metade */
            const esc = op === "escet", a = esc ? 0.5 : 1, b = esc ? 1 : 2, i = adSedFaixa(p, a, b, 50, "MG", false), dl = adSedFaixa(p, a, b, 10, "MG", false);
            return { v: adSedV(i, false), r: `${AD_EM_EV}1) ${esc ? "ESCETAMINA (KETAMIN)" : "CETAMINA (RACÊMICA)"} 50 MG/ML (PURA): FAZER ${adSedLinha(i)} EV EM BOLUS, NA INDUÇÃO.\n2) OU DILUÍDA: 2 ML (100 MG) + 8 ML DE SF 0,9% (10 MG/ML), FAZER ${dl.ml}.${adSedMais(p, b, 10, 10)}` };
        },
        detalhes: { indicacao: "Indutor da intubação, boa opção no broncoespasmo e na hipotensão.", dose: "Cetamina racêmica 1,5 mg/kg (Guia da UPA; bula americana: 1 a 4,5 mg/kg). A escetamina (Ketamin) é 2 vezes mais potente (bula): metade da dose, 0,75 mg/kg. Conferir qual tem no serviço. Sedação para procedimento (protocolo de sedoanalgesia do Dr. Jonas; ACEP 2014): diluída a 10 mg/mL, 1 a 1,5 mg/kg, repique 0,5 mg/kg a cada 5 a 10 minutos; cardioversão no instável 0,5 a 1 mg/kg; analgesia (dose subdissociativa) 0,15 a 0,3 mg/kg em 3 a 5 minutos, repique 0,15 mg/kg depois de 15 a 20 minutos. Intubação no app (protocolo de SRI do Dr. Jonas, 12/2026): racêmica 1 a 2 mg/kg, pura ou diluída a 10 mg/mL; escetamina 0,5 a 1 mg/kg. Bomba: 200 mg em 100 mL (2 mg/mL), 0,1 a 0,5 mg/kg/h (PADIS 2018).", atencao: "Hipertensão, taquicardia, secreção e reação ao despertar. Evitar na síndrome coronariana e na hipertensão grave." },
        ficha: {
            apresentacoes: "Cetamina racêmica 50 mg/mL; escetamina (Ketamin) 50 mg/mL, frascos de 10 mL.",
            indicacoes: "Anestesia geral como agente único ou indutor.",
            dose: "Racêmica: indução 1 a 4,5 mg/kg EV em 60 segundos (média 2 mg/kg); IM 6,5 a 13 mg/kg. Escetamina: metade da dose da racêmica.",
            via: "Intravenosa ou intramuscular.",
            contraindicacoes: "Alergia à cetamina; porfiria. Evitar quando a alta da pressão é perigosa (hipertensão grave, AVC hemorrágico, síndrome coronariana).",
            efeitosAdversos: "Hipertensão, taquicardia, sialorreia, laringoespasmo, alucinações e agitação ao despertar.",
            interacoes: "Barbitúricos (precipitam na mesma seringa); diazepam potencializa.",
            fonteRevisao: `${AD_UPA_FONTE("Ketamin (escetamina)", "22")} Dose da racêmica conferida na bula americana (DailyMed, Ketamine HCl, Hospira).`
        }
    },
    "ad_propofol": {
        cat: "ad-cat-emergencia", nome: "Propofol (Diprivan)", apres: "10 mg/mL (ampola 20 mL)",
        kw: "propofol diprivan provive indutor intubacao sequencia rapida sedacao procedimento cardioversao",
        opcoes: [{ id: "iot", rotulo: "IOT (indução)" }, { id: "sed", rotulo: "Sedação para procedimento" }, { id: "bic", rotulo: "Bomba (sedação contínua)" }],
        calc: (pac, op) => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("o propofol");
            if (op === "sed") {
                const red = adSedRed(pac), i = adSedFaixa(p, 0.5, 1, 10, "MG", red), rp = adSedFaixa(p, 0.25, 0.5, 10, "MG", false);
                return { v: adSedV(i, false), r: `${AD_EM_EV}1) PROPOFOL 10 MG/ML (PURO): FAZER ${adSedLinha(i)} EV EM 30 A 60 SEGUNDOS${red ? AD_SED_RED_TXT : ""}.\n2) REPIQUE, SE PRECISAR: ${adSedLinha(rp)} A CADA 1 A 3 MINUTOS.` };
            }
            if (op === "bic") {
                const b = adBic(p, 0.3, 3, 10, "MG");
                return { v: b.v, r: `${AD_EM_EV}1) PROPOFOL 10 MG/ML (PURO, FRASCO DE 100 ML), EM BOMBA DE INFUSÃO. CORRER ${b.ml} (${b.q} = ${b.kg}), TITULANDO PELO RASS (META -2 A 0). TROCAR FRASCO E EQUIPO A CADA 12 HORAS.` };
            }
            const i = adSedFaixa(p, 1, 2, 10, "MG", false);
            return { v: adSedV(i, false), r: `${AD_EM_EV}1) PROPOFOL 10 MG/ML (PURO): FAZER ${adSedLinha(i)} EV, NA INDUÇÃO. INSTÁVEL: USAR MENOS (OU OUTRO INDUTOR).` };
        },
        detalhes: { indicacao: "Indutor da intubação no paciente estável (sem hipotensão).", dose: "1,5 mg/kg (Guia da UPA; bula americana: 2 a 2,5 mg/kg no adulto saudável, 1 a 1,5 mg/kg no idoso, debilitado ou grave). Sedação para procedimento: 0,5 a 1 mg/kg em 30 a 60 segundos, repique 0,25 a 0,5 mg/kg a cada 1 a 3 minutos (protocolo de sedoanalgesia do Dr. Jonas; ACEP 2014). Para a dor da injeção, pode juntar 2 mL de lidocaína 1% na seringa. Intubação no app (protocolo de SRI do Dr. Jonas, 12/2026): 1 a 2 mg/kg puro, menos se instável. Bomba: puro, 0,3 a 3 mg/kg/h (5 a 50 mcg/kg/min); acima de 4 mg/kg/h por mais de 48 h, vigiar triglicerídeos e síndrome da infusão do propofol.", atencao: "Hipotensão e apneia. Evitar no choque. Contraindicado com alergia ao propofol." },
        ficha: {
            apresentacoes: "Emulsão injetável 10 mg/mL, ampola de 20 mL; 20 mg/mL em frasco.",
            indicacoes: "Indução e manutenção da anestesia geral; sedação em UTI.",
            dose: "Indução: 2 a 2,5 mg/kg abaixo de 65 anos (ASA I/II); 1 a 1,5 mg/kg no idoso, debilitado ou ASA III/IV.",
            via: "Intravenosa.",
            contraindicacoes: "Alergia ao propofol ou aos componentes; sedação em menores de 3 anos com infecção respiratória grave em terapia intensiva.",
            efeitosAdversos: "Hipotensão, apneia, bradicardia, dor na injeção.",
            interacoes: "Opioides e benzodiazepínicos (mais hipotensão e apneia).",
            fonteRevisao: `${AD_UPA_FONTE("Diprivan (propofol)", "22")} Dose conferida na bula americana (DailyMed, Diprivan).`
        }
    },
    "ad_succinilcolina": {
        cat: "ad-cat-emergencia", nome: "Succinilcolina (Suxametônio)", apres: "Frasco 100 mg (pó), reconstituído em 10 mL (10 mg/mL)",
        kw: "succinilcolina suxametonio succitrat quelicin bloqueador neuromuscular despolarizante intubacao sequencia rapida",
        calc: pac => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("a succinilcolina");
            /* protocolo: 1 a 1,5 mg/kg, cada frasco de 100 mg em 10 mL (10 mg/mL) */
            const i = adSedFaixa(p, 1, 1.5, 10, "MG", false), fr = Math.ceil(adSedMl(p * 1.5, 10) / 10);
            return { v: adSedV(i, true), r: `${AD_EM_EV}1) SUCCINILCOLINA 100 MG: RECONSTITUIR CADA FRASCO EM 10 ML DE SF 0,9% (10 MG/ML)${fr > 1 ? `; PREPARAR ${fr} FRASCOS (A DOSE PASSA DE 10 ML)` : ""}. FAZER ${adSedLinha(i)} EV EM BOLUS, LOGO APÓS O INDUTOR.` };
        },
        detalhes: { indicacao: "Bloqueador neuromuscular de início rápido para a intubação em sequência rápida.", dose: "Intubação: 1 a 1,5 mg/kg EV em bolus (Whitebook; o Guia da UPA usa 1,5 mg/kg). Anestesia de curta duração: 0,6 mg/kg. Bloqueio em 45 segundos a 1 minuto, máximo por 2 minutos, recuperação em 4 a 6 minutos. Intubação no app (protocolo de SRI do Dr. Jonas, 12/2026): 1 a 1,5 mg/kg, frasco de 100 mg em 10 mL (10 mg/mL).", atencao: "Não usar na hipercalemia, queimadura grave, trauma múltiplo ou lesão medular, doença neuromuscular, paraplegia, história pessoal ou familiar de hipertermia maligna. Pode causar bradicardia, arritmia e parada cardíaca." },
        ficha: {
            apresentacoes: "Pó para solução injetável 100 mg e 500 mg.",
            indicacoes: "Intubação em sequência rápida; bloqueio neuromuscular em anestesia de curta duração.",
            dose: "Intubação: 1 a 1,5 mg/kg EV. Anestesia de curta duração: 0,6 mg/kg EV.",
            via: "Intravenosa, em bolus.",
            diluicao: "Reconstituir 100 mg em 2 mL ou 500 mg em 10 mL de SF 0,9% (50 mg/mL). Compatível com SF 0,9% e SG 5%.",
            ajusteRenal: "Sem ajuste.",
            contraindicacoes: "Alergia; história pessoal ou familiar de hipertermia maligna; miopatias; doença da medula espinhal ou trauma múltiplo; queimaduras graves; doença neuromuscular degenerativa ou distrófica; paraplegia; hipercalemia.",
            efeitosAdversos: "Parada cardíaca, arritmia, bradicardia ou taquicardia, hiper ou hipotensão; apneia prolongada; aumento da pressão intraocular; hipertermia maligna; fasciculações, rigidez de mandíbula, dor muscular, rabdomiólise; salivação; rash; hipercalemia e mioglobinúria.",
            interacoes: "Neostigmina e organofosforados (prolongam o bloqueio); digitálicos (arritmia).",
            fonteRevisao: `${AD_UPA_FONTE("Succitrat (suxametônio)", "22 e 23")} Doses, reconstituição e cuidados: Whitebook, telas enviadas pelo Dr. Jonas em 12/2026.`
        }
    },
    "ad_rocuronio": {
        cat: "ad-cat-emergencia", nome: "Rocurônio (Esmeron)", apres: "Ampola 50 mg/5 mL (10 mg/mL)",
        kw: "rocuronio esmeron bloqueador neuromuscular adespolarizante intubacao sequencia rapida",
        calc: pac => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("o rocurônio");
            const i = adSedFaixa(p, 1, 1.2, 10, "MG", false);
            return { v: adSedV(i, false), r: `${AD_EM_EV}1) ROCURÔNIO 10 MG/ML (PURO): FAZER ${adSedLinha(i)} EV EM BOLUS, LOGO APÓS O INDUTOR. ATENÇÃO: BLOQUEIO DE 45 A 70 MINUTOS, INICIAR LOGO A SEDOANALGESIA CONTÍNUA.` };
        },
        detalhes: { indicacao: "Bloqueador neuromuscular da intubação, sobretudo quando a succinilcolina é contraindicada.", dose: "1 mg/kg (Guia da UPA; bula americana na sequência rápida: 0,6 a 1,2 mg/kg; bula brasileira: dose usual 0,6 mg/kg). Intubação no app (protocolo de SRI do Dr. Jonas, 12/2026; SCCM 2023): 1 a 1,2 mg/kg puro.", atencao: "Bloqueio de 30 a 60 minutos: precisa sedação depois da intubação. Reversão: sugamadex." },
        ficha: {
            apresentacoes: "Solução injetável 10 mg/mL, frasco-ampola de 5 mL (50 mg).",
            indicacoes: "Relaxamento muscular para intubação e ventilação mecânica.",
            dose: "Intubação de rotina: 0,6 mg/kg. Sequência rápida: 0,6 a 1,2 mg/kg (bula americana).",
            via: "Intravenosa, bolus ou infusão.",
            contraindicacoes: "Alergia ao rocurônio ou ao brometo.",
            ajusteHepatico: "Efeito mais longo na doença hepática.",
            efeitosAdversos: "Dor na injeção, taquicardia, anafilaxia (rara), bloqueio prolongado.",
            interacoes: "Aminoglicosídeos, magnésio e anestésicos inalatórios prolongam o bloqueio.",
            fonteRevisao: `${AD_UPA_FONTE("Esmeron (rocurônio)", "23")} Dose da sequência rápida conferida na bula americana (DailyMed, Rocuronium bromide).`
        }
    },
    "ad_atropina": {
        cat: "ad-cat-emergencia", nome: "Atropina Injetável", apres: "Ampola 0,5 mg/mL (1 mL)",
        kw: "atropina sulfato de atropina bradicardia sintomatica bradiarritmia",
        calc: () => ({ v: "1 mg EV", r: `${AD_EM_EV}1) ATROPINA 0,5 MG/ML: 2 ML (1 MG = 2 AMPOLAS), EV EM BOLUS, AGORA. REPETIR A CADA 3 A 5 MINUTOS SE PRECISO, ATÉ O TOTAL DE 3 MG (3 DOSES = 6 AMPOLAS).` }),
        detalhes: { indicacao: "Bradicardia sintomática (FC < 50 com hipotensão, alteração mental, dor torácica ou insuficiência cardíaca).", dose: "1 mg EV a cada 3 a 5 minutos, máximo 3 mg (AHA 2025, pedido do Dr. Jonas: doses do ACLS). Guia da UPA: 0,5 mg.", atencao: "No BAV de 2º grau Mobitz II ou BAV total costuma não funcionar: ir direto para marca-passo ou dopamina/adrenalina. Cuidado na isquemia miocárdica." },
        ficha: {
            apresentacoes: "Solução injetável 0,25 mg/mL e 0,5 mg/mL, ampola de 1 mL.",
            indicacoes: "Bradicardia sintomática, pré-anestesia (antissialagogo), intoxicação por organofosforados.",
            dose: "Bradicardia: 1 mg EV a cada 3 a 5 minutos (AHA 2025; Guia da UPA e bula: 0,5 mg); máximo total 3 mg. Antivagal: 0,5 a 1 mg. Organofosforados: 1 a 6 mg, repetir a cada 3 a 5 minutos, sem dose máxima.",
            doseMaxima: "Bradicardia: 3 mg no total.",
            via: "Intravenosa (também IM, SC, endotraqueal e intraóssea).",
            contraindicacoes: "Alergia; glaucoma; taquicardia; isquemia miocárdica; obstrução digestiva ou urinária; íleo paralítico (relativas na emergência).",
            efeitosAdversos: "Taquicardia, boca seca, retenção urinária, midríase, confusão.",
            interacoes: "Outros anticolinérgicos (somam o efeito).",
            fonteRevisao: `Dose na bradicardia: Diretriz AHA 2025 de RCP e Cuidados Cardiovasculares de Emergência, Parte 9 (Suporte Avançado de Vida do Adulto), material enviado pelo Dr. Jonas em 12/2026 (algoritmo de bradicardia com pulso). ${AD_UPA_FONTE("Sulfato de atropina", "51")}`
        }
    },
    /* PCR do adulto (sala vermelha, pedido do Dr. Jonas, 12/2026): doses da diretriz AHA 2025, Parte 9 (algoritmo de PCR do adulto) */
    "ad_adrenalina_pcr": {
        cat: "ad-cat-emergencia", nome: "Adrenalina 1 mg (PCR)", apres: "Ampola 1 mg/mL (1:1000)",
        kw: "adrenalina epinefrina pcr parada cardiaca parada cardiorrespiratoria assistolia aesp atividade eletrica sem pulso fibrilacao ventricular acls rcp",
        calc: () => ({ v: "1 mg EV/IO", r: `${AD_EM_EV}1) ADRENALINA 1 MG/ML: 1 ML (1 MG), EV OU IO EM BOLUS, SEGUIDA DE 20 ML DE SF 0,9% EM FLUSH E ELEVAÇÃO DO MEMBRO. REPETIR A CADA 3 A 5 MINUTOS ENQUANTO DURAR A PARADA.` }),
        detalhes: { indicacao: "Parada cardiorrespiratória. Assistolia e AESP: assim que tiver acesso. FV e TV sem pulso: depois que os primeiros choques não reverteram (no algoritmo, após o 2º choque).", dose: "1 mg EV ou IO a cada 3 a 5 minutos (AHA 2025). Dose alta não é recomendada.", atencao: "Não parar as compressões para fazer a droga. Acesso venoso primeiro; intraósseo se não conseguir veia. Não misturar com bicarbonato na mesma via." },
        ficha: {
            apresentacoes: "Solução injetável 1 mg/mL (1:1000), ampola de 1 mL.",
            indicacoes: "Parada cardiorrespiratória; choque; anafilaxia; crise asmática grave sem resposta ao tratamento habitual.",
            dose: "PCR do adulto: 1 mg EV ou IO a cada 3 a 5 minutos (AHA 2025). A bula sugere 1 mg EV, repetido quantas vezes for preciso durante a reanimação.",
            via: "Intravenosa ou intraóssea na PCR (também IM e SC em outras indicações).",
            diluicao: "Na PCR: em bolus, seguido de flush de 20 mL de SF 0,9%. A bula também descreve 1 mg diluído em 10 mL (1:10.000). Estável 24 h em SG 5% ou SF 0,9%; proteger da luz.",
            contraindicacoes: "Na emergência, qualquer contraindicação é relativa (bula). Alergia aos componentes.",
            efeitosAdversos: "Taquicardia, arritmias, hipertensão grave após o retorno da circulação, isquemia e necrose no extravasamento.",
            interacoes: "Betabloqueadores (hipertensão grave); bicarbonato na mesma via (inativa a adrenalina); uso de cocaína (arritmia).",
            fonteRevisao: "Dose: Diretriz AHA 2025 de RCP e Cuidados Cardiovasculares de Emergência, Parte 9 (Suporte Avançado de Vida do Adulto) e algoritmo de PCR do adulto, material enviado pelo Dr. Jonas em 12/2026. Ficha: bula da epinefrina, via Consulta Remédios, consultada em 12/2026."
        }
    },
    "ad_lidocaina_pcr": {
        cat: "ad-cat-emergencia", nome: "Lidocaína 2% sem Vasoconstritor (PCR)", apres: "Frasco-ampola 2% (20 mg/mL)",
        kw: "lidocaina xylocaina xylestesin antiarritmico pcr parada cardiaca fibrilacao ventricular taquicardia ventricular sem pulso refrataria acls",
        calc: pac => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("a lidocaína");
            const mg = (d) => Math.round(d * p), ml = (d) => adultoNumBR(d * p / 20);
            return { v: `${mg(1)} a ${mg(1.5)} mg EV/IO`, r: `${AD_EM_EV}1) LIDOCAÍNA 2% SEM VASOCONSTRITOR (20 MG/ML): ${ml(1)} A ${ml(1.5)} ML (${mg(1)} A ${mg(1.5)} MG = 1 A 1,5 MG/KG), EV OU IO EM BOLUS, SEM DILUIR, AGORA.\n2) SE A FV OU TV SEM PULSO CONTINUAR: LIDOCAÍNA 2% ${ml(0.5)} A ${ml(0.75)} ML (${mg(0.5)} A ${mg(0.75)} MG = 0,5 A 0,75 MG/KG), EV OU IO EM BOLUS, 5 A 10 MINUTOS DEPOIS DA 1ª DOSE.` };
        },
        detalhes: { indicacao: "FV ou TV sem pulso que não reverteu com os choques (alternativa à amiodarona).", dose: "1 a 1,5 mg/kg EV ou IO; depois 0,5 a 0,75 mg/kg (AHA 2025), 5 a 10 minutos após a 1ª (manual ACLS).", atencao: "Só a lidocaína SEM vasoconstritor. Usar amiodarona OU lidocaína, não as duas." },
        ficha: {
            apresentacoes: "Cloridrato de lidocaína 2% (20 mg/mL) sem vasoconstritor, frasco-ampola de 20 mL.",
            indicacoes: "Na bula brasileira: anestesia local (infiltração e bloqueios). Uso antiarrítmico na PCR: diretriz AHA 2025.",
            dose: "PCR (FV ou TV sem pulso refratária): 1 a 1,5 mg/kg EV ou IO; doses seguintes de 0,5 a 0,75 mg/kg (AHA 2025).",
            via: "Intravenosa ou intraóssea, em bolus.",
            contraindicacoes: "Alergia a anestésicos locais do tipo amida.",
            efeitosAdversos: "Sonolência, confusão, convulsão, bradicardia e depressão cardiovascular (toxicidade com níveis altos).",
            interacoes: "Antiarrítmicos (ex.: amiodarona) e betabloqueadores: efeitos somados.",
            fonteRevisao: "Dose: Diretriz AHA 2025 de RCP e Cuidados Cardiovasculares de Emergência, Parte 9 (Suporte Avançado de Vida do Adulto) e algoritmo de PCR do adulto, material enviado pelo Dr. Jonas em 12/2026; intervalo entre as doses: manual ACLS enviado pelo Dr. Jonas. Ficha: bula Xylestesin sem vasoconstritor (lidocaína 2%), via Consulta Remédios, consultada em 12/2026."
        }
    },
    "ad_noradrenalina": {
        cat: "ad-cat-emergencia", nome: "Noradrenalina (Norepinefrina)", apres: "Ampola 4 mg/4 mL (1 mg/mL de base)",
        kw: "noradrenalina norepinefrina hyponor vasopressor droga vasoativa choque septico hipotensao bic",
        calc: pac => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("a noradrenalina");
            return { v: `${adultoMlh(0.05, p, 32)} mL/h`, r: `${AD_EM_EV}1) NORADRENALINA 4 MG/4 ML: 2 AMPOLAS (8 ML = 8 MG) + 242 ML DE SG 5% (32 MCG/ML), EM BOMBA DE INFUSÃO, DE PREFERÊNCIA EM ACESSO CENTRAL.\nINICIAR 0,05 MCG/KG/MIN = ${adultoMlh(0.05, p, 32)} ML/H E AJUSTAR PARA PAM ≥ 65 MMHG.\nREFERÊNCIA: 0,25 MCG/KG/MIN = ${adultoMlh(0.25, p, 32)} ML/H; 0,5 = ${adultoMlh(0.5, p, 32)} ML/H; MÁXIMO 2 MCG/KG/MIN = ${adultoMlh(2, p, 32)} ML/H.` };
        },
        detalhes: { indicacao: "Choque séptico e outros choques com hipotensão que não respondeu ao volume (PAM < 65).", dose: "0,05 a 2 mcg/kg/min (Guia da UPA). Bula: diluir em soro glicosado 5% e titular pela pressão, sem dose máxima fixa.", atencao: "Corrigir a volemia antes (pode começar junto na hipotensão grave). Extravasamento causa necrose: acesso central assim que possível. Associar vasopressina se acima de 0,25 a 0,5 mcg/kg/min." },
        ficha: {
            apresentacoes: "Hemitartarato de norepinefrina 2 mg/mL (equivale a 1 mg/mL de base), ampola de 4 mL (4 mg de base).",
            indicacoes: "Restabelecer a pressão em estados hipotensivos agudos; parada cardíaca com hipotensão grave.",
            dose: "Ajustar pela resposta da pressão; a necessidade varia muito entre pacientes. Guia da UPA: 0,05 a 2 mcg/kg/min.",
            via: "Intravenosa, só em infusão contínua.",
            diluicao: "Em soro glicosado 5% (a bula não recomenda só SF). 2 ampolas em 250 mL = 32 mcg/mL. Proteger da luz.",
            infusao: "mL/h = dose (mcg/kg/min) × peso × 60 ÷ 32.",
            contraindicacoes: "Alergia; hipotensão por falta de volume (só como medida de emergência até repor).",
            efeitosAdversos: "Isquemia periférica e necrose no extravasamento, arritmia, bradicardia reflexa, cefaleia.",
            interacoes: "IMAO e antidepressivos tricíclicos (hipertensão grave); anestésicos halogenados (arritmia).",
            fonteRevisao: AD_UPA_FONTE("Hyponor (norepinefrina)", "76 e 112")
        }
    },
    "ad_vasopressina": {
        cat: "ad-cat-emergencia", nome: "Vasopressina (Encrise)", apres: "Ampola 20 U/mL (1 mL)",
        kw: "vasopressina encrise vasopressor choque septico refratario bic",
        calc: () => ({ v: "9 mL/h", r: `${AD_EM_EV}1) VASOPRESSINA 20 U/ML: 1 AMPOLA (20 U) + 99 ML DE SF 0,9% (0,2 U/ML), EM BOMBA DE INFUSÃO: 9 ML/H (0,03 U/MIN).\nFAIXA: 0,01 U/MIN = 3 ML/H ATÉ 0,04 U/MIN = 12 ML/H.` }),
        detalhes: { indicacao: "Choque séptico com noradrenalina acima de 0,25 a 0,5 mcg/kg/min (junto com ela, para poupar dose).", dose: "0,01 a 0,04 U/min (Guia da UPA; bula americana: 0,01 a 0,07 U/min no choque séptico).", atencao: "Não é titulada como a noradrenalina: costuma ficar em dose fixa (0,03). Isquemia de extremidades e mesentérica." },
        ficha: {
            apresentacoes: "Solução injetável 20 U/mL, ampola de 1 mL.",
            indicacoes: "Diabetes insípido, distensão abdominal pós-operatória, hemorragia digestiva; choque vasodilatador (bula americana).",
            dose: "Choque séptico: 0,01 U/min, subindo 0,005 U/min a cada 10 a 15 minutos; faixa 0,01 a 0,07 U/min (bula americana).",
            via: "Intravenosa (de preferência acesso central ou veia periférica calibrosa); também IM e SC em outras indicações.",
            diluicao: "SF 0,9% ou SG 5%. 20 U em 100 mL = 0,2 U/mL.",
            infusao: "Com 0,2 U/mL: mL/h = U/min × 300.",
            contraindicacoes: "Alergia; nefrite crônica com retenção de nitrogênio.",
            efeitosAdversos: "Isquemia periférica, mesentérica e miocárdica, hiponatremia, bradicardia.",
            interacoes: "Outros vasopressores (somam); carbamazepina e clorpropamida (aumentam o efeito antidiurético).",
            fonteRevisao: `${AD_UPA_FONTE("Encrise (vasopressina)", "76 e 113")} Dose no choque conferida na bula americana (DailyMed, Vasostrict).`
        }
    },
    "ad_dobutamina": {
        cat: "ad-cat-emergencia", nome: "Dobutamina (Dobutrex)", apres: "Ampola 250 mg/20 mL",
        kw: "dobutamina dobutrex inotropico choque cardiogenico disfuncao miocardica baixo debito bic",
        calc: pac => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("a dobutamina");
            return { v: `${adultoMlh(2.5, p, 1000)} mL/h`, r: `${AD_EM_EV}1) DOBUTAMINA 250 MG/20 ML: 1 AMPOLA + 230 ML DE SG 5% OU SF 0,9% (1.000 MCG/ML), EM BOMBA DE INFUSÃO.\nINICIAR 2,5 MCG/KG/MIN = ${adultoMlh(2.5, p, 1000)} ML/H E AJUSTAR CONFORME PERFUSÃO.\nFAIXA: 2 MCG/KG/MIN = ${adultoMlh(2, p, 1000)} ML/H ATÉ 20 MCG/KG/MIN = ${adultoMlh(20, p, 1000)} ML/H.` };
        },
        detalhes: { indicacao: "Choque com disfunção do coração (baixo débito) já com pressão sustentada.", dose: "2 a 20 mcg/kg/min (Guia da UPA e bula americana; raramente até 40).", atencao: "Pode baixar a pressão e causar taquiarritmia. Contraindicada na cardiomiopatia hipertrófica obstrutiva." },
        ficha: {
            apresentacoes: "Solução injetável 12,5 mg/mL, ampola de 20 mL (250 mg).",
            indicacoes: "Suporte inotrópico na insuficiência cardíaca descompensada e no choque cardiogênico.",
            dose: "Início 0,5 a 1 mcg/kg/min; faixa usual 2 a 20 mcg/kg/min; raramente até 40 (bula americana).",
            doseMaxima: "40 mcg/kg/min.",
            via: "Intravenosa, só em infusão contínua com bomba.",
            diluicao: "SG 5%, SF 0,9%, SG 10% ou Ringer lactato. 250 mg em 250 mL = 1.000 mcg/mL (não passar de 5.000 mcg/mL).",
            infusao: "mL/h = dose (mcg/kg/min) × peso × 60 ÷ 1.000.",
            contraindicacoes: "Cardiomiopatia hipertrófica obstrutiva; feocromocitoma; arritmias; alergia.",
            efeitosAdversos: "Taquicardia, arritmia ventricular, hipertensão ou hipotensão, angina, cefaleia.",
            interacoes: "Betabloqueadores (menos efeito); IMAO; incompatível com bicarbonato no mesmo acesso.",
            fonteRevisao: `${AD_UPA_FONTE("Dobutrex (dobutamina)", "112")} Faixa de dose conferida na bula americana (DailyMed, Dobutamine).`
        }
    },
    "ad_dopamina": {
        cat: "ad-cat-emergencia", nome: "Dopamina", apres: "Ampola 50 mg/10 mL (5 mg/mL)",
        kw: "dopamina revivan vasopressor bradicardia choque bic",
        opcoes: [{ id: "bradi", rotulo: "Bradicardia" }, { id: "choque", rotulo: "Choque" }],
        calc: (pac, op) => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("a dopamina");
            const ini = 5, max = 20;
            return { v: `${adultoMlh(ini, p, 1000)} mL/h`, r: `${AD_EM_EV}1) DOPAMINA 50 MG/10 ML: 5 AMPOLAS (50 ML = 250 MG) + 200 ML DE SG 5% (1.000 MCG/ML), EM BOMBA DE INFUSÃO.\nINICIAR ${ini} MCG/KG/MIN = ${adultoMlh(ini, p, 1000)} ML/H E AJUSTAR ${op === "choque" ? "PELA PRESSÃO" : "PELA FREQUÊNCIA E PRESSÃO"} ATÉ ${max} MCG/KG/MIN = ${adultoMlh(max, p, 1000)} ML/H.` };
        },
        detalhes: { indicacao: "Bradicardia instável que não respondeu à atropina e choque quando não há noradrenalina (5 a 20 mcg/kg/min nos dois).", dose: "Bradicardia: 5 a 20 mcg/kg/min (AHA 2025; Guia da UPA: 2 a 10). Choque: 5 a 20 (Guia da UPA). Bula americana: início 2 a 5, até no máximo 50 mcg/kg/min.", atencao: "Taquiarritmia é comum. No choque séptico a noradrenalina é preferida. Extravasamento causa necrose." },
        ficha: {
            apresentacoes: "Solução injetável 5 mg/mL, ampola de 10 mL (50 mg).",
            indicacoes: "Choque e hipotensão com débito baixo; bradicardia sintomática refratária.",
            dose: "Início 2 a 5 mcg/kg/min, aumentando 5 a 10 mcg/kg/min conforme a resposta (bula americana).",
            doseMaxima: "50 mcg/kg/min (bula americana).",
            via: "Intravenosa, só em infusão contínua, de preferência em veia calibrosa.",
            diluicao: "Guia da UPA: 250 mg em 250 mL de SG 5% = 1.000 mcg/mL.",
            infusao: "mL/h = dose (mcg/kg/min) × peso × 60 ÷ 1.000.",
            contraindicacoes: "Feocromocitoma; hipertireoidismo; taquiarritmia não tratada ou fibrilação ventricular; alergia.",
            efeitosAdversos: "Taquicardia, arritmias, náusea, isquemia periférica, necrose no extravasamento.",
            interacoes: "IMAO (reduzir muito a dose); fenitoína EV (hipotensão); anestésicos halogenados (arritmia).",
            fonteRevisao: `Dose na bradicardia: Diretriz AHA 2025 de RCP e Cuidados Cardiovasculares de Emergência, Parte 9 (Suporte Avançado de Vida do Adulto), material enviado pelo Dr. Jonas em 12/2026 (algoritmo de bradicardia com pulso). ${AD_UPA_FONTE("Cloridrato de dopamina (Teuto)", "51 e 112")} Faixa de dose conferida na bula americana (DailyMed, Dopamine HCl).`
        }
    },
    "ad_adrenalina_bic": {
        cat: "ad-cat-emergencia", nome: "Adrenalina em Bomba (Infusão Contínua)", apres: "Ampola 1 mg/mL",
        kw: "adrenalina epinefrina infusao continua bic bradicardia choque anafilatico refratario vasopressor",
        opcoes: [{ id: "bradi", rotulo: "Bradicardia" }, { id: "choque", rotulo: "Choque/anafilaxia" }],
        calc: (pac, op) => {
            const prep = `1) ADRENALINA 1 MG/ML: 6 AMPOLAS (6 MG) + 94 ML DE SF 0,9% (60 MCG/ML), EM BOMBA DE INFUSÃO, DE PREFERÊNCIA EM ACESSO CENTRAL.`;
            if (op !== "choque") return { v: "2 mL/h", r: `${AD_EM_EV}${prep}\nINICIAR 2 MCG/MIN = 2 ML/H E AJUSTAR ATÉ 10 MCG/MIN = 10 ML/H, CONFORME FREQUÊNCIA E PRESSÃO.` };
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("a adrenalina");
            return { v: `${adultoMlh(0.1, p, 60)} mL/h`, r: `${AD_EM_EV}${prep}\nINICIAR 0,1 MCG/KG/MIN = ${adultoMlh(0.1, p, 60)} ML/H E AJUSTAR PELA PRESSÃO (FAIXA 0,05 A 2 MCG/KG/MIN = ${adultoMlh(0.05, p, 60)} A ${adultoMlh(2, p, 60)} ML/H).` };
        },
        detalhes: { indicacao: "Bradicardia instável refratária à atropina; choque anafilático que não respondeu à adrenalina IM e ao volume.", dose: "Bradicardia 2 a 10 mcg/min; anafilaxia 0,1 mcg/kg/min (Guia da UPA; bula americana no choque: 0,05 a 2 mcg/kg/min). O guia dilui 1 ampola em 100 mL na anafilaxia; o card usa uma diluição só (60 mcg/mL) para as duas situações.", atencao: "Na anafilaxia a 1ª escolha continua sendo a adrenalina IM (card próprio). Arritmia, hipertensão, isquemia." },
        ficha: {
            apresentacoes: "Solução injetável 1 mg/mL, ampola de 1 mL.",
            indicacoes: "Anafilaxia, parada cardíaca, choque e bradicardia refratária.",
            dose: "Anafilaxia: 0,5 mg IM, repetir a cada 5 minutos se preciso. Choque: infusão de 0,05 a 2 mcg/kg/min (bula americana).",
            via: "IM na anafilaxia; intravenosa diluída e lenta, ou em bomba.",
            diluicao: "Compatível com SG 5% e SF 0,9% por 24 horas; proteger da luz. 6 mg em 100 mL = 60 mcg/mL.",
            infusao: "Com 60 mcg/mL: mL/h = mcg/min; mL/h = mcg/kg/min × peso.",
            contraindicacoes: "Na emergência, as contraindicações são relativas. Cuidado com betabloqueador em uso (hipertensão grave).",
            efeitosAdversos: "Taquicardia, arritmias, hipertensão, isquemia miocárdica, ansiedade, tremor.",
            interacoes: "Betabloqueadores; antidepressivos tricíclicos e IMAO; anestésicos halogenados.",
            fonteRevisao: `${AD_UPA_FONTE("Epinefrina", "51 e 113")} Faixa no choque conferida na bula americana (DailyMed, Epinephrine 1 mg/mL).`
        }
    },
    // ---------- Sedação para procedimento (protocolo de sedoanalgesia do Dr. Jonas, 12/2026) ----------
    "ad_cetofol": {
        cat: "ad-cat-emergencia", nome: "Cetofol (Cetamina + Propofol)", apres: "Mistura na seringa: 5 mg/mL de cada",
        kw: "cetofol ketofol cetamina propofol mistura sedacao procedimento luxacao fratura abscesso queimado",
        calc: pac => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("o cetofol");
            const red = adSedRed(pac), i = adSedFaixa(p, 0.5, 0.5, 5, "MG", red), rp = adSedFaixa(p, 0.25, 0.25, 5, "MG", false);
            const mais = adSedMais(p, 0.5, 5, 10);
            return { v: adSedV(i, true), r: `${AD_EM_EV}1) CETOFOL: NUMA SERINGA DE 10 ML, ASPIRAR 1 ML DE CETAMINA (RACÊMICA) 50 MG/ML + 5 ML DE PROPOFOL 10 MG/ML + 4 ML DE SF 0,9% (5 MG/ML DE CADA). FAZER ${i.ml} (${i.q} = ${i.kg} DE CADA) EV EM 30 A 60 SEGUNDOS${red ? AD_SED_RED_TXT : ""}.${mais}\n2) REPIQUE, SE PRECISAR: ${rp.ml} (${rp.q} = ${rp.kg} DE CADA) A CADA 2 A 5 MINUTOS.` };
        },
        detalhes: { indicacao: "Sedação para procedimento doloroso: redução de luxação ou fratura, abscesso, curativo de queimado.", dose: "0,5 mg/kg de cada (cetamina e propofol), repique 0,25 mg/kg de cada a cada 2 a 5 minutos (protocolo de sedoanalgesia do Dr. Jonas; ACEP 2014). Idoso, cardiopata, hepatopata, nefropata ou instável: 30 a 50% menos.", atencao: "A cetamina compensa a queda de pressão do propofol. Mesmo assim: apneia e hipotensão possíveis, material de via aérea pronto. Escetamina no lugar da racêmica: usar 0,5 mL dela na mistura." },
        ficha: {
            apresentacoes: "Não é vendido pronto: mistura feita na hora com cetamina 50 mg/mL e propofol 10 mg/mL.",
            indicacoes: "Sedação e analgesia para procedimentos curtos e dolorosos no pronto-socorro.",
            dose: "Inicial 0,5 mg/kg de cada; repique 0,25 mg/kg de cada a cada 2 a 5 minutos.",
            via: "Intravenosa.",
            diluicao: "1 mL de cetamina 50 mg/mL + 5 mL de propofol 10 mg/mL + 4 mL de SF 0,9% = 10 mL com 5 mg/mL de cada. Usar logo depois de preparar.",
            contraindicacoes: "As da cetamina e as do propofol (ver os cards de cada um).",
            idosos: "Reduzir a dose inicial em 30 a 50%.",
            efeitosAdversos: "Apneia, hipotensão (menos que o propofol sozinho), reação ao despertar, náusea.",
            interacoes: "Opioides e benzodiazepínicos somam a depressão respiratória.",
            fonteRevisao: `${AD_SED_FONTE} Sem bula própria (mistura): contraindicações e efeitos de cada componente nos cards da cetamina e do propofol.`
        }
    },
    "ad_naloxona": {
        cat: "ad-cat-emergencia", nome: "Naloxona (Narcan)", apres: "Ampola 0,4 mg/mL (1 mL)",
        kw: "naloxona narcan antidoto opioide reversor depressao respiratoria fentanil morfina sedacao",
        calc: () => ({ v: "1 a 2 mL da diluição", r: `${AD_EM_EV}1) NALOXONA 0,4 MG/ML: ASPIRAR 1 ML (0,4 MG) E COMPLETAR COM 9 ML DE SF 0,9% (0,04 MG/ML). FAZER 1 A 2 ML (0,04 A 0,08 MG) EV A CADA 2 A 3 MINUTOS, ATÉ A RESPIRAÇÃO VOLTAR.` }),
        detalhes: { indicacao: "Depressão respiratória por opioide na sedação (fentanil).", dose: "Protocolo de sedoanalgesia do Dr. Jonas: diluída a 0,04 mg/mL, 0,04 a 0,08 mg a cada 2 a 3 minutos. Bula americana: depois de cirurgia, 0,1 a 0,2 mg EV a cada 2 a 3 minutos; intoxicação por opioide, 0,4 a 2 mg.", atencao: "Dura menos que muitos opioides: observar, pode voltar a deprimir. Reverter rápido demais causa dor, hipertensão, vômito, edema pulmonar e arritmia; no dependente de opioide, abstinência." },
        ficha: {
            apresentacoes: "Solução injetável 0,4 mg/mL.",
            indicacoes: "Reversão total ou parcial da depressão causada por opioides, inclusive a respiratória; suspeita de intoxicação por opioide.",
            dose: "Depois de cirurgia: 0,1 a 0,2 mg EV a cada 2 a 3 minutos, até a resposta. Intoxicação: 0,4 a 2 mg EV, repetir a cada 2 a 3 minutos; sem resposta com 10 mg, rever o diagnóstico.",
            via: "Intravenosa (preferida), intramuscular ou subcutânea.",
            diluicao: "1 mL (0,4 mg) + 9 mL de SF 0,9% = 0,04 mg/mL (protocolo de sedoanalgesia).",
            contraindicacoes: "Alergia à naloxona.",
            gestacao: "Usar só se necessário; atravessa a placenta e pode causar abstinência no feto da mãe dependente.",
            idosos: "Começar pelo início da faixa.",
            ajusteRenal: "Sem estudo; usar com cuidado.",
            ajusteHepatico: "Sem estudo; usar com cuidado.",
            efeitosAdversos: "Hipotensão ou hipertensão, taquicardia ventricular e fibrilação, edema pulmonar, parada cardíaca, náusea, vômito, agitação; abstinência no dependente.",
            interacoes: "Buprenorfina precisa de doses maiores e a reversão é mais lenta.",
            fonteRevisao: `${AD_SED_FONTE} Ficha: bula americana (DailyMed, Naloxone Hydrochloride Injection, Baxter), consultada em 12/2026; a bula brasileira não abriu no Consulta Remédios (bloqueio do site).`
        }
    },
    "ad_flumazenil": {
        cat: "ad-cat-emergencia", nome: "Flumazenil (Lanexat)", apres: "Ampola 0,1 mg/mL (5 mL = 0,5 mg)",
        kw: "flumazenil lanexat antidoto benzodiazepinico reversor midazolam diazepam sedacao",
        calc: () => ({ v: "2 mL puro", r: `${AD_EM_EV}1) FLUMAZENIL 0,1 MG/ML: FAZER 2 ML (0,2 MG) EV EM 15 SEGUNDOS. SEM RESPOSTA EM 1 MINUTO, REPETIR 2 ML A CADA 1 MINUTO, ATÉ NO MÁXIMO 10 ML (1 MG).` }),
        detalhes: { indicacao: "Reverter a sedação por benzodiazepínico (midazolam).", dose: "0,2 mg EV em 15 segundos, repetir a cada 1 minuto até 1 mg (protocolo de sedoanalgesia do Dr. Jonas; bula americana igual). A maioria responde com 0,6 a 1 mg.", atencao: "Não usar em quem toma benzodiazepínico há muito tempo nem com história de convulsão (pode convulsionar), nem na intoxicação por tricíclico. Dura menos que o midazolam: pode voltar a sedar." },
        ficha: {
            apresentacoes: "Solução injetável 0,1 mg/mL (5 mL = 0,5 mg; 10 mL = 1 mg).",
            indicacoes: "Reversão total ou parcial da sedação por benzodiazepínicos (anestesia, procedimentos, intoxicação).",
            dose: "Reversão de sedação: 0,2 mg EV em 15 segundos; sem resposta em 45 segundos, 0,2 mg a cada 60 segundos, até 4 vezes mais (total 1 mg). Voltou a sedar: repetir com 20 minutos de intervalo, no máximo 1 mg por vez e 3 mg por hora.",
            via: "Só intravenosa, numa veia grande com soro correndo (menos dor).",
            diluicao: "Compatível com SG 5%, Ringer lactato e SF 0,9%; descartar em 24 horas.",
            contraindicacoes: "Alergia ao flumazenil ou a benzodiazepínicos; benzodiazepínico dado para controlar condição grave (hipertensão intracraniana, estado de mal epiléptico); sinais de intoxicação grave por antidepressivo tricíclico.",
            gestacao: "Usar só se o benefício justificar o risco.",
            idosos: "Dose habitual.",
            ajusteRenal: "Sem ajuste.",
            ajusteHepatico: "Eliminação mais lenta na doença do fígado: cuidado com a dose inicial e as repetições.",
            efeitosAdversos: "Convulsão (sobretudo no uso crônico de benzodiazepínico e na intoxicação mista), nova sedação, agitação, ansiedade, náusea, vômito, arritmia.",
            interacoes: "Intoxicação mista (tricíclicos): o efeito tóxico do outro remédio aparece com a reversão.",
            fonteRevisao: `${AD_SED_FONTE} Ficha: bula americana (DailyMed, Flumazenil Injection, Fresenius Kabi, revisão 01/2025), consultada em 12/2026; a bula brasileira não abriu no Consulta Remédios (bloqueio do site).`
        }
    },
    "ad_dexmedetomidina": {
        cat: "ad-cat-emergencia", nome: "Dexmedetomidina (Precedex)", apres: "Ampola 100 mcg/mL (2 mL = 200 mcg)",
        kw: "dexmedetomidina precedex alfa 2 agonista sedacao continua uti ventilacao mecanica bomba",
        calc: pac => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("a dexmedetomidina");
            const b = adBic(p, 0.2, 1.4, 4, "MCG");
            return { v: b.v, r: `${AD_EM_EV}1) DEXMEDETOMIDINA 100 MCG/ML: 2 ML (200 MCG) + 48 ML DE SF 0,9% (4 MCG/ML), EM BOMBA DE INFUSÃO. CORRER ${b.ml} (${b.q} = ${b.kg}), SEM BOLUS, TITULANDO PELO RASS (META -2 A 0).` };
        },
        detalhes: { indicacao: "Sedação leve em ventilação mecânica (RASS -2 a 0) e desmame do ventilador.", dose: "0,2 a 1,4 mcg/kg/h, sem bolus (protocolo de sedoanalgesia contínua do Dr. Jonas, 12/2026; PADIS 2018). Bula americana: manutenção 0,2 a 0,7 mcg/kg/h, ataque opcional de 1 mcg/kg em 10 min.", atencao: "Bradicardia e hipotensão (mais no idoso, hipovolêmico e com bloqueio cardíaco). Não faz o paciente parar de respirar, mas não serve para sedação profunda." },
        ficha: {
            apresentacoes: "Concentrado 100 mcg/mL (ampola de 2 mL) para diluir; também bolsa pronta 4 mcg/mL.",
            indicacoes: "Sedação de curta duração em paciente intubado na UTI; sedação de paciente não intubado em procedimentos.",
            dose: "UTI: ataque de 1 mcg/kg em 10 minutos (pode ser dispensado); manutenção 0,2 a 0,7 mcg/kg/h, titulada.",
            via: "Intravenosa, só em bomba de infusão.",
            diluicao: "2 mL (200 mcg) + 48 mL de SF 0,9% = 4 mcg/mL.",
            contraindicacoes: "Nenhuma na bula americana; cuidado no bloqueio cardíaco avançado e na disfunção ventricular grave.",
            gestacao: "Atravessa a placenta; sem aumento de malformação nos dados disponíveis.",
            idosos: "Mais bradicardia e hipotensão: considerar dose menor acima de 65 anos.",
            ajusteHepatico: "Considerar dose menor (eliminação mais lenta).",
            efeitosAdversos: "Hipotensão, bradicardia, parada sinusal (sobretudo em bolus rápido), boca seca, náusea; abstinência se usada por muito tempo.",
            interacoes: "Anestésicos, sedativos e opioides somam o efeito; vasodilatadores e cronotrópicos negativos somam bradicardia e hipotensão.",
            fonteRevisao: `${AD_SRI_FONTE} Ficha: bula americana (DailyMed, Precedex, Hospira), consultada em 12/2026.`
        }
    }
});
