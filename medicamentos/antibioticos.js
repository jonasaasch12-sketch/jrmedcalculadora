// =====================================================
// ANTIBIÓTICOS — cards com cat: "cat-antibioticos"
// Cada remédio é um bloco só: card (nome, apresentação, cálculo e texto
// da receita) + "detalhes" (Indicação/Dose/Atenção abaixo do nome) +
// "ficha" (📋 Ficha completa padrão). Onde ele aparece no menu fica em
// medicamentos/menu.js.
// =====================================================
registrarMedicamentos({
    "cef_fssl": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar / UBS (Vias Injetáveis)",
        kw: "ceftriaxona febre sem sinais localizatorios fssl bacteremia oculta im intramuscular antibiotico injetavel",
        nome: "Ceftriaxona IM (Febre sem Sinais Localizatórios)", apres: "FA 1 g + 3,5 mL Lidocaína 1%",
        info: "<strong>Conduta (SBP):</strong> risco de bacteremia oculta (3 a 36 meses): 50 mg/kg IM 1x/dia, com reavaliação diária até o final das culturas.", badge: "Teto: 2 g/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* SBP (Tratado 2017 / DC nº 206, 2025): 50 mg/kg IM 1x/dia. IM: 1 g + 3,5 mL de lidocaína 1% (285,7 mg/mL). Teto do app: 2 g/dia. */
            let mg = Math.min(p * 50, 2000), ml = mg / 285.7, fa = mg > 1000 ? 2 : 1;
            return { v: `IM: ${ml.toFixed(1)} mL`, r: `VIA INTRAMUSCULAR (FEBRE SEM SINAIS LOCALIZATÓRIOS - RISCO DE BACTEREMIA OCULTA)\n\n Reconstituir ${fa} FA de Ceftriaxona 1 g com 3,5 mL de lidocaína 1% cada.\n Aspirar ${ml.toFixed(1)} mL (${mg.toFixed(0)} mg = 50 mg/kg) e aplicar IM profunda, 1 vez ao dia.\n\n * Colher hemocultura antes da 1ª dose. Reavaliação diária até o resultado final das culturas.` };
        },
        detalhes: {
            indicacao: "Febre sem sinais localizatórios, 3 a 36 meses, vacinação incompleta, Tax > 39 °C, leucócitos ≥ 20.000 ou neutrófilos ≥ 10.000 e RX de tórax normal (risco de bacteremia oculta).",
            dose: "50 mg/kg IM 1 vez ao dia, com reavaliação diária até o final das culturas (SBP).",
            atencao: "Colher hemocultura antes. Teto do app: 2 g/dia."
        }
    },
    "amox": {
        cat: "cat-antibioticos", sub: "🏠 Uso Ambulatorial (Vias Orais)", 
        kw: "amoxicilina suspensao pneumonia otite antibiotico oral ambulatorial", nome: "Amoxicilina Suspensão (Regular)", apres: "250 mg / 5 mL",
        info: "<strong>Posologia:</strong> 50 mg/kg/dia de 8/8h por 7 dias.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let v = Math.min(parseFloat(round05((p * 50 * 5) / 750)), 40).toFixed(1) /* teto 40 mL = 2 g/dose = 6 g/dia, a dose máxima diária da bula Amoxil */, tot = Math.ceil(parseFloat(v) * 3 * 7); /* total do tratamento em mL: 3 doses x 7 dias */ return { v: v + " mL", r: `${recHead}1) AMOXICILINA SUSPENSÃO 250 MG/5ML ---------- ${tot} ML\nDAR ${v} ML, VIA ORAL, DE 8/8 HORAS POR 7 DIAS.\nCONSERVAR NA GELADEIRA (NÃO NA PORTA).` }; },
        detalhes: {
            indicacao: "Pneumonia e otite média aguda. Faringoamigdalite estreptocócica: usar o card \"Amoxicilina: Faringoamigdalite (10 dias)\".",
            dose: "50 mg/kg/dia VO de 8/8h por 7 dias.",
            atencao: "Perguntar sobre alergia a penicilina."
        }
    },
    "amox400": {
        cat: "cat-antibioticos", sub: "🏠 Uso Ambulatorial (Vias Orais)", 
        kw: "amoxicilina suspensao 400 oral ambulatorial antibiotico", nome: "Amoxicilina Suspensão (12h)", apres: "400 mg / 5 mL",
        info: "<strong>Posologia:</strong> 50 mg/kg/dia de 12/12h por 7 dias.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let v = Math.min(parseFloat(round05((p * 50 * 5) / 800)), 37.5).toFixed(1) /* teto 37,5 mL = 3 g/dose de 12/12h = 6 g/dia, a dose máxima da bula Amoxil */, tot = Math.ceil(parseFloat(v) * 2 * 7); /* total do tratamento em mL: 2 doses x 7 dias */ return { v: v + " mL", r: `${recHead}1) AMOXICILINA SUSPENSÃO 400 MG/5ML ---------- ${tot} ML\nDAR ${v} ML, VIA ORAL, DE 12/12 HORAS POR 7 DIAS.\nCONSERVAR NA GELADEIRA (NÃO NA PORTA).` }; },
        detalhes: {
            indicacao: "Pneumonia e otite média aguda. Faringoamigdalite estreptocócica: usar o card \"Amoxicilina: Faringoamigdalite (10 dias)\".",
            dose: "50 mg/kg/dia VO de 12/12h por 7 dias.",
            atencao: "Perguntar sobre alergia a penicilina. Concentração diferente da suspensão de 250 mg/5 mL."
        }
    },
    "clav": {
        cat: "cat-antibioticos", sub: "🏠 Uso Ambulatorial (Vias Orais)", 
        kw: "amoxicilina clavulanato clavulin pneumonia otite antibiotico oral ambulatorial", nome: "Amoxicilina + Clavulanato", apres: "400 mg + 57 mg / 5 mL",
        info: "<strong>Posologia:</strong> 45 mg/kg/dia de 12/12h por 7 dias.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { /* trava de idade (bula) */ if (i !== "" && parseFloat(i) < 2 / 12) return { v: "< 2 meses", r: "ATENÇÃO: amoxicilina + clavulanato BD (400 + 57 mg) liberada a partir de 2 meses (bula). Não prescrever." };  let v = Math.min(parseFloat(round05((p * 45 * 5) / 800)), 11).toFixed(1) /* teto 11 mL = 880 mg de amoxicilina/dose: a bula do Clavulin BD não traz máximo; a dose fixa que ela dá é a do adulto, 875 mg de 12/12h (o limite vem do clavulanato) */, tot = Math.ceil(parseFloat(v) * 2 * 7); /* total do tratamento em mL: 2 doses x 7 dias */ return { v: v + " mL", r: `${recHead}1) AMOXICILINA + CLAVULANATO 400+57 MG/5ML - ${tot} ML\nDAR ${v} ML, VIA ORAL, DE 12/12 HORAS POR 7 DIAS.\nCONSERVAR NA GELADEIRA (NÃO NA PORTA).` }; },
        detalhes: {
            indicacao: "Pneumonia, otite e sinusite com falha à amoxicilina.",
            dose: "45 mg/kg/dia VO de 12/12h por 7 dias.",
            atencao: "Perguntar sobre alergia a penicilina. Pode causar diarreia."
        }
    },
    "cefadroxila": {
        cat: "cat-antibioticos", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "cefadroxila cefamox antibiotico suspensao capsula oral pele faringite amigdalite", nome: "Cefadroxila", apres: "Suspensão 250 mg/5 mL | Cápsula 500 mg",
        info: "<strong>Posologia:</strong> <12a: 12,5-25 mg/kg 12/12h | ≥12a: 1-2 g/dia em 2 tomadas. <em>App: dose média de 18,75 mg/kg/dose.</em>", badge: "Máx: 1 g/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            // Whitebook: <12 anos 12,5-25 mg/kg/dose VO de 12/12h (suspensão 250 mg/5 mL = 50 mg/mL); ≥12 anos 1-2 g/dia em 2 tomadas.
            if (i !== "" && parseFloat(i) >= 12) return { v: "500 mg-1 g", r: `${recHead}1) CEFADROXILA 500 MG CÁPSULA ------------- 1 CX\nTOMAR 1 A 2 CÁPSULAS (500 MG A 1 G), VIA ORAL, DE 12/12 HORAS, POR 10 DIAS.` };
            /* Dose média da faixa (pedido do Dr. Jonas): 18,75 mg/kg/dose. */
            let ml = Math.min(parseFloat(round05(p * 18.75 / 50)), 20).toFixed(1);
            return { v: `${ml} mL`, r: `${recHead}1) CEFADROXILA SUSPENSÃO 250 MG/5 ML ------ 1 FR\nDAR ${ml} ML, VIA ORAL, DE 12/12 HORAS, POR 10 DIAS.` };
        },
        detalhes: {
            indicacao: "Faringite ou amigdalite estreptocócica beta-hemolítica.",
            dose: "<12 anos: 12,5-25 mg/kg/dose VO de 12/12h. ≥12 anos: 1-2 g/dia em 2 tomadas (cápsula 500 mg). Faringoamigdalite: por 10 dias.",
            atencao: "Máximo 1 g por dose. Perguntar sobre alergia a cefalosporinas."
        },
        ficha: {
            indicacoes: "Faringite ou amigdalite estreptocócica beta-hemolítica.",
            dose: "< 12 anos (suspensão oral): 12,5-25 mg/kg VO de 12/12 horas\n≥ 12 anos: 1-2 g/dia VO em 2 tomadas de 12/12 horas, ou em dose única diária\nFaringite ou amigdalite estreptocócica beta-hemolítica (≥ 12 anos, cápsula): 1 g/dia VO em dose única ou de 12/12 horas, por 7-10 dias",
            doseMaxima: "≥ 12 anos: 2 g/dia.",
            apresentacoes: "Suspensão oral; cápsula (indicada para ≥ 12 anos).",
            via: "Oral.",
            intervalo: "12/12 horas ou dose única diária.",
            fonteRevisao: "Whitebook (Afya) - Medicamentos/Bulário: Cefadroxila, atualizado em 13/02/2025."
        }
    },
    "pen_v": {
        cat: "cat-antibioticos", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "penicilina v pen-ve-oral fenoximetilpenicilina faringite otite estreptococo solucao oral", nome: "Penicilina V Solução (Pen-Ve-Oral)", apres: "80.000 UI / mL",
        info: "<strong>Posologia:</strong> 5-12a: 40.000 UI/kg/dia de 12/12h por 10 dias | ≥12a: 2,5-6,3 mL de 6/6 ou 8/8h.", badge: "Máx: 6,3 mL (500.000 UI)", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            // Whitebook: uso acima de 5 anos. 5-12a (infecções estreptocócicas, incluindo otite): 40.000 UI/kg/dia VO de 12/12h por 10 dias.
            // ≥12a (infecções estreptocócicas leves a moderadas): 2,5-6,3 mL (200.000-500.000 UI) VO de 6/6 ou 8/8h por 10 dias. Máx. 6,3 mL/dose.
            if (i === "") return { v: "—", r: "Insira a idade acima." };
            let id = parseFloat(i);
            if (id < 5) return { v: "Contraind.", r: "ATENÇÃO: Penicilina V indicada acima de 5 anos de idade." };
            if (id >= 12) return { v: "2,5-6,3 mL", r: `${recHead}1) PENICILINA V 80.000 UI/ML ---------------- 1 FR\nDAR 2,5 A 6,3 ML (200.000 A 500.000 UI), VIA ORAL, DE 6/6 OU 8/8 HORAS, POR 10 DIAS.` };
            let v = Math.min(parseFloat(round05(p * 0.25)), 6.3).toFixed(1);
            return { v: v + " mL", r: `${recHead}1) PENICILINA V 80.000 UI/ML ---------------- 1 FR\nDAR ${v} ML, VIA ORAL, DE 12/12 HORAS, POR 10 DIAS.` };
        },
        detalhes: {
            indicacao: "Infecções suscetíveis; infecções estreptocócicas (incluindo otite média); tratamento de faringoamigdalite para profilaxia de febre reumática; infecções pneumocócicas leves a moderadas; infecções estafilocócicas de pele e tecidos moles; angina de Vincent; prevenção de febre reumática.",
            dose: "5-12 anos: 40.000 UI/kg/dia VO de 12/12h por 10 dias. ≥12 anos: 2,5-6,3 mL (200.000-500.000 UI) de 6/6 ou 8/8h por 10 dias.",
            atencao: "Uso acima de 5 anos. Máximo 6,3 mL (500.000 UI) por dose. Para prevenção de febre reumática, preferir penicilina G benzatina."
        },
        ficha: {
            indicacoes: "Infecções suscetíveis; infecções estreptocócicas (incluindo otite média); tratamento de faringoamigdalite para profilaxia de febre reumática; infecções estreptocócicas leves a moderadas; infecções pneumocócicas leves a moderadas; infecções estafilocócicas de pele e tecidos moles; angina de Vincent (leves a moderadas); prevenção de febre reumática.",
            dose: "Infecções suscetíveis (5-12 anos): 25.000-90.000 unidades/kg/dia VO de 4/4, 6/6 ou 8/8 horas\nInfecções estreptocócicas, incluindo otite média (5-12 anos): 40.000 unidades/kg/dia VO de 12/12 horas, por 10 dias\nFaringoamigdalite para profilaxia de febre reumática (5-12 anos): 25.000-50.000 unidades/kg/dia VO de 8/8 ou 12/12 horas, por 10 dias\nInfecções estreptocócicas leves a moderadas (≥ 12 anos): 2,5-6,3 mL/dose (200.000-500.000 unidades) VO de 6/6 ou 8/8 horas, por 10 dias\nInfecções pneumocócicas, estafilocócicas de pele e tecidos moles e angina de Vincent (≥ 12 anos): 5-6,3 mL/dose (400.000-500.000 unidades) VO de 6/6 ou 8/8 horas\nPrevenção de febre reumática (≥ 12 anos): 5-6,3 mL VO de 12/12 horas, ininterruptamente",
            doseMaxima: "6,3 mL/dose (500.000 unidades/dose).",
            apresentacoes: "Comprimido 500.000 unidades; solução oral 80.000 unidades/mL.",
            via: "Oral.",
            alertasPediatricos: "Uso acima de 5 anos de idade. O uso de penicilina G benzatina deve ser preconizado para prevenção de febre reumática.",
            fonteRevisao: "Whitebook (Afya) - Drogas Pediátricas: Penicilina V, atualizado em 22/01/2026."
        }
    },
    "smx_tmp": {
        cat: "cat-antibioticos", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "sulfametoxazol trimetoprima bactrim smx tmp antibiotico suspensao itu infeccao urinaria", nome: "Sulfametoxazol + Trimetoprima (Bactrim)", apres: "200 + 40 mg / 5 mL (8 mg TMP/mL)",
        info: "<strong>Posologia (ITU):</strong> 6-12 mg TMP/kg/dia de 12/12h por 7-14 dias. Máx. 20 mL/dose. <em>App: dose média de 9 mg TMP/kg/dia.</em>", badge: "Máx: 20 mL/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            // Whitebook (ITU em Pediatria, ITU afebril): 6-12 mg de TMP/kg/dia (0,75-1,5 mL/kg/dia) VO de 12/12h, por 7-14 dias. Máximo 20 mL (160 mg TMP) por dose. A partir de 2 meses.
            if (i !== "" && parseFloat(i) < 0.17) return { v: "Contraind.", r: "ATENÇÃO: Sulfametoxazol + Trimetoprima a partir de 2 meses de idade." };
            /* Dose média da faixa: 9 mg TMP/kg/dia = 4,5 mg TMP/kg/dose. */
            let ml = Math.min(parseFloat(round05(p * 4.5 / 8)), 20).toFixed(1);
            return { v: `${ml} mL`, r: `${recHead}1) SULFAMETOXAZOL + TRIMETOPRIMA 200+40 MG/5 ML -- 1 FR\nDAR ${ml} ML, VIA ORAL, DE 12/12 HORAS, POR 7 A 14 DIAS.` };
        },
        detalhes: {
            indicacao: "Infecção do trato urinário.",
            dose: "6-12 mg de TMP/kg/dia VO de 12/12h, por 7 a 14 dias.",
            atencao: "Máximo 20 mL (160 mg de TMP) por dose. A partir de 2 meses. Perguntar sobre alergia a sulfa."
        },
        ficha: {
            indicacoes: "Infecção do trato urinário.",
            dose: "Infecção do trato urinário (> 2 meses): 6-12 mg TMP/kg/dia VO de 12/12 horas, por 7-14 dias",
            doseMaxima: "20 mL/dose (160 mg de TMP/dose).",
            apresentacoes: "Suspensão oral 200 mg + 40 mg/5 mL.",
            via: "Oral.",
            intervalo: "12/12 horas.",
            alertasPediatricos: "Uso a partir de 2 meses de idade.",
            fonteRevisao: "Whitebook (Afya) - Drogas Pediátricas: Sulfametoxazol + Trimetoprima, atualizado em 14/08/2025; dose da ITU (6-12 mg TMP/kg/dia) do Whitebook - Infecção do Trato Urinário em Pediatria (out/2026)."
        }
    },
    "metronidazol_vo": {
        cat: "cat-antibioticos", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "metronidazol flagyl suspensao oral giardia ameba anaerobio antibiotico", nome: "Metronidazol Suspensão", apres: "40 mg / mL",
        info: "<strong>Posologia:</strong> 30-40 mg/kg/dia de 8/8h. Peso ÷ 3 mL por dose.", badge: "Máx: 500 mg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let v = Math.min(parseFloat(round05(p / 3)), 12.5).toFixed(1); // teto 500 mg/dose (Whitebook)
            return { v: v + " mL", r: `${recHead}1) METRONIDAZOL SUSPENSÃO 40 MG/ML -------- 1 FR\nDAR ${v} ML, VIA ORAL, DE 8/8 HORAS.` };
        },
        detalhes: {
            indicacao: "Giardíase, amebíase (incluindo abscesso hepático amebiano) e infecções bacterianas anaeróbias; casos leves de infecções por Clostridioides (Clostridium) difficile; infecção de cateter de diálise peritoneal.",
            dose: "15-50 mg/kg/dia VO de 8/8h. O app calcula 40 mg/kg/dia (Peso ÷ 3 mL por dose).",
            atencao: "Máximo 500 mg por dose (12,5 mL). Na infecção por C. difficile, a vancomicina oral é preferida. Gosto metálico e náusea são comuns."
        },
        ficha: {
            indicacoes: "Giardíase, amebíase (incluindo abscesso hepático amebiano) e infecções bacterianas anaeróbias; casos leves de infecções por Clostridioides (Clostridium) difficile; infecção de cateter de diálise peritoneal.",
            dose: "Giardíase, amebíase e infecções anaeróbias: 15-50 mg/kg/dia VO de 8/8 horas\nCasos leves de C. difficile: 30 mg/kg/dia VO de 8/8 horas, por 10-14 dias\nInfecção de cateter de diálise peritoneal: 10 mg/kg/dose VO de 8/8 horas",
            doseMaxima: "C. difficile: 500 mg/dose. Diálise peritoneal: 1.500 mg/dose.",
            via: "Oral.",
            intervalo: "8/8 horas.",
            alertasPediatricos: "O uso em outras parasitoses, como trichomoníase, é raro em pediatria. Na indisponibilidade da fidaxomicina (atual tratamento de escolha), a vancomicina oral é preferida ao metronidazol para C. difficile em crianças, especialmente em casos moderados a graves.",
            ajusteRenal: "Não é necessário ajuste de dose em pacientes em diálise peritoneal contínua ambulatorial.",
            fonteRevisao: "Whitebook (Afya) - Drogas Pediátricas: Metronidazol, atualizado em 05/02/2026."
        }
    },
    "cefdinir": {
        cat: "cat-antibioticos", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "cefdinir tercen terza cefalosporina terceira geracao oral otite faringite amigdalite sinusite pele antibiotico suspensao", nome: "Cefdinir Suspensão (Tercen / Terza)", apres: "250 mg / 5 mL",
        info: "<strong>Posologia (bula):</strong> 14 mg/kg/dia: 7 mg/kg de 12/12h (ou 14 mg/kg 1x/dia, exceto pele), 5 a 10 dias. Máx. 600 mg/dia. A partir de 6 meses.", badge: "Máx: 300 mg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            /* Bula: 7 mg/kg/dose de 12/12h (máx. 600 mg/dia = 300 mg/dose = 6 mL). 250 mg/5 mL = 50 mg/mL. 10 dias (serve a todas as indicações). Frasco 100 mL. */
            let id = parseFloat(String(i).replace(',', '.'));
            if (!isNaN(id) && id < 0.5) return { v: "Contraind.", r: "ATENÇÃO: Cefdinir não tem segurança estabelecida abaixo de 6 meses (bula)." };
            let v = Math.min(parseFloat(round05(p * 7 / 50)), 6), t = String(v).replace('.', ','), tot = Math.ceil(v * 2 * 10), fr = Math.ceil(tot / 100);
            return { v: v + " mL", r: `${recHead}1) CEFDINIR SUSPENSÃO 250 MG/5ML (100 ML) ---------- ${fr} FR\nDAR ${t} ML, VIA ORAL, DE 12/12 HORAS POR 10 DIAS.` };
        },
        detalhes: {
            indicacao: "Otite média aguda, faringoamigdalite, sinusite e infecção de pele não complicada.",
            dose: "Ver 📋 Ficha completa, abaixo.",
            atencao: "A partir de 6 meses. Idade em branco: o card prescreve normalmente. Pode deixar as fezes avermelhadas (com ferro)."
        },
        ficha: {
            apresentacoes: "Pó para suspensão oral 250 mg/5 mL: frasco de 100 mL, com seringa dosadora.",
            indicacoes: "Cefalosporina de 3ª geração oral. Otite média aguda bacteriana, faringite/amigdalite, sinusite maxilar aguda, infecção de pele e tecido mole não complicada.",
            dose: "14 mg/kg/dia (6 meses a 12 anos):\nOtite média aguda e faringite/amigdalite: 7 mg/kg de 12/12 horas por 5 a 10 dias, ou 14 mg/kg 1 vez ao dia por 10 dias.\nSinusite maxilar aguda: 7 mg/kg de 12/12 horas ou 14 mg/kg 1 vez ao dia, por 10 dias.\nInfecção de pele e tecido mole não complicada: 7 mg/kg de 12/12 horas por 10 dias (a dose única diária não foi estudada na pele).\nO app prescreve 7 mg/kg de 12/12 horas por 10 dias.",
            doseMaxima: "600 mg/dia (300 mg/dose de 12/12 horas = 6 mL).",
            via: "Oral, com ou sem alimento.",
            intervalo: "12/12 horas (ou 24/24 horas, exceto na pele).",
            reconstituicao: "Seguir as instruções do frasco (água filtrada até a marca). Agitar antes de usar.",
            alertasPediatricos: "Segurança e eficácia não estabelecidas abaixo de 6 meses.",
            contraindicacoes: "Hipersensibilidade a cefalosporinas. Cautela em alérgicos à penicilina e em história de colite.",
            efeitosAdversos: "Diarreia, náusea, dor abdominal, exantema; fezes avermelhadas quando usado com ferro ou fórmula com ferro; colite por Clostridioides difficile.",
            interacoes: "Antiácidos com alumínio ou magnésio e suplementos de ferro reduzem a absorção: dar o cefdinir 2 horas antes ou depois.",
            ajusteRenal: "TFG < 30 mL/min/1,73 m²: 7 mg/kg/dia 1 vez ao dia (máx. 300 mg/dia).",
            conservacao: "Suspensão reconstituída: seguir o prazo da bula do produto.",
            fonteRevisao: "Bula do Tercen® (cefdinir), Momenta Farma: folheto Memento Clínica Médica (06/2026), enviado pelo Dr. Jonas em 11/2026; bula do Terza® (Eurofarma)."
        }
    },
    "cipro_vo": {
        cat: "cat-antibioticos", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "ciprofloxacino cipro quinolona antibiotico comprimido oral itu infeccao urinaria", nome: "Ciprofloxacino VO", apres: "Comprimido 500 mg",
        info: "<strong>Posologia (ITU):</strong> 10-20 mg/kg/dose de 12/12h. Máx. 750 mg/dose. <em>App: dose média de 15 mg/kg/dose.</em>", badge: "Máx: 750 mg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            // Whitebook (ITU): 10-20 mg/kg/dose VO de 12/12h, por 3-7 dias (cistite) ou 7-14 dias (pielonefrite). Máximo 750 mg/dose.
            /* Dose média da faixa: 15 mg/kg/dose. */
            let mg = Math.min(p * 15, 750);
            return { v: `${mg.toFixed(0)} mg`, r: `${recHead}1) CIPROFLOXACINO 500 MG ------------------- 1 CX\nDAR ${mg.toFixed(0)} MG, VIA ORAL, DE 12/12 HORAS, POR 3 A 7 DIAS (CISTITE) OU 7 A 14 DIAS (PIELONEFRITE).` };
        },
        detalhes: {
            indicacao: "Infecção do trato urinário; profilaxia de doença meningocócica; doença por complexo Mycobacterium avium.",
            dose: "ITU: 10-20 mg/kg/dose VO de 12/12h, por 3-7 dias (cistite) ou 7-14 dias (pielonefrite). Profilaxia de doença meningocócica: 20 mg/kg em dose única (máx. 500 mg).",
            atencao: "Máximo 750 mg por dose. Suspender ao primeiro sinal de dor ou inflamação de tendão ou de neuropatia."
        },
        ficha: {
            indicacoes: "Infecção do trato urinário; profilaxia de doença meningocócica; doença por complexo Mycobacterium avium.",
            dose: "Infecção do trato urinário: 10-20 mg/kg/dose VO de 12/12 horas, por 3-7 dias (cistite) ou 7-14 dias (pielonefrite)\nProfilaxia de doença meningocócica: 20 mg/kg VO em dose única\nComplexo Mycobacterium avium: 10-15 mg/kg/dose VO de 12/12 horas (com outros antibióticos)",
            doseMaxima: "ITU e M. avium: 750 mg/dose. Profilaxia meningocócica: 500 mg.",
            apresentacoes: "Comprimido 500 mg; solução injetável 2 mg/mL.",
            via: "Oral.",
            intervalo: "12/12 horas.",
            alertasPediatricos: "O tratamento com fluoroquinolona deve ser descontinuado ao primeiro sinal de dor ou inflamação do tendão. Procurar atendimento imediato se houver sintomas de neuropatia (dor, queimação, formigamento, dormência ou fraqueza).",
            fonteRevisao: "Whitebook (Afya) - Drogas Pediátricas: Ciprofloxacino, atualizado em 10/11/2025."
        }
    },
    "amicacina": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "amicacina aminoglicosideo antibiotico endovenoso hospitalar injetavel neutropenia", nome: "Amicacina EV", apres: "Ampola 100 mg / 2 mL (50 mg/mL)",
        info: "<strong>Conduta:</strong> 15 mg/kg/dia, 1x ao dia ou de 8/8h. Máx. 1,5 g/dia.", badge: "Máx: 1,5 g/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let dia = Math.min(p * 15, 1500), d8 = dia / 3;
            let op = (mg, h) => `Aspirar ${(mg / 50).toFixed(1)} mL (${mg.toFixed(0)} mg) e diluir em SF 0,9% até ${Math.ceil(mg / 5)} mL (5 mg/mL). Infundir em 30 a 60 min, de ${h}/${h}h.`;
            return { v: `24/24h: ${(dia / 50).toFixed(1)} mL\n8/8h: ${(d8 / 50).toFixed(1)} mL`, r: `VIA ENDOVENOSA (USO HOSPITALAR)\n\nOPÇÃO 1X AO DIA (15 MG/KG):\n ${op(dia, 24)}\n\nOPÇÃO 8/8H (5 MG/KG/DOSE):\n ${op(d8, 8)}` };
        },
        detalhes: {
            indicacao: "Infecções graves por gram-negativos e neutropenia febril (em associação).",
            dose: "15 mg/kg/dia EV, 1x ao dia ou dividido de 8/8h. Diluir a 5 mg/mL em SF 0,9%.",
            atencao: "Máximo 1,5 g/dia. Nefrotóxica e ototóxica: ajustar pelo clearance de creatinina."
        }
    },
    "cefalotina": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "cefalotina keflin cefalotil cefalosporina primeira geracao antibiotico endovenoso intramuscular hospitalar injetavel", nome: "Cefalotina Sódica EV / IM", apres: "Pó para solução injetável 1 g",
        info: "<strong>Conduta:</strong> 20-40 mg/kg IM/EV de 6/6h OU 12-25 mg/kg IM/EV de 4/4h. <em>App: dose média de 30 mg/kg (6/6h) ou 18,5 mg/kg (4/4h).</em>", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            // Whitebook (Pediatria): 20-40 mg/kg IM/EV de 6/6h OU 12-25 mg/kg IM/EV de 4/4h.
            // Reconstituição: EV 1 g em 10 mL AD (100 mg/mL); IM 1 g em 5 mL AD (200 mg/mL). Infusão: diluir em 100 mL de SF 0,9% ou SG 5%, em 30 min.
            let f = n => n.toFixed(1);
            /* Dose média da faixa: 30 mg/kg/dose de 6/6h ou 18,5 mg/kg/dose de 4/4h. */
            let a = p * 30, b = p * 18.5;
            let nFA = Math.max(a, b) > 1000 ? "2 FA (1 g cada)" : "1 FA de 1 g";
            return { v: `6/6h: ${f(a / 100)} mL\n4/4h: ${f(b / 100)} mL`,
                r: `VIA ENDOVENOSA OU INTRAMUSCULAR (USO HOSPITALAR)\n\nOPÇÃO 6/6H (30 MG/KG/DOSE): ${a.toFixed(0)} mg por dose.\nOPÇÃO 4/4H (18,5 MG/KG/DOSE): ${b.toFixed(0)} mg por dose.\n\nEV: Reconstituir ${nFA} em 10 mL de água para injetáveis (100 mg/mL).\n 6/6h: aspirar ${f(a / 100)} mL | 4/4h: aspirar ${f(b / 100)} mL.\n Fazer EV direta em 3 a 5 minutos OU diluir em 100 mL de SF 0,9% ou SG 5% e infundir em 30 minutos.\n\nIM: Reconstituir em 5 mL de água para injetáveis (200 mg/mL).\n 6/6h: aspirar ${f(a / 200)} mL | 4/4h: aspirar ${f(b / 200)} mL.\n Injetar em grande massa muscular (face lateral da coxa).` };
        },
        detalhes: {
            indicacao: "Infecções do trato respiratório; infecções do trato geniturinário; infecções gastrointestinais; infecções da pele e dos tecidos moles; infecções ósseas e articulares; meningite; septicemia; profilaxia em cirurgias.",
            dose: "20-40 mg/kg IM/EV de 6/6h OU 12-25 mg/kg IM/EV de 4/4h. EV direta em 3-5 min ou infusão em 30 min.",
            atencao: "Reconstituir EV 1 g em 10 mL e IM 1 g em 5 mL de água para injetáveis. Infusão: diluir em 100 mL de SF 0,9% ou SG 5% (~9 mg/mL). Monitorar função renal."
        },
        ficha: {
            indicacoes: "Infecções do trato respiratório; infecções do trato geniturinário; infecções gastrointestinais; infecções da pele e dos tecidos moles; infecções ósseas e articulares; meningite; septicemia; profilaxia em cirurgias.",
            dose: "Dose usual: 20-40 mg/kg IM/EV de 6/6 horas\nOu: 12-25 mg/kg IM/EV de 4/4 horas",
            apresentacoes: "Pó para solução injetável 1 g. Nomes comerciais: Cefalotil®, Cefariston®, Kefalomax®, Keflin Neutro®.",
            via: "Endovenosa ou intramuscular.",
            intervalo: "6/6 horas ou 4/4 horas.",
            reconstituicao: "IM: 1 g em 5 mL de água para injetáveis. EV direta e infusão EV: 1 g em 10 mL de água para injetáveis.",
            diluicao: "Infusão EV: diluir em 100 mL de SF 0,9% ou SG 5%, obtendo concentração final de ~9 mg/mL.",
            infusao: "EV direta: 3-5 minutos. Infusão EV: durante 30 minutos. IM: injetar em grande massa muscular (face lateral da coxa).",
            alertasPediatricos: "Cefalosporina de 1ª geração. Monitoramento: função renal.",
            fonteRevisao: "Whitebook (Afya) - Medicamentos/Bulário: Cefalotina Sódica, atualizado em 21/01/2026."
        }
    },
    "cefepime": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "cefepime maxcef cefalosporina 4 geracao antibiotico endovenoso hospitalar neutropenia febril", nome: "Cefepime EV", apres: "FA 1 g ou 2 g",
        info: "<strong>Conduta:</strong> 50 mg/kg/dose de 8/8h. Máx. 2 g/dose.", badge: "Máx: 2 g/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let mg = Math.min(p * 50, 2000), ml = mg / 100;
            return { v: ml.toFixed(1) + " mL", r: `VIA ENDOVENOSA (USO HOSPITALAR)\n\n Reconstituir o FA a 100 mg/mL (1 g em 10 mL de AD). Aspirar ${ml.toFixed(1)} mL (${mg.toFixed(0)} mg) e rediluir em SF 0,9% até ${Math.ceil(mg / 40)} mL (40 mg/mL). Infundir em 30 min, de 8/8 horas.` };
        },
        detalhes: {
            indicacao: "Neutropenia febril de alto risco e infecções hospitalares graves.",
            dose: "50 mg/kg/dose EV de 8/8h. Rediluir a 40 mg/mL e correr em 30 min.",
            atencao: "Máximo 2 g por dose. Ajustar pelo clearance de creatinina."
        }
    },
    "ceftazidima": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "ceftazidima fortaz cefalosporina pseudomonas antibiotico endovenoso hospitalar neutropenia febril", nome: "Ceftazidima EV", apres: "FA 1 g ou 2 g",
        info: "<strong>Conduta:</strong> 100-150 mg/kg/dia de 8/8h. Máx. 6 g/dia.", badge: "Máx: 6 g/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let m100 = Math.min(p * 100 / 3, 2000), m150 = Math.min(p * 150 / 3, 2000);
            let op = mg => `Aspirar ${(mg / 100).toFixed(1)} mL (${mg.toFixed(0)} mg) do FA reconstituído a 100 mg/mL e rediluir em SF 0,9% até ${Math.ceil(mg / 40)} mL (40 mg/mL). Infundir em 20 min, de 8/8 horas.`;
            return { v: `100: ${(m100 / 100).toFixed(1)} mL\n150: ${(m150 / 100).toFixed(1)} mL`, r: `VIA ENDOVENOSA (USO HOSPITALAR)\n\nOPÇÃO 100 MG/KG/DIA:\n ${op(m100)}\n\nOPÇÃO 150 MG/KG/DIA (NEUTROPENIA FEBRIL):\n ${op(m150)}` };
        },
        detalhes: {
            indicacao: "Infecções por Pseudomonas e neutropenia febril de baixo risco (com amicacina).",
            dose: "100-150 mg/kg/dia EV de 8/8h. Rediluir a 40 mg/mL e correr em 20 min.",
            atencao: "Máximo 6 g/dia (2 g por dose). Ajustar pelo clearance de creatinina."
        }
    },
    "cipro_ev": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "ciprofloxacino cipro quinolona antibiotico endovenoso hospitalar injetavel", nome: "Ciprofloxacino EV", apres: "Solução injetável 2 mg / mL",
        info: "<strong>Conduta:</strong> 10 mg/kg/dose EV de 8/8 ou 12/12h. Máx. 400 mg/dose.", badge: "Máx: 400 mg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            // Whitebook: 10 mg/kg/dose EV de 8/8 ou 12/12h. Máximo 400 mg (200 mL) por dose. Sem diluição, correr em 60 min.
            let mg = Math.min(p * 10, 400), ml = (mg / 2).toFixed(1);
            return { v: ml + " mL", r: `VIA ENDOVENOSA (USO HOSPITALAR)\n\n Infundir ${ml} mL (${mg.toFixed(0)} mg) de Ciprofloxacino 2 mg/mL, sem diluir, em 60 minutos, de 8/8 ou 12/12 horas.` };
        },
        detalhes: {
            indicacao: "Infecções moderadas a graves; fibrose cística (exacerbação pulmonar); endocardite infecciosa; meningite ou ventriculite (agente alternativo); profilaxia para infecção por antraz por inalação (pós-exposição).",
            dose: "10 mg/kg/dose EV de 8/8 ou 12/12h. Fibrose cística: de 8/8h. Sem diluir, em 60 minutos.",
            atencao: "Máximo 400 mg (200 mL) por dose. Suspender ao primeiro sinal de dor ou inflamação de tendão ou de neuropatia."
        },
        ficha: {
            indicacoes: "Infecções moderadas a graves; fibrose cística (exacerbação pulmonar); endocardite infecciosa; meningite ou ventriculite (agente alternativo); profilaxia para infecção por antraz por inalação (pós-exposição).",
            dose: "Infecções moderadas a graves: 10 mg/kg/dose EV de 8/8 ou 12/12 horas\nFibrose cística (exacerbação pulmonar): 10 mg/kg/dose EV de 8/8 horas\nEndocardite infecciosa: 10-15 mg/kg/dose EV de 12/12 horas\nMeningite ou ventriculite: 10 mg/kg/dose EV de 8/8 horas ou 15 mg/kg/dose EV de 12/12 horas\nAntraz por inalação (pós-exposição): 10 mg/kg/dose EV de 12/12 horas",
            doseMaxima: "200 mL/dose (400 mg/dose).",
            apresentacoes: "Comprimido 500 mg; solução injetável 2 mg/mL.",
            via: "Endovenosa.",
            diluicao: "Sem diluição. Correr em 60 minutos.",
            infusao: "60 minutos.",
            alertasPediatricos: "Neonatos: dados limitados. O tratamento com fluoroquinolona deve ser descontinuado ao primeiro sinal de dor ou inflamação do tendão (como inchaço, dificuldade de caminhar). Os pacientes devem procurar atendimento médico imediato se apresentarem sintomas de neuropatia (dor, queimação, formigamento, dormência ou fraqueza).",
            fonteRevisao: "Whitebook (Afya) - Drogas Pediátricas: Ciprofloxacino, atualizado em 10/11/2025."
        }
    },
    "clindamicina": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "clindamicina dalacin lincosamida antibiotico endovenoso intramuscular hospitalar injetavel osteoarticular osteomielite artrite septica pneumonia celulite erisipela pneumocistose", nome: "Clindamicina EV / IM", apres: "Solução injetável 150 mg / mL",
        info: "<strong>Conduta:</strong> 20-40 mg/kg/dia EV/IM de 6/6 ou 8/8h. Máx. 2.700 mg/dia. <em>App: dose média de 30 mg/kg/dia.</em>", badge: "Máx: 2.700 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            // Whitebook (lactentes, crianças e adolescentes): dose usual 20-40 mg/kg/dia EV ou IM de 6/6 ou 8/8h. Máximo 18 mL/dia (2.700 mg/dia).
            // EV: diluir em SF ou SG 5% até 18 mg/mL e infundir em 10-60 min (máx. 30 mg/min). IM: sem diluir, máximo 600 mg/dose.
            let f = n => n.toFixed(2);
            /* Dose média da faixa: 30 mg/kg/dia (7,5 mg/kg/dose de 6/6h ou 10 mg/kg/dose de 8/8h). */
            let o6 = Math.min(p * 7.5, 675), o8 = Math.min(p * 10, 900);
            let ml = mg => mg / 150, tot = mg => mg / 18;
            let ev = (o, h) => `${h}/${h}H: aspirar ${f(ml(o))} mL (${o.toFixed(0)} mg) e completar com SF 0,9% até ${Math.ceil(tot(o))} mL (18 mg/mL).`;
            let im = (o, h) => `${h}/${h}H: ${f(ml(Math.min(o, 600)))} mL IM, sem diluir.`;
            return { v: `6/6h: ${f(ml(o6))} mL\n8/8h: ${f(ml(o8))} mL`,
                r: `CLINDAMICINA 150 MG/ML - DOSE 30 MG/KG/DIA (MÁXIMO 2.700 MG/DIA)\n\nVIA ENDOVENOSA:\n ${ev(o6, 6)}\n ${ev(o8, 8)}\n Infundir em 10 a 60 minutos (máximo 30 mg/minuto).\n\nVIA INTRAMUSCULAR (máximo 600 mg/dose):\n ${im(o6, 6)}\n ${im(o8, 8)}` };
        },
        detalhes: {
            indicacao: "Infecções osteoarticulares; pneumocistose; pneumonia adquirida na comunidade (sem ser por MRSA); infecções cutâneas (celulites, erisipelas).",
            dose: "Dose usual: 20-40 mg/kg/dia EV/IM de 6/6 ou 8/8h. Osteoarticulares: 30-40 mg/kg/dia de 6/6 ou 8/8h. PAC: 40 mg/kg/dia por 5-10 dias. Cutâneas: 25-40 mg/kg/dia de 8/8h. Pneumocistose: 40 mg/kg/dia de 6/6h com primaquina, 21 dias.",
            atencao: "Máximo 2.700 mg/dia (18 mL). EV: diluir a 18 mg/mL em SF ou SG 5%, infundir em 10-60 min (máx. 30 mg/min). IM: máximo 600 mg/dose. Cutâneas e pneumocistose: máximo 600 mg/dose; osteoarticulares: 900 mg/dose."
        },
        ficha: {
            indicacoes: "Infecções osteoarticulares; pneumocistose; pneumonia adquirida na comunidade (sem ser por MRSA); infecções cutâneas (celulites, erisipelas). VO: infecções leves a moderadas; malária; otite média; faringite por Streptococcus do grupo A; pneumocistose (quadros leves); pneumonia (quadros leves); impetigo (MRSA suspeito ou confirmado); infecções por MRSA (ex.: celulite ou erisipela).",
            dose: "Dose usual (EV ou IM): 20-40 mg/kg/dia de 6/6 ou 8/8 horas\nInfecções osteoarticulares: 30-40 mg/kg/dia EV de 6/6 ou 8/8 horas (≥ 2-3 semanas na artrite séptica; ≥ 3-4 semanas na osteomielite)\nPneumocistose: 40 mg/kg/dia EV de 6/6 horas com primaquina, por 21 dias\nPAC (sem MRSA): 40 mg/kg/dia EV de 6/6 ou 8/8 horas, por 5-10 dias\nInfecções cutâneas (celulites, erisipelas): 25-40 mg/kg/dia EV de 8/8 horas\nVO - infecções leves a moderadas: 10-40 mg/kg/dia de 8/8 horas\nVO - otite média: 30-40 mg/kg/dia de 6/6 ou 8/8 horas\nVO - faringite por Streptococcus do grupo A: 21 mg/kg/dia de 8/8 horas, por 10 dias\nVO - pneumonia leve: 30-40 mg/kg/dia de 6/6 ou 8/8 horas\nVO - impetigo (MRSA): 20 mg/kg/dia de 8/8 horas, por 7 dias\nVO - infecções por MRSA (celulite, erisipela): 30-40 mg/kg/dia de 6/6 ou 8/8 horas",
            doseMaxima: "EV: 18 mL/dia (2.700 mg/dia); osteoarticulares 900 mg/dose; pneumocistose e cutâneas 600 mg/dose. IM: 600 mg/dose. VO: 1.800 mg/dia (faringite 300 mg/dose; impetigo 400 mg/dose; MRSA 450 mg/dose; pneumocistose 300-450 mg/dose).",
            apresentacoes: "Comprimido 300 mg; solução injetável 150 mg/mL.",
            via: "Endovenosa, intramuscular ou oral.",
            diluicao: "Uso EV: diluir em SG 5% ou SF para concentração final de 6-18 mg/mL. Uso IM: não é necessária diluição.",
            infusao: "Infundir em 10-60 minutos (máximo: 30 mg/minuto).",
            fonteRevisao: "Whitebook (Afya) - Drogas Pediátricas: Clindamicina, atualizado em 30/10/2025."
        }
    },
    "meropenem": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "meropenem meropenem meronem carbapenemico antibiotico endovenoso hospitalar meningite neutropenia febril fibrose cistica intra-abdominal", nome: "Meropeném EV", apres: "Frasco-ampola 500 mg, 1 g e 2 g",
        info: "<strong>Conduta (≥3 meses):</strong> 20 mg/kg/dose (máx. 1 g) ou 40 mg/kg/dose (máx. 2 g) EV de 8/8h.", badge: "Máx: 1 g ou 2 g/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            // Whitebook (lactentes ≥3 meses, crianças e adolescentes), EV de 8/8h:
            // 20 mg/kg/dose (máx. 1 g): neutropenia febril, intra-abdominais, cutâneas graves, anthrax cutânea (máx. 2 g).
            // 40 mg/kg/dose (máx. 2 g): meningite, anthrax sistêmica, exacerbação pulmonar de fibrose cística.
            // Reconstituir a 50 mg/mL e rediluir em SF 0,9% a 20 mg/mL. Infundir em 15-30 min.
            if (i !== "" && parseFloat(i) < 0.25) return { v: "< 3 meses", r: "ATENÇÃO: Em neonatos e lactentes menores de 3 meses a dose depende da idade gestacional e dos dias de vida. Consultar a tabela do Whitebook." };
            let f = n => n.toFixed(1);
            let a = Math.min(p * 20, 1000), b = Math.min(p * 40, 2000);
            let op = (mg, t) => `${t}:\n Aspirar ${f(mg / 50)} mL (${mg.toFixed(0)} mg) do frasco reconstituído (50 mg/mL) + ${f(mg / 20 - mg / 50)} mL de SF 0,9% (total ${f(mg / 20)} mL, 20 mg/mL). Infundir EV em 15 a 30 minutos, de 8/8 horas.`;
            return { v: `20: ${f(a / 50)} mL\n40: ${f(b / 50)} mL`, r: `VIA ENDOVENOSA (USO HOSPITALAR)\n\nRECONSTITUIÇÃO: 500 mg em 10 mL, 1 g em 20 mL ou 2 g em 40 mL de água para injeção (50 mg/mL).\n\n${op(a, "20 MG/KG/DOSE (NEUTROPENIA FEBRIL, INTRA-ABDOMINAIS, CUTÂNEAS GRAVES) - MÁX. 1 G")}\n\n${op(b, "40 MG/KG/DOSE (MENINGITE, FIBROSE CÍSTICA, ANTHRAX SISTÊMICA) - MÁX. 2 G")}` };
        },
        detalhes: {
            indicacao: "Infecções graves (intra-abdominais complicadas, pele, partes moles e meningite bacteriana); neutropenia febril; exacerbação pulmonar de fibrose cística; anthrax cutânea e sistêmica.",
            dose: "≥3 meses, EV de 8/8h: 20 mg/kg/dose (neutropenia febril, intra-abdominais, cutâneas graves) ou 40 mg/kg/dose (meningite, fibrose cística, anthrax sistêmica). Fibrose cística ≥8 anos: pode infundir em 3 horas.",
            atencao: "Máximo 1 g/dose no esquema de 20 mg/kg e 2 g/dose no de 40 mg/kg. Reconstituir a 50 mg/mL e rediluir a 1-20 mg/mL em SF 0,9% ou SG 5%, infundir em 15-30 min. Menores de 3 meses: dose por idade gestacional."
        },
        ficha: {
            indicacoes: "Antibiótico para infecções graves (intra-abdominais complicadas, pele, partes moles e meningite bacteriana); neutropenia febril; exacerbação pulmonar de fibrose cística; anthrax cutânea e sistêmica.",
            dose: "Neutropenia febril: 20 mg/kg/dose EV de 8/8 horas\nInfecções intra-abdominais: 20 mg/kg/dose EV de 8/8 horas\nInfecções cutâneas graves: 20 mg/kg/dose EV de 8/8 horas\nMeningite: 40 mg/kg/dose EV de 8/8 horas\nExacerbação pulmonar de fibrose cística: 40 mg/kg/dose EV de 8/8 horas (≥ 8 anos: pode infundir em 3 horas)\nAnthrax cutânea: 20 mg/kg/dose EV de 8/8 horas\nAnthrax sistêmica (incluindo meningite): 40 mg/kg/dose EV de 8/8 horas\nNeonatos e < 3 meses: conforme idade gestacional e dias de vida (20-40 mg/kg/dose de 8/8 ou 12/12 horas)",
            doseMaxima: "20 mg/kg/dose: 1 g/dose (anthrax cutânea 2 g/dose). 40 mg/kg/dose: 2 g/dose.",
            apresentacoes: "Frasco-ampola 500 mg, 1.000 mg e 2.000 mg.",
            via: "Endovenosa.",
            intervalo: "8/8 horas.",
            reconstituicao: "Reconstituir o frasco em água para injeção a 50 mg/mL (500 mg em 10 mL, 1.000 mg em 20 mL e 2.000 mg em 40 mL).",
            diluicao: "Rediluir em SF 0,9% ou SG 5% ou 10% para concentração final de 1-20 mg/mL.",
            infusao: "Infundir em 15-30 minutos.",
            alertasPediatricos: "O tempo de tratamento deve ser individualizado conforme o paciente, a doença tratada e o patógeno envolvido. Os dados sobre tempo de tratamento em lactentes menores de 3 meses são limitados.",
            fonteRevisao: "Whitebook (Afya) - Drogas Pediátricas: Meropeném, atualizado em 05/02/2026."
        }
    },
    "metronidazol_ev": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "metronidazol flagyl anaerobio antibiotico endovenoso hospitalar injetavel", nome: "Metronidazol EV", apres: "5 mg / mL (solução pronta)",
        info: "<strong>Conduta:</strong> 30-40 mg/kg/dia de 8/8h. 2 x Peso em mL por dose.", badge: "Máx: 500 mg/dose (100 mL)", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let mg = Math.min(p * 10, 500), ml = (mg / 5).toFixed(1); // teto 500 mg/dose (Whitebook)
            return { v: ml + " mL", r: `VIA ENDOVENOSA (USO HOSPITALAR)\n\n Infundir ${ml} mL (${mg.toFixed(0)} mg) de Metronidazol 5 mg/mL (solução pronta, sem diluir) em 30 a 60 minutos, de 8/8 horas.` };
        },
        detalhes: {
            indicacao: "Prevenção cirúrgica; apendicite; infecções intra-abdominais.",
            dose: "30 mg/kg/dia EV (2 x Peso em mL por dose de 8/8h). Apendicite: 30 mg/kg/dia de 6/6h, por 7 dias somando EV e VO.",
            atencao: "Máximo 500 mg (100 mL) por dose. Solução pronta, sem diluir, em 30 a 60 minutos."
        },
        ficha: {
            indicacoes: "Prevenção cirúrgica; apendicite; infecções intra-abdominais.",
            dose: "Neonatal: ataque 15 mg/kg/dose EV; após 24 h, 7,5 mg/kg/dose; depois conforme a idade gestacional (23-34 semanas: 7,5 mg/kg/dose de 12/12 horas, iniciando 12 h após o ataque)\nPrevenção cirúrgica (< 1.200 g): 7,5 mg/kg/dose EV, 30-60 minutos antes da cirurgia\nPrevenção cirúrgica (≥ 1.200 g, neonatos e crianças): 15 mg/kg/dose EV, 30-60 minutos antes da cirurgia\nApendicite: 30 mg/kg/dia EV de 6/6 horas, por 7 dias (somando EV e VO)",
            doseMaxima: "500 mg/dose (100 mL/dose).",
            apresentacoes: "Frasco de 5 mg/mL.",
            via: "Endovenosa.",
            diluicao: "Não é necessária a diluição.",
            infusao: "Correr em 30-60 minutos. A infusão deve ser a uma velocidade de 5 mL por minuto.",
            alertasPediatricos: "O regime de escolha para apendicite não complicada em crianças é ceftriaxona associada a metronidazol, com transição para amoxicilina-clavulanato oral ou ciprofloxacino-metronidazol.",
            fonteRevisao: "Whitebook (Afya) - Drogas Pediátricas: Metronidazol, atualizado em 05/02/2026."
        }
    },
    "oxacilina": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "oxacilina staphylococcus antibiotico endovenoso hospitalar injetavel pele celulite", nome: "Oxacilina EV", apres: "FA 500 mg",
        info: "<strong>Conduta:</strong> 150-200 mg/kg/dia de 4/4h ou 6/6h. Máx. 1 g/dose.", badge: "Máx: 1 g/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let mg = Math.min(p * 200 / 6, 1000), ml = mg / 100; // 200 mg/kg/dia de 4/4h
            return { v: ml.toFixed(1) + " mL", r: `VIA ENDOVENOSA (USO HOSPITALAR)\n\n Reconstituir o FA a 100 mg/mL (500 mg em 5 mL de AD). Aspirar ${ml.toFixed(1)} mL (${mg.toFixed(0)} mg) e rediluir em SF 0,9% até ${Math.ceil(mg / 10)} mL (10 mg/mL). Administrar de 4/4 horas.` };
        },
        detalhes: {
            indicacao: "Infecções por estafilococo sensível (pele, partes moles, ossos).",
            dose: "150-200 mg/kg/dia EV de 4/4h ou 6/6h. O app calcula 200 mg/kg/dia de 4/4h.",
            atencao: "Máximo 1 g por dose. Rediluir a 10 mg/mL em SF 0,9%."
        }
    },
    "pen_cristalina": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "penicilina cristalina g potassica antibiotico endovenoso hospitalar sifilis meningite", nome: "Penicilina Cristalina EV", apres: "FA 5.000.000 UI (+ 8 mL AD = 500.000 UI/mL)",
        info: "<strong>Conduta:</strong> 200.000 UI/kg/dia de 6/6h. Máx. 24.000.000 UI/dia.", badge: "Máx: 24 milhões UI/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            let ui = Math.min(p * 50000, 6000000), ml = ui / 500000;
            let conc = (i !== "" && parseFloat(i) < 1) ? 50000 : 100000;
            return { v: ml.toFixed(2) + " mL", r: `VIA ENDOVENOSA (USO HOSPITALAR)\n\n Reconstituir 1 FA de 5.000.000 UI com 8 mL de AD (500.000 UI/mL). Aspirar ${ml.toFixed(2)} mL (${ui.toLocaleString('pt-BR')} UI) e rediluir em SF 0,9% até ${Math.ceil(ui / conc)} mL (${conc.toLocaleString('pt-BR')} UI/mL${conc === 50000 ? ", menor de 1 ano" : ""}). Administrar de 6/6 horas.` };
        },
        detalhes: {
            indicacao: "Sífilis congênita, meningite e infecções graves por germes sensíveis.",
            dose: "200.000 UI/kg/dia EV de 6/6h (Peso ÷ 10 mL do FA reconstituído).",
            atencao: "Máximo 24 milhões UI/dia. Rediluir: menor de 1 ano a 50.000 UI/mL, maior de 1 ano a 100.000 UI/mL."
        }
    },
    "vancomicina": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "vancomicina vanco cloridrato glicopeptideo mrsa antibiotico endovenoso hospitalar meningite endocardite cateter neutropenia", nome: "Vancomicina EV", apres: "Frasco-ampola 500 mg e 1 g (reconstituído a 100 mg/mL)",
        info: "<strong>Conduta:</strong> Infecções suscetíveis 45-60 mg/kg/dia EV de 6/6 ou 8/8h. Ajustar pela concentração sérica.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            // Whitebook (lactentes, crianças e adolescentes) - infecções suscetíveis: 45-60 mg/kg/dia EV de 6/6 ou 8/8h, ajustar pela concentração sérica.
            // Reconstituir a 100 mg/mL (500 mg + 5 mL ou 1 g + 10 mL de diluente) e rediluir em SF 0,9% a 5 mg/mL. Infundir lentamente em 60 min.
            let f = n => n.toFixed(1);
            let o6 = [p * 45 / 4, p * 60 / 4], o8 = [p * 45 / 3, p * 60 / 3];
            let op = (o, h) => `${h}/${h}H: ${o[0].toFixed(0)} a ${o[1].toFixed(0)} mg = aspirar ${f(o[0] / 100)} a ${f(o[1] / 100)} mL e completar com SF 0,9% até ${Math.ceil(o[0] / 5)} a ${Math.ceil(o[1] / 5)} mL (5 mg/mL).`;
            return { v: `6/6h: ${f(o6[0] / 100)}-${f(o6[1] / 100)} mL\n8/8h: ${f(o8[0] / 100)}-${f(o8[1] / 100)} mL`,
                r: `VIA ENDOVENOSA (USO HOSPITALAR) - INFECÇÕES SUSCETÍVEIS (45 A 60 MG/KG/DIA)\n\nRECONSTITUIÇÃO: 500 mg + 5 mL ou 1 g + 10 mL de água para diluente (100 mg/mL).\n\n ${op(o6, 6)}\n ${op(o8, 8)}\n\n Infundir lentamente em 60 minutos. Ajustar conforme a concentração sérica.` };
        },
        detalhes: {
            indicacao: "Infecções suscetíveis; endocardite; meningite; infecções graves por MRSA; infecções cutâneas (necrotizantes e piomiosites).",
            dose: "Infecções suscetíveis: 45-60 mg/kg/dia de 6/6 ou 8/8h. Meningite: 60 mg/kg/dia de 6/6h. Endocardite: empírico 60 mg/kg/dia de 6/6h; estreptococo, enterococo e S. aureus 40 mg/kg/dia de 8/8 ou 12/12h, por 4-6 semanas. MRSA grave: 3 meses-12 anos 60-80 mg/kg/dia de 6/6h; ≥12 anos 60-70 mg/kg/dia de 6/6 ou 8/8h. Necrotizantes não MRSA: 10-13 mg/kg/dose de 8/8h.",
            atencao: "Máximo: endocardite 2 g/dia; MRSA grave e piomiosite 3,6 g/dia. Ajustar pela concentração sérica. Rediluir a 5 mg/mL e infundir lentamente em 60 min. Neonatos: dose por idade gestacional (ver Whitebook)."
        },
        ficha: {
            indicacoes: "Infecções suscetíveis; endocardite; meningite; infecções graves por MRSA; infecções cutâneas (infecções necrotizantes não MRSA; infecções necrotizantes e piomiosites MRSA).",
            dose: "Infecções suscetíveis: 45-60 mg/kg/dia EV de 6/6 ou 8/8 horas (ajustar pela concentração sérica)\nEndocardite (empírico): 60 mg/kg/dia EV de 6/6 horas, por 4-6 semanas, com outro antibiótico\nEndocardite (estreptococo, enterococo, S. aureus): 40 mg/kg/dia EV de 8/8 ou 12/12 horas, por 4-6 semanas\nMeningite: 60 mg/kg/dia EV de 6/6 horas\nInfecções graves por MRSA (3 meses-12 anos): 60-80 mg/kg/dia EV de 6/6 horas\nInfecções graves por MRSA (≥ 12 anos): 60-70 mg/kg/dia EV de 6/6 ou 8/8 horas\nInfecções necrotizantes não MRSA: 10-13 mg/kg/dose EV de 8/8 horas\nInfecções necrotizantes e piomiosites MRSA: 60 mg/kg/dia EV de 6/6 horas\nNeonatal (infecções suscetíveis): 15 mg/kg/dose a cada 24 h (≤ 29 semanas), 12/12 h (29-35 semanas) ou 8/8 h (> 35 semanas)",
            doseMaxima: "Endocardite: 2 g/dia. MRSA grave e piomiosite MRSA: 3.600 mg/dia.",
            apresentacoes: "Frasco-ampola 500 mg e 1.000 mg.",
            via: "Endovenosa.",
            reconstituicao: "Diluir 1 frasco para concentração de 100 mg/mL (500 mg + 5 mL ou 1.000 mg + 10 mL de água para diluente).",
            diluicao: "Rediluir para concentração de 5 mg/mL em soro fisiológico.",
            infusao: "Infundir lentamente em 60 minutos.",
            alertasPediatricos: "Ajustar a dose conforme a concentração sérica.",
            fonteRevisao: "Whitebook (Afya) - Drogas Pediátricas: Cloridrato de Vancomicina, atualizado em 30/10/2025."
        }
    },
    // ===== Doença meningocócica: cards próprios (Ministério da Saúde, Guia de Vigilância 2023) =====
    "cef_meningo": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar / UBS (Vias Injetáveis)",
        kw: "ceftriaxona ev meningococcemia doenca meningococica meningite bacteriana sepse purpura petequias 12/12h",
        nome: "Ceftriaxona EV: Doença meningocócica / meningite", apres: "FA 1 g",
        info: "<strong>Posologia (MS):</strong> 100 mg/kg/dia EV de 12/12h (50 mg/kg/dose) por 7 dias. Máx. 4 g/dia (2 g/dose). Iniciar sem atrasar: na 1ª hora.", badge: "Máx: 2 g/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* MS: 100 mg/kg/dia de 12/12h, 7 dias; teto 4 g/dia (2 g/dose). FA 1 g + 10 mL de AD (100 mg/mL); diluição no padrão do app */
            let mg = Math.min(p * 50, 2000), ml = mg / 100, fa = mg > 1000 ? 2 : 1, sf = Math.ceil(Math.max(ml * 2.5, 10));
            let t = ml.toFixed(1).replace('.', ',');
            return { v: `${ml.toFixed(1)} mL 12/12h`, r: `VIA ENDOVENOSA (DOENÇA MENINGOCÓCICA / MENINGITE)\n\n Reconstituir ${fa} FA de Ceftriaxona 1 g em 10 mL de AD cada (100 mg/mL).\n Aspirar ${t} mL (${mg.toFixed(0)} mg${mg >= 2000 ? ' = dose máxima' : ' = 50 mg/kg'}), diluir em ${sf} mL de SF 0,9% e infundir em 30 min, de 12/12h, por 7 dias.\n\n * Colher hemocultura antes, sem atrasar o antibiótico.` };
        },
        detalhes: {
            indicacao: "Doença meningocócica (meningococcemia e/ou meningite) e meningite bacteriana suspeita.",
            dose: "100 mg/kg/dia EV de 12/12h por 7 dias (MS). Máximo 4 g/dia (2 g por dose).",
            atencao: "Não atrasar por exames ou punção lombar. Quem tratou com ceftriaxona não precisa de quimioprofilaxia na alta."
        }
    },
    "dexa_meningite": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar / UBS (Vias Injetáveis)",
        kw: "dexametasona decadron meningite bacteriana corticoide adjuvante surdez pneumococo haemophilus hib",
        nome: "Dexametasona EV: Meningite bacteriana", apres: "Ampola 4 mg/mL",
        info: "<strong>Posologia (IDSA/ESCMID):</strong> 0,15 mg/kg/dose EV de 6/6h por 2 a 4 dias, antes ou junto da 1ª dose do antibiótico. Máx. 10 mg/dose.", badge: "Máx: 10 mg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* IDSA 2004 e ESCMID 2016: 0,15 mg/kg/dose de 6/6h por 2-4 dias (ESCMID: 4 dias), 10-20 min antes ou junto da 1ª dose do antibiótico. Teto do app 10 mg/dose (dose do adulto, ESCMID). Ampola 4 mg/mL. */
            let mg = Math.min(p * 0.15, 10), ml = mg / 4;
            return { v: `${ml.toFixed(2)} mL (${mg.toFixed(1)} mg)`, r: `VIA ENDOVENOSA (MENINGITE BACTERIANA - ADJUVANTE)\n\nDEXAMETASONA 4 MG/ML: FAZER ${ml.toFixed(2)} ML (${mg.toFixed(1)} MG = 0,15 MG/KG) EV DE 6/6 HORAS POR 2 A 4 DIAS.\n1ª DOSE 10 A 20 MINUTOS ANTES OU JUNTO DA 1ª DOSE DO ANTIBIÓTICO.` };
        },
        detalhes: {
            indicacao: "Meningite bacteriana suspeita em lactentes e crianças (benefício na meningite por Hib e por pneumococo), começando antes ou junto do antibiótico.",
            dose: "0,15 mg/kg/dose EV de 6/6h por 2 a 4 dias (IDSA 2004; ESCMID 2016: 4 dias).",
            atencao: "Máximo 10 mg/dose. Não iniciar se o antibiótico já foi feito há mais de 4 h (benefício incerto). Não usar no recém-nascido nem na meningococcemia sem meningite."
        },
        ficha: {
            indicacoes: "Adjuvante na meningite bacteriana aguda em crianças (reduz surdez e sequelas neurológicas).",
            dose: "0,15 mg/kg/dose EV de 6/6 horas por 2 a 4 dias, iniciando 10-20 minutos antes ou junto da 1ª dose do antibiótico",
            doseMaxima: "10 mg/dose (teto do app, dose do adulto na ESCMID 2016).",
            apresentacoes: "Ampola 4 mg/mL.",
            via: "Endovenosa.",
            alertasPediatricos: "Na Cochrane 2015, o corticoide reduziu surdez e sequelas neurológicas (sem reduzir a mortalidade geral), com benefício na meningite por Hib e por pneumococo e em países de alta renda. Pode aumentar a febre recorrente.",
            fonteRevisao: "Tunkel AR et al. IDSA 2004, doi:10.1086/425368 | van de Beek D et al. ESCMID 2016, doi:10.1016/j.cmi.2016.01.007 | Brouwer MC et al. Cochrane 2015, doi:10.1002/14651858.CD004405.pub5"
        }
    },
    "rifampicina_hib": {
        cat: "cat-antibioticos", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "rifampicina quimioprofilaxia haemophilus influenzae tipo b hib meningite contatos comunicantes",
        nome: "Rifampicina: Quimioprofilaxia de Hib (contatos)", apres: "Suspensão 20 mg / mL",
        info: "<strong>Posologia (MS):</strong> < 1 mês: 10 mg/kg/dose · ≥ 1 mês: 20 mg/kg/dose (máx. 600 mg), 1x/dia por 4 dias.", badge: "Máx: 600 mg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            /* MS (Guia de Vigilância, meningite por Hib): < 1 mês 10 mg/kg/dose; >= 1 mês 20 mg/kg/dose (máx. 600 mg) de 24/24h por 4 dias. Suspensão 20 mg/mL. */
            let id = parseFloat(String(i).replace(',', '.')), rn = !isNaN(id) && id < 1 / 12;
            let mg = Math.min(p * (rn ? 10 : 20), 600), v = Math.min(parseFloat(round05(mg / 20)), 30), t = String(v).replace('.', ','), tot = Math.ceil(v * 4);
            let aviso = isNaN(id) ? "\n(MENOR DE 1 MÊS: 10 MG/KG/DOSE.)" : "";
            return { v: v + " mL", r: `${recHead}1) RIFAMPICINA SUSPENSÃO 20 MG/ML ---------- ${tot} ML\nDAR ${t} ML, VIA ORAL, 1 VEZ AO DIA POR 4 DIAS.${aviso}\nAS SECREÇÕES (URINA, LÁGRIMA, SUOR) FICAM ALARANJADAS.` };
        },
        detalhes: {
            indicacao: "Quimioprofilaxia dos contatos de meningite por Haemophilus influenzae tipo b, conforme a vigilância (domicílio com criança < 4 anos não vacinada ou imunodeprimida, creche).",
            dose: "< 1 mês: 10 mg/kg/dose; ≥ 1 mês: 20 mg/kg/dose (máx. 600 mg), 1x/dia por 4 dias (MS).",
            atencao: "A indicação é definida pela vigilância epidemiológica. Gestante não recebe rifampicina. Interage com anticoncepcional oral."
        }
    },
    "rifampicina_profilaxia": {
        cat: "cat-antibioticos", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "rifampicina quimioprofilaxia contatos doenca meningococica meningococcemia meningite comunicantes",
        nome: "Rifampicina: Quimioprofilaxia meningocócica (contatos)", apres: "Suspensão 20 mg / mL",
        info: "<strong>Posologia (MS):</strong> < 1 mês: 5 mg/kg/dose · ≥ 1 mês: 10 mg/kg/dose (máx. 600 mg), de 12/12h por 2 dias.", badge: "Máx: 600 mg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            /* MS: < 1 mês 5 mg/kg/dose; >= 1 mês 10 mg/kg/dose (máx. 600 mg) de 12/12h por 2 dias. Suspensão 20 mg/mL. Total: 4 doses */
            let id = parseFloat(String(i).replace(',', '.')), rn = !isNaN(id) && id < 1 / 12;
            let mg = Math.min(p * (rn ? 5 : 10), 600), v = Math.min(parseFloat(round05(mg / 20)), 30), t = String(v).replace('.', ','), tot = Math.ceil(v * 4);
            let aviso = isNaN(id) ? "\n(MENOR DE 1 MÊS: 5 MG/KG/DOSE.)" : "";
            return { v: v + " mL", r: `${recHead}1) RIFAMPICINA SUSPENSÃO 20 MG/ML ---------- ${tot} ML\nDAR ${t} ML, VIA ORAL, DE 12/12 HORAS POR 2 DIAS (4 DOSES).${aviso}\nAS SECREÇÕES (URINA, LÁGRIMA, SUOR) FICAM ALARANJADAS.` };
        },
        detalhes: {
            indicacao: "Quimioprofilaxia dos contatos próximos de doença meningocócica (domicílio, mesmo dormitório, creche e escola conforme a vigilância, expostos às secreções), de preferência até 48 h. Também o paciente na alta, se não tratou com ceftriaxona.",
            dose: "< 1 mês: 5 mg/kg/dose; ≥ 1 mês: 10 mg/kg/dose (máx. 600 mg), de 12/12h por 2 dias (MS).",
            atencao: "Gestante: preferir ceftriaxona IM. Interage com anticoncepcional oral e outros fármacos. Mancha lentes de contato."
        }
    },
    "cef_profilaxia_meningo": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar / UBS (Vias Injetáveis)",
        kw: "ceftriaxona im quimioprofilaxia contatos doenca meningococica dose unica gestante alternativa rifampicina",
        nome: "Ceftriaxona IM: Quimioprofilaxia meningocócica (contatos)", apres: "FA 1 g + 3,5 mL Lidocaína 1%",
        info: "<strong>Posologia (MS):</strong> dose única IM. < 12 anos: 125 mg · ≥ 12 anos: 250 mg.", badge: "Dose única", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            /* MS: ceftriaxona IM dose única: < 12 anos 125 mg; >= 12 anos 250 mg. 1 g + 3,5 mL lidocaína 1% = 285,7 mg/mL */
            let id = parseFloat(String(i).replace(',', '.'));
            let linha = (mg) => `Aspirar ${(mg / 285.7).toFixed(1).replace('.', ',')} mL (${mg} mg) e aplicar IM, dose única.`;
            let corpo = isNaN(id) ? `< 12 ANOS: ${linha(125)}\n ≥ 12 ANOS: ${linha(250)}` : linha(id >= 12 ? 250 : 125);
            let v = isNaN(id) ? "125 ou 250 mg" : (id >= 12 ? "250 mg" : "125 mg");
            return { v: v, r: `VIA INTRAMUSCULAR (QUIMIOPROFILAXIA - DOENÇA MENINGOCÓCICA)\n\n Reconstituir 1 FA de Ceftriaxona 1 g com 3,5 mL de lidocaína 1%.\n ${corpo}` };
        },
        detalhes: {
            indicacao: "Alternativa à rifampicina na quimioprofilaxia dos contatos (gestantes, contraindicação ou falta da rifampicina).",
            dose: "Dose única IM: < 12 anos 125 mg; ≥ 12 anos 250 mg (MS).",
            atencao: "A versão com lidocaína é só IM. Desprezar o restante do frasco."
        }
    },
    "micafungina_ev": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "micafungina mycamine antifungico equinocandina candidemia candida esofagica profilaxia endovenoso hospitalar", nome: "Micafungina EV", apres: "Frasco-ampola 50 mg e 100 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> ≥ 4 meses e ≤ 40 kg: candidemia 2 mg/kg/dose, esofágica 3 mg/kg/dose, profilaxia 1 mg/kg/dose, EV 24/24h (máx. 150 mg/dia). > 40 kg: 100 mg 24/24h.", badge: "Máx: 150 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade: a micafungina do manual é para 4 meses ou mais." };
            let id = parseFloat(String(i).replace(',', '.'));
            if (id < 4 / 12) return { v: "< 4 meses", r: "ATENÇÃO: o Manual HIAS traz a dose da micafungina só a partir de 4 meses." };
            let f = n => n.toFixed(1).replace('.', ',');
            let op = (mg, t) => { let vol = Math.ceil(mg / 1.5); return `${t}:\n Aspirar ${f(mg / 10)} mL (${f(mg)} mg) do frasco reconstituído (10 mg/mL) e completar com SF 0,9% até ${vol} mL (máx. 1,5 mg/mL). Infundir EV em 1 hora, de 24/24 horas. Usar ${Math.ceil(mg / 50)} FA de 50 mg.`; };
            let rec = "RECONSTITUIÇÃO: cada FA de 50 mg em 5 mL de SF 0,9% (10 mg/mL).";
            if (p > 40) return { v: "100 mg", r: `VIA ENDOVENOSA (USO HOSPITALAR - ANTIFÚNGICO)\n\n${rec}\n\n${op(100, "PESO > 40 KG: 100 MG 24/24H (ATÉ 150 MG/DOSE)")}` };
            let a = Math.min(p * 2, 150), b = Math.min(p * 3, 150), c = Math.min(p * 1, 150);
            return { v: `${f(a / 10)} mL (2 mg/kg)`, r: `VIA ENDOVENOSA (USO HOSPITALAR - ANTIFÚNGICO)\n\n${rec}\n\n${op(a, "CANDIDEMIA: 2 MG/KG/DOSE")}\n\n${op(b, "CANDIDÍASE ESOFÁGICA: 3 MG/KG/DOSE")}\n\n${op(c, "PROFILAXIA DE INFECÇÃO POR CANDIDA: 1 MG/KG/DOSE")}` };
        },
        detalhes: {
            indicacao: "Candidemia, candidíase esofágica e profilaxia de infecção por Candida.",
            dose: "≥ 4 meses e ≤ 40 kg: 2 mg/kg/dose (candidemia), 3 mg/kg/dose (esofágica), 1 mg/kg/dose (profilaxia), EV 24/24h. > 40 kg: 100 mg 24/24h.",
            atencao: "Máximo 150 mg/dia. Resposta inadequada: até 4 mg/kg/dia (≤ 40 kg) ou 200 mg/dia (> 40 kg). Sem ajuste renal. Abaixo de 4 meses: o manual não traz a dose."
        },
        ficha: {
            apresentacoes: "Frasco-ampola 50 mg + 5 mL de SF 0,9% (10 mg/mL) ou 100 mg + 5 mL de SF 0,9% (20 mg/mL).",
            indicacoes: "Candidemia, candidíase esofágica e profilaxia de infecção por Candida.",
            dose: "≥ 4 meses e ≤ 40 kg: candidemia 2 mg/kg/dose 24/24h; candidíase esofágica 3 mg/kg/dose 24/24h; profilaxia 1 mg/kg/dose 24/24h. > 40 kg: 100 mg 24/24h (pode-se considerar 150 mg/dose). Resposta inadequada: até 200 mg/dia (> 40 kg) ou 4 mg/kg/dia (≤ 40 kg).",
            doseMaxima: "150 mg/dia.",
            via: "Endovenosa.",
            intervalo: "24/24 horas.",
            diluicao: "Concentração máxima de infusão 1,5 mg/mL em SF 0,9% ou SG 5%.",
            infusao: "1 hora.",
            ajusteRenal: "Sem ajuste.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "piptazo_ev": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "piperacilina tazobactam tazocin pip tazo antibiotico endovenoso hospitalar pseudomonas fibrose cistica", nome: "Piperacilina + Tazobactam EV (Tazocin)", apres: "Frasco-ampola 2,25 g e 4,5 g",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 240 a 300 mg/kg/dia (de piperacilina) EV de 6/6h ou 8/8h, máx. 16 g/dia. Fibrose cística: 240 a 400 mg/kg/dia 8/8h (máx. 18 g/dia).", badge: "Máx: 16 g/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            let id = i === "" ? null : parseFloat(String(i).replace(',', '.'));
            if (id !== null && id < 1 / 12) return { v: "Neonato", r: "ATENÇÃO: no recém-nascido o Manual HIAS usa 100 mg/kg/dose com intervalo pela idade gestacional e dias de vida (12/12h ou 8/8h). Prescrever pela tabela neonatal." };
            let f = n => n.toFixed(1).replace('.', ',');
            /* 6/6h: dose diária ÷ 4, teto 4 g/dose (= 16 g/dia) */
            let op = (mgkgDia, t) => { let mg = Math.min(p * mgkgDia / 4, 4000); return `${t}:\n Aspirar ${f(mg / 174)} mL (${Math.round(mg)} mg de piperacilina) do frasco reconstituído (174 mg/mL) e completar com SF 0,9% até ${Math.ceil(mg / 40)} mL (máx. 40 mg/mL). Infundir EV em 30 minutos a 2 horas, de 6/6 horas. Usar 1 FA de 4,5 g por dose.`; };
            let a = Math.min(p * 60, 4000);
            return { v: `${f(a / 174)} mL (240/dia)`, r: `VIA ENDOVENOSA (USO HOSPITALAR)\n\nRECONSTITUIÇÃO: 1 FA de 4,5 g em 20 mL (ou 2,25 g em 10 mL) de AD ou SF 0,9% (174 mg/mL de piperacilina).\n\n${op(240, "240 MG/KG/DIA (60 MG/KG/DOSE)")}\n\n${op(300, "300 MG/KG/DIA (75 MG/KG/DOSE)")}` };
        },
        detalhes: {
            indicacao: "Infecções graves hospitalares, inclusive por Pseudomonas; fibrose cística.",
            dose: "240 a 300 mg/kg/dia de piperacilina EV de 6/6h ou 8/8h (o card faz 6/6h). Máx. 16 g/dia.",
            atencao: "Máximo 4 g por dose no esquema de 6/6h (16 g/dia). Fibrose cística: 240 a 400 mg/kg/dia 8/8h (máx. 18 g/dia), infusão de 30 min a 4 h. Recém-nascido: dose da tabela neonatal. Contém sódio (2,79 mEq/g de piperacilina)."
        },
        ficha: {
            apresentacoes: "Frasco-ampola 2,25 g (2 g + 250 mg) e 4,5 g (4 g + 500 mg).",
            indicacoes: "Infecções graves hospitalares; fibrose cística.",
            dose: "240 a 300 mg/kg/dia de piperacilina EV de 6/6h ou 8/8h. Fibrose cística: 240 a 400 mg/kg/dia 8/8h. Neonatos: 100 mg/kg/dose; ≤ 29 semanas: 12/12h até 28 dias e 8/8h depois; 30 a 36 semanas: 12/12h até 14 dias e 8/8h depois; 37 a 44 semanas: 12/12h até 7 dias e 8/8h depois; ≥ 45 semanas: 8/8h.",
            doseMaxima: "16 g/dia (fibrose cística: 18 g/dia).",
            via: "Endovenosa.",
            intervalo: "6/6h ou 8/8h.",
            reconstituicao: "FA 4,5 g + 20 mL de AD ou SF 0,9%; FA 2,25 g + 10 mL (174 mg/mL). Neonatal: FA 4 g + 17 mL de AD (200 mg/mL), rediluir 1 mL + 9 mL de SG 5% (20 mg/mL).",
            diluicao: "Concentração máxima 40 mg/mL em SF 0,9% ou SG 5% (neonatal: 20 mg/mL).",
            infusao: "30 minutos a 2 horas (fibrose cística: 30 minutos a 4 horas).",
            ajusteRenal: "ClCr > 40: sem ajuste. ClCr 20 a 40: 2,25 g de 6/6h (3,375 g de 6/6h se pneumonia nosocomial). ClCr < 20: 2,25 g de 8/8h (2,25 g de 6/6h se pneumonia nosocomial). Hemodiálise: 2,25 g de 12/12h (8/8h se pneumonia nosocomial).",
            alertasPediatricos: "Tazocin 2,25 g contém 2,79 mEq (64 mg) de sódio por grama de piperacilina.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "polimixina_b_ev": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "polimixina b polimixina antibiotico endovenoso hospitalar multirresistente gram negativo", nome: "Polimixina B EV", apres: "Frasco-ampola 500.000 UI (50 mg)",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 15.000 a 30.000 UI/kg/dia EV de 12/12h (máx. 2.000.000 UI/dia ou 200 mg/dia).", badge: "Máx: 2.000.000 UI/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let n = x => Math.round(x).toLocaleString('pt-BR'), f = x => x.toFixed(1).replace('.', ',');
            let op = (uikgDia, t) => { let ui = Math.min(p * uikgDia / 2, 1000000); return `${t}:\n Aspirar ${f(ui / 50000)} mL (${n(ui)} UI) do frasco reconstituído (50.000 UI/mL) e diluir em SG 5% até ${Math.ceil(ui / 1663)} mL (máx. 1.663 UI/mL). Infundir EV em 60 a 120 minutos, de 12/12 horas. Usar ${Math.ceil(ui / 500000)} FA de 500.000 UI.`; };
            let a = Math.min(p * 7500, 1000000);
            return { v: `${f(a / 50000)} mL (15.000/dia)`, r: `VIA ENDOVENOSA (USO HOSPITALAR)\n\nRECONSTITUIÇÃO: cada FA (500.000 UI) em 10 mL de SF 0,9% (50.000 UI/mL).\n\n${op(15000, "15.000 UI/KG/DIA (7.500 UI/KG/DOSE)")}\n\n${op(30000, "30.000 UI/KG/DIA (15.000 UI/KG/DOSE)")}` };
        },
        detalhes: {
            indicacao: "Infecções graves por bactérias Gram-negativas multirresistentes (uso hospitalar).",
            dose: "15.000 a 30.000 UI/kg/dia EV de 12/12h (10.000 UI = 1 mg).",
            atencao: "Máximo 2.000.000 UI/dia (1.000.000 UI por dose). Diluir em SG 5% a no máximo 1.663 UI/mL e correr em 60 a 120 min. Ajustar pela função renal (ver ficha)."
        },
        ficha: {
            apresentacoes: "Frasco-ampola 500.000 UI ou 50 mg (10.000 UI = 1 mg).",
            dose: "EV: 15.000 a 30.000 UI/kg/dia de 12/12h. IM (não recomendado de rotina): 25.000 a 30.000 UI/kg/dia de 4/4h ou 6/6h.",
            doseMaxima: "2.000.000 UI/dia ou 200 mg/dia.",
            via: "Endovenosa (IM não recomendada de rotina).",
            intervalo: "12/12 horas.",
            reconstituicao: "EV: 1 FA + 10 mL de SF 0,9% (50.000 UI/mL). IM: 1 FA + 2 mL de AD.",
            diluicao: "Concentração máxima de infusão 1.663 UI/mL em SG 5%.",
            infusao: "60 a 120 minutos.",
            ajusteRenal: "ClCr > 80: 2,5 mg/kg/dia. ClCr 30 a 80: 1ª dose 2,5 mg/kg/dia, depois 1,0 a 1,5 mg/kg/dia. ClCr < 25: 1ª dose 2,5 mg/kg/dia a cada 2 a 3 dias, depois 1,0 a 1,5 mg/kg/dia. Anúria: 1ª dose 2,5 mg/kg/dia a cada 5 a 7 dias, depois 1,0 a 1,5 mg/kg/dia.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "teicoplanina_ev": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "teicoplanina targocid glicopeptideo antibiotico endovenoso intramuscular hospitalar mrsa estafilococo neutropenia", nome: "Teicoplanina EV/IM", apres: "Frasco-ampola 200 mg e 400 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> > 2 meses a 16 anos: 10 mg/kg/dose 12/12h por 3 doses, depois 6 mg/kg/dose 24/24h (grave ou neutropênico: 10 mg/kg/dose 24/24h). < 2 meses: ataque 16 mg/kg, depois 8 mg/kg 24/24h.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade: a dose da teicoplanina muda antes e depois de 2 meses." };
            let id = parseFloat(String(i).replace(',', '.'));
            let f = x => x.toFixed(1).replace('.', ',');
            let linha = (mg, t, int) => `${t}:\n Aspirar ${f(mg / 133.3)} mL (${Math.round(mg)} mg) do frasco reconstituído (133,3 mg/mL) e completar com SF 0,9% até ${Math.ceil(mg / 10)} mL (máx. 10 mg/mL). Infundir EV em 30 minutos, ${int}. Usar ${Math.ceil(mg / 400)} FA de 400 mg.`;
            let rec = "RECONSTITUIÇÃO: cada FA de 400 mg em 3 mL do diluente próprio (133,3 mg/mL).";
            if (id < 2 / 12) return { v: `${f(p * 16 / 133.3)} mL (ataque)`, r: `VIA ENDOVENOSA (USO HOSPITALAR)\n\n${rec}\n\n${linha(p * 16, "ATAQUE: 16 MG/KG", "dose única no 1º dia")}\n\n${linha(p * 8, "MANUTENÇÃO: 8 MG/KG/DIA", "de 24/24 horas, a partir do 2º dia")}` };
            if (id > 16) return { v: "> 16 anos", r: "ATENÇÃO: o Manual HIAS traz a dose da teicoplanina até 16 anos." };
            return { v: `${f(p * 10 / 133.3)} mL (ataque)`, r: `VIA ENDOVENOSA (USO HOSPITALAR)\n\n${rec}\n\n${linha(p * 10, "ATAQUE: 10 MG/KG/DOSE", "de 12/12 horas, por 3 doses")}\n\n${linha(p * 6, "MANUTENÇÃO: 6 MG/KG/DOSE", "de 24/24 horas")}\n\n${linha(p * 10, "MANUTENÇÃO EM INFECÇÃO GRAVE OU NEUTROPÊNICO: 10 MG/KG/DOSE", "de 24/24 horas")}` };
        },
        detalhes: {
            indicacao: "Infecções graves por Gram-positivos (glicopeptídeo), inclusive em neutropênicos.",
            dose: "> 2 meses a 16 anos: 10 mg/kg/dose 12/12h por 3 doses e depois 6 mg/kg/dose 24/24h (grave ou neutropênico: 10 mg/kg/dose 24/24h). < 2 meses: 16 mg/kg no 1º dia e depois 8 mg/kg/dia.",
            atencao: "O manual não traz dose máxima. Diluir a no máximo 10 mg/mL e correr em 30 min (também pode ser IM). Ajuste renal a partir do 4º dia (ver ficha)."
        },
        ficha: {
            apresentacoes: "Frasco-ampola 200 mg ou 400 mg.",
            dose: "< 2 meses: ataque 16 mg/kg 24/24h no 1º dia; depois 8 mg/kg/dia 24/24h. > 2 meses a 16 anos: 10 mg/kg/dose 12/12h por 3 doses; depois 6 mg/kg/dose EV/IM 24/24h. Infecções graves ou neutropênicos: 10 mg/kg/dose 12/12h por 3 doses; depois 10 mg/kg/dose 24/24h.",
            via: "Endovenosa ou intramuscular.",
            intervalo: "Ataque 12/12h (3 doses); manutenção 24/24h.",
            reconstituicao: "FA 400 mg + 3 mL de diluente próprio (133,3 mg/mL); FA 200 mg + 3 mL (66,6 mg/mL).",
            diluicao: "Concentração máxima 10 mg/mL em SF 0,9%, SG 5% ou RL.",
            infusao: "30 minutos.",
            ajusteRenal: "Reduzir a partir do 4º dia: ClCr 40 a 60: 50% da dose a cada 24h ou 100% a cada 48h. ClCr < 40: 1/3 da dose ou 100% a cada 72h.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "ganciclovir_ev": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "ganciclovir cytovene antiviral citomegalovirus cmv congenito endovenoso hospitalar", nome: "Ganciclovir EV", apres: "Bolsa 1 mg/mL (250 mL)",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> CMV congênito: 6 mg/kg/dose 12/12h. CMV sintomático: indução 5 mg/kg/dose 12/12h por 2 a 3 semanas (até 7,5 mg/kg/dose); manutenção 5 mg/kg/dia 5 a 7 dias/semana.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let f = x => x.toFixed(1).replace('.', ',');
            return { v: `${f(p * 5)} mL (5 mg/kg)`, r: `VIA ENDOVENOSA (USO HOSPITALAR - ANTIVIRAL)\n\nBOLSA PRONTA 1 MG/ML: NÃO PRECISA DILUIR NEM RECONSTITUIR.\n\nCMV CONGÊNITO (NEONATOS E LACTENTES): 6 MG/KG/DOSE:\n Infundir ${f(p * 6)} mL (${f(p * 6)} mg) EV em 1 hora, de 12/12 horas.\n\nCMV SINTOMÁTICO - INDUÇÃO: 5 MG/KG/DOSE:\n Infundir ${f(p * 5)} mL (${f(p * 5)} mg) EV em 1 hora, de 12/12 horas, por 2 a 3 semanas.\n\nMANUTENÇÃO (PROFILAXIA SECUNDÁRIA): 5 MG/KG/DIA:\n Infundir ${f(p * 5)} mL (${f(p * 5)} mg) EV em 1 hora, 1 vez ao dia, 5 a 7 dias por semana.` };
        },
        detalhes: {
            indicacao: "Infecção por citomegalovírus (CMV): congênita e sintomática; profilaxia secundária.",
            dose: "CMV congênito: 6 mg/kg/dose 12/12h (transição para valganciclovir oral, total de 6 meses). CMV sintomático: 5 mg/kg/dose 12/12h por 2 a 3 semanas (pode chegar a 7,5 mg/kg/dose); manutenção 5 mg/kg/dia.",
            atencao: "Bolsa pronta de 1 mg/mL: o volume em mL é igual à dose em mg. Infundir em 1 hora."
        },
        ficha: {
            apresentacoes: "Bolsa de 250 mL a 1 mg/mL (não precisa diluir nem reconstituir).",
            indicacoes: "CMV congênito; infecção sintomática por CMV; manutenção crônica (profilaxia secundária).",
            dose: "CMV congênito (neonatos e lactentes): 6 mg/kg/dose 12/12h, com transição para valganciclovir oral quando possível, até completar 6 meses. CMV sintomático: indução 5 mg/kg/dose 12/12h por 2 a 3 semanas, até resolver viremia e sintomas (se necessário, 7,5 mg/kg/dose 12/12h). Manutenção crônica: 5 mg/kg/dia, 5 a 7 dias por semana, por tempo indeterminado (coinfecção HIV: até TARV por 6 meses com CD4 adequado por 6 meses).",
            via: "Endovenosa.",
            intervalo: "12/12 horas (manutenção: 1 vez ao dia).",
            infusao: "1 hora.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "anfo_convencional": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "anfotericina b convencional desoxicolato fungizon antifungico endovenoso hospitalar", nome: "Anfotericina B Convencional EV", apres: "Frasco-ampola 50 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 1 a 1,5 mg/kg/dia EV 1x/dia (máx. 1,5 mg/kg/dia), concentração máx. 0,1 mg/mL, infundir em 4 a 6 h.", badge: "Máx: 1,5 mg/kg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let f = x => x.toFixed(1).replace('.', ',');
            let op = (mgkg, t) => { let mg = p * mgkg; return `${t}:\n Aspirar ${f(mg / 5)} mL (${f(mg)} mg) do frasco reconstituído (5 mg/mL) e diluir em SG 5% até ${Math.ceil(mg / 0.1)} mL (máx. 0,1 mg/mL). Infundir EV em 4 a 6 horas, 1 vez ao dia. Usar ${Math.ceil(mg / 50)} FA de 50 mg.`; };
            return { v: `${f(p / 5)} mL (1 mg/kg)`, r: `VIA ENDOVENOSA (USO HOSPITALAR - ANTIFÚNGICO)\n\nRECONSTITUIÇÃO: cada FA de 50 mg em 10 mL de AD (5 mg/mL).\n\n${op(1, "1 MG/KG/DIA")}\n\n${op(1.5, "1,5 MG/KG/DIA (DOSE MÁXIMA)")}` };
        },
        detalhes: {
            indicacao: "Infecções fúngicas invasivas (uso hospitalar).",
            dose: "1 a 1,5 mg/kg/dia EV 1 vez ao dia.",
            atencao: "Máximo 1,5 mg/kg/dia. Diluir a no máximo 0,1 mg/mL e correr em 4 a 6 horas. Diluir em SG 5%: a anfotericina precipita em SF 0,9% (bula)."
        },
        ficha: {
            apresentacoes: "Frasco-ampola 50 mg.",
            dose: "1 a 1,5 mg/kg/dia, 1 vez ao dia.",
            doseMaxima: "1,5 mg/kg/dia.",
            via: "Endovenosa.",
            intervalo: "24/24 horas.",
            reconstituicao: "5 mg/mL (50 mg em 10 mL).",
            diluicao: "Concentração máxima 0,1 mg/mL (em SG 5%; não usar SF 0,9%).",
            infusao: "4 a 6 horas.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49 (tabela de antimicrobianos intravenosos), enviado pelo Dr. Jonas em 12/2026. Solvente (SG 5%): bula da anfotericina B."
        }
    },
    "anfo_lipossomal": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "anfotericina b lipossomal ambisome antifungico endovenoso hospitalar", nome: "Anfotericina B Lipossomal EV", apres: "Frasco-ampola 50 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 3 a 5 mg/kg/dia EV 1x/dia (máx. 10 mg/kg/dia), concentração 0,5 a 2 mg/mL, infundir em 2 a 6 h.", badge: "Máx: 10 mg/kg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let f = x => x.toFixed(1).replace('.', ',');
            let op = (mgkg, t) => { let mg = p * mgkg; return `${t}:\n Aspirar ${f(mg / 4)} mL (${f(mg)} mg) do frasco reconstituído (4 mg/mL) e diluir em SG 5% até ${Math.ceil(mg / 1)} mL (1 mg/mL; faixa 0,5 a 2 mg/mL). Infundir EV em 2 a 6 horas, 1 vez ao dia. Usar ${Math.ceil(mg / 50)} FA de 50 mg.`; };
            return { v: `${f(p * 3 / 4)} mL (3 mg/kg)`, r: `VIA ENDOVENOSA (USO HOSPITALAR - ANTIFÚNGICO)\n\nRECONSTITUIÇÃO: cada FA de 50 mg em 12 mL de AD (4 mg/mL).\n\n${op(3, "3 MG/KG/DIA")}\n\n${op(5, "5 MG/KG/DIA")}` };
        },
        detalhes: {
            indicacao: "Infecções fúngicas invasivas (uso hospitalar).",
            dose: "3 a 5 mg/kg/dia EV 1 vez ao dia.",
            atencao: "Máximo 10 mg/kg/dia. Concentração final 0,5 a 2 mg/mL, correr em 2 a 6 horas. Diluir em SG 5% (bula)."
        },
        ficha: {
            apresentacoes: "Frasco-ampola 50 mg.",
            dose: "3 a 5 mg/kg/dia, 1 vez ao dia.",
            doseMaxima: "10 mg/kg/dia.",
            via: "Endovenosa.",
            intervalo: "24/24 horas.",
            reconstituicao: "4 mg/mL (50 mg em 12 mL).",
            diluicao: "Concentração final 0,5 a 2 mg/mL (em SG 5%).",
            infusao: "2 a 6 horas.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49 (tabela de antimicrobianos intravenosos), enviado pelo Dr. Jonas em 12/2026. Solvente (SG 5%): bula da anfotericina B lipossomal."
        }
    },
    "imipenem_ev": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "imipenem cilastatina tienam carbapenemico antibiotico endovenoso hospitalar", nome: "Imipeném + Cilastatina EV", apres: "Frasco-ampola 500 mg + 500 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 60 a 100 mg/kg/dia EV de 6/6h (máx. 100 mg/kg/dia ou 4 g/dia), concentração 5 mg/mL, infundir em 1 h.", badge: "Máx: 4 g/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { /* trava de idade (bula) */ if (i !== "" && parseFloat(i) < 0.25) return { v: "< 3 meses", r: "ATENÇÃO: imipeném + cilastatina só a partir de 3 meses (bula Tienam). Não prescrever." }; 
            let f = x => x.toFixed(1).replace('.', ',');
            let op = (mgkgDia, t) => { let mg = Math.min(p * mgkgDia / 4, 1000); return `${t}:\n Aspirar ${f(mg / 5)} mL (${Math.round(mg)} mg) da solução (5 mg/mL). Infundir EV em 1 hora, de 6/6 horas. Preparar ${Math.ceil(mg / 500)} FA (cada uma em 100 mL).`; };
            return { v: `${f(Math.min(p * 15, 1000) / 5)} mL (60/dia)`, r: `VIA ENDOVENOSA (USO HOSPITALAR)\n\nPREPARO: diluir cada FA (500 mg de imipeném) em 100 mL de SF 0,9% (5 mg/mL).\n\n${op(60, "60 MG/KG/DIA (15 MG/KG/DOSE)")}\n\n${op(100, "100 MG/KG/DIA (25 MG/KG/DOSE)")}` };
        },
        detalhes: {
            indicacao: "Infecções graves hospitalares (carbapenêmico).",
            dose: "60 a 100 mg/kg/dia EV de 6/6h.",
            atencao: "Máximo 4 g/dia (1 g por dose). Concentração 5 mg/mL (até 7 mg/mL), correr em 1 hora."
        },
        ficha: {
            apresentacoes: "Frasco-ampola 500 mg de imipeném + 500 mg de cilastatina.",
            dose: "60 a 100 mg/kg/dia, 4 vezes ao dia.",
            doseMaxima: "100 mg/kg/dia ou 4 g/dia.",
            via: "Endovenosa.",
            intervalo: "6/6 horas.",
            diluicao: "5 mg/mL (concentração máxima 5 a 7 mg/mL).",
            infusao: "1 hora.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49 (tabela de antimicrobianos intravenosos), enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "cefoxitina_ev": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "cefoxitina mefoxin cefalosporina antibiotico endovenoso hospitalar anaerobios intra abdominal", nome: "Cefoxitina EV", apres: "Frasco-ampola 1 g",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 50 a 180 mg/kg/dia EV de 6/6h ou 8/8h (máx. 180 mg/kg/dia ou 12 g/dia), concentração máx. 40 mg/mL, infundir em 1 h.", badge: "Máx: 12 g/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let f = x => x.toFixed(1).replace('.', ',');
            let op = (mgkgDia, t) => { let mg = Math.min(p * mgkgDia / 4, 3000); return `${t}:\n Aspirar ${f(mg / 100)} mL (${Math.round(mg)} mg) do frasco reconstituído (100 mg/mL) e completar com SF 0,9% até ${Math.ceil(mg / 40)} mL (máx. 40 mg/mL). Infundir EV em 1 hora, de 6/6 horas. Usar ${Math.ceil(mg / 1000)} FA de 1 g.`; };
            return { v: `${f(Math.min(p * 12.5, 3000) / 100)} mL (50/dia)`, r: `VIA ENDOVENOSA (USO HOSPITALAR)\n\nRECONSTITUIÇÃO: cada FA de 1 g em 10 mL de AD (100 mg/mL).\n\n${op(50, "50 MG/KG/DIA (12,5 MG/KG/DOSE)")}\n\n${op(180, "180 MG/KG/DIA (45 MG/KG/DOSE) - DOSE MÁXIMA")}` };
        },
        detalhes: {
            indicacao: "Infecções hospitalares com cobertura de anaeróbios (cefalosporina de 2ª geração).",
            dose: "50 a 180 mg/kg/dia EV de 6/6h ou 8/8h (o card faz 6/6h).",
            atencao: "Máximo 12 g/dia (3 g por dose em 6/6h). Concentração máxima 40 mg/mL, correr em 1 hora."
        },
        ficha: {
            apresentacoes: "Frasco-ampola 1 g.",
            dose: "50 a 180 mg/kg/dia, 3 a 4 vezes ao dia.",
            doseMaxima: "180 mg/kg/dia ou 12 g/dia.",
            via: "Endovenosa.",
            intervalo: "6/6h ou 8/8h.",
            reconstituicao: "100 mg/mL.",
            diluicao: "Concentração máxima 40 mg/mL.",
            infusao: "1 hora.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49 (tabela de antimicrobianos intravenosos), enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "pen_procaina": {
        cat: "cat-antibioticos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "penicilina procaina sifilis congenita intramuscular neonato recem nascido", nome: "Penicilina G Procaína IM (Sífilis Congênita)", apres: "Frasco-ampola 400.000 UI",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> sífilis congênita: 50.000 UI/kg/dose IM de 24/24h por 10 dias.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let ui = p * 50000, f = x => x.toFixed(2).replace('.', ',');
            return { v: `${f(ui / 200000)} mL`, r: `VIA INTRAMUSCULAR (SÍFILIS CONGÊNITA)\n\nRECONSTITUIÇÃO: 1 FA (400.000 UI) em 2 mL de AD (200.000 UI/mL).\n\n Aspirar ${f(ui / 200000)} mL (${Math.round(ui).toLocaleString('pt-BR')} UI) e aplicar via IM, de 24/24 horas, por 10 dias.` };
        },
        detalhes: {
            indicacao: "Sífilis congênita.",
            dose: "50.000 UI/kg/dose IM de 24/24h por 10 dias.",
            atencao: "Uso exclusivamente intramuscular."
        },
        ficha: {
            apresentacoes: "Frasco-ampola 400.000 UI.",
            indicacoes: "Sífilis congênita.",
            dose: "50.000 UI/kg/dose de 24/24h por 10 dias.",
            via: "Intramuscular.",
            intervalo: "24/24 horas.",
            reconstituicao: "1 FA + 2 mL de AD.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49 (antibióticos em neonatologia), enviado pelo Dr. Jonas em 12/2026."
        }
    }
});
