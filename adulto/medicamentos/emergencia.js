// =====================================================
// ADULTO · EMERGÊNCIA (intubação em sequência rápida, bradicardia instável, choque)
// Grupo B do Guia da UPA 2026 (12/2026). Cards por peso: sem peso, não prescrevem. Bombas: mL/h já calculado.
// Bula de uso hospitalar que a Consulta Remédios não traz completa: conferida na bula americana (DailyMed), citada na ficha.
// =====================================================
const AD_EM_EV = "VIA ENDOVENOSA\n\n";
/* "X ML/H" a partir de mcg/kg/min, com a concentração em mcg/mL */
const adultoMlh = (dose, peso, mcgMl) => adultoNumBR(dose * peso * 60 / mcgMl);

registrarMedicamentosAdulto({
    "ad_fentanil_ev": {
        cat: "ad-cat-emergencia", nome: "Fentanil Injetável", apres: "50 mcg/mL (ampola 2 mL, frasco 10 mL)",
        kw: "fentanil fentanila fentanest opioide intubacao sequencia rapida iot pre tratamento analgesia sedacao",
        opcoes: [{ id: "iot", rotulo: "IOT 3 mcg/kg" }, { id: "analg", rotulo: "Analgesia 1,5 mcg/kg" }],
        calc: (pac, op) => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("o fentanil");
            const mcgkg = op === "analg" ? 1.5 : 3, mcg = Math.round(p * mcgkg / 5) * 5;
            return { v: `${mcg} mcg EV`, r: `${AD_EM_EV}1) FENTANIL 50 MCG/ML: ${adultoNumBR(mcg / 50)} ML (${mcg} MCG = ${adultoNumBR(mcgkg)} MCG/KG), EV LENTO, ${op === "analg" ? "AGORA (ANTES DA CARDIOVERSÃO OU DO MARCA-PASSO)." : "3 MINUTOS ANTES DA INDUÇÃO."}` };
        },
        detalhes: { indicacao: "Pré-tratamento da intubação (3 mcg/kg) e analgesia antes de cardioversão ou marca-passo (1,5 mcg/kg).", dose: "3 mcg/kg na IOT e 1,5 mcg/kg na analgesia (Guia da UPA; bula: 2 a 20 mcg/kg como parte da anestesia).", atencao: "Depressão respiratória e rigidez torácica (injetar devagar). Material de via aérea pronto. Antídoto: naloxona." },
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
        kw: "etomidato hypnomidate indutor intubacao sequencia rapida iot hipotenso",
        calc: pac => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("o etomidato");
            const idoso = adultoIdade(pac) !== null && adultoIdade(pac) >= 65, mgkg = idoso ? 0.2 : 0.3, mg = Math.round(p * mgkg);
            return { v: `${mg} mg EV`, r: `${AD_EM_EV}1) ETOMIDATO 2 MG/ML: ${adultoNumBR(mg / 2)} ML (${mg} MG = ${adultoNumBR(mgkg)} MG/KG${idoso ? ", IDOSO" : ""}), EV EM 30 A 60 SEGUNDOS, NA INDUÇÃO.` };
        },
        detalhes: { indicacao: "Indutor da intubação, sobretudo no paciente hipotenso ou instável.", dose: "0,3 mg/kg (Guia da UPA; bula americana: 0,2 a 0,6 mg/kg, usual 0,3). Idoso: 0,15 a 0,2 mg/kg (bula); o card usa 0,2 a partir de 65 anos.", atencao: "Mioclonias, dor na injeção, supressão adrenal transitória (evitar repetir; cuidado no choque séptico)." },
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
        kw: "cetamina quetamina ketamina escetamina ketamin ketalar indutor intubacao sequencia rapida broncoespasmo asma choque",
        opcoes: [{ id: "racemica", rotulo: "Cetamina (racêmica)" }, { id: "escet", rotulo: "Escetamina (Ketamin)" }],
        calc: (pac, op) => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("a cetamina");
            const esc = op === "escet", mgkg = esc ? 0.75 : 1.5, mg = Math.round(p * mgkg);
            return { v: `${mg} mg EV`, r: `${AD_EM_EV}1) ${esc ? "ESCETAMINA" : "CETAMINA (RACÊMICA)"} 50 MG/ML: ${adultoNumBR(mg / 50)} ML (${mg} MG = ${adultoNumBR(mgkg, 2)} MG/KG), EV EM 60 SEGUNDOS, NA INDUÇÃO.` };
        },
        detalhes: { indicacao: "Indutor da intubação, boa opção no broncoespasmo e na hipotensão.", dose: "Cetamina racêmica 1,5 mg/kg (Guia da UPA; bula americana: 1 a 4,5 mg/kg). A escetamina (Ketamin) é 2 vezes mais potente (bula): metade da dose, 0,75 mg/kg. Conferir qual tem no serviço.", atencao: "Hipertensão, taquicardia, secreção e reação ao despertar. Evitar na síndrome coronariana e na hipertensão grave." },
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
        kw: "propofol diprivan provive indutor intubacao sequencia rapida sedacao",
        calc: pac => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("o propofol");
            const mg = Math.round(p * 1.5);
            return { v: `${mg} mg EV`, r: `${AD_EM_EV}1) PROPOFOL 10 MG/ML: ${adultoNumBR(mg / 10)} ML (${mg} MG = 1,5 MG/KG), EV, NA INDUÇÃO, TITULANDO PELA RESPOSTA.` };
        },
        detalhes: { indicacao: "Indutor da intubação no paciente estável (sem hipotensão).", dose: "1,5 mg/kg (Guia da UPA; bula americana: 2 a 2,5 mg/kg no adulto saudável, 1 a 1,5 mg/kg no idoso, debilitado ou grave).", atencao: "Hipotensão e apneia. Evitar no choque. Contraindicado com alergia ao propofol." },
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
        cat: "ad-cat-emergencia", nome: "Succinilcolina (Suxametônio)", apres: "Frasco 100 mg ou 500 mg (pó), reconstituído a 50 mg/mL",
        kw: "succinilcolina suxametonio succitrat quelicin bloqueador neuromuscular despolarizante intubacao sequencia rapida",
        opcoes: [{ id: "1.5", rotulo: "IOT 1,5 mg/kg" }, { id: "1", rotulo: "IOT 1 mg/kg" }],
        calc: (pac, op) => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("a succinilcolina");
            const kg = op === "1" ? 1 : 1.5, mg = Math.round(p * kg), fr = Math.ceil(mg / 100);
            return { v: `${mg} mg EV`, r: `${AD_EM_EV}1) SUCCINILCOLINA 100 MG: RECONSTITUIR CADA FRASCO EM 2 ML DE SF 0,9% (50 MG/ML)${fr > 1 ? `, USAR ${fr} FRASCOS` : ""}. FAZER ${adultoNumBR(mg / 50)} ML (${mg} MG = ${adultoNumBR(kg)} MG/KG) EV EM BOLUS, LOGO APÓS O INDUTOR.` };
        },
        detalhes: { indicacao: "Bloqueador neuromuscular de início rápido para a intubação em sequência rápida.", dose: "Intubação: 1 a 1,5 mg/kg EV em bolus (Whitebook; o Guia da UPA usa 1,5 mg/kg). Anestesia de curta duração: 0,6 mg/kg. Bloqueio em 45 segundos a 1 minuto, máximo por 2 minutos, recuperação em 4 a 6 minutos.", atencao: "Não usar na hipercalemia, queimadura grave, trauma múltiplo ou lesão medular, doença neuromuscular, paraplegia, história pessoal ou familiar de hipertermia maligna. Pode causar bradicardia, arritmia e parada cardíaca." },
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
            const mg = Math.round(p * 1);
            return { v: `${mg} mg EV`, r: `${AD_EM_EV}1) ROCURÔNIO 10 MG/ML: ${adultoNumBR(mg / 10)} ML (${mg} MG = 1 MG/KG), EV EM BOLUS, LOGO APÓS O INDUTOR.` };
        },
        detalhes: { indicacao: "Bloqueador neuromuscular da intubação, sobretudo quando a succinilcolina é contraindicada.", dose: "1 mg/kg (Guia da UPA; bula americana na sequência rápida: 0,6 a 1,2 mg/kg; bula brasileira: dose usual 0,6 mg/kg).", atencao: "Bloqueio de 30 a 60 minutos: precisa sedação depois da intubação. Reversão: sugamadex." },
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
    }
});
