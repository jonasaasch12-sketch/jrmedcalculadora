// =====================================================
// RESPIRATÓRIO — cards com cat: "cat-respiratorio"
// Cada remédio é um bloco só: card (nome, apresentação, cálculo e texto
// da receita) + "detalhes" (Indicação/Dose/Atenção abaixo do nome) +
// "ficha" (📋 Ficha completa padrão). Onde ele aparece no menu fica em
// medicamentos/menu.js.
// =====================================================
registrarMedicamentos({
    "soro_nasal": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais / Inalatórios)", 
        kw: "soro fisiologico nasal lavagem coriza nariz",
        nome: "Lavagem Nasal (SF 0,9%)", apres: "Soro Fisiológico 0,9%",
        info: "<strong>Conduta:</strong> Lavar as narinas com volume adequado (<1a: 3ml | 1-2a: 5ml | >2a: 10ml) de 2/2h.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => { 
            let x = "X";
            if(i !== "") {
                let id = parseFloat(i);
                if(id < 1) x = "3";
                else if(id <= 2) x = "5";
                else x = "10";
            }
            return { v: x === "X" ? "—" : x + " mL", r: `USO NASAL\n\n1) SORO FISIOLÓGICO 0,9% -------------------- 1 FR\nLAVAR AS NARINAS COM ${x} ML DE SORO CADA, DE 2/2 HORAS OU CONFORME NECESSIDADE.` }; 
        },
        detalhes: {
            indicacao: "Congestão e obstrução nasal (resfriado, rinite, bronquiolite).",
            dose: "<1a: 3 mL | 1-2a: 5 mL | >2a: 10 mL em cada narina, de 2/2h ou conforme necessidade.",
            atencao: "Sem contraindicação. Precisa da idade para calcular o volume."
        }
    },
    "salb_spray": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais / Inalatórios)", 
        kw: "salbutamol spray jatos bombinha asma crise alta ambulatorial", nome: "Salbutamol Spray 100 mcg", apres: "Dispositivo + Espaçador",
        info: "<strong>Crise:</strong> Peso/2 jts | <strong>Alta:</strong> Peso/3 jts.", badge: "Mín 4, Máx 10 Jatos", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { 
            let cri = Math.max(4, Math.min(Math.round(p / 2), 10));
            let alt = Math.max(4, Math.min(Math.round(p / 3), 10));
            return { v: `Crise: ${cri} jts\nAlta: ${alt} jts`, r: `USO INALATÓRIO DE ALTA\n\n1) SALBUTAMOL SPRAY 100 MCG + ESPAÇADOR ------ 1 UNID\nFAZER ${alt} JATOS DE 4/4H POR 3 DIAS, DEPOIS 6/6H POR 2 DIAS.` }; /* receita de casa só com a manutenção (pedido do Dr. Jonas, 11/2026); a dose da crise fica no quadro azul e no texto do card */
        },
        detalhes: {
            indicacao: "Broncoespasmo: crise de asma e sibilância.",
            dose: "Crise: Peso ÷ 2 jatos de 20/20 min por 1h. Alta: Peso ÷ 3 jatos de 4/4h por 3 dias, depois 6/6h por 2 dias.",
            atencao: "Mínimo 4 e máximo 10 jatos por vez. Pode causar taquicardia e tremor. A receita sai só com a manutenção de casa (a dose da crise é para a sala de emergência)."
        }
    },
    // ===== Asma: salbutamol da CRISE na emergência (pedido do Dr. Jonas, 12/2026) =====
    // O salb_spray é o de casa (receita de alta). Este é o da sala de emergência: mesma dose da crise do salb_spray (peso ÷ 2 jatos, 4 a 10),
    // de 20/20 min na 1ª hora (até 3 vezes), como a conduta de asma.
    "salb_crise": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Nebulização)",
        kw: "salbutamol spray aerolin crise asma emergencia sala de emergencia broncoespasmo sibilancia 20/20 min espacador hospitalar",
        nome: "Salbutamol Spray: Crise de Asma (Emergência)", apres: "100 mcg/jato + Espaçador",
        info: "<strong>Crise (emergência):</strong> Peso ÷ 2 jatos (1 jato/2 kg = 50 mcg/kg), mínimo 4 e máximo 10, de 20/20 min na 1ª hora (até 3 vezes).", badge: "Mín 4, Máx 10 Jatos", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let j = Math.max(4, Math.min(Math.round(p / 2), 10));
            return { v: `${j} jatos 20/20 min`, r: `USO INALATÓRIO (SALA DE EMERGÊNCIA - CRISE DE ASMA)\n\n SALBUTAMOL SPRAY 100 MCG + ESPAÇADOR: FAZER ${j} JATOS, UM JATO POR VEZ (AGITAR ANTES DE CADA JATO; 5 A 6 RESPIRAÇÕES APÓS CADA JATO), DE 20/20 MINUTOS NA 1ª HORA (ATÉ 3 VEZES).\n REAVALIAR APÓS CADA SÉRIE. SE MELHORAR, OBSERVAR POR 1 HORA OU MAIS ANTES DA ALTA.` };
        },
        detalhes: {
            indicacao: "Crise de asma ou sibilância na sala de emergência.",
            dose: "Peso ÷ 2 jatos (mínimo 4, máximo 10) de 20/20 min na 1ª hora, até 3 vezes.",
            atencao: "Para a receita de casa (alta), usar o card \"Salbutamol Spray 100 mcg\" (Uso ambulatorial). Pode causar taquicardia e tremor."
        }
    },
    "pred_sol": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais / Inalatórios)", 
        kw: "prednisolona prelone asma corticoide oral ambulatorial", nome: "Prednisolona Solução (Prelone)", apres: "3 mg / mL",
        info: "<strong>Posologia Asma:</strong> 1 mg/kg/dia VO pela manhã por 5 dias.", badge: "Teto por Idade (GINA)", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade acima." };
            let id = parseFloat(i);
            // GINA: 1 mg/kg/dia, com dose máxima por idade: <2a 20 mg | 2-5a 30 mg | 6-11a 40 mg | ≥12a 50 mg.
            let tetoMg = id < 2 ? 20 : id < 6 ? 30 : id < 12 ? 40 : 50;
            let tetoMl = Math.floor((tetoMg / 3) * 2) / 2; // arredonda para baixo, para nunca passar do teto
            let v = Math.min(parseFloat(round05(p / 3)), tetoMl).toFixed(1);
            return { v: v + " mL", r: `${recHead}1) PREDNISOLONA SOLUÇÃO 3 MG/ML ------------ 1 FR\nDAR ${v} ML, VIA ORAL, UMA VEZ AO DIA PELA MANHÃ DURANTE 5 DIAS.` };
        },
        detalhes: {
            indicacao: "Crise de asma (corticoide oral).",
            dose: "1 mg/kg/dia VO pela manhã por 5 dias (GINA).",
            atencao: "Máximo por dia: <2 anos 20 mg (6,5 mL) | 2-5 anos 30 mg (10 mL) | 6-11 anos 40 mg (13 mL) | ≥12 anos 50 mg (16,5 mL)."
        }
    },
    "flixotide": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais / Inalatórios)",
        kw: "flixotide fluticasona propionato bombinha corticoide inalatorio asma manutencao spray aerossol espacador",
        nome: "Flixotide Spray (Fluticasona inalatória)", apres: "50 mcg / dose (aerossol)",
        info: "<strong>Posologia (bula):</strong> 1 a 3 anos e 11 meses: 100 mcg (2 jatos) 2x/dia com espaçador e máscara. A partir de 4 anos: 50 a 200 mcg 2x/dia; em muitas crianças, 50 a 100 mcg (1 a 2 jatos) 2x/dia controlam.", badge: "Máx. > 4 anos: 200 mcg 2x/dia", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade: a dose do Flixotide (bula) é por idade." };
            let id = parseFloat(String(i).replace(',', '.'));
            if (id < 1) return { v: "< 1 ano", r: "ATENÇÃO: Flixotide Spray é a partir de 1 ano (bula)." };
            /* bula: "1 a 4 anos" e "4 a 16 anos" se cruzam nos 4 anos; Dr. Jonas (12/2026): até 3 anos e 11 meses = 100 mcg 2x/dia; a partir de 4 anos completos = dose de 4 a 16 anos */
            if (id < 4) return { v: "2 jatos 12/12h", r: `USO INALATÓRIO (MANUTENÇÃO)\n\n1) PROPIONATO DE FLUTICASONA 50 MCG/DOSE AEROSSOL (FLIXOTIDE SPRAY) ---------- 1 FRASCO\nAPLICAR 2 JATOS (100 MCG) COM ESPAÇADOR E MÁSCARA, DE 12/12 HORAS. AGITAR ANTES DE USAR. LAVAR A BOCA COM ÁGUA APÓS O USO.` };
            if (id >= 16) return { v: "Adulto", r: "ATENÇÃO: a partir de 16 anos a dose do Flixotide é a de adulto (100 a 1.000 mcg 2x/dia, conforme a gravidade da asma; bula). Prescrever conforme a gravidade." };
            return { v: "1 a 2 jatos 12/12h", r: `USO INALATÓRIO (MANUTENÇÃO)\n\n1) PROPIONATO DE FLUTICASONA 50 MCG/DOSE AEROSSOL (FLIXOTIDE SPRAY) ---------- 1 FRASCO\nAPLICAR 1 A 2 JATOS (50 A 100 MCG) COM ESPAÇADOR, DE 12/12 HORAS. AGITAR ANTES DE USAR. LAVAR A BOCA COM ÁGUA APÓS O USO.` };
        },
        detalhes: {
            indicacao: "Manutenção (prevenção) da asma, a partir de 1 ano. Não trata a crise.",
            dose: "1 a 3 anos e 11 meses: 100 mcg 2x/dia com espaçador e máscara. A partir de 4 anos completos (até 16 anos): 50 a 200 mcg 2x/dia (a receita sai com 1 a 2 jatos de 50 mcg). Máximo 200 mcg 2x/dia.",
            atencao: "Abaixo de 1 ano: não indicado. Os 4 anos completos já recebem a dose de 4 a 16 anos (a bula cita os 4 anos nas duas faixas; escolha do Dr. Jonas, 12/2026). Idade em branco: o card pede a idade. A partir de 16 anos: dose de adulto, prescrever conforme a gravidade. Lavar a boca após o uso (candidíase, rouquidão). Uso prolongado: acompanhar o crescimento."
        },
        ficha: {
            apresentacoes: "Aerossol (inalador pressurizado HFA) 50 mcg/dose, 120 doses; e 250 mcg/dose, 60 doses. Para criança, só o de 50 mcg é adequado.",
            indicacoes: "Prevenção (manutenção) da asma, a partir de 1 ano de idade, inclusive em quem não está controlado com outra terapia preventiva. Não serve para a crise aguda.",
            dose: "1 a 4 anos: 100 mcg (2 jatos de 50 mcg) 2x/dia, com espaçador e máscara. Maiores de 4 anos: 50 a 200 mcg 2x/dia (muitas crianças controlam com 50 a 100 mcg 2x/dia); ajustar até o controle e reduzir à menor dose eficaz. Maiores de 16 anos: 100 a 1.000 mcg 2x/dia conforme a gravidade.",
            doseMaxima: "Crianças maiores de 4 anos: 200 mcg 2x/dia (400 mcg/dia).",
            via: "Inalatória oral. Agitar antes de usar; usar espaçador (com máscara nos menores). Lavar a boca com água após cada uso.",
            intervalo: "12/12 horas.",
            alertasPediatricos: "Abaixo de 1 ano: não indicado. Resposta em 4 a 7 dias. Uso prolongado: acompanhar a altura (retardo do crescimento) e usar a menor dose que mantenha o controle. Pode causar ansiedade, alteração do sono, hiperatividade e irritabilidade.",
            contraindicacoes: "Hipersensibilidade a qualquer componente da fórmula.",
            efeitosAdversos: "Muito comum: candidíase oral e de garganta (lavar a boca). Comuns: rouquidão, equimose. Raras: candidíase esofágica. Muito raras: anafilaxia, broncoespasmo paradoxal, Cushing, supressão adrenal, retardo do crescimento, catarata, glaucoma, hiperglicemia.",
            interacoes: "Ritonavir (inibidor potente da CYP3A4): evitar a associação (Cushing e supressão adrenal). Cuidado com outros inibidores da CYP3A4 (cetoconazol).",
            ajusteRenal: "Não é necessário.",
            ajusteHepatico: "Não é necessário.",
            conservacao: "Temperatura ambiente (15 a 30 °C). Lata pressurizada: não expor acima de 50 °C nem perfurar.",
            fonteRevisao: "Bula Flixotide® Spray (propionato de fluticasona), GSK, bula do profissional de saúde, enviada pelo Dr. Jonas em 12/2026."
        }
    },
    "clenil_hfa": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais / Inalatórios)", 
        kw: "clenil hfa beclometasona corticoide inalatorio asma manutenção",
        nome: "Clenil HFA (Beclometasona)", apres: "50 mcg / dose (Extrafina)",
        info: "<strong>Manutenção Pós-Crise (GINA):</strong> Adaptação por faixa etária, dose e dispositivo.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade do paciente para calcular o Clenil HFA." };
            let id = parseFloat(i);
            let textoPresc = "";
            
            if (id <= 5) {
                let mascaraOuBocal = id <= 3 ? "espaçador valvulado com MÁSCARA FACIAL" : "espaçador valvulado com BOCAL";
                textoPresc = `USO INALATÓRIO (MANUTENÇÃO - GINA)\n\n1) CLENIL HFA 50 MCG/DOSE ----------------------------- 1 FRASCO\nAPLICAR 1 JATO, 2 VEZES AO DIA (DE 12 EM 12 HORAS).\nDISPOSITIVO: pMDI acoplado a ${mascaraOuBocal}.\n(Lavar o rosto após o uso e fazer higiene oral).`;
            } else if (id <= 11) {
                textoPresc = `USO INALATÓRIO (MANUTENÇÃO - GINA)\n\n1) CLENIL HFA 50 MCG/DOSE ----------------------------- 1 FRASCO\nAPLICAR 1 A 2 JATOS, 2 VEZES AO DIA (DE 12 EM 12 HORAS).\nDISPOSITIVO: pMDI acoplado a espaçador valvulado com BOCAL.\n(Lavar o rosto após o uso e fazer higiene oral).`;
            } else {
                textoPresc = `USO INALATÓRIO (MANUTENÇÃO PÓS-CRISE)\n\n1) CLENIL HFA 50 MCG/DOSE ----------------------------- 1 FRASCO\nAPLICAR 2 JATOS, 2 VEZES AO DIA (DE 12 EM 12 HORAS).\nDISPOSITIVO: pMDI acoplado a espaçador valvulado com BOCAL.\n(Lavar o rosto após o uso e fazer higiene oral).`;
            }
            return { v: id <= 5 ? "1 jato 12/12h" : "1-2 jatos 12/12h", r: textoPresc };
        },
        detalhes: {
            indicacao: "Asma: manutenção após a crise (corticoide inalatório — GINA).",
            dose: "Dose e número de jatos por faixa etária, 12/12h (ver texto da receita).",
            atencao: "Lavar o rosto e fazer higiene oral após o uso (risco de candidíase). Precisa da idade."
        }
    },
    "bud_formoterol": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais / Inalatórios)",
        kw: "budesonida formoterol symbicort alenia vannair corticoide inalatorio beta 2 longa laba ci-laba mart air asma manutencao bombinha",
        nome: "Budesonida + Formoterol (CI-LABA, MART)", apres: "100/6 mcg por dose medida (80/4,5 mcg liberados)",
        info: "<strong>Manutenção 6 a 11 anos (GINA):</strong> MART etapa 3: 1 inalação 1x/dia + 1 se necessário. Etapa 4: 1 inalação de 12/12h + 1 se necessário. Etapa 1 (AIR): 1 inalação se necessário. Procurar atendimento se > 8 inalações em 24 h.", badge: "6 a 11 anos", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            /* GINA 2026, 6-11 anos (material da conduta de asma). Fora dessa faixa o material não traz a dose: o card não prescreve. */
            if (i === "") return { v: "—", r: "Insira a idade do paciente: a dose do GINA para budesonida + formoterol é a de 6 a 11 anos." };
            let id = parseFloat(String(i).replace(',', '.'));
            if (id < 6) return { v: "< 6 anos", r: "ATENÇÃO: budesonida + formoterol (MART) está no GINA para 6 a 11 anos. Abaixo de 6 anos, usar o corticoide inalatório (Clenil HFA)." };
            if (id >= 12) return { v: "≥ 12 anos", r: "ATENÇÃO: este card traz a dose do GINA para 6 a 11 anos. A dose de 12 anos ou mais ainda não foi registrada no app." };
            return { v: "1 inal. + se necessário", r: `USO INALATÓRIO (MANUTENÇÃO - GINA)\n\n1) BUDESONIDA + FORMOTEROL 100/6 MCG POR DOSE ------ 1 INALADOR\nESCOLHER UMA DAS OPÇÕES:\nOPÇÃO ETAPA 3 (MART): FAZER 1 INALAÇÃO 1 VEZ AO DIA, E MAIS 1 INALAÇÃO SE FALTA DE AR, CHIADO OU TOSSE.\nOPÇÃO ETAPA 4 (MART): FAZER 1 INALAÇÃO DE 12/12 HORAS, E MAIS 1 INALAÇÃO SE FALTA DE AR, CHIADO OU TOSSE.\nOPÇÃO ETAPA 1 (SÓ ALÍVIO): FAZER 1 INALAÇÃO SE FALTA DE AR, CHIADO OU TOSSE.\nPROCURAR ATENDIMENTO SE PRECISAR DE MAIS DE 8 INALAÇÕES EM 24 HORAS.\nFAZER HIGIENE ORAL APÓS O USO.` };
        },
        detalhes: {
            indicacao: "Asma 6 a 11 anos: MART (manutenção e alívio com o mesmo inalador) nas etapas 3 e 4, ou alívio anti-inflamatório (AIR) na etapa 1 (GINA).",
            dose: "Budesonida-formoterol 80/4,5 mcg liberados (100/6 mcg medidos). Etapa 3: 1 inalação 1x/dia + 1 se necessário. Etapa 4: 1 inalação 2x/dia + 1 se necessário (ainda dose baixa). Etapa 1: 1 inalação se necessário.",
            atencao: "Precisa da idade: em branco, < 6 anos ou ≥ 12 anos o card não prescreve. Mais de 8 inalações em 24 h: procurar atendimento. Nunca usar LABA sem corticoide inalatório. Reavaliar em 2 a 3 meses."
        }
    },
    "pulmicort": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais / Inalatórios)", 
        kw: "pulmicort budesonida nebulizacao asma laringite oral ambulatorial inalatorio",
        nome: "Pulmicort (Budesonida)", apres: "0,25 mg / mL",
        info: "<strong>Conduta:</strong> Nebulizar 2 mL + 2 mL de SF 0,9% 1x ao dia por 5 dias. <span style='color:#b91c1c; font-weight:bold;'>(Idade mínima: 5 meses)</span>.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => { 
            if (i !== "" && parseFloat(i) < 0.41) { 
                return { v: "Contraind.", r: "ATENÇÃO: Idade inferior a 5 meses. Avalie contraindicação." };
            }
            return { v: "2 mL", r: `USO INALATÓRIO\n\n1) PULMICORT 0,25 MG/ML --------------------- 1 CX\nNEBULIZAR COM 2 ML + 2 ML DE SORO FISIOLÓGICO 0,9%, 1 VEZ AO DIA POR 5 DIAS.` }; 
        },
        detalhes: {
            indicacao: "Laringite (crupe) e sibilância/asma (corticoide inalatório).",
            dose: "2 mL nebulizados 1x ao dia por 5 dias.",
            atencao: "Idade mínima: 5 meses."
        }
    },
    "azi_oral": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais)", 
        kw: "azitromicina suspensao pneumonia atipica oral ambulatorial",
        nome: "Azitromicina Suspensão (Pneumonia)", apres: "200 mg / 5 mL",
        info: "<strong>Posologia (SBP):</strong> 10 mg/kg/dia VO 1x ao dia por 5 dias.", badge: "Teto: 12,5 mL (500 mg)", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let v = Math.min(parseFloat(round05(p / 4)), 12.5).toFixed(1); /* SBP (PAC): 10 mg/kg/dia por 5 dias. Teto 500 mg/dia (12,5 mL) */ return { v: v + " mL", r: `${recHead}1) AZITROMICINA SUSPENSÃO 200 MG/5ML --------- 1 FR\nDAR ${v} ML, VIA ORAL, 1 VEZ AO DIA, POR 5 DIAS.` }; },
        detalhes: {
            indicacao: "Pneumonia atípica (Mycoplasma, Chlamydia) e alergia à penicilina mediada por IgE.",
            dose: "10 mg/kg/dia VO, 1x ao dia, por 5 dias (SBP).",
            atencao: "Máximo 500 mg/dia (12,5 mL). Na PAC, macrolídeo só se suspeita de atípica. Cautela em QT longo."
        }
    },

    "ampicilina": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Nebulização)", 
        kw: "ampicilina antibiotico pneumonia respiratorio hospitalar injetavel", nome: "Ampicilina EV (Hospitalar)", apres: "FA 1 g",
        info: "<strong>Conduta:</strong> 50 mg/kg/dose rediluída em 20 mL de AD EV lenta de 6/6h.", badge: "Teto Máx: 20 mL", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let v = Math.min((p * 50) / 100, 20.0); return { v: v.toFixed(1) + " mL", r: `VIA ENDOVENOSA (USO HOSPITALAR)\n\n Reconstituir 1 FA de Ampicilina 1 g em 10 mL de AD. Aspirar ${v.toFixed(1)} mL e rediluir em 20 mL de AD. Administrar EV lenta, de 6/6 horas por 7 dias.` }; },
        detalhes: {
            indicacao: "Pneumonia com necessidade de internação.",
            dose: "50 mg/kg/dose EV de 6/6h por 7 dias.",
            atencao: "Perguntar sobre alergia a penicilina. Máximo 20 mL (2 g) por dose."
        }
    },
    "cef_resp_ev": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Nebulização)", 
        kw: "ceftriaxona ev antibiotico pneumonia respiratorio hospitalar injetavel", nome: "Ceftriaxona EV (Respiratório)", apres: "FA 1 g",
        info: "<strong>Conduta:</strong> 100 mg/kg/dose EV de 24/24h por 7 dias.", badge: "Teto: 2 g/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let c = calcCeftriaxona(p, "VIA ENDOVENOSA (USO HOSPITALAR - RESPIRATÓRIO)", "EV", 24, ml => Math.max(ml * 2.5, 10));
            /* SBP 2024 (PAC complicada): 50-100 mg/kg/dia de 12/12h, máx. 4 g/dia -> até 2 g por dose. */
            let mg = Math.min(p * 50, 2000), ml = mg / 100, nFA = mg > 1000 ? 2 : 1;
            let fa = nFA === 2 ? "2 FA de Ceftriaxona 1 g, cada um em 10 mL de AD" : "1 FA de Ceftriaxona 1 g em 10 mL de AD";
            /* Até 20 kg a opção 12/12h acima já é igual; acima de 20 kg a PAC complicada permite até 2 g/dose. */
            if (p * 50 > 1000) c.r += `\n\nOPÇÃO PAC COMPLICADA (SBP: 100 MG/KG/DIA DE 12/12H, MÁX. 4 G/DIA):\n Reconstituir ${fa}. Aspirar ${ml.toFixed(1)} mL (${mg.toFixed(0)} mg), diluir em ${Math.ceil(Math.max(ml * 2.5, 10))} mL de SF 0,9% e infundir em 30 min, de 12/12h.`;
            return c;
        },
        detalhes: {
            indicacao: "Pneumonia grave ou com necessidade de internação.",
            dose: "100 mg/kg/dia EV por 7 dias: 100 mg/kg de 24/24h ou 50 mg/kg de 12/12h.",
            atencao: "Máximo 2 g/dia: até 2 g de 24/24h ou até 1 g de 12/12h. Na PAC complicada (SBP), até 4 g/dia: 50 mg/kg/dose de 12/12h, máx. 2 g/dose. Acima de 1 g, usar 2 frascos. Não infundir junto com soluções com cálcio."
        }
    },
    "cef_resp_im": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Nebulização)", 
        kw: "ceftriaxona im antibiotico pneumonia respiratorio ambulatorial ubs injetavel", nome: "Ceftriaxona IM (Respiratório)", apres: "FA 1 g + 3,5 mL Lidocaína 1%",
        info: "<strong>Conduta:</strong> 100 mg/kg/dose IM de 24/24h por 7 dias.", badge: "Teto: 2 g/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => calcCeftriaxona(p, "VIA INTRAMUSCULAR (USO HOSPITALAR/UBS - RESPIRATÓRIO)", "IM", 24),
        detalhes: {
            indicacao: "Pneumonia quando não há acesso venoso.",
            dose: "100 mg/kg/dia IM por 7 dias: 100 mg/kg de 24/24h ou 50 mg/kg de 12/12h.",
            atencao: "A versão com lidocaína é só IM, nunca EV. Máximo 2 g/dia: até 2 g (7 mL) de 24/24h ou até 1 g (3,5 mL) de 12/12h. Acima de 1 g, usar 2 frascos."
        }
    },
    "azi_ev": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Nebulização)", 
        kw: "azitromicina ev atipica antibiotico pneumonia respiratorio hospitalar injetavel", nome: "Azitromicina EV (Pneumonia Atípica)", apres: "FA 500 mg",
        info: "<strong>Conduta:</strong> 10 mg/kg/dia EV de 24/24h por 5 dias.", badge: "Teto Máx: 5 mL (500 mg)", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let v = Math.min((p * 10) / 100, 5.0), sf = (v * 100) / 2; /* 10 mg/kg/dia, teto de 500 mg (5 mL a 100 mg/mL) */ return { v: v.toFixed(1) + " mL", r: `VIA ENDOVENOSA (ATÍPICOS)\n\n Reconstituir 1 FA de Azitromicina em 4,8 mL de AD (100 mg/mL). Aspirar ${v.toFixed(1)} mL e diluir em ${Math.ceil(sf)} mL de SF 0,9%. Infundir em 3 horas.` }; },
        detalhes: {
            indicacao: "Pneumonia atípica com necessidade de internação.",
            dose: "10 mg/kg/dia EV de 24/24h por 5 dias.",
            atencao: "Máximo 500 mg (5 mL) por dose. Não fazer em bolus. Cautela em QT longo."
        }
    },    "pen_cristalina_pac": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Nebulização)",
        kw: "penicilina cristalina pneumonia pac complicada derrame empiema hospitalar injetavel ev", nome: "Penicilina Cristalina EV (Pneumonia)", apres: "FA 5.000.000 UI (+ 8 mL AD = 500.000 UI/mL)",
        info: "<strong>Pneumonia (SBP):</strong> não complicada 150.000 UI/kg/dia | complicada 200.000–250.000 UI/kg/dia, de 6/6h.", badge: "Máx: 24 milhões UI/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            /* SBP 2022 (PAC não complicada): 150.000 UI/kg/dia de 6/6h. SBP 2024 (PAC complicada): 200.000-250.000 UI/kg/dia de 6/6h. Máx. 24 milhões UI/dia (6 milhões/dose). */
            let conc = (i !== "" && parseFloat(i) < 1) ? 50000 : 100000;
            let opc = (uiKgDose) => { let ui = Math.min(p * uiKgDose, 6000000), ml = ui / 500000; return { ui, ml, txt: `Aspirar ${ml.toFixed(2)} mL (${ui.toLocaleString('pt-BR')} UI) e rediluir em SF 0,9% até ${Math.ceil(ui / conc)} mL (${conc.toLocaleString('pt-BR')} UI/mL${conc === 50000 ? ", menor de 1 ano" : ""}). Administrar de 6/6 horas.` }; };
            let a = opc(37500), b = opc(50000), c = opc(62500);
            return { v: a.ml.toFixed(2) + " mL", r: `VIA ENDOVENOSA (USO HOSPITALAR - PNEUMONIA)\n\n Reconstituir 1 FA de 5.000.000 UI com 8 mL de AD (500.000 UI/mL).\n\nOPÇÃO PAC NÃO COMPLICADA (150.000 UI/KG/DIA):\n ${a.txt}\n\nOPÇÃO PAC COMPLICADA (200.000 UI/KG/DIA):\n ${b.txt}\n\nOPÇÃO PAC COMPLICADA (250.000 UI/KG/DIA):\n ${c.txt}` };
        },
        detalhes: {
            indicacao: "Pneumonia adquirida na comunidade com necessidade de antibiótico EV; PAC complicada com derrame em boas condições clínicas.",
            dose: "PAC não complicada: 150.000 UI/kg/dia de 6/6h. PAC complicada: 200.000–250.000 UI/kg/dia de 6/6h (SBP).",
            atencao: "Máximo 24 milhões UI/dia. Rediluir: menor de 1 ano a 50.000 UI/mL, maior de 1 ano a 100.000 UI/mL."
        }
    },

    "genta": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Nebulização)", 
        kw: "gentamicina antibiotico respiratorio pneumonia menor de 2 meses lactente hospitalar injetavel ev im", nome: "Gentamicina EV / IM", apres: "Ampola 40 mg / mL",
        info: "<strong>Pneumonia < 2 meses (SBP):</strong> 7,5 mg/kg/dia de 12/12h, com ampicilina ou penicilina cristalina.", badge: "Dose Máx: 240 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* SBP (PAC < 2 meses): 7,5 mg/kg/dia de 12/12h = 3,75 mg/kg/dose. Mantida a opção antiga de dose única diária (5 mg/kg/dia). Teto 240 mg/dia. */
            let mg12 = Math.min(p * 3.75, 120), v12 = mg12 / 40, sf12 = Math.max(mg12 / 5, 10);
            let mg24 = Math.min(p * 5, 240), v24 = mg24 / 40, sf24 = Math.max(mg24 / 5, 10);
            return { v: v12.toFixed(2) + " mL 12/12h", r: `VIA ENDOVENOSA OU INTRAMUSCULAR\n\nOPÇÃO PNEUMONIA < 2 MESES (SBP: 7,5 MG/KG/DIA DE 12/12H):\n Aspirar ${v12.toFixed(2)} mL (${mg12.toFixed(0)} mg) de Gentamicina, diluir em ${Math.ceil(sf12)} mL de SF 0,9% e infundir por 30-120 minutos, de 12/12h. Associar ampicilina ou penicilina cristalina.\n\nOPÇÃO DOSE ÚNICA DIÁRIA (5 MG/KG/DIA DE 24/24H):\n Aspirar ${v24.toFixed(2)} mL (${mg24.toFixed(0)} mg) de Gentamicina, diluir em ${Math.ceil(sf24)} mL de SF 0,9% e infundir por 30-120 minutos, de 24/24h.` };
        },
        detalhes: {
            indicacao: "Pneumonia em lactentes < 2 meses (associada à ampicilina ou penicilina cristalina) e infecções graves por gram-negativos.",
            dose: "Pneumonia < 2 meses (SBP): 7,5 mg/kg/dia de 12/12h. Outras infecções: 5 a 7,5 mg/kg/dia de 24/24h.",
            atencao: "Máximo 240 mg/dia. Nefrotóxica e ototóxica: monitorar função renal. Em < 2 meses, a cefotaxima pode substituir a gentamicina (não usar ceftriaxona: risco de kernicterus)."
        }
    },

    "metil": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Nebulização)", 
        kw: "metilprednisolona asma grave corticoide injetavel hospitalar", nome: "Metilprednisolona EV 125 mg", apres: "FA 125 mg (62,5 mg/mL)",
        info: "<strong>Crise de asma (GINA):</strong> 1 mg/kg/dose EV de 6/6h no 1º dia.", badge: "Teto Máx: 60 mg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* GINA 2026: 1 mg/kg de 6/6h no 1º dia. Teto mantido de 60 mg por dose. FA 125 mg + 2 mL = 62,5 mg/mL. */
            let mg = Math.min(p * 1, 60);
            let v = mg / 62.5;
            return { v: v.toFixed(2) + " mL", r: `VIA ENDOVENOSA (CRISE DE ASMA)\n\n Reconstituir 1 FA de Metilprednisolona 125 mg em 2 mL de diluente próprio (62,5 mg/mL). Aspirar ${v.toFixed(2)} mL (${mg.toFixed(0)} mg), rediluir em 5 mL de AD e administrar EV lento, de 6/6 horas no 1º dia.` };
        },
        detalhes: {
            indicacao: "Crise de asma moderada a grave (corticoide EV).",
            dose: "1 mg/kg/dose EV de 6/6h no 1º dia (GINA).",
            atencao: "Máximo 60 mg por dose. Depois, seguir com corticoide oral."
        }
    },

    "magnesio_ev": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Nebulização)", 
        kw: "sulfato de magnesio asma grave crise ev hospitalar injetavel", nome: "Sulfato de Magnésio EV", apres: "Ampolas a 10% ou 50%",
        info: "<strong>Conduta:</strong> 50 mg/kg/h por 5 horas (Dose Máxima: 2 g/h).", badge: "Máx: 2 g/h", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { 
            // Limite máximo de 2.000 mg por hora (2 g/h).
            let mgPorHora = Math.min((p * 50), 2000);
            // O total para as 5 horas de infusão
            let mgTotal = mgPorHora * 5; 
            
            let vol10 = mgTotal / 100, sf10 = vol10 * 2, vazao10 = (vol10 + sf10) / 5;
            let vol50 = mgTotal / 500, sf50 = vol50 * 8, vazao50 = (vol50 + sf50) / 5;
            
            return { 
                v: `10%: ${vazao10.toFixed(1)} mL/h\n50%: ${vazao50.toFixed(1)} mL/h`, 
                r: `VIA ENDOVENOSA (INFUSÃO CONTÍNUA - 5 HORAS)\n\nOPÇÃO A (Ampola 10% - 100 mg/mL):\nAspirar ${vol10.toFixed(1)} mL de Sulfato de Magnésio a 10% + ${sf10.toFixed(1)} mL de SF 0,9%.\nCorrer em BIC a ${vazao10.toFixed(1)} mL/h.\n\nOPÇÃO B (Ampola 50% - 500 mg/mL):\nAspirar ${vol50.toFixed(1)} mL de Sulfato de Magnésio a 50% + ${sf50.toFixed(1)} mL de SF 0,9%.\nCorrer em BIC a ${vazao50.toFixed(1)} mL/h.` 
            }; 
        },
        detalhes: {
            indicacao: "Crise de asma grave sem resposta ao tratamento inicial.",
            dose: "50 mg/kg/h em infusão contínua por 5 horas.",
            atencao: "Máximo 2 g/h. Monitorar PA, reflexos e frequência respiratória."
        }
    },
    "hidro_ev": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Nebulização)", 
        kw: "hidrocortisona ev asma hospitalar injetavel", nome: "Hidrocortisona EV (Crise Asma)", apres: "FA 100 mg (reconst. 2 mL AD = 50 mg/mL)",
        info: "<strong>Conduta:</strong> 1 mg/kg/dose EV de 6/6h (máx. 240 mg/dose).", badge: "Teto Máx: 240 mg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            // 1 mg/kg/dose, teto de 240 mg. FA 100 mg + 2 mL AD = 50 mg/mL. Rediluir em SF 0,9% a 1 mg/mL.
            let mg = Math.min(p * 1, 240);
            let nFA = Math.ceil(mg / 100);
            let ml = mg / 50;
            let total = mg;            // 1 mg/mL
            let sf = total - ml;
            let fa = nFA > 1 ? `${nFA} FA de Hidrocortisona 100 mg, cada um com 2 mL de AD` : "1 FA de Hidrocortisona 100 mg com 2 mL de AD";
            return { v: `${ml.toFixed(1)} mL (${mg.toFixed(0)} mg)`, r: `VIA ENDOVENOSA HOSPITALAR\n\n Reconstituir ${fa} (50 mg/mL). Aspirar ${ml.toFixed(1)} mL (${mg.toFixed(0)} mg) e rediluir em ${sf.toFixed(1)} mL de SF 0,9% (total ${total.toFixed(0)} mL, 1 mg/mL). Infundir em 20 a 30 minutos, de 6/6 horas.` };
        },
        detalhes: {
            indicacao: "Crise de asma (corticoide EV).",
            dose: "1 mg/kg/dose EV de 6/6h, infundir em 20 a 30 minutos.",
            atencao: "Máximo 240 mg por dose. Rediluir em SF 0,9% a 1 mg/mL."
        }
    },
    "ipra": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Nebulização)", 
        kw: "ipratropio atrovent nebulizacao asma hospitalar crise", nome: "Brometo de Ipratrópio Gotas", apres: "0,25 mg / mL (20 gotas = 0,25 mg)",
        info: "<strong>Conduta (GINA):</strong> ≤ 5 anos: 20 gotas (0,25 mg) | > 5 anos e > 20 kg: 40 gotas. Com o broncodilatador, a cada 20–30 min, até 3 vezes.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            /* GINA 2026 (≤ 5 anos): 0,25 mg nebulizado com o SABA, até 3x a cada 20–30 min. Acima de 5 anos e 20 kg: mantida a dose de 40 gotas. */
            let id = i === "" ? null : parseFloat(i);
            let v = (id !== null && id <= 5) || p <= 20 ? 20 : 40;
            return { v: v + " gts", r: `NEBULIZAÇÃO HOSPITALAR ASMA\n\n Colocar ${v} gotas de Ipratrópio + 4 mL de SF 0,9%, junto com o broncodilatador. Repetir a cada 20-30 min, até 3 vezes na 1ª hora.` };
        },
        detalhes: {
            indicacao: "Crise de asma moderada a grave, junto com o broncodilatador.",
            dose: "≤ 5 anos: 20 gotas (0,25 mg) | > 5 anos e > 20 kg: 40 gotas. A cada 20–30 min, até 3 vezes na 1ª hora (GINA).",
            atencao: "Usar junto com o broncodilatador, não sozinho. Suspender após as primeiras 1–2 h (sem benefício depois). Proteger os olhos da névoa."
        }
    },

    "adrenalina_neb": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Nebulização)",
        kw: "adrenalina epinefrina inalatoria nebulizacao crupe laringite estridor", nome: "Adrenalina Inalatória (Crupe)", apres: "Ampola 1 mg / mL (1:1000)",
        info: "<strong>Conduta:</strong> 0,5 mL/kg nebulizado (Peso ÷ 2 em mL). Máx. 5 mL.", badge: "Máx: 5 mL", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            // Adrenalina 1:1000 PURA (sem diluir, padrão do Dr. Jonas; SBP: "epinefrina não diluída"), 0,5 mL/kg (Peso ÷ 2 em mL), máximo 5 mL.
            // SBP (Crupe viral e bacteriano): efeito ultrarrápido no estridor, com duração de cerca de 2 horas.
            let v = Math.min(p * 0.5, 5).toFixed(1);
            return { v: v + " mL", r: `NEBULIZAÇÃO (LARINGITE / CRUPE)\n\n Colocar ${v} mL de Adrenalina 1 mg/mL (1:1000) PURA, SEM DILUIR, no nebulizador e nebulizar com O2.\n Manter observação por pelo menos 2 horas após a nebulização (risco de retorno dos sintomas).` };
        },
        detalhes: {
            indicacao: "Laringite viral aguda (crupe) com estridor em repouso ou desconforto respiratório.",
            dose: "0,5 mL/kg (Peso ÷ 2 em mL) da adrenalina 1:1000 pura (sem diluir), nebulizada.",
            atencao: "Máximo 5 mL. Efeito ultrarrápido, mas dura cerca de 2 horas: observar o retorno dos sintomas. Associar dexametasona."
        },
        ficha: {
            indicacoes: "Laringite viral aguda (crupe) com estridor ou desconforto respiratório.",
            dose: "Crupe: 0,5 mL/kg (Peso ÷ 2 em mL) da adrenalina 1:1000 pura (sem diluir), nebulizada",
            doseMaxima: "5 mL por nebulização.",
            apresentacoes: "Ampola 1 mg/mL (1:1000).",
            via: "Inalatória (nebulização).",
            alertasPediatricos: "Efeito ultrarrápido: diminui quase instantaneamente o estridor e os sintomas de falência respiratória. Como o efeito é breve (cerca de 2 horas), o paciente pode voltar ao desconforto inicial após o fim da ação. Há evidência de benefício da adrenalina combinada à dexametasona na redução das internações.",
            fonteRevisao: "Dose: Manual de Sobrevivência do Residente de Pediatria (HIAS, 2017). Efeito e associação: SBP - Crupe viral e bacteriano: https://www.sbp.com.br/fileadmin/user_upload/2017/01/Emergncia-Crupe-Viral-e-Bacteriano.pdf - consultado em out/2026."
        }
    },
    "dexa_crupe": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Nebulização)", 
        kw: "dexametasona injetavel crupe laringite anafilaxia alergia hospitalar", nome: "Dexametasona Injetável", apres: "4 mg / mL",
        info: "<strong>Conduta:</strong> Crupe: 0,6 mg/kg, dose única (padrão do serviço).", badge: "Teto Máx: 5 mL (20 mg)", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            // Crupe: dose fixa de 0,6 mg/kg, dose única, VO ou parenteral (escolha do Dr. Jonas; SBP: 0,15 a 0,6 mg/kg conforme a gravidade). Teto do app: 5 mL (20 mg).
            let v = Math.min(Math.round(p * 0.6 / 4 * 10) / 10, 5).toFixed(1);
            return { v: v + " mL", r: `VIA ENDOVENOSA / INTRAMUSCULAR (CRUPE)\n\n1) DEXAMETASONA 4 MG/ML ------------ ${v} ML\nFAZER ${v} ML (0,6 MG/KG) EV OU IM, DOSE ÚNICA.` };
        },
        detalhes: {
            indicacao: "Laringite viral aguda (crupe).",
            dose: "0,6 mg/kg, dose única, VO ou parenteral (IM/EV).",
            atencao: "Máximo 5 mL (20 mg). Vomitando: IM. Com acesso venoso: EV. A associação com adrenalina inalatória (moderado/grave) reduz as taxas de internação."
        },
        ficha: {
            indicacoes: "Laringite viral aguda (crupe).",
            dose: "Crupe: 0,6 mg/kg, dose única, VO ou parenteral (padrão do serviço)\nReferência SBP: 0,15 mg/kg (leve) até 0,6 mg/kg (grave), dose única",
            doseMaxima: "Teto do app: 5 mL (20 mg).",
            apresentacoes: "Injetável 4 mg/mL.",
            via: "Oral, intramuscular ou endovenosa.",
            intervalo: "Dose única.",
            alertasPediatricos: "Há evidência de benefício da adrenalina inalatória combinada à dexametasona na redução das taxas de internação.",
            fonteRevisao: "SBP - Crupe viral e bacteriano: https://www.sbp.com.br/fileadmin/user_upload/2017/01/Emergncia-Crupe-Viral-e-Bacteriano.pdf - consultado em out/2026."
        }
    },
    "fenoterol_gts": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Nebulização)",
        kw: "fenoterol berotec gotas nebulizacao asma broncoespasmo crise", nome: "Fenoterol Gotas (Berotec) - Nebulização", apres: "5 mg / mL (0,25 mg/gota)",
        info: "<strong>Conduta:</strong> 1 gota a cada 3 kg + 4 mL SF, de 20/20 min, 3 vezes. Máx. 10 gotas.", badge: "Máx: 10 gotas", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let gts = Math.max(1, Math.min(Math.round(p / 3), 10));
            return { v: gts + " gts", r: `NEBULIZAÇÃO (CRISE DE ASMA / BRONCOESPASMO)\n\n Colocar ${gts} gotas de Fenoterol (Berotec) + 4 mL de SF 0,9%. Nebulizar de 20/20 minutos, 3 vezes. Após melhora, espaçar para 2/2 horas.` };
        },
        detalhes: {
            indicacao: "Crise de asma e broncoespasmo (nebulização).",
            dose: "1 gota a cada 3 kg + 4 mL de SF 0,9%, de 20/20 min, 3 vezes.",
            atencao: "Máximo 10 gotas por nebulização. Pode causar taquicardia e tremor."
        }
    },
    "fenoterol_spray": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais / Inalatórios)",
        kw: "fenoterol berotec spray bombinha asma broncoespasmo crise inalatorio espacador", nome: "Fenoterol Spray (Berotec) 100 mcg", apres: "100 mcg / jato + espaçador",
        info: "<strong>Conduta:</strong> 1 jato a cada 3 kg, de 20/20 min, 3 vezes. Máx. 10 jatos.", badge: "Máx: 10 jatos", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let jt = Math.max(1, Math.min(Math.round(p / 3), 10));
            return { v: jt + " jatos", r: `USO INALATÓRIO (CRISE)\n\n1) FENOTEROL SPRAY 100 MCG + ESPAÇADOR ------ 1 UNID\nFAZER ${jt} JATOS COM ESPAÇADOR, DE 20/20 MINUTOS, 3 VEZES.` };
        },
        detalhes: {
            indicacao: "Crise de asma e broncoespasmo.",
            dose: "1 jato a cada 3 kg com espaçador, de 20/20 min, 3 vezes.",
            atencao: "Máximo 10 jatos por dose. Pode causar taquicardia e tremor."
        }
    },
    "koid_d": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais / Inalatórios)",
        kw: "koid d betametasona dexclorfeniramina tosse alergica xarope antitussigeno", nome: "Koid D Xarope (Betametasona + Dexclorfeniramina)", apres: "0,25 mg + 2 mg / 5 mL",
        info: "<strong>Posologia:</strong> 2-6a: 2 mL | 6-12a: 2,5 mL | >12a: 5 mL. De 8/8h.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade acima." };
            let id = parseFloat(i);
            if (id < 2) return { v: "Contraind.", r: "ATENÇÃO: Koid D não indicado para menores de 2 anos." };
            let ml = id < 6 ? "2 ML" : id <= 12 ? "2,5 ML" : "5 ML";
            return { v: ml.toLowerCase().replace("ml", "mL"), r: `${recHead}1) KOID D XAROPE ---------------------------- 1 FR\nDAR ${ml}, VIA ORAL, DE 8/8 HORAS.` };
        },
        detalhes: {
            indicacao: "Tosse e sintomas alérgicos respiratórios.",
            dose: "2-6 anos: 2 mL | 6-12 anos: 2,5 mL | >12 anos: 5 mL. VO de 8/8h.",
            atencao: "Contém corticoide (betametasona): evitar uso prolongado. Não usar em menores de 2 anos."
        }
    },
    "notuss": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais / Inalatórios)",
        kw: "notuss tosse seca gripe resfriado sintomas gripais xarope antitussigeno dropropizina difenidramina pseudoefedrina paracetamol",
        nome: "Notuss Xarope (Paracetamol + Difenidramina + Pseudoefedrina + Dropropizina)", apres: "Pediátrico (2 a 11 anos) e adulto (12 anos ou mais)",
        info: "<strong>Posologia (bula):</strong> 2-6a: 2,5 mL do pediátrico | 6-12a: 5 mL do pediátrico, 3 a 4x/dia | ≥ 12a: 15 mL do adulto de 12/12h. No máximo 10 dias.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            /* Bula Notuss (via Consulta Remédios, 12/2026): pediátrico 2-6 anos 2,5 mL e 6-12 anos 5 mL, 3 a 4x/dia; adulto 15 mL 12/12h; < 2 anos: não usar. Receita com 3x/dia (8/8h), o menor da faixa. */
            if (i === "") return { v: "—", r: "Insira a idade: a dose do Notuss é por idade (a partir de 2 anos)." };
            let id = parseFloat(String(i).replace(',', '.'));
            if (id < 2) return { v: "< 2 anos", r: "ATENÇÃO: Notuss não deve ser usado em menores de 2 anos (bula)." };
            if (id >= 12) return { v: "15 mL 12/12h", r: `${recHead}1) NOTUSS XAROPE ADULTO ---------------------- 1 FR\nDAR 15 ML, VIA ORAL, DE 12/12 HORAS, POR ATÉ 10 DIAS.` };
            let ml = id < 6 ? "2,5 ML" : "5 ML";
            return { v: ml.replace(" ML", " mL") + " 8/8h", r: `${recHead}1) NOTUSS XAROPE PEDIÁTRICO ------------------ 1 FR\nDAR ${ml}, VIA ORAL, DE 8/8 HORAS, POR ATÉ 10 DIAS.` };
        },
        detalhes: {
            indicacao: "Sintomas gripais e tosse seca (sem catarro), de quadro gripal ou outras doenças respiratórias.",
            dose: "Xarope pediátrico: 2 a 6 anos 2,5 mL; 6 a 12 anos 5 mL; 3 a 4 vezes ao dia. 12 anos ou mais: xarope adulto 15 mL de 12/12h (bula).",
            atencao: "Não usar em menores de 2 anos nem por mais de 10 dias. Contém paracetamol: não associar a outro produto com paracetamol. Causa sonolência. Evitar em hipertensão, cardiopatia, diabetes, tireoide e glaucoma."
        },
        ficha: {
            apresentacoes: "Xarope pediátrico (por mL: paracetamol 12 mg, cloridrato de difenidramina 1,5 mg, cloridrato de pseudoefedrina 1,5 mg, dropropizina 1,5 mg) e xarope adulto (por mL: paracetamol 50 mg, difenidramina 3 mg, pseudoefedrina 3 mg, dropropizina 3 mg); frascos de 120 mL com copo-medida de 10 mL. Pastilhas (uso adulto).",
            indicacoes: "Alívio dos sintomas gripais e da tosse seca, do quadro gripal ou de outras doenças do aparelho respiratório.",
            dose: "Xarope pediátrico: 2 a 6 anos, 2,5 mL (1/4 do copo-medida) 3 a 4 vezes ao dia.\n6 a 12 anos: 5 mL (1/2 copo-medida) 3 a 4 vezes ao dia.\nXarope adulto (a partir de 12 anos): 15 mL de 12/12 horas.",
            doseMaxima: "Não usar por mais de 10 dias. Sem melhora em 3 dias ou com febre alta: reavaliar.",
            via: "Oral.",
            alertasPediatricos: "Não usar em menores de 2 anos. O xarope adulto e as pastilhas não são para menores de 12 anos. Contém paracetamol (somar com outros produtos que tenham paracetamol). Sonolência; doses altas causam nervosismo, tontura e insônia. Contém açúcar.",
            contraindicacoes: "Hipersensibilidade aos componentes. Hipertensão, doença cardíaca, diabetes, doenças da tireoide, glaucoma e hipertrofia prostática (salvo indicação médica). Uso de inibidores da MAO (esperar 14 dias). Gravidez e lactação.",
            efeitosAdversos: "Sonolência e distúrbios gastrintestinais leves. Doses muito altas: nervosismo, tontura, insônia. Predispostos: aumento da pressão, estimulação cardíaca e arritmias, aumento da glicemia.",
            interacoes: "Inibidores da MAO (crise hipertensiva), dissulfiram. Soma o efeito sedativo de álcool, barbitúricos, hipnóticos, opioides, sedativos e tranquilizantes. Evitar com anti-hipertensivos e antidepressivos.",
            fonteRevisao: "Bula Notuss® (paracetamol + cloridrato de difenidramina + cloridrato de pseudoefedrina + dropropizina), via Consulta Remédios, consultada em 12/2026."
        }
    },
    "torante": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais / Inalatórios)",
        kw: "torante hedera helix tosse expectorante xarope antitussigeno", nome: "Torante Xarope (Hedera helix)", apres: "15 mg / mL",
        info: "<strong>Posologia (bula):</strong> 2-5a: 2 mL | 6-12a: 4 mL | >12a: 6 mL. De 8/8h.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            /* Bula (folheto Momenta 06/2026): 2-5 anos 2 mL 3x/dia (máx. 6 mL/dia); 6-12 anos 4 mL 3x/dia (máx. 12 mL/dia); > 12 anos 6 mL 3x/dia (máx. 18 mL/dia). */
            if (i === "") return { v: "—", r: "Insira a idade acima." };
            let id = parseFloat(String(i).replace(',', '.'));
            if (id < 2) return { v: "Evitar", r: "ATENÇÃO: Torante só a partir de 2 anos (bula)." };
            let ml = id < 6 ? "2 ML" : id <= 12 ? "4 ML" : "6 ML";
            return { v: ml.toLowerCase().replace("ml", "mL"), r: `${recHead}1) TORANTE XAROPE 15 MG/ML ----------------- 1 FR\nDAR ${ml}, VIA ORAL, DE 8/8 HORAS.` };
        },
        detalhes: {
            indicacao: "Tosse produtiva (expectorante).",
            dose: "2-5 anos: 2 mL | 6-12 anos: 4 mL | >12 anos: 6 mL. VO de 8/8h (bula).",
            atencao: "Só a partir de 2 anos. Precisa da idade para calcular. Não passar de 3 doses por dia."
        },
        ficha: {
            apresentacoes: "Xarope 15 mg/mL (extrato seco de folhas de Hedera helix), frascos de 100 mL e 200 mL.",
            indicacoes: "Fitoterápico. Tratamento sintomático de afecções broncopulmonares com aumento de secreção (expectorante).",
            dose: "2 a 5 anos: 2 mL VO 3 vezes ao dia.\n6 a 12 anos: 4 mL VO 3 vezes ao dia.\nAcima de 12 anos: 6 mL VO 3 vezes ao dia.",
            doseMaxima: "2 a 5 anos: 6 mL/dia. 6 a 12 anos: 12 mL/dia. Acima de 12 anos: 18 mL/dia.",
            via: "Oral.",
            intervalo: "8/8 horas (3 vezes ao dia).",
            alertasPediatricos: "Uso a partir de 2 anos.",
            fonteRevisao: "Bula do Torante® (Hedera helix), Momenta Farma: folheto Memento Clínica Médica (06/2026), enviado pelo Dr. Jonas em 11/2026."
        }
    },
    "acetilcisteina_xpe": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais / Inalatórios)",
        kw: "acetilcisteina aires fluimucil xarope pediatrico mucolitico expectorante tosse secrecao catarro fibrose cistica", nome: "Acetilcisteína Xarope Pediátrico (Aires)", apres: "20 mg / mL",
        info: "<strong>Posologia (bula):</strong> 2 a 4 anos: 5 mL (100 mg) 2 a 3x/dia. Acima de 4 anos: 5 mL 3 a 4x/dia. <em>App: 5 mL de 8/8h (3x/dia, comum às duas faixas).</em>", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            /* Bula (Aires xarope 20 mg/mL): uso pediátrico acima de 2 anos. 2-4 anos: 100 mg (5 mL) 2-3x/dia; > 4 anos: 100 mg 3-4x/dia. App: 5 mL de 8/8h. */
            if (i === "") return { v: "—", r: "Insira a idade acima." };
            let id = parseFloat(String(i).replace(',', '.'));
            if (id < 2) return { v: "Contraind.", r: "ATENÇÃO: Acetilcisteína é contraindicada em menores de 2 anos (bula)." };
            return { v: "5 mL", r: `${recHead}1) ACETILCISTEÍNA XAROPE PEDIÁTRICO 20 MG/ML ---------- 1 FR\nDAR 5 ML, VIA ORAL, DE 8/8 HORAS.` };
        },
        detalhes: {
            indicacao: "Mucolítico: tosse com secreção espessa (bronquite, traqueobronquite); complicação pulmonar da fibrose cística.",
            dose: "Ver 📋 Ficha completa, abaixo.",
            atencao: "Contraindicada em menores de 2 anos. Precisa da idade para calcular."
        },
        ficha: {
            apresentacoes: "Xarope pediátrico 20 mg/mL (frasco de 120 mL + copo dosador). Envelope 600 mg (uso adulto).",
            indicacoes: "Mucolítico e expectorante: secreção espessa nas bronquites e traqueobronquites, e complicação pulmonar da fibrose cística.",
            dose: "2 a 4 anos: 100 mg (5 mL) VO 2 a 3 vezes ao dia.\nAcima de 4 anos: 100 mg (5 mL) VO 3 a 4 vezes ao dia, ou a critério médico.\nComplicação pulmonar da fibrose cística (acima de 2 anos): 200 mg (10 mL) VO de 8/8 horas.\nO app prescreve 5 mL de 8/8 horas (3 vezes ao dia, frequência comum às duas faixas).",
            via: "Oral.",
            intervalo: "8/8 a 12/12 horas (2 a 4 vezes ao dia, conforme a idade).",
            alertasPediatricos: "Uso pediátrico a partir de 2 anos. Não usar em menores de 2 anos.",
            contraindicacoes: "Hipersensibilidade à acetilcisteína. Menores de 2 anos.",
            efeitosAdversos: "Náusea, vômito, desconforto abdominal, diarreia; raramente reação alérgica e broncoespasmo.",
            interacoes: "Não usar junto com antitussígenos (inibem a tosse e acumulam secreção).",
            fonteRevisao: "Bula do Aires® (acetilcisteína), Momenta Farma: folheto Memento Clínica Médica (06/2026), enviado pelo Dr. Jonas em 11/2026."
        }
    },
    "acebrofilina": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais / Inalatórios)",
        kw: "acebrofilina brondilat tosse expectorante broncodilatador xarope", nome: "Acebrofilina Xarope Pediátrico", apres: "25 mg / 5 mL",
        info: "<strong>Posologia:</strong> Peso ÷ 5 mL de 12/12h por 5 dias (máx. 10 mL).", badge: "Máx: 10 mL/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { /* trava de idade (bula) */ if (i !== "" && parseFloat(i) < 2) return { v: "< 2 anos", r: "ATENÇÃO: acebrofilina contraindicada em menores de 2 anos (bula). Não prescrever." }; 
            let v = Math.min(parseFloat(round05(p / 5)), 10).toFixed(1);
            return { v: v + " mL", r: `${recHead}1) ACEBROFILINA XAROPE 25 MG/5 ML -------- 1 FR\nDAR ${v} ML, VIA ORAL, DE 12/12 HORAS, POR 5 DIAS.` };
        },
        detalhes: {
            indicacao: "Tosse com broncoespasmo e secreção.",
            dose: "Peso ÷ 5 mL VO de 12/12h por 5 dias.",
            atencao: "Máximo 10 mL por dose."
        }
    },
    // ---------- Pneumonia: antibióticos e fibrinolítico dos Documentos Científicos da SBP (2022 e 2024) ----------
    "claritro_pac": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "claritromicina klaricid suspensao pneumonia atipica macrolideo alergia penicilina oral",
        nome: "Claritromicina Suspensão (Pneumonia)", apres: "125 mg/5 mL ou 250 mg/5 mL",
        info: "<strong>Posologia (SBP):</strong> 15 mg/kg/dia VO de 12/12h por 7–10 dias. Máx. 1 g/dia.", badge: "Teto: 500 mg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* SBP: 15 mg/kg/dia de 12/12h (7,5 mg/kg/dose), máx. 1 g/dia (500 mg/dose), 7 a 10 dias. */
            let mg = Math.min(p * 7.5, 500);
            let v250 = Math.min(parseFloat(round05(mg / 50)), 10).toFixed(1), v125 = Math.min(parseFloat(round05(mg / 25)), 20).toFixed(1);
            return { v: v250 + " mL (250/5)", r: `${recHead}1) CLARITROMICINA SUSPENSÃO 250 MG/5ML --------- 1 FR\nDAR ${v250} ML, VIA ORAL, DE 12/12 HORAS, POR 7 A 10 DIAS.\n\n(OU, SE CLARITROMICINA 125 MG/5ML: DAR ${v125} ML DE 12/12 HORAS.)` };
        },
        detalhes: {
            indicacao: "Pneumonia com suspeita de agente atípico (Mycoplasma, Chlamydia); alergia à penicilina mediada por IgE.",
            dose: "15 mg/kg/dia VO de 12/12h por 7 a 10 dias (SBP). No internado: 7,5 mg/kg/dose de 12/12h por 10 dias.",
            atencao: "Máximo 1 g/dia (500 mg/dose). Macrolídeo só se suspeita de atípica. Cautela em QT longo e interações (CYP3A4)."
        }
    },
    "eritro_pac": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "eritromicina estolato suspensao pneumonia atipica clamydia trachomatis conjuntivite macrolideo oral",
        nome: "Eritromicina Suspensão (Pneumonia)", apres: "125 mg/5 mL ou 250 mg/5 mL",
        info: "<strong>Posologia (SBP):</strong> 40 mg/kg/dia VO de 6/6h por 7–10 dias. Máx. 2 g/dia.", badge: "Teto: 500 mg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* SBP: 40 mg/kg/dia de 6/6h (10 mg/kg/dose), máx. 2 g/dia (500 mg/dose), 7 a 10 dias. */
            let mg = Math.min(p * 10, 500);
            let v250 = Math.min(parseFloat(round05(mg / 50)), 10).toFixed(1), v125 = Math.min(parseFloat(round05(mg / 25)), 20).toFixed(1);
            return { v: v250 + " mL (250/5)", r: `${recHead}1) ERITROMICINA SUSPENSÃO 250 MG/5ML ---------- 1 FR\nDAR ${v250} ML, VIA ORAL, DE 6/6 HORAS, POR 7 A 10 DIAS.\n\n(OU, SE ERITROMICINA 125 MG/5ML: DAR ${v125} ML DE 6/6 HORAS.)` };
        },
        detalhes: {
            indicacao: "Pneumonia com suspeita de atípico; < 2 meses com conjuntivite (C. trachomatis): antibiótico de escolha.",
            dose: "40 mg/kg/dia VO de 6/6h por 7 a 10 dias (SBP).",
            atencao: "Máximo 2 g/dia (500 mg/dose). Intolerância gastrointestinal frequente. Em < 6 semanas, risco de estenose hipertrófica de piloro."
        }
    },
    "cefotax_pac": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Nebulização)",
        kw: "cefotaxima claforan disenteria diarreia com sangue pneumonia grave complicada menor de 2 meses cefalosporina terceira geracao ev injetavel hospitalar",
        nome: "Cefotaxima EV (Pneumonia / Disenteria)", apres: "FA 1 g (+ 10 mL AD = 100 mg/mL)",
        info: "<strong>Pneumonia (SBP):</strong> 150 mg/kg/dia de 8/8h ou 6/6h | <strong>Disenteria grave (MS):</strong> 100 mg/kg/dia de 6/6h. Máx. 8 g/dia.", badge: "Máx: 8 g/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* SBP 2024: 150 mg/kg/dia de 8/8h ou 6/6h, máx. 8 g/dia. FA 1 g em 10 mL de AD = 100 mg/mL. */
            let dia = Math.min(p * 150, 8000), mg8 = dia / 3, mg6 = dia / 4;
            let txt = (mg, h) => `Aspirar ${(mg / 100).toFixed(1)} mL (${mg.toFixed(0)} mg) e administrar EV, de ${h}/${h}h.`;
            /* MS 2023 (disenteria grave): 100 mg/kg/dia dividido em 4 doses. */
            let mgD = Math.min(p * 100, 8000) / 4;
            return { v: `8/8h: ${(mg8 / 100).toFixed(1)} mL\n6/6h: ${(mg6 / 100).toFixed(1)} mL`, r: `VIA ENDOVENOSA (USO HOSPITALAR)\n\n Reconstituir cada FA de Cefotaxima 1 g em 10 mL de AD (100 mg/mL).\n\nPNEUMONIA - OPÇÃO 8/8H (150 MG/KG/DIA):\n ${txt(mg8, 8)}\n\nPNEUMONIA - OPÇÃO 6/6H (150 MG/KG/DIA):\n ${txt(mg6, 6)}\n\nDISENTERIA GRAVE (MS: 100 MG/KG/DIA EM 4 DOSES):\n ${txt(mgD, 6)}` };
        },
        detalhes: {
            indicacao: "PAC grave ou complicada; criança gravemente doente, não imunizada contra pneumococo ou com HIV; em < 2 meses, substitui a gentamicina (preferir à ceftriaxona).",
            dose: "Pneumonia: 150 mg/kg/dia EV de 8/8h ou 6/6h (SBP). Disenteria grave: 100 mg/kg/dia dividido em 4 doses (MS 2023).",
            atencao: "Máximo 8 g/dia. Diluição e tempo de infusão conforme o protocolo do serviço. Não cobre MRSA."
        }
    },
    "amoxclav_ev": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Nebulização)",
        kw: "amoxicilina clavulanato ev injetavel clavulin pneumonia complicada necrosante segunda opcao hospitalar",
        nome: "Amoxicilina + Clavulanato EV (Pneumonia)", apres: "FA 1 g + 200 mg (+ 20 mL AD = 50 mg/mL de amoxicilina)",
        info: "<strong>Conduta (SBP):</strong> 75 mg/kg/dia de amoxicilina EV de 8/8h. Máx. 1 g/dose.", badge: "Máx: 1 g/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* SBP 2024: 75 mg/kg/dia de amoxicilina de 8/8h (25 mg/kg/dose), máx. 1 g/dose. FA 1 g em 20 mL de AD = 50 mg/mL. */
            let mg = Math.min(p * 25, 1000), ml = mg / 50;
            return { v: ml.toFixed(1) + " mL", r: `VIA ENDOVENOSA (USO HOSPITALAR - PNEUMONIA)\n\n Reconstituir 1 FA de Amoxicilina + Clavulanato 1 g/200 mg em 20 mL de AD (50 mg/mL de amoxicilina). Aspirar ${ml.toFixed(1)} mL (${mg.toFixed(0)} mg de amoxicilina) e administrar EV, de 8/8h.` };
        },
        detalhes: {
            indicacao: "PAC: 2ª opção EV; pneumonia necrosante em paciente clinicamente estável (se ainda não usada no episódio).",
            dose: "75 mg/kg/dia de amoxicilina EV de 8/8h (SBP).",
            atencao: "Máximo 1 g de amoxicilina por dose. Diluição e tempo de infusão conforme o protocolo do serviço. Não refrigerar a solução reconstituída."
        }
    },
    "ampisulb_ev": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Nebulização)",
        kw: "ampicilina sulbactam unasyn ev injetavel pneumonia complicada necrosante aspirativa hospitalar",
        nome: "Ampicilina + Sulbactam EV (Pneumonia)", apres: "FA 3 g (2 g ampicilina + 1 g sulbactam)",
        info: "<strong>Conduta (SBP):</strong> 150–200 mg/kg/dia de ampicilina EV, de 6/6h.", badge: "Máx: 2 g ampicilina/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* SBP 2024: 150-200 mg/kg/dia de ampicilina. Intervalo de 6/6h e teto de 2 g de ampicilina/dose (1 FA de 3 g) conforme bula. FA 3 g reconstituído até 10 mL = 200 mg/mL de ampicilina. */
            let opc = (mgKgDia) => { let mg = Math.min(p * mgKgDia / 4, 2000); return { mg, ml: mg / 200 }; };
            let a = opc(150), b = opc(200);
            return { v: `150: ${a.ml.toFixed(1)} mL\n200: ${b.ml.toFixed(1)} mL`, r: `VIA ENDOVENOSA (USO HOSPITALAR - PNEUMONIA)\n\n Reconstituir 1 FA de Ampicilina + Sulbactam 3 g em AD até 10 mL (200 mg/mL de ampicilina).\n\nOPÇÃO 150 MG/KG/DIA DE AMPICILINA:\n Aspirar ${a.ml.toFixed(1)} mL (${a.mg.toFixed(0)} mg de ampicilina) e administrar EV, de 6/6h.\n\nOPÇÃO 200 MG/KG/DIA DE AMPICILINA:\n Aspirar ${b.ml.toFixed(1)} mL (${b.mg.toFixed(0)} mg de ampicilina) e administrar EV, de 6/6h.` };
        },
        detalhes: {
            indicacao: "PAC: 2ª opção EV; pneumonia necrosante em paciente clinicamente estável (se ainda não usada no episódio).",
            dose: "150–200 mg/kg/dia de ampicilina EV, de 6/6h (SBP; intervalo conforme bula).",
            atencao: "Máximo 2 g de ampicilina por dose. Diluição e tempo de infusão conforme o protocolo do serviço."
        }
    },
    "linezolida_ev": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Nebulização)",
        kw: "linezolida zyvox mrsa staphylococcus pneumonia complicada necrosante falha terapeutica ev injetavel hospitalar",
        nome: "Linezolida EV (Pneumonia)", apres: "Bolsa 600 mg / 300 mL (2 mg/mL)",
        info: "<strong>Conduta (SBP):</strong> < 12 anos: 30 mg/kg/dia de 8/8h | ≥ 12 anos: 600 mg/dose. Máx. 600 mg/dose.", badge: "Máx: 600 mg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            /* SBP 2024: < 12 anos 30 mg/kg/dia de 8/8h (10 mg/kg/dose); >= 12 anos 600 mg de 8/8h (como no documento). Máx. 600 mg/dose. Solução 2 mg/mL. */
            if (i === "") return { v: "—", r: "Insira a idade acima." };
            let maior = parseFloat(i) >= 12;
            let mg = maior ? 600 : Math.min(p * 10, 600), ml = mg / 2;
            return { v: ml.toFixed(0) + " mL", r: `VIA ENDOVENOSA (USO HOSPITALAR - PNEUMONIA)\n\n Linezolida solução 2 mg/mL: infundir ${ml.toFixed(0)} mL (${mg.toFixed(0)} mg) EV em 30-120 minutos, de 8/8h.` };
        },
        detalhes: {
            indicacao: "PAC complicada por S. aureus MRSA (alternativa à vancomicina); falha terapêutica com possível pneumococo ou S. aureus resistente.",
            dose: "< 12 anos: 30 mg/kg/dia de 8/8h. ≥ 12 anos: 600 mg de 8/8h, como na tabela da SBP (na bula, ≥ 12 anos é 600 mg de 12/12h: conferir).",
            atencao: "Máximo 600 mg/dose. Mielossupressão (hemograma semanal), neuropatia em uso prolongado. Interação com ISRS (síndrome serotoninérgica)."
        }
    },
    "levoflox_ev": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis / Nebulização)",
        kw: "levofloxacino levaquin quinolona pneumonia atipica alergia grave betalactamico ev injetavel hospitalar",
        nome: "Levofloxacino EV (Pneumonia)", apres: "Bolsa 500 mg / 100 mL (5 mg/mL)",
        info: "<strong>Conduta (SBP):</strong> 6 m – < 5 a: 20 mg/kg/dia de 12/12h | 5 – < 16 a: 10 mg/kg 1x/dia. Máx. 750 mg/dia.", badge: "Máx: 750 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            /* SBP 2024: >= 6 meses e < 5 anos: 20 mg/kg/dia de 12/12h; >= 5 e < 16 anos: 10 mg/kg 1x/dia. Máx. 750 mg/dia. Solução 5 mg/mL. */
            if (i === "") return { v: "—", r: "Insira a idade acima." };
            let id = parseFloat(i);
            if (id < 0.5) return { v: "Contraind.", r: "ATENÇÃO: a SBP não indica levofloxacino abaixo de 6 meses." };
            let h = id < 5 ? 12 : 24;
            let mg = id < 5 ? Math.min(p * 10, 375) : Math.min(p * 10, 750), ml = mg / 5;
            return { v: `${ml.toFixed(0)} mL ${h}/${h}h`, r: `VIA ENDOVENOSA (USO HOSPITALAR - PNEUMONIA)\n\n Levofloxacino solução 5 mg/mL: infundir ${ml.toFixed(0)} mL (${mg.toFixed(0)} mg) EV em 60-90 minutos, de ${h}/${h}h.` };
        },
        detalhes: {
            indicacao: "PAC com suspeita ou confirmação de atípico (opção ao macrolídeo); alergia grave a betalactâmicos.",
            dose: "≥ 6 meses e < 5 anos: 20 mg/kg/dia de 12/12h. ≥ 5 e < 16 anos: 10 mg/kg 1x/dia (SBP).",
            atencao: "Máximo 750 mg/dia. Quinolona em criança: reservar para as indicações acima. Cautela em QT longo."
        }
    },
    "predsin_cp": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "predsin prednisolona comprimido 20 mg corticoide asma", nome: "Predsin 20 mg Comprimido (Prednisolona)", apres: "Comprimido 20 mg",
        info: "<strong>Posologia:</strong> 1 comprimido 1x ao dia, pela manhã, por 5 dias.", badgeSt: "static-blue", badge: "1 Comprimido", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "1 Comprimido", r: `${recHead}1) PREDSIN 20 MG ---------------------------------------- 1 CX\nTOMAR 01 COMPRIMIDO UMA VEZ AO DIA, PELA MANHÃ, POR 5 DIAS.` }),
        detalhes: {
            indicacao: "Crise de asma em crianças maiores (corticoide oral).",
            dose: "1 comprimido de 20 mg 1x ao dia, pela manhã, por 5 dias.",
            atencao: "Dose fixa: indicada para crianças maiores/adolescentes."
        }
    },
    "rinosoro_inf": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Tópico Nasal)",
        kw: "rinosoro infantil soro nasal spray obstrucao nasal lavagem", nome: "Rinosoro Infantil Spray", apres: "Cloreto de sódio 0,9%",
        info: "<strong>Conduta:</strong> 2 jatos em cada narina de 2/2h e antes das refeições e de dormir.", badgeSt: "static-blue", badge: "2 Jatos", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "2 Jatos", r: `USO NASAL\n\n1) RINOSORO INFANTIL ---------------------------------- 1 FR\nAPLICAR 02 JATOS EM CADA NARINA DE 2/2 HORAS E ANTES DAS REFEIÇÕES E DE DORMIR.` }),
        detalhes: {
            indicacao: "Obstrução nasal.",
            dose: "2 jatos em cada narina de 2/2h + antes das refeições e de dormir.",
            atencao: "—"
        }
    },
    "rinosoro_3": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Tópico Nasal)",
        kw: "rinosoro hipertonico 3% spray soro nasal obstrucao nasal", nome: "Rinosoro Hipertônico 3% Spray", apres: "Cloreto de sódio 3%",
        info: "<strong>Conduta:</strong> 1 jato em cada narina de 4/4h.", badgeSt: "static-blue", badge: "1 Jato", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "1 Jato", r: `USO NASAL\n\n1) RINOSORO HIPERTÔNICO SPRAY 3% ---------------------- 1 FR\nAPLICAR 01 JATO EM CADA NARINA DE 4/4 HORAS.` }),
        detalhes: {
            indicacao: "Obstrução nasal.",
            dose: "1 jato em cada narina de 4/4h.",
            atencao: "—"
        }
    },
    "neb_sf": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Nebulização)",
        kw: "nebulizacao soro fisiologico inalacao umidificacao vias aereas", nome: "Nebulização com Soro Fisiológico 0,9%", apres: "SF 0,9%",
        info: "<strong>Conduta:</strong> 5 mL de SF 0,9% de 6/6h por 3 dias.", badgeSt: "static-blue", badge: "5 mL", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "5 mL", r: `NEBULIZAÇÃO\n\n1) SORO FISIOLÓGICO 0,9% ----------------------------- 1 FR\nFAZER NEBULIZAÇÃO COM 5 ML DE SORO FISIOLÓGICO 0,9% DE 6/6 HORAS POR 3 DIAS.` }),
        detalhes: {
            indicacao: "Umidificação das vias aéreas.",
            dose: "5 mL de SF 0,9% por nebulização, de 6/6h, por 3 dias.",
            atencao: "—"
        }
    },
    "antux_xpe": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "antux xarope tosse seca antitussigeno", nome: "Antux Xarope", apres: "1,5 mg / mL",
        info: "<strong>Posologia:</strong> 2-3 anos: 2,5-5 mL de 6/6 a 8/8h; > 3 anos: 10 mL de 6/6h.", badge: "Tosse seca", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            let id = parseFloat(i);
            if (isNaN(id)) return { v: "Digite a idade", r: "Digite a idade: 2-3 anos: 2,5 a 5 mL de 6/6 a 8/8 horas; > 3 anos: 10 mL de 6/6 horas." };
            if (id < 2) return { v: "< 2 anos", r: "ATENÇÃO: sem dose definida para menores de 2 anos." };
            let txt = id <= 3 ? "TOMAR 2,5 A 5 ML A CADA 6 A 8 HORAS SE TOSSE." : "TOMAR 10 ML DE 6/6 HORAS SE TOSSE.";
            return { v: id <= 3 ? "2,5-5 mL" : "10 mL", r: `${recHead}1) ANTUX XAROPE 1,5 MG/ML ---------------------------- 1 FR\n${txt}` };
        },
        detalhes: {
            indicacao: "Tosse seca.",
            dose: "2-3 anos: 2,5-5 mL a cada 6-8h; > 3 anos: 10 mL de 6/6h.",
            atencao: "Sem dose definida para menores de 2 anos."
        }
    },
    "antux_gts": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "antux gotas tosse seca antitussigeno", nome: "Antux Gotas", apres: "30 mg / mL",
        info: "<strong>Posologia:</strong> 2-3 anos: 4-8 gotas; > 3 anos: 15 gotas; adolescente: 30 gotas, de 6/6h.", badge: "Tosse seca", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            let id = parseFloat(i);
            if (isNaN(id)) return { v: "Digite a idade", r: "Digite a idade: 2-3 anos: 4 a 8 gotas; > 3 anos: 15 gotas; adolescente: 30 gotas, de 6/6 horas." };
            if (id < 2) return { v: "< 2 anos", r: "ATENÇÃO: sem dose definida para menores de 2 anos." };
            let g = id <= 3 ? "4 A 8" : id < 12 ? "15" : "30";
            return { v: `${g.replace(' A ', '-')} gts`, r: `${recHead}1) ANTUX GOTAS 30 MG/ML ------------------------------ 1 FR\nTOMAR ${g} GOTAS DE 6/6 HORAS SE TOSSE.` };
        },
        detalhes: {
            indicacao: "Tosse seca.",
            dose: "2-3 anos: 4-8 gotas; > 3 anos: 15 gotas; adolescente: 30 gotas, de 6/6h.",
            atencao: "Sem dose definida para menores de 2 anos. Adolescente considerado a partir de 12 anos."
        }
    },
    "percoff": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "percoff levodropropizina tosse seca antitussigeno xarope", nome: "Percoff Xarope", apres: "6 mg / mL",
        info: "<strong>Posologia:</strong> < 12 anos: 5 mL; > 12 anos: 10 mL, de 8/8h por 5 dias.", badge: "Tosse seca", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => { /* trava de idade (bula) */ if (i !== "" && parseFloat(i) < 2) return { v: "< 2 anos", r: "ATENÇÃO: levodropropizina (Percoff) contraindicada em menores de 2 anos (bula). Não prescrever." }; 
            let id = parseFloat(i);
            let ml = !isNaN(id) && id >= 12 ? 10 : 5;
            let obs = isNaN(id) ? "\n(< 12 anos: 5 mL; > 12 anos: 10 mL.)" : "";
            return { v: ml + " mL", r: `${recHead}1) PERCOFF 6 MG/ML ------------------------------------ 1 FR\nTOMAR ${ml} ML DE 8/8 HORAS POR 5 DIAS.${obs}` };
        },
        detalhes: {
            indicacao: "Tosse seca.",
            dose: "< 12 anos: 5 mL; > 12 anos: 10 mL, de 8/8h por 5 dias.",
            atencao: "—"
        }
    },

    // ===== Faringoamigdalite e Otite média aguda: cards próprios da doença =====
    "amox_faringo": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "amoxicilina faringite amigdalite faringoamigdalite estreptococica estreptococo garganta 10 dias", nome: "Amoxicilina: Faringoamigdalite (10 dias)", apres: "250 mg / 5 mL",
        info: "<strong>Posologia:</strong> 50 mg/kg/dia de 12/12h (25 mg/kg/dose) por 10 dias. Máx. 500 mg/dose (1 g/dia).", badge: "Máx: 500 mg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let v = Math.min(parseFloat(round05(p * 25 / 50)), 10), t = String(v).replace('.', ',');
            /* total do tratamento em mL: 2 doses x 10 dias */
            let tot = Math.ceil(v * 2 * 10);
            return { v: v + " mL", r: `${recHead}1) AMOXICILINA SUSPENSÃO 250 MG/5ML ---------- ${tot} ML\nDAR ${t} ML, VIA ORAL, DE 12/12 HORAS POR 10 DIAS.\nNÃO PARAR ANTES DOS 10 DIAS, MESMO SE MELHORAR.\nCONSERVAR NA GELADEIRA (NÃO NA PORTA).` };
        },
        detalhes: {
            indicacao: "Faringoamigdalite estreptocócica (estreptococo beta-hemolítico do grupo A).",
            dose: "50 mg/kg/dia VO de 12/12h por 10 dias (máx. 500 mg/dose). IDSA: alternativa 50 mg/kg 1 vez ao dia (máx. 1 g).",
            atencao: "10 dias completos (prevenção de febre reumática). Mononucleose: exantema com amoxicilina. Perguntar sobre alergia a penicilina."
        }
    },
    "amox_faringo400": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "amoxicilina 400 faringite amigdalite faringoamigdalite estreptococica estreptococo garganta 10 dias", nome: "Amoxicilina 400 mg: Faringoamigdalite (10 dias)", apres: "400 mg / 5 mL",
        info: "<strong>Posologia:</strong> 50 mg/kg/dia de 12/12h (25 mg/kg/dose) por 10 dias. Máx. 500 mg/dose (1 g/dia).", badge: "Máx: 500 mg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* Mesma dose do amox_faringo (IDSA 2012: 25 mg/kg/dose 12/12h, máx. 500 mg/dose), no frasco de 400 mg/5 mL (80 mg/mL): máx. 6,25 mL. */
            let v = Math.min(parseFloat(round05(p * 25 * 5 / 400)), 6.25), t = String(v).replace('.', ',');
            let tot = Math.ceil(v * 2 * 10);
            return { v: v + " mL", r: `${recHead}1) AMOXICILINA SUSPENSÃO 400 MG/5ML ---------- ${tot} ML\nDAR ${t} ML, VIA ORAL, DE 12/12 HORAS POR 10 DIAS.\nNÃO PARAR ANTES DOS 10 DIAS, MESMO SE MELHORAR.\nCONSERVAR NA GELADEIRA (NÃO NA PORTA).` };
        },
        detalhes: {
            indicacao: "Faringoamigdalite estreptocócica (estreptococo beta-hemolítico do grupo A).",
            dose: "50 mg/kg/dia VO de 12/12h por 10 dias (máx. 500 mg/dose = 6,25 mL do frasco de 400 mg/5 mL). IDSA: alternativa 50 mg/kg 1 vez ao dia (máx. 1 g).",
            atencao: "10 dias completos (prevenção de febre reumática). Mononucleose: exantema com amoxicilina. Perguntar sobre alergia a penicilina."
        }
    },
    "amox_oma": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "amoxicilina dose alta otite media aguda oma ouvido 90 mg 12/12h", nome: "Amoxicilina: Otite Média Aguda (dose alta)", apres: "400 mg / 5 mL",
        info: "<strong>Posologia (AAP 2013):</strong> 90 mg/kg/dia de 12/12h (45 mg/kg/dose). Máx. 2 g/dose (4 g/dia). Duração pela idade: < 2 anos 10 dias; ≥ 2 anos 7 dias (OMA grave: 10 dias).", badge: "Máx: 2 g/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            let v = Math.min(parseFloat(round05(p * 45 * 5 / 400)), 25), t = String(v).replace('.', ',');
            /* duração AAP: < 2 anos (ou idade não informada) 10 dias; >= 2 anos 7 dias */
            let id = parseFloat(String(i).replace(',', '.')), d = (isNaN(id) || id < 2) ? 10 : 7, tot = Math.ceil(v * 2 * d);
            return { v: v + " mL", r: `${recHead}1) AMOXICILINA SUSPENSÃO 400 MG/5ML ---------- ${tot} ML\nDAR ${t} ML, VIA ORAL, DE 12/12 HORAS POR ${d} DIAS.\nCONSERVAR NA GELADEIRA (NÃO NA PORTA).` };
        },
        detalhes: {
            indicacao: "Otite média aguda (1ª escolha).",
            dose: "90 mg/kg/dia VO de 12/12h (máx. 2 g/dose). < 2 anos: 10 dias; ≥ 2 anos: 7 dias; OMA grave: 10 dias (AAP 2013).",
            atencao: "Idade em branco: a receita sai com 10 dias. OMA grave a partir de 2 anos: trocar para 10 dias. Perguntar sobre alergia a penicilina."
        }
    },
    "clav_oma": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "amoxicilina clavulanato dose alta otite media aguda oma falha conjuntivite purulenta betalactamase",
        nome: "Amoxicilina + Clavulanato: Otite Média Aguda (dose alta)", apres: "250 + 62,5 mg / 5 mL",
        info: "<strong>Posologia (Whitebook):</strong> 0,45 a 0,9 mL/kg/dose (45 a 90 mg/kg/dia de amoxicilina) VO de 12/12h por 7 a 10 dias. <em>App: dose alta, 0,9 mL/kg/dose (90 mg/kg/dia).</em> Máx. 2 g de amoxicilina/dose. Duração: < 2 anos 10 dias; ≥ 2 anos 7 dias (OMA grave: 10 dias).", badge: "Máx: 2 g/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            /* Whitebook: 250+62,5 mg/5 mL, 0,9 mL/kg/dose (90 mg/kg/dia) de 12/12h. Teto 2 g de amoxicilina/dose = 40 mL (pedido do Dr. Jonas, 11/2026: um frasco só) */
            let v = Math.min(parseFloat(round05(p * 0.9)), 40), t = String(v).replace('.', ',');
            let id = parseFloat(String(i).replace(',', '.')), d = (isNaN(id) || id < 2) ? 10 : 7, tot = Math.ceil(v * 2 * d);
            return { v: v + " mL", r: `${recHead}1) AMOXICILINA + CLAVULANATO 250+62,5 MG/5ML ---- ${tot} ML\nDAR ${t} ML, VIA ORAL, DE 12/12 HORAS POR ${d} DIAS.\nCONSERVAR NA GELADEIRA (NÃO NA PORTA).` };
        },
        detalhes: {
            indicacao: "Otite média aguda com risco de bactéria produtora de betalactamase: betalactâmico nos últimos 30 dias, conjuntivite purulenta, perfuração timpânica espontânea, ou sem melhora em 48–72 h de amoxicilina.",
            dose: "0,45 a 0,9 mL/kg/dose (45 a 90 mg/kg/dia de amoxicilina) VO de 12/12h por 7 a 10 dias (Whitebook). O app usa 90 mg/kg/dia. < 2 anos: 10 dias; ≥ 2 anos: 7 dias.",
            atencao: "Um frasco só (250 + 62,5 mg/5 mL). Idade em branco: 10 dias. Dose máxima usada: 2 g de amoxicilina por dose (40 mL)."
        }
    },
    "cef_oma": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar / UBS (Vias Injetáveis)",
        kw: "ceftriaxona im otite media aguda oma falha vomitos 3 dias intramuscular", nome: "Ceftriaxona IM: Otite Média Aguda", apres: "FA 1 g + 3,5 mL Lidocaína 1%",
        info: "<strong>Posologia (AAP 2013):</strong> 50 mg/kg IM 1 vez ao dia. Falha de amoxicilina + clavulanato: 3 dias. Não aceita via oral: 1 dose. Máx. 1 g/dose.", badge: "Máx: 1 g/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* AAP 2013: 50 mg/kg IM 1x/dia, 1 ou 3 dias. 1 g + 3,5 mL de lidocaína 1% (285,7 mg/mL). Teto 1 g. */
            let mg = Math.min(p * 50, 1000), ml = mg / 285.7, t = ml.toFixed(1).replace('.', ','), q = mg >= 1000 ? "1 g = dose máxima" : `${mg.toFixed(0)} mg = 50 mg/kg`;
            return { v: `IM: ${ml.toFixed(1)} mL`, r: `VIA INTRAMUSCULAR (OTITE MÉDIA AGUDA)\n\n Reconstituir 1 FA de Ceftriaxona 1 g com 3,5 mL de lidocaína 1%.\n Aspirar ${t} mL (${q}) e aplicar IM profunda, 1 vez ao dia, por 3 dias.\n\n * Se a indicação for só vômitos/não aceitar via oral: dose única.` };
        },
        detalhes: {
            indicacao: "Otite média aguda com falha de amoxicilina + clavulanato (3 dias) ou que não aceita via oral (1 dose). Alérgico à penicilina sem reação imediata.",
            dose: "50 mg/kg IM 1 vez ao dia (máx. 1 g): 3 dias na falha; 1 dose se não aceita via oral (AAP 2013).",
            atencao: "A versão com lidocaína é só IM, nunca EV. Evitar se houve anafilaxia à penicilina."
        }
    },
    "azitro_faringo": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "azitromicina faringite amigdalite estreptococica alergia penicilina anafilaxia macrolideo 5 dias", nome: "Azitromicina: Faringoamigdalite (alérgico à penicilina)", apres: "200 mg / 5 mL",
        info: "<strong>Posologia:</strong> 12 mg/kg 1 vez ao dia por 5 dias. Máx. 500 mg/dia. Só para alergia grave à penicilina.", badge: "Máx: 500 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let v = Math.min(parseFloat(round05(p * 12 / 40)), 12.5), t = String(v).replace('.', ','), tot = String(+(v * 5).toFixed(1)).replace('.', ',');
            return { v: v + " mL", r: `${recHead}1) AZITROMICINA SUSPENSÃO 200 MG/5ML ---------- ${tot} ML\nDAR ${t} ML, VIA ORAL, 1 VEZ AO DIA POR 5 DIAS.` };
        },
        detalhes: {
            indicacao: "Faringoamigdalite estreptocócica em alérgico à penicilina (reação imediata/anafilaxia).",
            dose: "12 mg/kg 1 vez ao dia VO por 5 dias (máx. 500 mg/dia) (IDSA 2012).",
            atencao: "Resistência do estreptococo aos macrolídeos em aumento, inclusive no Brasil; menor erradicação que a penicilina. Não usar como 1ª escolha."
        }
    },
    "benza": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar / UBS (Vias Injetáveis)", 
        kw: "penicilina benzatina benzetacil faringite amigdalite antibiotico im", nome: "Penicilina Benzatina (Benzetacil)", apres: "600k e 1.2M UI",
        info: "<strong>Conduta:</strong> IM, dose única. < 27 kg: 600.000 UI | ≥ 27 kg: 1.200.000 UI.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { 
            /* IDSA 2012: < 27 kg 600.000 UI; >= 27 kg 1.200.000 UI */ let f = p >= 27 ? "1.200.000 UI" : "600.000 UI";
            let q = p >= 27 ? "1 FA (1.200.000 UI)" : "1 FA (600.000 UI)";
            return { v: f, r: `VIA INTRAMUSCULAR (UBS / HOSPITAL)\n\n APLICAR ${q} DE PENICILINA BENZATINA (BENZETACIL) IM. AGUARDAR 40 MINUTOS EM OBSERVAÇÃO.` }; 
        },
        detalhes: {
            indicacao: "Faringoamigdalite estreptocócica (dose única).",
            dose: "IM, dose única. < 27 kg: 600.000 UI | ≥ 27 kg: 1.200.000 UI (IDSA 2012).",
            atencao: "Perguntar sobre alergia a penicilina. Manter em observação por 40 minutos."
        }
    },
    // ===== Sinusite bacteriana aguda: cards próprios da doença (AAP 2013 / IDSA 2012) =====
    "amox_sinusite": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "amoxicilina dose alta sinusite rinossinusite bacteriana aguda 10 dias",
        nome: "Amoxicilina: Sinusite Bacteriana Aguda (dose alta)", apres: "400 mg / 5 mL",
        info: "<strong>Posologia (AAP 2013 / IDSA 2012):</strong> 90 mg/kg/dia de 12/12h (45 mg/kg/dose) por 10 dias. Máx. 2 g/dose.", badge: "Máx: 2 g/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* 90 mg/kg/dia de 12/12h por 10 dias; teto 2 g/dose (25 mL). Total do tratamento em mL: 2 doses x 10 dias */
            let v = Math.min(parseFloat(round05(p * 45 * 5 / 400)), 25), t = String(v).replace('.', ','), tot = Math.ceil(v * 2 * 10);
            return { v: v + " mL", r: `${recHead}1) AMOXICILINA SUSPENSÃO 400 MG/5ML ---------- ${tot} ML\nDAR ${t} ML, VIA ORAL, DE 12/12 HORAS POR 10 DIAS.\nCONSERVAR NA GELADEIRA (NÃO NA PORTA).` };
        },
        detalhes: {
            indicacao: "Sinusite bacteriana aguda (1ª escolha).",
            dose: "90 mg/kg/dia VO de 12/12h por 10 dias (máx. 2 g/dose). A AAP aceita 45 mg/kg/dia sem fator de risco e sugere tratar até 7 dias sem sintomas.",
            atencao: "Perguntar sobre alergia a penicilina."
        }
    },
    "clav_sinusite": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "amoxicilina clavulanato dose alta sinusite rinossinusite bacteriana aguda creche menor de 2 anos falha betalactamase",
        nome: "Amoxicilina + Clavulanato: Sinusite Bacteriana Aguda (dose alta)", apres: "250 + 62,5 mg / 5 mL",
        info: "<strong>Posologia (Whitebook, a mesma da OMA):</strong> 0,9 mL/kg/dose (90 mg/kg/dia de amoxicilina) VO de 12/12h por 10 dias (AAP 2013 / IDSA 2012). Máx. 2 g de amoxicilina/dose.", badge: "Máx: 2 g/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* mesma dose do clav_oma (Whitebook 250+62,5, 90 mg/kg/dia), 10 dias; teto 2 g de amoxicilina/dose = 40 mL (pedido do Dr. Jonas, 11/2026: um frasco só) */
            let v = Math.min(parseFloat(round05(p * 0.9)), 40), t = String(v).replace('.', ','), tot = Math.ceil(v * 2 * 10);
            return { v: v + " mL", r: `${recHead}1) AMOXICILINA + CLAVULANATO 250+62,5 MG/5ML ---- ${tot} ML\nDAR ${t} ML, VIA ORAL, DE 12/12 HORAS POR 10 DIAS.\nCONSERVAR NA GELADEIRA (NÃO NA PORTA).` };
        },
        detalhes: {
            indicacao: "Sinusite bacteriana aguda com fator de risco (< 2 anos, creche, antibiótico nos últimos 30 dias, quadro moderado a grave, imunodeprimido) ou falha da amoxicilina em 72 h.",
            dose: "0,9 mL/kg/dose (90 mg/kg/dia de amoxicilina) VO de 12/12h por 10 dias, máx. 2 g de amoxicilina/dose. Dose do Whitebook para a OMA, usada também na sinusite.",
            atencao: "Um frasco só (250 + 62,5 mg/5 mL)."
        }
    },
    "cef_sinusite": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar / UBS (Vias Injetáveis)",
        kw: "ceftriaxona im sinusite rinossinusite bacteriana vomitos nao aceita via oral intramuscular",
        nome: "Ceftriaxona IM: Sinusite Bacteriana Aguda", apres: "FA 1 g + 3,5 mL Lidocaína 1%",
        info: "<strong>Posologia (AAP 2013):</strong> 50 mg/kg IM, dose única, quando vomita ou não aceita via oral. Melhorou em 24 h: seguir com antibiótico oral. Máx. 1 g.", badge: "Máx: 1 g/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* AAP 2013: 50 mg/kg IM/EV dose única; depois VO. 1 g + 3,5 mL de lidocaína 1% (285,7 mg/mL). Teto 1 g. */
            let mg = Math.min(p * 50, 1000), ml = mg / 285.7, t = ml.toFixed(1).replace('.', ','), q = mg >= 1000 ? "1 g = dose máxima" : `${mg.toFixed(0)} mg = 50 mg/kg`;
            return { v: `IM: ${ml.toFixed(1)} mL`, r: `VIA INTRAMUSCULAR (SINUSITE BACTERIANA AGUDA)\n\n Reconstituir 1 FA de Ceftriaxona 1 g com 3,5 mL de lidocaína 1%.\n Aspirar ${t} mL (${q}) e aplicar IM profunda, dose única.\n\n * Reavaliar em 24 h: se melhorou, completar o tratamento com antibiótico oral.` };
        },
        detalhes: {
            indicacao: "Sinusite bacteriana aguda em criança que vomita ou não aceita via oral. Alérgico à penicilina sem reação imediata.",
            dose: "50 mg/kg IM, dose única (máx. 1 g). Melhorou em 24 h: completar com antibiótico oral (AAP 2013).",
            atencao: "A versão com lidocaína é só IM, nunca EV. Evitar se houve anafilaxia à penicilina. Complicação orbitária ou intracraniana: internar e antibiótico EV."
        }
    },
    "oseltamivir": {
        cat: "cat-respiratorio", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "oseltamivir tamiflu influenza gripe sindrome gripal srag antiviral", nome: "Oseltamivir (Tamiflu)", apres: "Cápsulas 30, 45 e 75 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> ≥ 1 ano: ≤ 15 kg 30 mg; > 15-23 kg 45 mg; > 23-40 kg 60 mg; > 40 kg 75 mg, de 12/12h por 5 dias. < 1 ano: 0-8 meses 3 mg/kg; 9-11 meses 3,5 mg/kg, de 12/12h. Iniciar nas primeiras 48 h.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade: a dose do oseltamivir muda antes e depois de 1 ano." };
            let id = parseFloat(String(i).replace(',', '.'));
            if (id < 1 / 12) return { v: "RN", r: "ATENÇÃO: no recém-nascido a dose do oseltamivir depende da idade gestacional (1 a 3 mg/kg 12/12h por 5 dias; ver a ficha). Prescrever pela tabela neonatal." };
            if (id < 1) {
                let mgkg = id < 9 / 12 ? 3 : 3.5, mg = p * mgkg, ml = (mg / 15).toFixed(1).replace('.', ',');
                return { v: `${ml} mL (${Math.round(mg)} mg)`, r: `USO ORAL\n\n1) OSELTAMIVIR 30 MG CÁPSULA ---------- 1 CX\nABRIR 1 CÁPSULA E MISTURAR O PÓ EM 2 ML DE ÁGUA (15 MG/ML). DAR ${ml} ML (${Math.round(mg)} MG) VIA ORAL, DE 12/12 HORAS, POR 5 DIAS. DESPREZAR O QUE SOBRAR.` };
            }
            let mg = p <= 15 ? 30 : p <= 23 ? 45 : p <= 40 ? 60 : 75;
            let cap = mg === 60 ? "2 CÁPSULAS DE 30 MG" : `1 CÁPSULA DE ${mg} MG`;
            return { v: `${mg} mg 12/12h`, r: `USO ORAL\n\n1) OSELTAMIVIR ${mg === 60 ? 30 : mg} MG CÁPSULA ---------- ${mg === 60 ? "2 CX" : "1 CX"}\nTOMAR ${cap} (${mg} MG), VIA ORAL, DE 12/12 HORAS, POR 5 DIAS.` };
        },
        detalhes: {
            indicacao: "Síndrome gripal em < 5 anos (em especial < 2 anos), SRAG e crianças com comorbidades (imunossupressão, nefropatia, cardiopatia, hepatopatia, pneumopatia). Iniciar nas primeiras 48 h.",
            dose: "≥ 1 ano, pelo peso, de 12/12h por 5 dias: ≤ 15 kg 30 mg; > 15 a 23 kg 45 mg; > 23 a 40 kg 60 mg; > 40 kg 75 mg. < 1 ano: 0 a 8 meses 3 mg/kg; 9 a 11 meses 3,5 mg/kg.",
            atencao: "Abaixo de 1 ano: abrir a cápsula de 30 mg em 2 mL de água (15 mg/mL). Recém-nascido: dose pela idade gestacional (ficha). Idade em branco: o card pede a idade."
        },
        ficha: {
            apresentacoes: "Cápsulas de 30 mg, 45 mg e 75 mg. Para 15 mg/mL: cápsula de 30 mg em 2 mL de água, de 45 mg em 3 mL ou de 75 mg em 5 mL.",
            indicacoes: "Síndrome gripal em menores de 5 anos (em especial < 2 anos), SRAG, crianças com comorbidades. Iniciar nas primeiras 48 h de sintomas.",
            dose: "Tratamento (5 dias, 12/12h): ≥ 1 ano: ≤ 15 kg 30 mg; > 15 a 23 kg 45 mg; > 23 a 40 kg 60 mg; > 40 kg 75 mg. 0 a 8 meses: 3 mg/kg; 9 a 11 meses: 3,5 mg/kg. Recém-nascidos: prematuros 1 mg/kg; 37 a < 38 semanas 1 mg/kg; 38 a 40 semanas 1,5 mg/kg; > 40 semanas 3 mg/kg. Profilaxia (10 dias, 1 vez ao dia): mesma dose 1x/dia (não costuma ser recomendada abaixo de 3 meses).",
            via: "Oral.",
            intervalo: "12/12 horas (profilaxia: 1 vez ao dia).",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "terbutalina": {
        cat: "cat-respiratorio", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "terbutalina bricanyl asma grave broncoespasmo subcutaneo infusao continua beta 2", nome: "Terbutalina SC / EV contínua", apres: "Ampola 0,5 mg / mL",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> SC 0,01 mg/kg/dose (máx. 0,4 mg), repetir a cada 15 a 20 min por 3 doses. EV contínua 0,2 a 0,4 mcg/kg/min, podendo chegar a 5 mcg/kg/min.", badge: "SC máx: 0,4 mg", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let f2 = x => x.toFixed(2).replace('.', ','), f1 = x => x.toFixed(1).replace('.', ',');
            let mgSc = Math.min(p * 0.01, 0.4);
            return { v: `SC ${f2(mgSc / 0.5)} mL`, r: `VIA SUBCUTÂNEA / ENDOVENOSA (ASMA GRAVE)\n\nSUBCUTÂNEA (0,01 MG/KG/DOSE, MÁX. 0,4 MG):\n Aspirar ${f2(mgSc / 0.5)} mL (${f2(mgSc)} mg) de terbutalina (0,5 mg/mL) e aplicar SC. Pode repetir a cada 15 a 20 minutos, até 3 doses.\n\nINFUSÃO CONTÍNUA:\n Solução: 6 mL de terbutalina (3 mg) + 24 mL de SG 5% = 30 mL (0,1 mg/mL = 100 mcg/mL).\n Iniciar 0,2 mcg/kg/min = ${f1(p * 0.2 * 0.6)} mL/h (0,4 mcg/kg/min = ${f1(p * 0.4 * 0.6)} mL/h). Aumentar 0,1 a 0,2 mcg/kg/min a cada 30 minutos, até 5 mcg/kg/min (${f1(p * 5 * 0.6)} mL/h).\n Monitorizar PA, FC, FR, glicemia capilar e potássio.` };
        },
        detalhes: {
            indicacao: "Asma grave / broncoespasmo refratário.",
            dose: "SC 0,01 mg/kg/dose (máx. 0,4 mg) a cada 15 a 20 min por 3 doses. EV contínua 0,2 a 0,4 mcg/kg/min, até 5 mcg/kg/min.",
            atencao: "Regra prática: mL/h = peso × dose (mcg/kg/min) × 0,6, com a solução de 3 mg em 30 mL. Hipertensão, hipopotassemia, tremor, taquicardia."
        },
        ficha: {
            apresentacoes: "Ampola 0,5 mg/mL.",
            dose: "SC: 0,01 mg/kg/dose, repetir a cada 15 a 20 min por 3 doses. EV contínua: 0,2 a 0,4 mcg/kg/min, podendo ajustar até 5 mcg/kg/min (aumentar 0,1 a 0,2 mcg/kg/min a cada 30 min).",
            doseMaxima: "SC 0,4 mg/dose; EV 5 mcg/kg/min.",
            via: "Subcutânea ou endovenosa contínua.",
            diluicao: "6 mL (3 mg) + 24 mL de SG 5% = 30 mL (0,1 mg/mL). Regra prática: mL/h = peso × dose × 0,6.",
            efeitosAdversos: "Hipertensão, hipopotassemia, tremor, palpitação, taquicardia, cefaleia, câimbras, náuseas e vômitos.",
            alertasPediatricos: "Monitorizar PA, FC, FR, glicemia capilar e potássio.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026. O manual escreve a ampola e a dose SC em mcg (0,5 mcg/mL; 0,01 mcg/kg); o card usa mg, coerente com o máximo de 0,4 mg do próprio manual e com a bula (a conferir pelo Dr. Jonas)."
        }
    }
});
