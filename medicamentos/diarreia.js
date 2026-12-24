// =====================================================
// GASTRO / TGI E HIDRATAÇÃO — cards com cat: "cat-diarreia"
// Cada remédio é um bloco só: card (nome, apresentação, cálculo e texto
// da receita) + "detalhes" (Indicação/Dose/Atenção abaixo do nome) +
// "ficha" (📋 Ficha completa padrão). Onde ele aparece no menu fica em
// medicamentos/menu.js.
// =====================================================
registrarMedicamentos({
    // TIORFAN (RACECADOTRILA) AJUSTADO SEM FRAÇÕES DE SACHÊS
    "tiorfan": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "tiorfan racecadotrila antissecretor diarreia infantil sachê",
        nome: "Tiorfan (Racecadotrila)", apres: "Sachê 10 mg ou 30 mg",
        info: "<strong>Antissecretor Intestinal:</strong> Idade mínima de 3 meses. Ajustado por peso e apresentação inteira.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            if (i !== "" && parseFloat(i) < 0.25) {
                return { v: "Contraind.", r: "ATENÇÃO: Idade inferior a 3 meses. Tiorfan contraindicado." };
            }
            let pNum = parseFloat(p);
            let textoPresc = "";

            if (pNum >= 27) {
                textoPresc = `${recHead}1) TIORFAN 30 MG ----------------------------------- 01 CAIXA\nDAR 2 SACHÊS DE 30 MG (60 MG TOTAL) VIA ORAL, DE 8/8 HORAS, ATÉ CESSAR A DIARREIA.\n\n*INSTRUÇÃO DE PREPARO:\nDiluir os sachês em 100 mL de água e administrar imediatamente.`;
            } else if (pNum >= 14 || (i !== "" && parseFloat(i) >= 3)) {
                textoPresc = `${recHead}1) TIORFAN 30 MG ----------------------------------- 01 CAIXA\nDAR 1 SACHÊ DE 30 MG VIA ORAL, DE 8/8 HORAS, ATÉ CESSAR A DIARREIA.\n\n*INSTRUÇÃO DE PREPARO:\nDiluir o sachê em 100 mL de água e administrar imediatamente.`;
            } else if (pNum >= 9 || (i !== "" && parseFloat(i) >= 0.8)) {
                textoPresc = `${recHead}1) TIORFAN 10 MG ----------------------------------- 01 CAIXA\nDAR 2 SACHÊS DE 10 MG (20 MG TOTAL) VIA ORAL, DE 8/8 HORAS, ATÉ CESSAR A DIARREIA.\n\n*INSTRUÇÃO DE PREPARO:\nDiluir os sachês em 100 mL de água e administrar imediatamente.`;
            } else {
                textoPresc = `${recHead}1) TIORFAN 10 MG ----------------------------------- 01 CAIXA\nDAR 1 SACHÊ DE 10 MG VIA ORAL, DE 8/8 HORAS, ATÉ CESSAR A DIARREIA.\n\n*INSTRUÇÃO DE PREPARO:\nDiluir o sachê em 100 mL de água e administrar imediatamente.`;
            }

            let rotuloResumo = pNum >= 14 ? "1 sachê (30mg)" : (pNum >= 9 ? "2 sachês (10mg)" : "1 sachê (10mg)");
            if (pNum >= 27) rotuloResumo = "2 sachês (30mg)";

            return { v: rotuloResumo, r: textoPresc };
        },
        detalhes: {
            indicacao: "Diarreia aguda (antissecretor intestinal), junto com a reidratação.",
            dose: "<9 kg: 1 sachê de 10 mg | 9-13 kg: 2 de 10 mg | 14-26 kg: 1 de 30 mg | ≥27 kg: 2 de 30 mg. De 8/8h até cessar a diarreia.",
            atencao: "Contraindicado em menores de 3 meses. Não substitui a reidratação."
        }
    },
    "tgi_sro": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)", 
        kw: "sais reidratacao oral sro plano a desidratacao diarreia soro oral ambulatorial idade sachê", nome: "Sais de Reidratação Oral (OMS)", apres: "Sachê Padrão",
        info: "<strong>Conduta (MS):</strong> <1a: 50-100 mL | 1-10a: 100-200 mL | >10a: volume tolerado, após cada evacuação.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => { 
            if(i === "") return { v: "—", r: "Insira a idade acima." };
            let id = parseFloat(i);
            /* MS 2023 (Manejo do paciente com diarreia): < 1 ano 50-100 mL | 1 a 10 anos 100-200 mL | > 10 anos o volume tolerado. */
            let v = id < 1 ? "50 a 100 mL" : id <= 10 ? "100 a 200 mL" : "O VOLUME TOLERADO"; 
            return { v: v, r: `${recHead}1) SAIS DE REIDRATAÇÃO ORAL (OMS) ------------ 05 SACHÊS\nDILUIR 1 SACHÊ EM 1L DE ÁGUA. OFERECER ${v.toUpperCase()} DE 2 EM 2 HORAS OU APÓS CADA EVACUAÇÃO LÍQUIDA E/OU EPISÓDIO EMÉTICO.\nCONSERVAR NA GELADEIRA POR NO MÁXIMO 24 HORAS.` }; 
        },
        detalhes: {
            indicacao: "Diarreia: prevenir e tratar desidratação (Planos A e B).",
            dose: "<1 ano: 50-100 mL | 1 a 10 anos: 100-200 mL | >10 anos: volume tolerado, de 2/2 h ou após cada evacuação líquida e/ou vômito.",
            atencao: "Não acrescentar açúcar. Conservar na geladeira por no máximo 24 h. Precisa da idade para calcular."
        }
    },
    "tgi_zinco": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)", 
        kw: "biozinc zinco suplemento diarreia tgi oral ambulatorial idade", nome: "Biozinc Solução (Zinco por Idade)", apres: "2 mg / 0,5 mL",
        info: "<strong>Conduta (SBP/MS):</strong> até 6m: 10 mg (2,5 mL) | 6m a 5 anos: 20 mg (5 mL), 1x ao dia por 10 a 14 dias.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => { 
            if(i === "") return { v: "—", r: "Insira a idade acima." };
            let id = parseFloat(i);
            /* SBP/MS: até 6 meses 10 mg/dia (2,5 mL); > 6 meses até 5 anos 20 mg/dia (5 mL), por 10 a 14 dias. */
            if (id >= 5) return { v: "> 5 anos", r: "ATENÇÃO: o zinco na diarreia aguda está indicado para menores de 5 anos (SBP/MS)." };
            let v = id < 0.5 ? "2.5 mL" : "5.0 mL"; 
            return { v: v, r: `${recHead}1) BIOZINC SOLUÇÃO 2MG/0,5ML --------------- 1 FR\nDAR ${v} VIA ORAL, 1 VEZ AO DIA, DURANTE 10 DIAS.` }; 
        },
        detalhes: {
            indicacao: "Diarreia aguda (reduz duração e gravidade).",
            dose: "<6 meses: 2,5 mL | ≥6 meses: 5 mL. 1x ao dia por 10 dias.",
            atencao: "Pode causar vômito se dado em jejum. Precisa da idade."
        }
    },
    "tgi_provance_mini": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)", 
        kw: "provance mini probiotico diarreia tgi oral ambulatorial", nome: "Provance Mini", apres: "Sachê",
        info: "<strong>Conduta:</strong> 1 sachê em 100mL de água 1x ao dia por 5 dias.", badgeSt: "static-blue", badge: "1 Sachê/dia", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "1 Sachê/dia", r: `USO ORAL\n\n1) PROVANCE MINI SACHÊ --------------------- 5 SACHÊS\nDILUIR 1 SACHÊ EM 100 ML DE ÁGUA E TOMAR 1 VEZ AO DIA POR 5 DIAS.` }),
        detalhes: {
            indicacao: "Diarreia aguda (probiótico).",
            dose: "1 sachê 1x ao dia por 5 dias.",
            atencao: "Não diluir em líquido quente."
        }
    },
    "tgi_provance_gg": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)", 
        kw: "provance gg gotas probiotico diarreia tgi oral ambulatorial", nome: "Provance GG Gotas", apres: "Frasco",
        info: "<strong>Conduta:</strong> <1a: 14 gts 12/12h | >1a: 28 gts 1x/dia por 5 dias.", badge: "Dose por Idade", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => { 
            if (i === "") return { v: "—", r: "Insira a idade acima." };
            let id = parseFloat(i);
            let doseTexto = id <= 1 ? "14 GOTAS VIA ORAL DE 12/12 HORAS" : "28 GOTAS VIA ORAL 1 VEZ AO DIA";
            let v = id <= 1 ? "14 gts (12/12h)" : "28 gts (1x/dia)";
            return { v: v, r: `USO ORAL\n\n1) PROVANCE GG GOTAS --------------------- 1 FR\nDAR ${doseTexto} POR 5 DIAS.` }; 
        },
        detalhes: {
            indicacao: "Diarreia aguda (probiótico).",
            dose: "≤1 ano: 14 gotas de 12/12h | >1 ano: 28 gotas 1x ao dia. Por 5 dias.",
            atencao: "Não misturar com líquido quente. Precisa da idade."
        }
    },
    "tgi_flora": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)", 
        kw: "floratil saccharomyces boulardii probiotico diarreia tgi oral ambulatorial", nome: "Floratil Sachê (Probiótico)", apres: "200 mg pó",
        info: "<strong>Conduta:</strong> 1 sachê de 12/12h.", badgeSt: "static-gray", badge: "1 Sachê", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "1 Sachê", r: `${recHead}1) FLORATIL SACHÊ 200MG ---------------- 1 CX\nDILUIR 1 SACHÊ EM ÁGUA E TOMAR DE 12/12H ENQUANTO DURAREM OS SINTOMAS.` }),
        detalhes: {
            indicacao: "Diarreia aguda (probiótico).",
            dose: "1 sachê de 12/12h enquanto durarem os sintomas.",
            atencao: "Não diluir em líquido quente."
        }
    },
    "tgi_culturelle": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "culturelle junior lactobacillus rhamnosus gg lgg probiotico diarreia gastroenterite tgi oral ambulatorial sache",
        nome: "Culturelle Júnior (Lactobacillus rhamnosus GG)", apres: "Sachê 5 bilhões UFC",
        info: "<strong>Conduta:</strong> 1 sachê de 12/12h por 5 dias (10¹⁰ UFC/dia). A partir de 1 ano.", badge: "1 Sachê 12/12h", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            if (i !== "" && parseFloat(i) < 1) return { v: "≥ 1 ano", r: "ATENÇÃO: Culturelle Júnior só a partir de 1 ano (fabricante)." };
            return { v: "1 Sachê 12/12h", r: `${recHead}1) CULTURELLE JÚNIOR (LACTOBACILLUS RHAMNOSUS GG 5 BILHÕES UFC) SACHÊ ---- 2 CAIXAS\nDILUIR 1 SACHÊ EM ALIMENTO OU BEBIDA FRIA E TOMAR DE 12/12 HORAS POR 5 DIAS.` };
        },
        detalhes: {
            indicacao: "Diarreia aguda (probiótico).",
            dose: "1 sachê (5 × 10⁹ UFC) de 12/12h por 5 dias, a partir de 1 ano.",
            atencao: "Não misturar em alimento ou bebida quente. Caixa com 6 sachês: 5 dias = 10 sachês (2 caixas)."
        }
    },
    "tgi_azitro": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)", 
        kw: "azitromicina diarreia disenteria antibiotico oral ambulatorial", nome: "Azitromicina Suspensão (Disenteria)", apres: "200 mg / 5 mL",
        info: "<strong>Conduta:</strong> 10 mg/kg no Dia 1, depois 5 mg/kg por 4 dias.", badge: "Teto: 12,5 mL (D1) / 6,25 mL", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let d1 = Math.min(round05(p/4), 12.5); let d2 = Math.min(round05(p/8), 6.25); /* Teto: 500 mg (12,5 mL) no 1º dia e 250 mg (6,25 mL) nos dias 2 a 5 */ return { v: d1 + " mL", r: `${recHead}1) AZITROMICINA SUSPENSÃO 200 MG/5ML --------- 1 FR\n• DIA 1: DAR ${d1} ML EM DOSE ÚNICA.\n• DIAS 2 A 5: DAR ${d2} ML 1X AO DIA.` }; },
        detalhes: {
            indicacao: "Disenteria (diarreia com sangue) com indicação de antibiótico.",
            dose: "10 mg/kg no 1º dia, depois 5 mg/kg 1x ao dia por mais 4 dias.",
            atencao: "Máximo 500 mg (12,5 mL) no 1º dia e 250 mg (6,25 mL) do 2º ao 5º dia. Cautela em QT longo."
        }
    },
    "tgi_alben": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)", 
        kw: "albendazol verme vermifugo parasitose oral ambulatorial", nome: "Albendazol Suspensão", apres: "400 mg / 10 mL",
        info: "<strong>Conduta:</strong> 10 mL dose única. Repetir em 14 dias.", badgeSt: "static-blue", badge: "10 mL", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => (i !== "" && parseFloat(i) < 2) ? { v: "< 2 anos", r: "ATENÇÃO: a bula do albendazol traz a dose a partir de 2 anos. Abaixo disso, não prescrever." } : ({ v: "10 mL", r: `${recHead}1) ALBENDAZOL 400 MG/10ML ------------------- 2 FR\nTOMAR 10 ML VIA ORAL, DOSE ÚNICA. REPETIR APÓS 14 DIAS.` }),
        detalhes: {
            indicacao: "Verminoses (ascaridíase, ancilostomíase, tricuríase, enterobíase).",
            dose: "10 mL (400 mg) VO em dose única. Repetir em 14 dias.",
            atencao: "Dose para maiores de 2 anos."
        }
    },
    "tgi_meben": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)", 
        kw: "mebendazol verme vermifugo parasitose oral ambulatorial", nome: "Mebendazol Suspensão", apres: "20 mg / mL",
        info: "<strong>Conduta:</strong> 5 mL dose única. Repetir em 14 dias.", badgeSt: "static-blue", badge: "5 mL", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => (i !== "" && parseFloat(i) < 1) ? { v: "< 1 ano", r: "ATENÇÃO: mebendazol contraindicado em menores de 1 ano (bula). Não prescrever." } : ({ v: "5 mL", r: `${recHead}1) MEBENDAZOL 20 MG/ML ------------------- 1 FR\nDAR 5 ML VIA ORAL, DOSE ÚNICA. REPETIR APÓS 14 DIAS.` }),
        detalhes: {
            indicacao: "Verminoses (ascaridíase, ancilostomíase, tricuríase, enterobíase).",
            dose: "5 mL (100 mg) VO em dose única. Repetir em 14 dias.",
            atencao: "Dose para maiores de 2 anos."
        }
    },
    "pyverm": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)", 
        kw: "pyverm pyr-pam pirvinio pamoato embonato oxiuro oxiuriase enterobius enterobiase verme vermifugo parasitose oral ambulatorial", nome: "Pamoato de Pirvínio Suspensão (Pyverm)", apres: "10 mg / mL",
        info: "<strong>Conduta:</strong> 1 mL por kg (10 mg/kg), dose única. Máximo 60 mL (600 mg). Repetir em 2 semanas.", badge: "Teto Máx: 60 mL (600 mg)", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let v = Math.min(Math.round(p), 60), fr = Math.ceil(v * 2 / 40); /* 10 mg/kg = 1 mL/kg, dose única, teto 600 mg (bula); repetir em 2 semanas (pedido do Dr. Jonas, 12/2026); frasco de 40 mL */ return { v: v + " mL", r: `${recHead}1) PAMOATO DE PIRVÍNIO 10 MG/ML (PYVERM) ------ ${fr} FR\nDAR ${v} ML VIA ORAL, EM DOSE ÚNICA. REPETIR A MESMA DOSE APÓS 2 SEMANAS.` }; },
        detalhes: {
            indicacao: "Enterobíase (oxiúro).",
            dose: "10 mg/kg (1 mL/kg) VO em dose única. Repetir a mesma dose após 2 semanas.",
            atencao: "Máximo 600 mg (60 mL). Não recomendado abaixo de 10 kg. Deixa as fezes vermelhas (avisar a família)."
        },
        ficha: {
            apresentacoes: "Suspensão oral 10 mg/mL (embonato de pirvínio), frasco de 40 mL com copo dosador. Comprimido revestido 100 mg (uso adulto).",
            indicacoes: "Enterobíase (oxiuríase).",
            dose: "Crianças: 1 mL/kg (10 mg/kg) em dose única. Repetir cerca de 2 semanas depois (reinfestação).",
            doseMaxima: "600 mg por dose (60 mL da suspensão), qualquer que seja o peso.",
            via: "Oral, em jejum ou após as refeições. Agitar antes de usar. Sem laxante antes ou depois.",
            alertasPediatricos: "Fezes podem ficar vermelhas (sem importância). Contém sacarose, sorbitol e 1,62% de álcool. Orientar higiene para evitar reinfestação; parasitológico após a 2ª dose.",
            contraindicacoes: "Hipersensibilidade ao embonato de pirvínio ou a outro componente. Suspensão: má-absorção de glicose-galactose e deficiência de sacarase-isomaltase.",
            efeitosAdversos: "Ocasionais e leves: náusea, vômito, cólica e diarreia.",
            interacoes: "Laxativos e procinéticos diminuem o tempo no intestino e o efeito. Não ingerir bebida alcoólica.",
            conservacao: "Protegido do calor excessivo e da luz. Sobra do frasco pode ser guardada para a 2ª dose.",
            fonteRevisao: "Bula Pyverm® (embonato de pirvínio), via Consulta Remédios, consultada em 12/2026."
        }
    },
    "tgi_planoc": {
        cat: "cat-diarreia", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Expansão)", 
        kw: "plano c soro fisiologico expansao venosa desidratacao choque hospitalar injetavel", nome: "Fase Rápida de Expansão (Plano C)", apres: "Soro Fisiológico 0,9%",
        info: "<strong>Conduta:</strong> 30 mL/kg rápido + 70 mL/kg.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { 
            let id = i !== "" ? parseFloat(i) : 2;
            let vol1 = p * 30, vol2 = p * 70;
            let t1 = id <= 1 ? "1 hora" : "30 minutos", t2 = id <= 1 ? "5 horas" : "2h 30min";
            /* MS 2023: SF 0,9% ou Ringer lactato. RN e < 5 anos com cardiopatia grave: 10 mL/kg, ajustando pela clínica. */
            return { v: (p * 100).toFixed(1) + " mL", r: `VIA ENDOVENOSA (PLANO C)\n\n ETAPA 1 (30 ML/KG): ${vol1.toFixed(1)} mL de SF 0,9% (ou Ringer lactato) EV em ${t1}.\n ETAPA 2 (70 ML/KG): ${vol2.toFixed(1)} mL de SF 0,9% (ou Ringer lactato) EV em ${t2}.\n Reavaliar após 2 horas: se persistirem sinais de choque, repetir; se não, iniciar manutenção.\n\n RN E < 5 ANOS COM CARDIOPATIA GRAVE: ${(p * 10).toFixed(1)} mL (10 mL/kg), ajustando a velocidade pela clínica.` }; 
        },
        detalhes: {
            indicacao: "Desidratação grave ou choque (Plano C).",
            dose: "Etapa 1: 30 mL/kg. Etapa 2: 70 mL/kg. <1 ano: 1h + 5h | ≥1 ano: 30 min + 2h30.",
            atencao: "Reavaliar o paciente após cada etapa. Iniciar SRO assim que conseguir beber."
        }
    },
    "tgi_manutencao": {
        cat: "cat-diarreia", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Expansão)", 
        kw: "manutencao hidratacao holliday segar soro glicosado potassio sodio hospitalar injetavel", nome: "Manutenção Pediátrica (Holliday-Segar)", apres: "SG 5% + Eletrólitos",
        info: "<strong>Conduta:</strong> Holliday-Segar (70% e 80%) contínua em 24h.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { 
            let total = p <= 10 ? p * 100 : (p <= 20 ? 1000 + (p - 10) * 50 : 1500 + (p - 20) * 20);
            let v70 = (total * 0.7) / 24, v80 = (total * 0.8) / 24;
            return { v: `70%: ${v70.toFixed(1)} mL/h`, r: `VIA ENDOVENOSA (HOLLIDAY-SEGAR)\n\n SG 5% 500mL + NaCl 20% 20mL + KCl 19,1% 5mL.\n • 70%: ${v70.toFixed(1)} mL/h\n • 80%: ${v80.toFixed(1)} mL/h` }; 
        },
        detalhes: {
            indicacao: "Hidratação venosa de manutenção.",
            dose: "Holliday-Segar: 70% ou 80% da necessidade, contínuo em 24h.",
            atencao: "Reavaliar sódio, potássio e glicemia. Ajustar em cardiopatia, nefropatia ou SIADH."
        }
    },
    "vig_4": {
        cat: "cat-diarreia", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Expansão)", 
        kw: "vig 4 neonatologia rn recem nascido glicose soro glicosado venoclise hospitalar injetavel holliday segar", 
        nome: "Venóclise de Manutenção (VIG 4)", apres: "Diluição SG 5% + G 50%",
        info: "<strong>Conduta:</strong> VIG 4 mg/kg/min.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { 
            let total = p <= 10 ? p * 100 : 1000 + (p - 10) * 50;
            let vol = total * 0.7, c = (4 * p * 144) / vol, g50 = c > 5 ? vol * (c - 5) / 45 : 0, sg5 = vol - g50;
            return { v: `${(vol/24).toFixed(1)} mL/h`, r: `VENÓCLISE VIG 4 (Cota 70%):\n- SG 5%: ${Math.round(sg5)} mL\n- Glicose 50%: ${Math.round(g50)} mL\nCorrer a ${(vol/24).toFixed(1)} mL/h.` }; 
        },
        detalhes: {
            indicacao: "Hidratação venosa de manutenção com oferta de glicose (VIG 4).",
            dose: "VIG 4 mg/kg/min, com 70% da necessidade hídrica.",
            atencao: "Controlar a glicemia."
        }
    },
    "vig_5": {
        cat: "cat-diarreia", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Expansão)", 
        kw: "vig 5 neonatologia rn recem nascido glicose soro glicosado venoclise hospitalar injetavel holliday segar", 
        nome: "Venóclise de Manutenção (VIG 5)", apres: "Diluição SG 5% + G 50%",
        info: "<strong>Conduta:</strong> VIG 5 mg/kg/min.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { 
            let total = p <= 10 ? p * 100 : 1000 + (p - 10) * 50;
            let vol = total * 0.7, c = (5 * p * 144) / vol, g50 = c > 5 ? vol * (c - 5) / 45 : 0, sg5 = vol - g50;
            return { v: `${(vol/24).toFixed(1)} mL/h`, r: `VENÓCLISE VIG 5 (Cota 70%):\n- SG 5%: ${Math.round(sg5)} mL\n- Glicose 50%: ${Math.round(g50)} mL\nCorrer a ${(vol/24).toFixed(1)} mL/h.` }; 
        },
        detalhes: {
            indicacao: "Hidratação venosa de manutenção com oferta de glicose (VIG 5).",
            dose: "VIG 5 mg/kg/min, com 70% da necessidade hídrica.",
            atencao: "Controlar a glicemia."
        }
    },
    "nitazoxanida": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "nitazoxanida annita verminose giardia criptosporidio diarreia antiparasitario suspensao", nome: "Nitazoxanida Suspensão (Annita)", apres: "20 mg / mL",
        info: "<strong>Posologia:</strong> 7,5 mg/kg/dose de 12/12h por 3 dias. Máx. 15 mL/dose.", badge: "Máx: 15 mL/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            if (i !== "" && parseFloat(i) < 1) return { v: "Contraind.", r: "ATENÇÃO: Nitazoxanida indicada a partir de 1 ano." };
            if (i !== "" && parseFloat(i) > 12) return { v: "500 mg", r: `${recHead}1) NITAZOXANIDA 500 MG ----------------------- 6 CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, POR 3 DIAS.` };
            let v = Math.min(parseFloat(round05(p * 7.5 / 20)), 15).toFixed(1);
            return { v: v + " mL", r: `${recHead}1) NITAZOXANIDA SUSPENSÃO 20 MG/ML -------- 1 FR\nDAR ${v} ML, VIA ORAL, DE 12/12 HORAS, POR 3 DIAS.` };
        },
        detalhes: {
            indicacao: "Giardíase, criptosporidiose, amebíase e outras parasitoses intestinais.",
            dose: "7,5 mg/kg/dose VO de 12/12h por 3 dias. Acima de 12 anos: 500 mg de 12/12h.",
            atencao: "A partir de 1 ano. Máximo 15 mL por dose."
        }
    },
    "domperidona": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "domperidona motilium procinetico dispepsia emese vomito refluxo suspensao oral", nome: "Domperidona Suspensão (Motilium)", apres: "Suspensão 1 mg / mL",
        info: "<strong>Posologia:</strong> 0,25-0,5 mg/kg/dose de 8/8h. Máx. 1 mg/kg/dia ou 35 mg/dia.", badge: "Máx: 1 mg/kg/dia (35 mg/dia)", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            // Whitebook: dispepsia e êmese 0,25-0,5 mg/kg/dose VO de 8/8h, 15-30 min antes das refeições e ao dormir (se necessário).
            // Dose máxima 1 mg/kg/dia ou 35 mg/dia. Atenção: evitar em menores de 12 anos e/ou 35 kg.
            let maxDia = Math.min(p * 1, 35);
            let min = Math.min(p * 0.25, maxDia / 3).toFixed(1), max = Math.min(p * 0.5, maxDia / 3).toFixed(1); // as 3 tomadas não podem passar do máximo diário
            let alerta = ((i !== "" && parseFloat(i) < 12) || p < 35) ? "ATENÇÃO: Evitar o uso em menores de 12 anos e/ou 35 kg de peso corpóreo.\n\n" : "";
            return { v: `${min}-${max} mL`, r: `${alerta}${recHead}1) DOMPERIDONA SUSPENSÃO 1 MG/ML ---------- 1 FR\nDAR ${min} A ${max} ML, VIA ORAL, DE 8/8 HORAS, 15 A 30 MINUTOS ANTES DAS REFEIÇÕES E AO DORMIR, SE NECESSÁRIO. NÃO ULTRAPASSAR ${maxDia.toFixed(1)} ML POR DIA.` };
        },
        detalhes: {
            indicacao: "Dispepsia e êmese (procinético).",
            dose: "0,25-0,5 mg/kg/dose VO de 8/8h, 15-30 minutos antes das refeições e ao dormir (caso necessário).",
            atencao: "Evitar o uso em menores de 12 anos e/ou 35 kg de peso corpóreo. Dose máxima: 1 mg/kg/dia ou 35 mg/dia."
        },
        ficha: {
            indicacoes: "Dispepsia e êmese (procinético).",
            dose: "Dispepsia e êmese: 0,25-0,5 mg/kg/dose VO de 8/8 horas, 15-30 minutos antes das refeições e ao dormir (caso necessário)",
            doseMaxima: "1 mg/kg/dia ou 35 mg/dia.",
            apresentacoes: "Suspensão 1 mg/mL e 5 mg/mL; comprimido 10 mg.",
            via: "Oral.",
            intervalo: "8/8 horas.",
            alertasPediatricos: "Evitar o uso em menores de 12 anos e/ou 35 kg de peso corpóreo.",
            fonteRevisao: "Whitebook (Afya) - Drogas Pediátricas: Domperidona, atualizado em 15/09/2026."
        }
    },
    "omeprazol": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "omeprazol ibp inibidor de bomba de protons refluxo drge esofagite erosiva ulcera gastrite azia losec mups", nome: "Omeprazol", apres: "Cápsula / comprimido 10, 20 e 40 mg",
        info: "<strong>Posologia (DRGE e esofagite erosiva):</strong> 5-10 kg: 5 mg; 10-20 kg: 10 mg; ≥ 20 kg: 20 mg VO 1x/dia.", badge: "Máx: 20 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            /* Whitebook: dose fixa por faixa de peso, VO de 24/24h (DRGE a partir de 5 kg; esofagite erosiva a partir de 3 kg) */
            let id = parseFloat(i);
            if (!isNaN(id) && id < 28 / 365) return { v: `Neo: ${(p * 1).toFixed(1)}-${(p * 2.5).toFixed(1)} mg/dia`, r: `ORIENTAÇÕES (OMEPRAZOL EM NEONATO)\n\nNeonatos - DRGE: dados limitados, o uso rotineiro NÃO é recomendado.\n• < 32 semanas de idade gestacional: 2,5 mg/kg/dia = ${(p * 2.5).toFixed(1)} mg/dia.\n• ≥ 32 semanas de idade gestacional: 1 mg/kg/dia = ${(p * 1).toFixed(1)} mg/dia.` };
            if (p < 3) return { v: "—", r: "Abaixo de 3 kg não há dose por peso no Whitebook (em neonato, digite a idade para ver a dose em mg/kg)." };
            if (p < 5) return { v: "EE: 2,5 mg/dia", r: `USO ORAL\n\n1) OMEPRAZOL 2,5 MG (FORMULAÇÃO MANIPULADA) ------------ 30 DOSES\nDAR 2,5 MG, VIA ORAL, 1 VEZ AO DIA (DE 24/24 HORAS).\n\n* Dose para ESOFAGITE EROSIVA (3-5 kg). Para DRGE, o Whitebook só traz dose a partir de 5 kg.` };
            let mg = p < 10 ? 5 : p < 20 ? 10 : 20;
            let item = mg === 5
                ? `1) OMEPRAZOL 5 MG (FORMULAÇÃO MANIPULADA) ------------ 30 DOSES\nDAR 5 MG, VIA ORAL, 1 VEZ AO DIA (DE 24/24 HORAS).\n\n* 5 mg é menor que a menor apresentação comercial (10 mg).`
                : `1) OMEPRAZOL ${mg} MG (CÁPSULA OU COMPRIMIDO) ------------ 30 UN\nTOMAR 1 CÁPSULA/COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA (DE 24/24 HORAS).\n\n* Comprimido MUPS: pode ser disperso em copo de água sem gás ou suco de fruta, mexendo até desintegrar.`;
            return { v: `${mg} mg 24/24h`, r: `USO ORAL\n\n${item}\n* Mesma dose para DRGE, esofagite erosiva e manutenção do tratamento da esofagite (Whitebook).` };
        },
        detalhes: {
            indicacao: "DRGE sintomática, esofagite erosiva (tratamento e manutenção), úlcera péptica, erradicação do H. pylori.",
            dose: "Ver 📋 Ficha completa, abaixo.",
            atencao: "Neonatos: dados limitados, uso rotineiro não recomendado. Dose fixa por faixa de peso, 1 vez ao dia."
        },
        ficha: {
            apresentacoes: "Cápsula: 10 mg, 20 mg e 40 mg. Comprimidos revestidos: 10 mg, 20 mg e 40 mg (na formulação MUPS® é permitida a diluição em copo de água sem gás ou suco de fruta, mexendo até o comprimido se desintegrar). Pó para solução injetável: 40 mg + ampola diluente com 10 mL.",
            indicacoes: "Inibidor de bomba de prótons. Doença do refluxo gastroesofágico (DRGE) sintomática, esofagite erosiva (EE) devido à DRGE ácido-mediada, manutenção da cicatrização da EE, úlcera péptica e erradicação de Helicobacter pylori.",
            dose: "Neonatos - DRGE (dados limitados, uso rotineiro não recomendado): < 32 semanas de idade gestacional 2,5 mg/kg/dia; ≥ 32 semanas 1 mg/kg/dia.\nDRGE: 5-10 kg: 5 mg/dose; 10-20 kg: 10 mg/dose; ≥ 20 kg: 20 mg/dose VO de 24/24 horas.\nEsofagite erosiva: 3-5 kg: 2,5 mg/dose; 5-10 kg: 5 mg/dose; 10-20 kg: 10 mg/dose; ≥ 20 kg: 20 mg/dose VO de 24/24 horas.\nEsofagite erosiva (manutenção do tratamento): 5-10 kg: 5 mg/dose; 10-20 kg: 10 mg/dose; ≥ 20 kg: 20 mg/dose VO de 24/24 horas.",
            doseMaxima: "20 mg/dose (faixa ≥ 20 kg).",
            via: "Oral.",
            intervalo: "24/24 horas.",
            alertasPediatricos: "Neonatos: dados limitados, o uso rotineiro não é recomendado. As informações podem não estar totalmente alinhadas com a bula da indústria, e sim com evidências científicas voltadas à prática pediátrica.",
            fonteRevisao: "Whitebook (Afya) - Drogas Pediátricas: Omeprazol, atualizado em 05/02/2026."
        }
    },
    "pantoprazol": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "pantoprazol pantocal pantozol ibp inibidor de bomba de protons refluxo drge esofagite gastrite azia", nome: "Pantoprazol (Pantocal)", apres: "Comprimido 20 mg e 40 mg",
        info: "<strong>Posologia (bula, acima de 5 anos):</strong> 15 a 40 kg: 20 mg; ≥ 40 kg: 40 mg VO 1x/dia, por até 8 semanas.", badge: "Máx: 40 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            /* Bula: crianças acima de 5 anos: >= 15 kg e < 40 kg: 20 mg 1x/dia; >= 40 kg: 40 mg 1x/dia; até 8 semanas. Contraindicado < 5 anos. */
            if (i === "") return { v: "—", r: "Insira a idade acima." };
            let id = parseFloat(String(i).replace(',', '.'));
            if (id < 5) return { v: "Contraind.", r: "ATENÇÃO: Pantoprazol é contraindicado em menores de 5 anos (bula). Usar omeprazol (dose por peso)." };
            if (p < 15) return { v: "Sem dose", r: "ATENÇÃO: A bula do pantoprazol não traz dose para menos de 15 kg. Usar omeprazol (dose por peso)." };
            let mg = p < 40 ? 20 : 40;
            return { v: `${mg} mg 24/24h`, r: `${recHead}1) PANTOPRAZOL ${mg} MG COMPRIMIDO ---------- 30 CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, PELA MANHÃ, POR ATÉ 8 SEMANAS.\nENGOLIR INTEIRO, SEM PARTIR OU MASTIGAR.` };
        },
        detalhes: {
            indicacao: "Esofagite de refluxo e sintomas da DRGE, acima de 5 anos.",
            dose: "Ver 📋 Ficha completa, abaixo.",
            atencao: "Contraindicado em menores de 5 anos; sem dose na bula abaixo de 15 kg (usar omeprazol). Precisa da idade para calcular."
        },
        ficha: {
            apresentacoes: "Comprimido revestido de liberação retardada 20 mg e 40 mg (caixa com 28).",
            indicacoes: "Inibidor de bomba de prótons. Em crianças acima de 5 anos: esofagite de refluxo e sintomas associados à DRGE (20 mg nas formas leves; 40 mg nas moderadas e graves, conforme o peso).",
            dose: "Crianças acima de 5 anos:\n≥ 15 kg e < 40 kg: 20 mg VO 1 vez ao dia, por até 8 semanas.\n≥ 40 kg: 40 mg VO 1 vez ao dia, por até 8 semanas.",
            doseMaxima: "40 mg/dia em crianças.",
            via: "Oral. Engolir o comprimido inteiro, sem partir ou mastigar.",
            intervalo: "24/24 horas, pela manhã.",
            alertasPediatricos: "Contraindicado em menores de 5 anos. A bula não traz dose abaixo de 15 kg.",
            contraindicacoes: "Hipersensibilidade ao pantoprazol ou a benzimidazóis. Menores de 5 anos. Uso junto com atazanavir ou nelfinavir.",
            efeitosAdversos: "Cefaleia, diarreia, náusea, dor abdominal, flatulência. Uso prolongado: hipomagnesemia, deficiência de vitamina B12, fraturas, diarreia por Clostridioides difficile.",
            interacoes: "Reduz a absorção de fármacos dependentes do pH gástrico (cetoconazol, itraconazol, atazanavir). Pode aumentar o nível de metotrexato.",
            ajusteHepatico: "Insuficiência hepática grave: evitar doses altas; monitorar enzimas hepáticas.",
            fonteRevisao: "Bula do Pantocal® (pantoprazol), Momenta Farma: folheto Memento Clínica Médica (06/2026), enviado pelo Dr. Jonas em 11/2026; bula do pantoprazol 20 mg (posologia pediátrica por peso)."
        }
    },
    "lactulose": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "lactulose lactulona constipacao intestino preso laxativo xarope", nome: "Lactulose Xarope (Lactulona)", apres: "667 mg / mL",
        info: "<strong>Posologia:</strong> Constipação: 0,3-0,5 mL/kg/dia de 12/12h.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let min = round05(p * 0.15), max = round05(p * 0.25);
            return { v: `${min}-${max} mL`, r: `${recHead}1) LACTULOSE XAROPE 667 MG/ML -------------- 1 FR\nDAR ${min} A ${max} ML, VIA ORAL, DE 12/12 HORAS. AJUSTAR A DOSE CONFORME O FUNCIONAMENTO DO INTESTINO.` };
        },
        detalhes: {
            indicacao: "Constipação intestinal.",
            dose: "0,3-0,5 mL/kg/dia VO de 12/12h.",
            atencao: "Pode causar gases e cólica no início. Ajustar a dose pelo funcionamento do intestino."
        }
    },
    "oleo_mineral": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "oleo mineral nujol constipacao intestino preso laxativo", nome: "Óleo Mineral", apres: "Frasco",
        info: "<strong>Posologia:</strong> 1-3 mL/kg/dia em 1-2 doses. Máx. 50 mL/dose. Só a partir de 4 anos.", badge: "Máx: 50 mL/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade acima." };
            if (parseFloat(i) < 4) return { v: "Contraind.", r: "ATENÇÃO: Não usar óleo mineral em menores de 4 anos ou com risco de aspiração." };
            let v = Math.min(Math.round(p), 50);
            return { v: v + " mL", r: `${recHead}1) ÓLEO MINERAL ------------------------------- 1 FR\nDAR ${v} ML, VIA ORAL, 1 VEZ AO DIA. NÃO DAR DEITADO NEM PERTO DE DORMIR.` };
        },
        detalhes: {
            indicacao: "Constipação intestinal.",
            dose: "1-3 mL/kg/dia VO em 1 ou 2 doses (app calcula 1 mL/kg).",
            atencao: "Não usar em menores de 4 anos nem com risco de aspiração. Máximo 50 mL por dose."
        }
    },
    "sucra_susp": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "sucralfato sucrafilm refluxo drge esofagite gastrite ulcera protetor de mucosa citoprotetor", nome: "Sucralfato Suspensão (Sucrafilm)", apres: "200 mg / mL (frasco)",
        info: "<strong>Posologia (SBP 2022-2024, DRGE):</strong> lactentes e menores de 6 anos: 2,5 mL (500 mg) 4x ao dia; maiores de 6 anos: 5 mL (1 g) 4x ao dia.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade: a dose do sucralfato (SBP) é por idade (menor ou maior de 6 anos)." };
            let id = parseFloat(String(i).replace(',', '.'));
            /* SBP: menores de 6 anos x maiores de 6 anos; 6 anos completos = dose de maior de 6 */
            if (id < 6) return { v: "2,5 mL", r: `USO ORAL\n\n1) SUCRALFATO SUSPENSÃO 200 MG/ML (SUCRAFILM) ---------- 1 FR\nDAR 2,5 ML VIA ORAL, 4 VEZES AO DIA, 1 HORA ANTES DAS REFEIÇÕES E AO DEITAR (ESTÔMAGO VAZIO). AGITAR ANTES DE USAR.` };
            return { v: "5 mL", r: `USO ORAL\n\n1) SUCRALFATO SUSPENSÃO 200 MG/ML (SUCRAFILM) ---------- 1 FR\nDAR 5 ML VIA ORAL, 4 VEZES AO DIA, 1 HORA ANTES DAS REFEIÇÕES E AO DEITAR (ESTÔMAGO VAZIO). AGITAR ANTES DE USAR.` };
        },
        detalhes: {
            indicacao: "Protetor de mucosa (citoprotetor): DRGE (refluxos ácidos e não ácidos), esofagite, gastrite e úlcera.",
            dose: "lactentes e menores de 6 anos: 2,5 mL (500 mg) 4x ao dia; maiores de 6 anos: 5 mL (1 g) 4x ao dia.",
            atencao: "Tomar com o estômago vazio: 1 h antes das refeições e ao deitar. Separar 2 h de outros remédios (diminui a absorção deles). Pode causar constipação. Duração: a critério do médico (SBP e bula não fixam na esofagite)."
        },
        ficha: {
            apresentacoes: "Suspensão oral 200 mg/mL: frascos de 50 e 200 mL com seringa dosadora; flaconetes de 2 g/10 mL. Comprimido mastigável 1 g.",
            dose: "Pediatria (bula): esofagite: menores de 6 anos 500 mg (2,5 mL) 4x/dia; maiores de 6 anos 1 g (5 mL) 4x/dia. Úlcera duodenal: 1 g (5 mL) 4x/dia em todas as idades; manutenção na úlcera duodenal crônica (1 a 10 anos): 1 g 1x à noite. Bula: úlcera cicatriza em 4 a 8 semanas; a bula não fixa a duração na esofagite.",
            alertasPediatricos: "Agitar antes de usar. Contém sorbitol e sacarina.",
            indicacoes: "Bula: úlcera duodenal, úlcera gástrica, gastrite de estresse, gastrite crônica, azia e acidez (citoprotetor). Na pediatria (bula): esofagite e úlcera duodenal.",
            via: "Oral, com o estômago vazio (1 h antes das refeições e ao deitar).",
            contraindicacoes: "Hipersensibilidade ao sucralfato ou a outro componente da fórmula.",
            efeitosAdversos: "Constipação, boca seca, dor de estômago, gases e náuseas. Raro: reação alérgica grave.",
            interacoes: "Diminui a absorção de outros remédios: tomá-los 2 h antes ou depois (quinolonas, tetraciclinas, cimetidina, ranitidina, digoxina, cetoconazol, penicilamina, fenitoína, quinidina, levotiroxina). Pode reduzir o efeito da varfarina. Antiácidos: 30 min antes ou depois; os que contêm alumínio aumentam o alumínio no organismo.",
            ajusteRenal: "Sem ajuste de dose (quase não é absorvido), mas cautela na insuficiência renal crônica e na diálise: risco de acúmulo de alumínio (osteodistrofia, osteomalácia, encefalopatia).",
            ajusteHepatico: "Sem ajuste de dose.",
            conservacao: "Temperatura ambiente (15 °C a 30 °C), protegido da luz e da umidade.",
            fonteRevisao: "Bula Sucrafilm® (sucralfato), Unither, via Consulta Remédios, consultada em 12/2026. Dose pediátrica da esofagite igual à da SBP (DRGE 2022-2024)."
        }
    },
    "sucra_flaconete": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "sucralfato sucrafilm refluxo drge esofagite gastrite ulcera protetor de mucosa citoprotetor", nome: "Sucralfato Flaconete (Sucrafilm)", apres: "2 g / 10 mL (flaconete)",
        info: "<strong>Posologia (SBP 2022-2024, DRGE):</strong> lactentes e menores de 6 anos: 2,5 mL (500 mg) 4x ao dia; maiores de 6 anos: 5 mL (1 g) 4x ao dia (flaconete de 2 g = 10 mL).", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade: a dose do sucralfato (SBP) é por idade (menor ou maior de 6 anos)." };
            let id = parseFloat(String(i).replace(',', '.'));
            /* SBP: menores de 6 anos x maiores de 6 anos; 6 anos completos = dose de maior de 6 */
            if (id < 6) return { v: "2,5 mL", r: `USO ORAL\n\n1) SUCRALFATO 2 G/10 ML FLACONETE (SUCRAFILM) ---------- 1 CX\nDAR 2,5 ML (1/4 DO FLACONETE) VIA ORAL, 4 VEZES AO DIA, 1 HORA ANTES DAS REFEIÇÕES E AO DEITAR (ESTÔMAGO VAZIO). AGITAR ANTES DE USAR.` };
            return { v: "5 mL", r: `USO ORAL\n\n1) SUCRALFATO 2 G/10 ML FLACONETE (SUCRAFILM) ---------- 1 CX\nDAR 5 ML (MEIO FLACONETE) VIA ORAL, 4 VEZES AO DIA, 1 HORA ANTES DAS REFEIÇÕES E AO DEITAR (ESTÔMAGO VAZIO). AGITAR ANTES DE USAR.` };
        },
        detalhes: {
            indicacao: "Protetor de mucosa (citoprotetor): DRGE (refluxos ácidos e não ácidos), esofagite, gastrite e úlcera.",
            dose: "lactentes e menores de 6 anos: 2,5 mL (500 mg) 4x ao dia; maiores de 6 anos: 5 mL (1 g) 4x ao dia (flaconete de 2 g = 10 mL).",
            atencao: "Tomar com o estômago vazio: 1 h antes das refeições e ao deitar. Separar 2 h de outros remédios (diminui a absorção deles). Pode causar constipação. Duração: a critério do médico (SBP e bula não fixam na esofagite). Com o flaconete sobra parte de cada um: para doses fracionadas, a suspensão em frasco é mais prática."
        },
        ficha: {
            apresentacoes: "Flaconete 2 g/10 mL (caixa com 20). Também suspensão 200 mg/mL em frasco e comprimido mastigável 1 g.",
            dose: "Pediatria (bula): esofagite: menores de 6 anos 500 mg (2,5 mL) 4x/dia; maiores de 6 anos 1 g (5 mL) 4x/dia. Úlcera duodenal: 1 g (5 mL) 4x/dia em todas as idades; manutenção na úlcera duodenal crônica (1 a 10 anos): 1 g 1x à noite. Bula: úlcera cicatriza em 4 a 8 semanas; a bula não fixa a duração na esofagite.",
            alertasPediatricos: "Agitar antes de usar. Contém sorbitol e sacarina.",
            indicacoes: "Bula: úlcera duodenal, úlcera gástrica, gastrite de estresse, gastrite crônica, azia e acidez (citoprotetor). Na pediatria (bula): esofagite e úlcera duodenal.",
            via: "Oral, com o estômago vazio (1 h antes das refeições e ao deitar).",
            contraindicacoes: "Hipersensibilidade ao sucralfato ou a outro componente da fórmula.",
            efeitosAdversos: "Constipação, boca seca, dor de estômago, gases e náuseas. Raro: reação alérgica grave.",
            interacoes: "Diminui a absorção de outros remédios: tomá-los 2 h antes ou depois (quinolonas, tetraciclinas, cimetidina, ranitidina, digoxina, cetoconazol, penicilamina, fenitoína, quinidina, levotiroxina). Pode reduzir o efeito da varfarina. Antiácidos: 30 min antes ou depois; os que contêm alumínio aumentam o alumínio no organismo.",
            ajusteRenal: "Sem ajuste de dose (quase não é absorvido), mas cautela na insuficiência renal crônica e na diálise: risco de acúmulo de alumínio (osteodistrofia, osteomalácia, encefalopatia).",
            ajusteHepatico: "Sem ajuste de dose.",
            conservacao: "Temperatura ambiente (15 °C a 30 °C), protegido da luz e da umidade.",
            fonteRevisao: "Bula Sucrafilm® (sucralfato), Unither, via Consulta Remédios, consultada em 12/2026. Dose pediátrica da esofagite igual à da SBP (DRGE 2022-2024)."
        }
    },
    "sucra_cp": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "sucralfato sucrafilm refluxo drge esofagite gastrite ulcera protetor de mucosa citoprotetor", nome: "Sucralfato Comprimido (Sucrafilm)", apres: "1 g (mastigável)",
        info: "<strong>Posologia (SBP 2022-2024, DRGE):</strong> maiores de 6 anos: 1 g (1 comprimido) 4x ao dia.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade: a dose do sucralfato (SBP) é por idade (menor ou maior de 6 anos)." };
            let id = parseFloat(String(i).replace(',', '.'));
            /* SBP: menores de 6 anos x maiores de 6 anos; 6 anos completos = dose de maior de 6 */
            if (id < 6) return { v: "< 6 anos", r: "ATENÇÃO: o comprimido de 1 g é para maiores de 6 anos (SBP). Abaixo de 6 anos, usar a suspensão 200 mg/mL (2,5 mL 4x ao dia)." };
            return { v: "1 cp", r: `USO ORAL\n\n1) SUCRALFATO 1 G COMPRIMIDO MASTIGÁVEL (SUCRAFILM) ---------- 1 CX\nMASTIGAR 1 COMPRIMIDO, 4 VEZES AO DIA, 1 HORA ANTES DAS REFEIÇÕES E AO DEITAR (ESTÔMAGO VAZIO).` };
        },
        detalhes: {
            indicacao: "Protetor de mucosa (citoprotetor): DRGE (refluxos ácidos e não ácidos), esofagite, gastrite e úlcera.",
            dose: "maiores de 6 anos: 1 g (1 comprimido) 4x ao dia.",
            atencao: "Tomar com o estômago vazio: 1 h antes das refeições e ao deitar. Separar 2 h de outros remédios (diminui a absorção deles). Pode causar constipação. Duração: a critério do médico (SBP e bula não fixam na esofagite)."
        },
        ficha: {
            apresentacoes: "Comprimido mastigável 1 g (caixas com 4 ou 30). Também suspensão 200 mg/mL.",
            dose: "Pediatria (bula): esofagite: menores de 6 anos 500 mg (2,5 mL) 4x/dia; maiores de 6 anos 1 g (5 mL) 4x/dia. Úlcera duodenal: 1 g (5 mL) 4x/dia em todas as idades; manutenção na úlcera duodenal crônica (1 a 10 anos): 1 g 1x à noite. Bula: úlcera cicatriza em 4 a 8 semanas; a bula não fixa a duração na esofagite.",
            alertasPediatricos: "Contém lactose, sorbitol e aspartamo (fenilalanina): evitar na fenilcetonúria e na má-absorção de glicose-galactose.",
            indicacoes: "Bula: úlcera duodenal, úlcera gástrica, gastrite de estresse, gastrite crônica, azia e acidez (citoprotetor). Na pediatria (bula): esofagite e úlcera duodenal.",
            via: "Oral, com o estômago vazio (1 h antes das refeições e ao deitar).",
            contraindicacoes: "Hipersensibilidade ao sucralfato ou a outro componente da fórmula.",
            efeitosAdversos: "Constipação, boca seca, dor de estômago, gases e náuseas. Raro: reação alérgica grave.",
            interacoes: "Diminui a absorção de outros remédios: tomá-los 2 h antes ou depois (quinolonas, tetraciclinas, cimetidina, ranitidina, digoxina, cetoconazol, penicilamina, fenitoína, quinidina, levotiroxina). Pode reduzir o efeito da varfarina. Antiácidos: 30 min antes ou depois; os que contêm alumínio aumentam o alumínio no organismo.",
            ajusteRenal: "Sem ajuste de dose (quase não é absorvido), mas cautela na insuficiência renal crônica e na diálise: risco de acúmulo de alumínio (osteodistrofia, osteomalácia, encefalopatia).",
            ajusteHepatico: "Sem ajuste de dose.",
            conservacao: "Temperatura ambiente (15 °C a 30 °C), protegido da luz e da umidade.",
            fonteRevisao: "Bula Sucrafilm® (sucralfato), Unither, via Consulta Remédios, consultada em 12/2026. Dose pediátrica da esofagite igual à da SBP (DRGE 2022-2024)."
        }
    },
    "solucao_mucosite": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "solucao mucosite boca xilocaina nistatina eritromicina hidroxido aluminio bochecho", nome: "Solução para Mucosite (Bochecho)", apres: "Fórmula manipulada",
        info: "<strong>Conduta:</strong> Bochechar e cuspir de 8/8h.", badgeSt: "static-blue", badge: "Bochecho", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "Bochecho", r: `USO ORAL (BOCHECHO)\n\n1) SOLUÇÃO PARA MUCOSITE:\n   XILOCAÍNA 5 ML + NISTATINA 5 ML + ERITROMICINA 5 ML + HIDRÓXIDO DE ALUMÍNIO 5 ML\nBOCHECHAR E CUSPIR, DE 8/8 HORAS. NÃO ENGOLIR.` }),
        detalhes: {
            indicacao: "Mucosite oral.",
            dose: "Bochechar e cuspir de 8/8h.",
            atencao: "Não engolir (contém xilocaína)."
        }
    },
    "kcl_ev": {
        cat: "cat-diarreia", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Expansão)",
        kw: "potassio kcl hipocalemia hipopotassemia correcao reposicao endovenosa hidroeletrolitico diluicao padrao periferica central", nome: "KCl 19,1% EV (Hipocalemia Grave, K < 2,5)", apres: "KCl 19,1% = 2,56 mEq/mL",
        info: "<strong>Conduta:</strong> 0,5 a 1 mEq/kg por dose (máx 40 mEq), EV em 2h, em diluição padrão: periférica 3,8 mEq/100 mL ou central 14,5 mEq/100 mL.", badge: "Máx: 40 mEq por infusão", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* Diluições padrão (iguais para qualquer peso): o peso muda só o volume e a velocidade */
            let mEqAmp = 2.562;
            let dil = (sf, kcl) => { let meq = kcl * mEqAmp, vol = sf + kcl; return { sf, kcl, vol, porMl: meq / vol }; };
            let per = dil(500, 7.5), cen = dil(100, 6);
            let dose = d => Math.min(p * d, 40);
            let vol = (dl, d) => dose(d) / dl.porMl;
            let linha = (dl, d) => { let v = vol(dl, d), n = Math.ceil(v / dl.vol); return `• ${String(d).replace('.', ',')} mEq/kg = ${dose(d).toFixed(1)} mEq${p * d > 40 ? ' (teto de 40 mEq)' : ''}: ${v.toFixed(0)} mL (${n} frasco${n > 1 ? 's' : ''}), correr a ${(v / 2).toFixed(0)} mL/h em 2 horas.`; };
            let conc = dl => `${(dl.porMl * 100).toFixed(1)} mEq/100 mL (${(dl.porMl * 1000).toFixed(0)} mEq/L = ${dl.porMl.toFixed(3)} mEq/mL)`;
            return { v: `Perif.: ${(vol(per, 0.5) / 2).toFixed(0)}–${(vol(per, 1) / 2).toFixed(0)} mL/h\nCentral: ${(vol(cen, 0.5) / 2).toFixed(0)}–${(vol(cen, 1) / 2).toFixed(0)} mL/h`, r: `VIA ENDOVENOSA (HIPOCALEMIA GRAVE - REPOSIÇÃO DE POTÁSSIO)\n\nDOSE: 0,5 a 1 mEq/kg por dose = ${dose(0.5).toFixed(1)} a ${dose(1).toFixed(1)} mEq (máximo 40 mEq por infusão), EV em 2 horas.\n\n1) DILUIÇÃO PADRÃO - VEIA PERIFÉRICA\nSF 0,9% ${per.sf} mL + KCl 19,1% 7,5 mL\nConcentração final: ${conc(per)}. Máximo periférico: 40 mEq/L.\n${linha(per, 0.5)}\n${linha(per, 1)}\n\n2) DILUIÇÃO PADRÃO - VEIA CENTRAL\nSF 0,9% ${cen.sf} mL + KCl 19,1% ${cen.kcl} mL\nConcentração final: ${conc(cen)}. Máximo central: 15 mEq/100 mL.\n${linha(cen, 0.5)}\n${linha(cen, 1)}\n\nOBSERVAÇÕES:\n* KCl 19,1% = 2,56 mEq/mL. Nunca fazer KCl em bolus ou sem diluir. Sempre em BIC.\n* Em 2 horas a velocidade fica ≤ 0,5 mEq/kg/h. Se correr mais rápido (1 a 2 horas, DynaMed), acima de 0,5 mEq/kg/h: ECG contínuo.\n* Dosar o K 1 a 2 horas após o fim da infusão e repetir a dose, se necessário, conforme o exame.\n* O volume da diluição periférica é alto: descontar da hidratação do dia; com dose maior ou restrição hídrica, preferir a via central ou a via oral. O limite periférico não se aplica em situação de risco de vida (DynaMed).` };
        },
        detalhes: {
            indicacao: "Hipocalemia grave (K < 2,5) ou com arritmia; ou quando não é possível a via oral.",
            dose: "0,5 a 1 mEq/kg por dose (máx 40 mEq), EV em 2 horas. Periférica: SF 0,9% 500 mL + KCl 19,1% 7,5 mL (3,8 mEq/100 mL). Central: SF 0,9% 100 mL + KCl 19,1% 6 mL (14,5 mEq/100 mL).",
            atencao: "Sempre em BIC. ECG contínuo se > 0,5 mEq/kg/h. Dosar o K 1 a 2h após o fim. Periférica: máximo 40 mEq/L. Nunca em bolus."
        },
        ficha: {
            apresentacoes: "KCl 19,1%: 2,56 mEq/mL (ampola).",
            indicacoes: "Hipocalemia grave (K < 2,5 mEq/L) ou com arritmia; hipocalemia quando a reposição por via oral não é possível. O cloreto de potássio é o sal mais usado: maior retenção e aumento mais rápido do K sérico do que outros sais.",
            dose: "Hipocalemia grave: 0,5 a 1 mEq/kg por dose EV (StatPearls). Pode ser necessária dose mais elevada (DynaMed).\nHipocalemia leve a moderada (2,5 a 3,4 mEq/L) sem via oral possível: 1 mEq/kg em 1 a 2 horas (DynaMed).",
            doseMaxima: "40 mEq por infusão (StatPearls).",
            via: "Endovenosa, sempre diluído e em bomba de infusão. Nunca em bolus.",
            intervalo: "Dose por infusão; dosar o K 1 a 2 horas após o término e repetir, se necessário, conforme o exame (StatPearls).",
            diluicao: "SF 0,9%. Padrão do app — periférica: SF 0,9% 500 mL + KCl 19,1% 7,5 mL = 38 mEq/L (máximo periférico 40 mEq/L, DynaMed); central: SF 0,9% 100 mL + KCl 19,1% 6 mL = 145 mEq/L (máximo 15 mEq/100 mL).",
            infusao: "Em 1 a 2 horas (DynaMed); o app usa 2 horas (até 0,5 mEq/kg/h). Velocidade acima de 0,5 mEq/kg/h: monitorização contínua do ECG (StatPearls).",
            alertasPediatricos: "Concentração periférica acima de 40 mEq/L causa dor e flebite: concentrações maiores exigem acesso central, exceto em situação de risco de vida (DynaMed). O volume da diluição periférica é alto: descontar da hidratação do dia. ECG obrigatório (ondas U, T achatada, depressão de ST, QT longo). Avaliar hipomagnesemia associada (HCFMRP).",
            efeitosAdversos: "Dor e flebite na infusão periférica (DynaMed).",
            fonteRevisao: "StatPearls/NCBI - Potassium Chloride (pacientes pediátricos); DynaMed - Hipocalemia em crianças: terapia de reposição de potássio por via intravenosa; Revista QualidadeHC (HCFMRP-USP) - Hipocalemia (2017). Consultados em 10/2026."
        }
    },
    "kcl_xarope": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "potassio kcl xarope hipocalemia leve moderada reposicao oral", nome: "KCl 6% Xarope (Hipocalemia Leve/Moderada)", apres: "6% = 0,8 mEq/mL",
        info: "<strong>Posologia:</strong> 2 a 5 mEq/kg/dia de 6/6h.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let min = Math.min(p * 2 / 4, 40) / 0.8, max = Math.min(p * 5 / 4, 40) / 0.8; min = min.toFixed(1); max = max.toFixed(1);
            return { v: `${min}-${max} mL`, r: `${recHead}1) CLORETO DE POTÁSSIO XAROPE 6% ------------ 1 FR\nDAR ${min} A ${max} ML, VIA ORAL, DE 6/6 HORAS (2 A 5 MEQ/KG/DIA; MÁXIMO 40 MEQ = 50 ML POR DOSE).` };
        },
        detalhes: {
            indicacao: "Hipocalemia leve a moderada.",
            dose: "2 a 5 mEq/kg/dia VO de 6/6h (1 mL = 0,8 mEq).",
            atencao: "Dar após as refeições para reduzir a irritação gástrica. Máximo 40 mEq (50 mL) por dose."
        },
        ficha: {
            apresentacoes: "Xarope de cloreto de potássio 6%: 0,8 mEq/mL (15 mL = 12 mEq).",
            indicacoes: "Hipocalemia leve a moderada, quando a via oral é possível e não há alteração no ECG.",
            dose: "Hipocalemia leve a moderada: 1 a 2 mEq/kg/dia em doses divididas; faixa típica de 1 a 5 mEq/kg/dia, ajustando pela resposta clínica (StatPearls). Esquema do app: 2 a 5 mEq/kg/dia de 6/6 horas.",
            doseMaxima: "2 mEq/kg por dose, no máximo 40 mEq por dose (StatPearls).",
            via: "Oral.",
            intervalo: "Doses divididas (app: 6/6 horas).",
            alertasPediatricos: "Dosar o K pelo menos 2 horas após a dose e repetir conforme os exames (StatPearls). Dar após as refeições para reduzir a irritação gástrica. Após normalizar o K sérico, podem ser necessários vários dias de reposição para recompor o estoque corporal (HCFMRP).",
            fonteRevisao: "StatPearls/NCBI - Potassium Chloride (pacientes pediátricos); DynaMed - Hipocalemia em crianças: terapia de reposição de potássio por via intravenosa; Revista QualidadeHC (HCFMRP-USP) - Hipocalemia (2017). Consultados em 10/2026."
        }
    },
    "nacl3_hiponatremia": {
        cat: "cat-diarreia", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Expansão)",
        kw: "sodio nacl 3% hiponatremia correcao reposicao endovenosa hidroeletrolitico", nome: "NaCl 3% EV (Hiponatremia Grave, Na < 120)", apres: "NaCl 20% 15 mL + SG 5% 85 mL",
        info: "<strong>Conduta:</strong> (Na desejado − Na atual) x 0,6 x Peso, em 4 a 6h. Calculado para subir 8 mEq/L.", badge: "Máx: 12 mEq/L por dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let meq = 8 * 0.6 * p, vol = meq / 0.5, nacl20 = vol * 0.15, sg = vol * 0.85;
            return { v: `${vol.toFixed(0)} mL NaCl 3%`, r: `VIA ENDOVENOSA (HIPONATREMIA GRAVE - FASE DE ATAQUE)\n\nCálculo para subir 8 mEq/L: 8 x 0,6 x ${p} kg = ${meq.toFixed(1)} mEq de Na.\n\nNaCl 20% ..... ${nacl20.toFixed(1)} mL\nSG 5% ..... ${sg.toFixed(1)} mL\n(${vol.toFixed(0)} mL de NaCl 3%)\nFazer EV em 4 horas, em BIC a ${(vol / 4).toFixed(0)} mL/h.\n\n* Não subir mais que 12 mEq/L por dia (ideal 6 a 8).\n* Velocidade máxima: aguda 10 mL/kg/h (${(p * 10).toFixed(0)} mL/h); crônica 5 mL/kg/h (${(p * 5).toFixed(0)} mL/h).` };
        },
        detalhes: {
            indicacao: "Hiponatremia grave (Na < 120) ou sintomática.",
            dose: "(Na desejado − Na atual) x 0,6 x Peso, em 4 a 6 horas. O app calcula para subir 8 mEq/L.",
            atencao: "Não subir mais que 12 mEq/L por dia (ideal 6 a 8): risco de mielinólise. Ajustar o cálculo ao Na real do paciente."
        }
    },
    // ---------- Diarreia aguda: Guia Prático SBP nº 74 (2023) / Manejo do paciente com diarreia (MS, 2023) ----------
    "tgi_planob": {
        cat: "cat-diarreia", sub: "🏥 Uso Hospitalar (Reidratação na Unidade)",
        kw: "plano b sro sais de reidratacao oral desidratacao unidade de saude terapia de reidratacao oral tro gastroclise",
        nome: "SRO na Unidade (Plano B)", apres: "Sais de reidratação oral",
        info: "<strong>Conduta (MS):</strong> 50 a 100 mL/kg de SRO em 4 a 6 horas, na unidade, até desaparecerem os sinais de desidratação.", badge: "50-100 mL/kg", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* MS 2023 / SBP: Plano B = 50 a 100 mL/kg de SRO em 4 a 6 horas. */
            let a = p * 50, b = p * 100;
            return { v: `${a.toFixed(0)}–${b.toFixed(0)} mL`, r: `USO ORAL (PLANO B - NA UNIDADE DE SAÚDE)\n\n SAIS DE REIDRATAÇÃO ORAL: ${a.toFixed(0)} a ${b.toFixed(0)} mL (50 a 100 mL/kg) em 4 a 6 horas.\n Oferecer em pequenos volumes, aumentando a oferta aos poucos, conforme a sede, até desaparecerem os sinais de desidratação.\n Reavaliar continuamente. Se não melhorar, considerar gastróclise. Sem melhora em 6 horas (na prática, 3 a 4 h): encaminhar para internação.` };
        },
        detalhes: {
            indicacao: "Desidratação sem gravidade (Plano B), com capacidade de ingerir líquidos.",
            dose: "50 a 100 mL/kg de SRO em 4 a 6 horas, na unidade de saúde (MS/SBP).",
            atencao: "Terminou o Plano B (sem sinais de desidratação): passar para o Plano A. Vômitos persistentes: 1 dose de ondansetrona. Evoluiu para grave: Plano C."
        }
    },
    "tgi_manut_planoc": {
        cat: "cat-diarreia", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Expansão)",
        kw: "plano c manutencao reposicao soro glicosado fisiologico 4:1 1:1 kcl desidratacao grave diarreia hospitalar",
        nome: "Manutenção + Reposição (Plano C)", apres: "SG 5% + SF 0,9% + KCl 10%",
        info: "<strong>Conduta (MS):</strong> manutenção SG 5% + SF 0,9% 4:1 (Holliday) + reposição SG 5% + SF 0,9% 1:1 (50 mL/kg/dia) + KCl 10% 2 mL/100 mL da manutenção, em 24 h.", badge: "24 h", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* MS 2023 (Plano C, fase de manutenção/reposição): manutenção SG5%:SF0,9% 4:1 pelo Holliday (máx. 2.000 mL); reposição SG5%:SF0,9% 1:1, iniciar 50 mL/kg/dia; KCl 10% 2 mL para cada 100 mL da manutenção. */
            let man = Math.min(p <= 10 ? p * 100 : (p <= 20 ? 1000 + (p - 10) * 50 : 1500 + (p - 20) * 20), 2000);
            let rep = p * 50, kcl = man / 100 * 2;
            let sgM = man * 0.8, sfM = man * 0.2, sgR = rep / 2, sfR = rep / 2;
            let vel = (man + kcl + rep) / 24;
            return { v: `${vel.toFixed(1)} mL/h`, r: `VIA ENDOVENOSA (PLANO C - MANUTENÇÃO E REPOSIÇÃO EM 24 HORAS)\n\n MANUTENÇÃO (4:1): SG 5% ${sgM.toFixed(0)} mL + SF 0,9% ${sfM.toFixed(0)} mL + KCl 10% ${kcl.toFixed(1)} mL.\n REPOSIÇÃO (1:1): SG 5% ${sgR.toFixed(0)} mL + SF 0,9% ${sfR.toFixed(0)} mL (50 mL/kg/dia; reavaliar conforme as perdas).\n Total: ${(man + kcl + rep).toFixed(0)} mL em 24 h = ${vel.toFixed(1)} mL/h.` };
        },
        detalhes: {
            indicacao: "Plano C: após corrigida a desidratação grave (fase de manutenção e reposição).",
            dose: "Manutenção (Holliday, máx. 2.000 mL) em SG 5% + SF 0,9% 4:1 + reposição 50 mL/kg/dia em SG 5% + SF 0,9% 1:1 + KCl 10% 2 mL/100 mL da manutenção, em 24 h (MS).",
            atencao: "Iniciar SRO assim que aceitar (em geral 2–3 h após o início da EV). Suspender a EV quando hidratado, tolerando SRO e sem vômitos."
        }
    },
    "cef_disenteria": {
        cat: "cat-diarreia", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Expansão)",
        kw: "ceftriaxona disenteria diarreia com sangue shigella colera antibiotico im ev injetavel",
        nome: "Ceftriaxona IM / EV (Disenteria)", apres: "FA 1 g",
        info: "<strong>Conduta (MS):</strong> 50 a 100 mg/kg IM 1x ao dia por 3 a 5 dias. < 3 meses, imunodeficiência ou casos graves: EV. <em>App: dose média de 75 mg/kg.</em>", badge: "Teto: 2 g/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            /* MS 2023: 50-100 mg/kg/dia, 1x/dia, 3 a 5 dias. IM; EV se < 3 meses, imunodeficiência ou grave. Teto do app: 2 g/dia. IM: 1 g + 3,5 mL de lidocaína 1% (285,7 mg/mL). EV: 1 g em 10 mL de AD (100 mg/mL). */
            let opc = (k) => { let mg = Math.min(p * k, 2000); return { mg, im: mg / 285.7, ev: mg / 100, fa: mg > 1000 ? 2 : 1 }; };
            /* Dose média da faixa: 75 mg/kg. */
            let a = opc(75);
            let ev = i !== "" && parseFloat(i) < 0.25;
            let lin = (o, k) => ev
                ? `${k} MG/KG: reconstituir ${o.fa} FA de 1 g em 10 mL de AD cada; aspirar ${o.ev.toFixed(1)} mL (${o.mg.toFixed(0)} mg), diluir em SF 0,9% e infundir EV em 30 min, 1 vez ao dia.`
                : `${k} MG/KG: reconstituir ${o.fa} FA de 1 g com 3,5 mL de lidocaína 1% cada; aspirar ${o.im.toFixed(1)} mL (${o.mg.toFixed(0)} mg) e aplicar IM profunda, 1 vez ao dia.`;
            return { v: ev ? `EV: ${a.ev.toFixed(1)} mL` : `IM: ${a.im.toFixed(1)} mL`, r: `${ev ? "VIA ENDOVENOSA" : "VIA INTRAMUSCULAR"} (DISENTERIA - 3 A 5 DIAS)\n\n ${lin(a, 75)}${ev ? "\n (Menor de 3 meses: via EV.)" : "\n Se < 3 meses, imunodeficiência ou caso grave: fazer EV."}` };
        },
        detalhes: {
            indicacao: "Diarreia com sangue (disenteria) com comprometimento do estado geral, ou cólera grave.",
            dose: "50 a 100 mg/kg 1x ao dia por 3 a 5 dias, IM. EV se < 3 meses, imunodeficiência ou caso grave (MS 2023).",
            atencao: "Máximo 2 g/dia (teto do app). Não usar antibiótico na diarreia aquosa sem sangue (exceto cólera grave)."
        }
    },
    "cipro_disenteria": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "ciprofloxacino disenteria diarreia com sangue shigella colera antibiotico oral adolescente",
        nome: "Ciprofloxacino (Disenteria > 10 anos)", apres: "Comprimido 500 mg",
        info: "<strong>Conduta (MS):</strong> > 10 anos ou > 30 kg: 500 mg VO de 12/12h por 3 dias.", badge: "> 10 anos / > 30 kg", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            /* MS 2023: > 10 anos / > 30 kg: 1 comprimido de 500 mg de 12/12h, VO, por 3 dias. Até 10 anos / 30 kg: azitromicina ou ceftriaxona. */
            let maior = (i !== "" && parseFloat(i) > 10) || p > 30;
            if (!maior) return { v: "≤ 10 anos", r: "ATENÇÃO: até 10 anos e 30 kg, o MS indica azitromicina (ou ceftriaxona) na disenteria." };
            return { v: "500 mg 12/12h", r: `${recHead}1) CIPROFLOXACINO 500 MG ---------------------- 6 COMPRIMIDOS\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, POR 3 DIAS.` };
        },
        detalhes: {
            indicacao: "Diarreia com sangue (disenteria) com comprometimento do estado geral, ou cólera grave, em > 10 anos ou > 30 kg.",
            dose: "500 mg VO de 12/12h por 3 dias (MS 2023).",
            atencao: "Até 10 anos / 30 kg: azitromicina. Cautela em QT longo."
        }
    },
    "metro_parasitas": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "metronidazol amebiase entamoeba giardia giardiase diarreia antiparasitario oral",
        nome: "Metronidazol (Amebíase / Giardíase)", apres: "Suspensão 40 mg/mL",
        info: "<strong>Conduta (MS):</strong> amebíase 50 mg/kg/dia de 8/8h por 10 dias | giardíase 15 mg/kg/dia de 8/8h por 5 dias.", badge: "Ver teto", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* MS 2023: amebíase 50 mg/kg/dia em 3 doses por 10 dias; giardíase 15 mg/kg/dia em 3 doses por 5 dias. Tetos por dose (750 mg e 250 mg) da literatura/bula: conferir. Suspensão 40 mg/mL. */
            let ame = Math.min(p * 50 / 3, 750), gia = Math.min(p * 5, 250);
            let vA = Math.min(parseFloat(round05(ame / 40)), 18.5).toFixed(1), vG = Math.min(parseFloat(round05(gia / 40)), 6).toFixed(1);
            return { v: `Ameb: ${vA} | Giard: ${vG} mL`, r: `${recHead}1) METRONIDAZOL SUSPENSÃO 40 MG/ML -------- 1 FR\n• AMEBÍASE: DAR ${vA} ML, VIA ORAL, DE 8/8 HORAS, POR 10 DIAS.\n• GIARDÍASE: DAR ${vG} ML, VIA ORAL, DE 8/8 HORAS, POR 5 DIAS.\n(USAR SÓ A LINHA DO DIAGNÓSTICO.)` };
        },
        detalhes: {
            indicacao: "Amebíase (falha do tratamento da Shigella ou trofozoítos de E. histolytica com hemácias) e giardíase (diarreia ≥ 14 dias com cistos/trofozoítos).",
            dose: "Amebíase: 50 mg/kg/dia de 8/8h por 10 dias. Giardíase: 15 mg/kg/dia de 8/8h por 5 dias (MS 2023).",
            atencao: "Tetos por dose usados no app (literatura/bula, conferir): amebíase 750 mg, giardíase 250 mg. Efeito antabuse e gosto metálico."
        }
    },
    "vit_a_diarreia": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "vitamina a megadose desnutrido diarreia suplementacao retinol",
        nome: "Vitamina A (Megadose)", apres: "Cápsulas 100.000 UI e 200.000 UI",
        info: "<strong>Conduta (SBP):</strong> < 6 m: 50.000 UI | 6–12 m: 100.000 UI | > 12 m: 200.000 UI, VO.", badge: "Por idade", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            /* SBP GPA nº 74: em geral 50.000 UI (< 6 meses), 100.000 UI (6 a 12 meses), 200.000 UI (maiores); dose variável conforme o quadro nutricional. */
            if (i === "") return { v: "—", r: "Insira a idade acima." };
            let id = parseFloat(i);
            let ui = id < 0.5 ? "50.000" : id <= 1 ? "100.000" : "200.000";
            return { v: `${ui} UI`, r: `${recHead}1) VITAMINA A ${ui} UI\nADMINISTRAR ${ui} UI, VIA ORAL, EM DOSE ÚNICA.` };
        },
        detalhes: {
            indicacao: "Diarreia em populações com alto risco de deficiência de vitamina A (ex.: desnutridos): reduz mortalidade e internações.",
            dose: "< 6 meses: 50.000 UI | 6 a 12 meses: 100.000 UI | > 12 meses: 200.000 UI, VO (SBP 2023).",
            atencao: "Dose variável conforme o quadro nutricional. Não repetir sem indicação (risco de hipervitaminose A)."
        }
    },
    "florax": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "florax probiotico flaconete diarreia gastroenterite", nome: "Florax SM Pediátrico (Probiótico)", apres: "Flaconete",
        info: "<strong>Conduta:</strong> 1 flaconete de 12/12h por 5 dias. < 1 mês: 1 flaconete de 24/24h.", badgeSt: "static-blue", badge: "1 Flaconete", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            let rn = i !== "" && parseFloat(i) < 1 / 12;
            return { v: "1 Flaconete", r: `${recHead}1) FLORAX SM PEDIÁTRICO ------------------------------ 1 CX\nDAR 1 FLACONETE, PELA BOCA, ${rn ? "DE 24/24 HORAS" : "DE 12/12 HORAS"} POR 5 DIAS.${i === "" ? "\n(Menor de 1 mês: 1 flaconete de 24/24 horas.)" : ""}` };
        },
        detalhes: {
            indicacao: "Diarreia aguda (probiótico).",
            dose: "1 flaconete de 12/12h por 5 dias; < 1 mês: 1 flaconete de 24/24h.",
            atencao: "—"
        }
    },
    "floralyte": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "floralyte soro de reidratacao pronto diarreia vomito hidratacao oral", nome: "Floralyte (Solução de Reidratação Pronta)", apres: "Frasco",
        info: "<strong>Conduta:</strong> oferecer 100 mL após cada evacuação diarreica ou vômito.", badgeSt: "static-blue", badge: "100 mL", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "100 mL", r: `${recHead}1) FLORALYTE ------------------------------------------ 1 FR\nOFERECER 100 ML APÓS CADA EVACUAÇÃO DIARREICA OU VÔMITO.` }),
        detalhes: {
            indicacao: "Reidratação oral na diarreia e nos vômitos.",
            dose: "100 mL após cada evacuação diarreica ou vômito.",
            atencao: "—"
        }
    },
    "rehidrat": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "rehidrat 50 sache soro de reidratacao diarreia vomito hidratacao oral", nome: "Rehidrat 50 (Sachê)", apres: "Sachê para 250 mL",
        info: "<strong>Conduta:</strong> diluir 1 sachê em 250 mL de água e oferecer após vômitos ou diarreia.", badgeSt: "static-blue", badge: "1 Sachê", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "1 Sachê", r: `${recHead}1) REHIDRAT 50 ---------------------------------------- 1 CX\nDILUIR 01 SACHÊ EM 250 ML DE ÁGUA E OFERECER APÓS VÔMITOS OU DIARREIA.` }),
        detalhes: {
            indicacao: "Reidratação oral na diarreia e nos vômitos.",
            dose: "1 sachê em 250 mL de água, oferecido após vômitos ou diarreia.",
            atencao: "—"
        }
    },
    "omeprazol_ev": {
        cat: "cat-diarreia", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Expansão)",
        kw: "omeprazol endovenoso ev injetavel protetor gastrico ibp", nome: "Omeprazol EV", apres: "FA 40 mg + diluente 10 mL (4 mg/mL)",
        info: "<strong>Conduta:</strong> 1 mg/kg/dia EV, pela manhã.", badge: "Máx: 40 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let mg = Math.min(p * 1, 40), ml = mg / 4;
            return { v: `${ml.toFixed(1)} mL`, r: `VIA ENDOVENOSA\n\n1) OMEPRAZOL 40 MG: reconstituir 1 FA com o diluente de 10 mL (4 mg/mL); aplicar ${ml.toFixed(1)} mL (${mg.toFixed(0)} mg = 1 mg/kg) EV, 1 vez ao dia, pela manhã.` };
        },
        detalhes: {
            indicacao: "Proteção gástrica (uso hospitalar).",
            dose: "1 mg/kg/dia EV, pela manhã.",
            atencao: "Teto do app: 40 mg/dia (1 frasco-ampola)."
        }
    },
    "leite_magnesia": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "leite de magnesia hidroxido de magnesio laxante constipacao intestino preso", nome: "Leite de Magnésia", apres: "Suspensão oral",
        info: "<strong>Posologia:</strong> 1 a 3 mL/kg/dia, em 1 a 2 tomadas.", badge: "Máx: 30 mL/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { /* trava de idade (bula) */ if (i !== "" && parseFloat(i) < 2) return { v: "< 2 anos", r: "ATENÇÃO: leite de magnésia liberado a partir de 2 anos (bula). Abaixo disso, não prescrever." }; 
            let a = Math.min(p * 1, 30), b = Math.min(p * 3, 30);
            return { v: `${a.toFixed(0)}-${b.toFixed(0)} mL/dia`, r: `${recHead}1) LEITE DE MAGNÉSIA ----------------------------------- 1 FR\nTOMAR ${a.toFixed(0)} A ${b.toFixed(0)} ML POR DIA, DIVIDIDOS EM 1 A 2 VEZES AO DIA (MÁXIMO 30 ML POR DIA).` };
        },
        detalhes: {
            indicacao: "Constipação intestinal.",
            dose: "1 a 3 mL/kg/dia, em 1 a 2 tomadas.",
            atencao: "Máximo 30 mL/dia."
        }
    },
    "muvinlax": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "muvinlax macrogol polietilenoglicol peg laxante constipacao", nome: "Muvinlax (Macrogol)", apres: "Sachê",
        info: "<strong>Posologia:</strong> diluir 8 sachês em 1 L de água e dar 10 mL/kg/dia, 1x ao dia.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { /* trava de idade (bula) */ if (i !== "" && parseFloat(i) < 7) return { v: "< 7 anos", r: "ATENÇÃO: Muvinlax contraindicado em menores de 7 anos (bula). Não prescrever." }; 
            let ml = Math.round(p * 10);
            return { v: `${ml} mL/dia`, r: `${recHead}1) MUVINLAX ------------------------------------------- 1 CX\nDILUIR 08 SACHÊS EM 1 LITRO DE ÁGUA E DAR ${ml} ML DA SOLUÇÃO 1 VEZ AO DIA.` };
        },
        detalhes: {
            indicacao: "Constipação intestinal.",
            dose: "8 sachês em 1 L de água; 10 mL/kg/dia da solução, 1x ao dia.",
            atencao: "—"
        }
    },
    "fleet": {
        cat: "cat-diarreia", sub: "🏥 Uso Hospitalar (Via Retal)",
        kw: "fleet enema lavagem intestinal fecaloma constipacao via retal", nome: "Fleet Enema", apres: "Solução retal",
        info: "<strong>Conduta:</strong> 2,5 mL/kg via retal.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { /* trava de idade (bula) */ if (i !== "" && parseFloat(i) < 2) return { v: "< 2 anos", r: "ATENÇÃO: Fleet Enema (fosfato de sódio) não usar abaixo de 2 anos (risco de hiperfosfatemia). Não prescrever." }; 
            let ml = Math.min(Math.round(p * 2.5), 133); /* teto 133 mL = 1 frasco adulto; mais de 1 frasco em 24 h pode ser prejudicial (bula) */
            return { v: `${ml} mL`, r: `VIA RETAL\n\n1) FLEET ENEMA: aplicar ${ml} mL (2,5 mL/kg) via retal.` };
        },
        detalhes: {
            indicacao: "Constipação / fecaloma.",
            dose: "2,5 mL/kg via retal.",
            atencao: "—"
        }
    },
    // ===== Dengue: hidratação por grupo (MS — Dengue: diagnóstico e manejo clínico, 6ª ed., 2024) =====
    "dengue_hidratacao_oral": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "dengue hidratacao oral grupo a grupo b sro soro caseiro holliday segar liquidos arbovirose",
        nome: "Dengue: Hidratação oral (grupos A e B)", apres: "1/3 SRO + 2/3 líquidos caseiros",
        info: "<strong>Conduta (MS 2024):</strong> até 10 kg 130 mL/kg/dia · 10 a 20 kg 100 mL/kg/dia · > 20 kg 80 mL/kg/dia (Holliday-Segar + 3%). 1/3 em SRO e 2/3 em líquidos caseiros.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* MS 2024 (criança): até 10 kg 130 mL/kg/dia; 10-20 kg 100 mL/kg/dia; > 20 kg 80 mL/kg/dia. 1/3 SRO, 2/3 caseiros. Arredonda de 50 em 50 mL */
            let f = p <= 10 ? 130 : p <= 20 ? 100 : 80, r50 = x => Math.round(x / 50) * 50;
            let tot = r50(p * f), sro = r50(tot / 3), cas = tot - sro;
            return { v: `${tot} mL/dia`, r: `${recHead}1) SAIS DE REIDRATAÇÃO ORAL (DILUIR 1 ENVELOPE EM 1 LITRO DE ÁGUA FILTRADA)\nOFERECER ${sro} ML DE SORO DE REIDRATAÇÃO ORAL POR DIA (DIVIDIR AO LONGO DO DIA, MAIS NO INÍCIO).\n\n2) LÍQUIDOS CASEIROS (ÁGUA, SUCOS, CHÁS, ÁGUA DE COCO, LEITE)\nOFERECER MAIS ${cas} ML POR DIA.\n\nTOTAL: ${tot} ML POR DIA (${f} ML/KG/DIA). MANTER ATÉ 24 A 48 HORAS SEM FEBRE.` };
        },
        detalhes: {
            indicacao: "Dengue grupo A (casa) e grupo B (enquanto aguarda o hemograma e depois, se hematócrito normal).",
            dose: "Até 10 kg: 130 mL/kg/dia; 10 a 20 kg: 100 mL/kg/dia; > 20 kg: 80 mL/kg/dia. 1/3 em SRO e 2/3 em líquidos caseiros (MS 2024).",
            atencao: "Antitérmico: paracetamol ou dipirona. Não usar AAS nem anti-inflamatórios. Retorno no dia da melhora da febre ou se sinal de alarme."
        }
    },
    "dengue_expansao_c": {
        cat: "cat-diarreia", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Expansão)",
        kw: "dengue grupo c sinais de alarme expansao soro fisiologico 10 ml/kg hidratacao venosa",
        nome: "Dengue grupo C: Expansão (sinais de alarme)", apres: "SF 0,9%",
        info: "<strong>Conduta (MS 2024):</strong> SF 0,9% 10 mL/kg na 1ª hora; reavaliar (clínica e hematócrito) e repetir até 3 vezes.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* MS 2024: grupo C, SF 0,9% 10 mL/kg em 1 h, reavaliar, até 3 vezes */
            let v = Math.round(p * 10);
            return { v: `${v} mL em 1 h`, r: `VIA ENDOVENOSA (DENGUE GRUPO C - SINAIS DE ALARME)\n\n SORO FISIOLÓGICO 0,9% ${v} ML (10 ML/KG) EV EM 1 HORA.\n REAVALIAR AO FINAL (SINAIS VITAIS, PERFUSÃO, DIURESE E HEMATÓCRITO EM 2 H). SEM MELHORA: REPETIR ATÉ 3 VEZES.\n MELHOROU: PASSAR PARA A MANUTENÇÃO. PIOROU OU CHOQUE: CONDUTA DO GRUPO D.` };
        },
        detalhes: {
            indicacao: "Dengue com sinal de alarme (grupo C), sem choque.",
            dose: "SF 0,9% 10 mL/kg em 1 hora; reavaliar e repetir até 3 vezes (MS 2024).",
            atencao: "Internar. Reavaliar clínica e hematócrito. Sinais de sobrecarga (crepitações, hepatomegalia, desconforto): reduzir."
        }
    },
    "dengue_choque_d": {
        cat: "cat-diarreia", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Expansão)",
        kw: "dengue grupo d choque expansao rapida soro fisiologico 20 ml/kg 20 minutos dengue grave",
        nome: "Dengue grupo D: Expansão rápida (choque)", apres: "SF 0,9%",
        info: "<strong>Conduta (MS 2024):</strong> SF 0,9% 20 mL/kg em até 20 minutos; reavaliar a cada etapa e repetir até 3 vezes.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* MS 2024: grupo D, SF 0,9% 20 mL/kg em até 20 min, até 3 vezes */
            let v = Math.round(p * 20);
            return { v: `${v} mL em 20 min`, r: `VIA ENDOVENOSA (DENGUE GRUPO D - CHOQUE)\n\n SORO FISIOLÓGICO 0,9% ${v} ML (20 ML/KG) EV EM ATÉ 20 MINUTOS.\n REAVALIAR APÓS CADA ETAPA. SEM MELHORA: REPETIR ATÉ 3 VEZES.\n MELHOROU: SEGUIR A EXPANSÃO DO GRUPO C. SEM MELHORA: UTI (HEMATÓCRITO SUBINDO: ALBUMINA/COLOIDE; HEMATÓCRITO CAINDO: PENSAR EM SANGRAMENTO).` };
        },
        detalhes: {
            indicacao: "Dengue com choque, sangramento grave ou disfunção grave de órgão (grupo D).",
            dose: "SF 0,9% 20 mL/kg em até 20 minutos; reavaliar e repetir até 3 vezes (MS 2024).",
            atencao: "UTI. Hematócrito subindo apesar do volume: albumina ou coloide; hematócrito caindo com choque: hemorragia, concentrado de hemácias."
        }
    },
    "secnidazol": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "secnidazol secnidal amebiase giardiase giardia ameba vaginose parasitose", nome: "Secnidazol Suspensão", apres: "30 mg / mL (frasco 450 mg ou 900 mg)",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> amebíase intestinal e giardíase: 30 mg/kg (1 mL/kg) em dose única. Amebíase hepática: 30 mg/kg/dia por 5 a 7 dias. Máx. 2 g/dia.", badge: "Teto Máx: 2 g (66 mL)", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let v = Math.min(Math.round(p), 66), fr = Math.ceil(v / 30); /* 1 mL/kg (30 mg/mL), teto 2 g; frasco de 900 mg = 30 mL */
            return { v: v + " mL", r: `${recHead}1) SECNIDAZOL 900 MG PÓ PARA SUSPENSÃO (30 MG/ML) ---------- ${fr} FR\nPREPARAR COM 30 ML DE ÁGUA. DAR ${v} ML VIA ORAL, EM DOSE ÚNICA (AMEBÍASE INTESTINAL OU GIARDÍASE).` };
        },
        detalhes: {
            indicacao: "Amebíase intestinal e giardíase (dose única); amebíase hepática (5 a 7 dias).",
            dose: "30 mg/kg (1 mL/kg da suspensão 30 mg/mL), dose única. Amebíase hepática: 30 mg/kg/dia por 5 a 7 dias.",
            atencao: "Máximo 2 g/dia (66 mL). Vaginose bacteriana em adolescentes: 2 g em dose única."
        },
        ficha: {
            apresentacoes: "Pó para suspensão 450 mg (preparar com 15 mL de água) ou 900 mg (30 mL de água), 30 mg/mL. Comprimidos de 500 mg e 1.000 mg.",
            indicacoes: "Amebíase intestinal, giardíase, amebíase hepática; vaginose bacteriana em adolescentes.",
            dose: "Amebíase intestinal e giardíase: 30 mg/kg (1 mL/kg) em dose única. Amebíase hepática: 30 mg/kg/dia (1 mL/kg) por 5 a 7 dias. Vaginose bacteriana (adolescentes): 2.000 mg em dose única.",
            doseMaxima: "2 g/dia.",
            via: "Oral.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "esomeprazol": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "esomeprazol nexium esio ibp inibidor bomba protons refluxo drge gastrite", nome: "Esomeprazol", apres: "Comprimidos 20 mg e 40 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 0,7 a 3,3 mg/kg/dia (máx. 40 mg/dose). Prático: < 20 kg 10 mg/dia; > 20 kg 20 mg/dia. Ésio: único que pode ser diluído em água.", badge: "Máx: 40 mg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { /* trava de idade (bula) */ if (i !== "" && parseFloat(i) < 12) return { v: "< 12 anos", r: "ATENÇÃO: esomeprazol só a partir de 12 anos (bula Nexium). Abaixo disso, usar o omeprazol." }; 
            if (p < 20) return { v: "10 mg/dia", r: `${recHead}1) ESOMEPRAZOL 20 MG (ÉSIO) ---------- 1 CX\nDILUIR 1 COMPRIMIDO EM 10 ML DE ÁGUA E DAR 5 ML (10 MG), VIA ORAL, 1 VEZ AO DIA, EM JEJUM. DESPREZAR O RESTANTE.` };
            return { v: "20 mg/dia", r: `${recHead}1) ESOMEPRAZOL 20 MG ---------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, EM JEJUM.` };
        },
        detalhes: {
            indicacao: "Doença do refluxo gastroesofágico, esofagite, gastrite (inibidor de bomba de prótons).",
            dose: "0,7 a 3,3 mg/kg/dia (máx. 40 mg/dose). Prático: < 20 kg 10 mg/dia; > 20 kg 20 mg/dia.",
            atencao: "Abaixo de 20 kg o card usa o Ésio diluído em água (o único que pode ser diluído, segundo o manual)."
        },
        ficha: {
            apresentacoes: "Comprimidos de 20 mg e 40 mg. Ésio: único que pode ser diluído em água.",
            dose: "0,7 a 3,3 mg/kg/dia. Prático: < 20 kg 10 mg/dia; > 20 kg 20 mg/dia.",
            doseMaxima: "40 mg/dose.",
            via: "Oral.",
            intervalo: "24/24 horas.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "loperamida": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "loperamida imosec antidiarreico diarreia cronica comprimido", nome: "Loperamida (Imosec)", apres: "Comprimido 2 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 0,08 a 0,24 mg/kg/dose, 2 a 3 vezes ao dia. Não usar em diarreia infecciosa.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade: a loperamida é contraindicada abaixo de 2 anos (bula)." };
            if (parseFloat(String(i).replace(',', '.')) < 2) return { v: "< 2 anos", r: "ATENÇÃO: loperamida contraindicada em menores de 2 anos (bula)." };
            /* 0,08-0,24 mg/kg/dose; arredonda em 1/2 comprimido (1 mg) */
            let r1 = x => Math.max(1, Math.round(x)), a = Math.min(r1(p * 0.08), 4), b = Math.min(Math.max(a, Math.floor(p * 0.24)), 4); /* teto 4 mg/dose (bula Imosec: dose inicial do adulto 4 mg, máx. 16 mg/dia) */
            let cp = x => x === 1 ? "1/2" : String(x / 2).replace('.', ',');
            return { v: `${a}-${b} mg`, r: `${recHead}1) LOPERAMIDA 2 MG COMPRIMIDO ---------- 1 CX\nTOMAR ${a === b ? a : a + " A " + b} MG (${a === b ? cp(a) : cp(a) + " A " + cp(b)} COMPRIMIDO), VIA ORAL, 2 A 3 VEZES AO DIA (MÁXIMO 16 MG POR DIA). NÃO USAR SE A DIARREIA FOR INFECCIOSA (COM FEBRE OU SANGUE).` };
        },
        detalhes: {
            indicacao: "Diarreia não infecciosa.",
            dose: "0,08 a 0,24 mg/kg/dose, 2 a 3 vezes ao dia (o card arredonda em 1/2 comprimido).",
            atencao: "Contraindicada em diarreia infecciosa (manual) e abaixo de 2 anos (bula)."
        },
        ficha: {
            apresentacoes: "Comprimido de 2 mg.",
            dose: "0,08 a 0,24 mg/kg/dose, 2 a 3 vezes ao dia.",
            via: "Oral.",
            contraindicacoes: "Diarreias infecciosas. Menores de 2 anos (bula).",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026. Idade mínima: bula da loperamida."
        }
    },
    "ursacol_atresia": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "ursacol acido ursodesoxicolico atresia biliar kasai colestase", nome: "Ácido Ursodesoxicólico: Atresia de vias biliares pós-Kasai", apres: "Comprimidos 50, 150 e 300 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> atresia de via biliar pós-Kasai: 10 a 20 mg/kg/dia de 12/12h ou 8/8h (máx. 600 mg/dia).", badge: "Máx: 600 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let a = Math.min(p * 10 / 2, 300), b = Math.min(p * 20 / 2, 300), t = x => String(Math.round(x)); return { v: `${t(a)}-${t(b)} mg 12/12h`, r: `${recHead}1) ÁCIDO URSODESOXICÓLICO (URSACOL) ---------- 1 CX\nDAR ${t(a)} A ${t(b)} MG, VIA ORAL (OU PELA SONDA), DE 12/12 HORAS (10 A 20 MG/KG/DIA).` }; },
        detalhes: { indicacao: "Atresia de vias biliares após cirurgia de Kasai.", dose: "10 a 20 mg/kg/dia de 12/12h ou 8/8h.", atencao: "Máximo 600 mg/dia. Pode ser dado por VO, SNG ou SNE." },
        ficha: {
            apresentacoes: "Comprimidos de 50 mg, 150 mg e 300 mg.",
            dose: "Atresia de via biliar pós-Kasai: 10 a 20 mg/kg/dia de 12/12h a 8/8h. Fibrose cística: 20 mg/kg/dia (inicial) de 12/12h. Colestase por NPT: 30 mg/kg/dia de 8/8h. Prurido por colestase: 15 a 20 mg/kg/dia de 12/12h.",
            doseMaxima: "600 mg/dia.",
            via: "Oral, SNG ou SNE.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "ursacol_fc": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "ursacol acido ursodesoxicolico fibrose cistica", nome: "Ácido Ursodesoxicólico: Fibrose cística", apres: "Comprimidos 50, 150 e 300 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> fibrose cística: 20 mg/kg/dia (inicial) de 12/12h (máx. 600 mg/dia).", badge: "Máx: 600 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let a = Math.round(Math.min(p * 20 / 2, 300)); return { v: `${a} mg 12/12h`, r: `${recHead}1) ÁCIDO URSODESOXICÓLICO (URSACOL) ---------- 1 CX\nDAR ${a} MG, VIA ORAL (OU PELA SONDA), DE 12/12 HORAS (20 MG/KG/DIA).` }; },
        detalhes: { indicacao: "Fibrose cística.", dose: "20 mg/kg/dia (inicial) de 12/12h.", atencao: "Máximo 600 mg/dia. Pode ser dado por VO, SNG ou SNE." },
        ficha: {
            apresentacoes: "Comprimidos de 50 mg, 150 mg e 300 mg.",
            dose: "Fibrose cística: 20 mg/kg/dia (inicial) de 12/12h.",
            doseMaxima: "600 mg/dia.",
            via: "Oral, SNG ou SNE.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "ursacol_npt": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "ursacol acido ursodesoxicolico colestase nutricao parenteral npt", nome: "Ácido Ursodesoxicólico: Colestase por NPT", apres: "Comprimidos 50, 150 e 300 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> colestase por nutrição parenteral: 30 mg/kg/dia de 8/8h (máx. 600 mg/dia).", badge: "Máx: 600 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let a = Math.round(Math.min(p * 30 / 3, 200)); return { v: `${a} mg 8/8h`, r: `${recHead}1) ÁCIDO URSODESOXICÓLICO (URSACOL) ---------- 1 CX\nDAR ${a} MG, VIA ORAL (OU PELA SONDA), DE 8/8 HORAS (30 MG/KG/DIA).` }; },
        detalhes: { indicacao: "Colestase associada à nutrição parenteral.", dose: "30 mg/kg/dia de 8/8h.", atencao: "Máximo 600 mg/dia. Pode ser dado por VO, SNG ou SNE." },
        ficha: {
            apresentacoes: "Comprimidos de 50 mg, 150 mg e 300 mg.",
            dose: "Colestase por NPT: 30 mg/kg/dia de 8/8h.",
            doseMaxima: "600 mg/dia.",
            via: "Oral, SNG ou SNE.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "ursacol_prurido": {
        cat: "cat-diarreia", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "ursacol acido ursodesoxicolico prurido colestase", nome: "Ácido Ursodesoxicólico: Prurido por colestase", apres: "Comprimidos 50, 150 e 300 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> prurido por colestase: 15 a 20 mg/kg/dia de 12/12h (máx. 600 mg/dia).", badge: "Máx: 600 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let a = Math.round(Math.min(p * 15 / 2, 300)), b = Math.round(Math.min(p * 20 / 2, 300)); return { v: `${a}-${b} mg 12/12h`, r: `${recHead}1) ÁCIDO URSODESOXICÓLICO (URSACOL) ---------- 1 CX\nDAR ${a} A ${b} MG, VIA ORAL (OU PELA SONDA), DE 12/12 HORAS (15 A 20 MG/KG/DIA).` }; },
        detalhes: { indicacao: "Prurido por colestase.", dose: "15 a 20 mg/kg/dia de 12/12h.", atencao: "Máximo 600 mg/dia. Pode ser dado por VO, SNG ou SNE." },
        ficha: {
            apresentacoes: "Comprimidos de 50 mg, 150 mg e 300 mg.",
            dose: "Prurido por colestase: 15 a 20 mg/kg/dia de 12/12h.",
            doseMaxima: "600 mg/dia.",
            via: "Oral, SNG ou SNE.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "clister_glicerina": {
        cat: "cat-diarreia", sub: "🏥 Uso Hospitalar (Via Retal)",
        kw: "clister glicerinado lavagem intestinal constipacao fecaloma enema glicerina", nome: "Clister Glicerinado 12,5%", apres: "Solução retal",
        info: "<strong>Conduta (Manual HIAS 2026):</strong> 10 mL/kg/dose (máx. 250 mL).", badge: "Máx: 250 mL", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let v = Math.min(Math.round(p * 10), 250); return { v: v + " mL", r: `VIA RETAL\n\n Fazer clister glicerinado 12,5%: ${v} mL (10 mL/kg) via retal, agora.` }; },
        detalhes: { indicacao: "Constipação, desimpactação fecal.", dose: "10 mL/kg/dose.", atencao: "Máximo 250 mL." },
        ficha: {
            dose: "Clister glicerinado 12,5%: 10 mL/kg/dose. Clister de SF 0,9%: 20 mL/kg/dose, gota a gota. Supositório de glicerina (Minilax): a partir de 2 dias de vida.",
            doseMaxima: "250 mL (glicerinado); 500 mL (SF 0,9%).",
            via: "Retal.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "clister_sf": {
        cat: "cat-diarreia", sub: "🏥 Uso Hospitalar (Via Retal)",
        kw: "clister soro fisiologico lavagem intestinal constipacao fecaloma enema", nome: "Clister de SF 0,9%", apres: "Soro fisiológico 0,9%",
        info: "<strong>Conduta (Manual HIAS 2026):</strong> 20 mL/kg/dose (máx. 500 mL), gota a gota.", badge: "Máx: 500 mL", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let v = Math.min(Math.round(p * 20), 500); return { v: v + " mL", r: `VIA RETAL\n\n Fazer clister de SF 0,9%: ${v} mL (20 mL/kg) via retal, gota a gota, agora.` }; },
        detalhes: { indicacao: "Constipação, desimpactação fecal.", dose: "20 mL/kg/dose, gota a gota.", atencao: "Máximo 500 mL." },
        ficha: {
            dose: "Clister de SF 0,9%: 20 mL/kg/dose, gota a gota. Clister glicerinado 12,5%: 10 mL/kg/dose.",
            doseMaxima: "500 mL (SF 0,9%); 250 mL (glicerinado).",
            via: "Retal.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    }
});
