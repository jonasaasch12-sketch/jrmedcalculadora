// =====================================================
// ADULTO · INFECÇÕES GRAVES (antibióticos EV hospitalares)
// Grupo B do Guia da UPA 2026 (12/2026). Ajuste renal pela tabela da bula, usando o ClCr da faixa do paciente.
// =====================================================
const AD_ATB_EV = "VIA ENDOVENOSA\n\n";
const adultoClcr = pac => (pac && Number(pac.clcr) > 0 ? Number(pac.clcr) : null);
/* Texto do ajuste renal que entra na receita (vazio quando não há ajuste) */
const adultoTxtRenal = c => (c !== null ? ` (DOSE AJUSTADA PARA CLCR ${Math.round(c)} ML/MIN)` : "");

registrarMedicamentosAdulto({
    "ad_cefepima_ev": {
        cat: "ad-cat-infeccao", nome: "Cefepima 2 g EV (Maxcef)", apres: "Frasco-ampola 1 g ou 2 g",
        kw: "cefepima cefepime maxcef cefalosporina quarta geracao pseudomonas pneumonia hospitalar sepse neutropenia febril",
        calc: pac => {
            const c = adultoClcr(pac);
            let dose = "2 G", freq = "DE 8/8 HORAS", v = "2 g 8/8h";
            if (c !== null && c <= 10) { dose = "1 G"; freq = "1 VEZ AO DIA"; v = "1 g 24/24h"; }
            else if (c !== null && c < 30) { freq = "1 VEZ AO DIA"; v = "2 g 24/24h"; }
            else if (c !== null && c <= 50) { freq = "DE 12/12 HORAS"; v = "2 g 12/12h"; }
            return { v, r: `${AD_ATB_EV}1) CEFEPIMA ${dose}: RECONSTITUIR E DILUIR EM 100 ML DE SF 0,9%, EV EM 30 MINUTOS, ${freq}${c !== null && c <= 50 ? adultoTxtRenal(c) : ""}.` };
        },
        detalhes: { indicacao: "Pneumonia hospitalar ou com risco de Pseudomonas; sepse sem foco definido (com metronidazol); neutropenia febril.", dose: "2 g de 8/8 horas (Guia da UPA e bula, dose máxima do adulto). Ajuste renal da bula: ClCr 30 a 50 → 2 g 12/12h; 11 a 29 → 2 g 24/24h; ≤ 10 → 1 g 24/24h.", atencao: "No rim ruim sem ajuste: risco de encefalopatia e convulsão. Alergia a penicilina ou cefalosporina." },
        ficha: {
            apresentacoes: "Pó para solução injetável 1 g e 2 g.",
            indicacoes: "Pneumonia, infecção urinária complicada, pele, intra-abdominal (com metronidazol), neutropenia febril, meningite.",
            dose: "Adulto: 1 a 2 g de 8/8 ou 12/12 horas conforme a infecção; máximo 2 g de 8/8 horas.",
            doseMaxima: "6 g por dia (2 g de 8/8 horas).",
            via: "Intravenosa (direta em 3 a 5 minutos ou infusão em cerca de 30 minutos) ou intramuscular.",
            diluicao: "Reconstituir 2 g em 10 mL; infusão em SF 0,9% ou SG 5%.",
            contraindicacoes: "Alergia a cefalosporinas, penicilinas ou outros betalactâmicos.",
            ajusteRenal: "Para 2 g de 8/8h: ClCr 30 a 50 → 2 g 12/12h; 11 a 29 → 2 g 24/24h; ≤ 10 → 1 g 24/24h.",
            ajusteHepatico: "Sem ajuste.",
            efeitosAdversos: "Diarreia, exantema, flebite, encefalopatia e convulsão (sobretudo no rim ruim), colite por C. difficile.",
            interacoes: "Aminoglicosídeos e diuréticos de alça (nefrotoxicidade).",
            fonteRevisao: AD_UPA_FONTE("Maxcef (cefepima)", "19 e 76")
        }
    },
    "ad_ceftazidima_ev": {
        cat: "ad-cat-infeccao", nome: "Ceftazidima 1 g EV (Fortaz)", apres: "Frasco-ampola 1 g",
        kw: "ceftazidima fortaz cefalosporina terceira geracao pseudomonas pneumonia hospitalar",
        calc: pac => {
            const c = adultoClcr(pac);
            let dose = "1 G", freq = "DE 8/8 HORAS", v = "1 g 8/8h";
            if (c !== null && c < 6) { dose = "500 MG"; freq = "A CADA 48 HORAS"; v = "500 mg 48/48h"; }
            else if (c !== null && c <= 15) { dose = "500 MG"; freq = "1 VEZ AO DIA"; v = "500 mg 24/24h"; }
            else if (c !== null && c <= 30) { freq = "1 VEZ AO DIA"; v = "1 g 24/24h"; }
            else if (c !== null && c <= 50) { freq = "DE 12/12 HORAS"; v = "1 g 12/12h"; }
            return { v, r: `${AD_ATB_EV}1) CEFTAZIDIMA ${dose}: RECONSTITUIR E DILUIR EM 100 ML DE SF 0,9%, EV EM 30 MINUTOS, ${freq}${c !== null && c <= 50 ? adultoTxtRenal(c) : ""}.` };
        },
        detalhes: { indicacao: "Pneumonia hospitalar (alternativa à cefepima), cobertura de Pseudomonas.", dose: "1 g de 8/8 horas (Guia da UPA e bula: dose ideal para a maioria das infecções). Ajuste renal da bula: ClCr 31 a 50 → 1 g 12/12h; 16 a 30 → 1 g 24/24h; 6 a 15 → 500 mg 24/24h; < 6 → 500 mg 48/48h.", atencao: "Idoso: em geral até 3 g por dia. Pouca ação em gram-positivos (não cobre bem pneumococo e estafilococo)." },
        ficha: {
            apresentacoes: "Pó para solução injetável 1 g + diluente 10 mL.",
            indicacoes: "Infecções graves por gram-negativos, incluindo Pseudomonas: pneumonia, urinária, pele, intra-abdominal, meningite.",
            dose: "1 a 6 g por dia em 2 ou 3 doses; maioria das infecções: 1 g de 8/8 horas ou 2 g de 12/12 horas; grave ou imunossuprimido: 2 g de 8/8 ou 12/12 horas.",
            doseMaxima: "6 g por dia (até 9 g na fibrose cística).",
            via: "Intravenosa ou intramuscular.",
            idosos: "Em geral não passar de 3 g por dia, sobretudo acima de 80 anos.",
            contraindicacoes: "Alergia à ceftazidima ou a outro betalactâmico.",
            ajusteRenal: "ClCr 31 a 50 → 1 g 12/12h; 16 a 30 → 1 g 24/24h; 6 a 15 → 500 mg 24/24h; < 5 → 500 mg 48/48h.",
            efeitosAdversos: "Flebite, diarreia, exantema, eosinofilia, encefalopatia no rim ruim.",
            interacoes: "Aminoglicosídeos e diuréticos potentes (nefrotoxicidade); cloranfenicol (antagonismo).",
            fonteRevisao: AD_UPA_FONTE("Fortaz (ceftazidima)", "19")
        }
    },
    "ad_piperacilina_tazobactam": {
        cat: "ad-cat-infeccao", nome: "Piperacilina + Tazobactam 4,5 g EV (Tazocin)", apres: "Frasco-ampola 4,5 g (4 g + 0,5 g)",
        kw: "piperacilina tazobactam tazocin pip tazo pseudomonas pneumonia hospitalar sepse abdominal",
        calc: pac => {
            const c = adultoClcr(pac);
            let freq = "DE 6/6 HORAS", v = "4,5 g 6/6h";
            if (c !== null && c < 20) { freq = "DE 12/12 HORAS"; v = "4,5 g 12/12h"; }
            else if (c !== null && c <= 40) { freq = "DE 8/8 HORAS"; v = "4,5 g 8/8h"; }
            return { v, r: `${AD_ATB_EV}1) PIPERACILINA + TAZOBACTAM 4,5 G: RECONSTITUIR COM 20 ML E DILUIR EM 100 ML DE SF 0,9%, EV EM 30 MINUTOS, ${freq}${c !== null && c <= 40 ? adultoTxtRenal(c) : ""}.` };
        },
        detalhes: { indicacao: "Pneumonia hospitalar, sepse de foco abdominal, risco de Pseudomonas.", dose: "4,5 g de 6/6 horas na pneumonia hospitalar (Guia da UPA e bula; nas demais infecções a bula usa 4,5 g de 8/8 horas). Ajuste renal da bula: ClCr 20 a 40 → 4,5 g 8/8h; < 20 → 4,5 g 12/12h.", atencao: "Alergia a penicilina contraindica. Cada frasco tem cerca de 260 mg de sódio. Junto com vancomicina aumenta o risco de lesão renal." },
        ficha: {
            apresentacoes: "Pó liófilo 2,25 g e 4,5 g.",
            indicacoes: "Pneumonia hospitalar e comunitária grave, intra-abdominal, pele, urinária complicada, neutropenia febril.",
            dose: "4,5 g de 8/8 horas; pneumonia hospitalar 4,5 g de 6/6 horas (com aminoglicosídeo se Pseudomonas).",
            via: "Só intravenosa, infusão lenta (20 a 30 minutos).",
            diluicao: "Reconstituir 4,5 g com 20 mL (SF 0,9%, água ou SG 5%) e diluir em 50 a 150 mL.",
            contraindicacoes: "Alergia a penicilinas, cefalosporinas ou inibidores de betalactamase.",
            ajusteRenal: "ClCr > 40: sem ajuste; 20 a 40: 4,5 g 8/8h; < 20: 4,5 g 12/12h; hemodiálise: máximo 9 g por dia.",
            ajusteHepatico: "Sem ajuste.",
            efeitosAdversos: "Diarreia, exantema, plaquetopenia e sangramento, hipocalemia, colite por C. difficile.",
            interacoes: "Aminoglicosídeos (inativa no mesmo frasco: dar separado); vancomicina (lesão renal); metotrexato; bloqueadores neuromusculares.",
            fonteRevisao: AD_UPA_FONTE("Tazocin (piperacilina + tazobactam)", "19 e 76")
        }
    },
    "ad_meropenem_ev": {
        cat: "ad-cat-infeccao", nome: "Meropenem 1 g EV", apres: "Frasco-ampola 500 mg ou 1 g",
        kw: "meropenem meronem carbapenem pseudomonas sepse grave pneumonia hospitalar multirresistente",
        calc: pac => {
            const c = adultoClcr(pac);
            let dose = "1 G", freq = "DE 8/8 HORAS", v = "1 g 8/8h";
            if (c !== null && c < 10) { dose = "500 MG"; freq = "1 VEZ AO DIA"; v = "500 mg 24/24h"; }
            else if (c !== null && c <= 25) { dose = "500 MG"; freq = "DE 12/12 HORAS"; v = "500 mg 12/12h"; }
            else if (c !== null && c <= 50) { freq = "DE 12/12 HORAS"; v = "1 g 12/12h"; }
            return { v, r: `${AD_ATB_EV}1) MEROPENEM ${dose}: RECONSTITUIR E DILUIR EM 100 ML DE SF 0,9%, EV EM 30 MINUTOS, ${freq}${c !== null && c <= 50 ? adultoTxtRenal(c) : ""}.` };
        },
        detalhes: { indicacao: "Pneumonia grave com risco de Pseudomonas ou germe resistente; sepse grave.", dose: "1 g de 8/8 horas (Guia da UPA e bula; meningite 2 g de 8/8h). Ajuste renal da bula: ClCr 26 a 50 → 1 g 12/12h; 10 a 25 → 500 mg 12/12h; < 10 → 500 mg 24/24h.", atencao: "Reserve para quando há risco de resistência. Reduz muito o nível do ácido valproico (risco de convulsão)." },
        ficha: {
            apresentacoes: "Pó para solução injetável 500 mg e 1 g.",
            indicacoes: "Pneumonia (inclusive hospitalar), intra-abdominal, urinária complicada, pele, meningite, neutropenia febril.",
            dose: "500 mg a 1 g de 8/8 horas; neutropenia febril 1 g de 8/8h; meningite 2 g de 8/8h; Pseudomonas: pelo menos 1 g de 8/8h.",
            doseMaxima: "6 g por dia.",
            via: "Intravenosa: bolus em cerca de 5 minutos ou infusão em 15 a 30 minutos.",
            contraindicacoes: "Alergia ao meropenem ou a outro carbapenêmico; cuidado na alergia grave a betalactâmicos.",
            ajusteRenal: "ClCr 26 a 50: dose cheia de 12/12h; 10 a 25: meia dose de 12/12h; < 10: meia dose de 24/24h.",
            ajusteHepatico: "Sem ajuste.",
            efeitosAdversos: "Diarreia, exantema, flebite, convulsão (rara), colite por C. difficile.",
            interacoes: "Ácido valproico (queda importante do nível); probenecida.",
            fonteRevisao: AD_UPA_FONTE("Meropeném (genérico)", "19")
        }
    },
    "ad_vancomicina_ev": {
        cat: "ad-cat-infeccao", nome: "Vancomicina EV", apres: "Frasco-ampola 500 mg ou 1 g",
        kw: "vancomicina vancocid glicopeptideo mrsa estafilococo resistente celulite grave pneumonia",
        calc: pac => {
            const p = adultoPeso(pac); if (!p) return adultoPedePeso("a vancomicina");
            const c = adultoClcr(pac);
            const mg = Math.min(Math.round(p * 15 / 250) * 250, 2000), ml = Math.max(100, Math.ceil(mg / 5 / 50) * 50), min = Math.max(60, Math.ceil(mg / 10 / 10) * 10);
            const renal = c !== null && c < 50 ? `\nCLCR ${Math.round(c)} ML/MIN: FAZER ESTA DOSE DE ATAQUE E AJUSTAR AS SEGUINTES PELA TABELA DA BULA E PELA VANCOCINEMIA.` : "";
            return { v: `${mg} mg 12/12h`, r: `${AD_ATB_EV}1) VANCOMICINA ${mg.toLocaleString("pt-BR")} MG (15 MG/KG): DILUIR EM ${ml} ML DE SF 0,9% (NO MÁXIMO 5 MG/ML), EV EM ${min} MINUTOS, DE 12/12 HORAS.${renal}` };
        },
        detalhes: { indicacao: "Suspeita de MRSA: pneumonia grave, celulite ou infecção de pele que não melhorou, sepse com cateter.", dose: "15 mg/kg de 12/12 horas (Guia da UPA; bula: 1 g = 10 a 15 mg/kg de 12/12 horas). Infusão no mínimo em 60 minutos e no máximo 10 mg/min.", atencao: "Infusão rápida: síndrome do homem vermelho e hipotensão. Nefrotoxicidade (maior com pip-tazo e aminoglicosídeo): creatinina e vancocinemia. No rim ruim o intervalo aumenta." },
        ficha: {
            apresentacoes: "Pó para solução injetável 500 mg e 1 g.",
            indicacoes: "Infecções graves por estafilococo resistente à meticilina (MRSA) e gram-positivos em alérgicos a betalactâmicos; colite por C. difficile (via oral).",
            dose: "Adulto com rim normal: 1 g (10 a 15 mg/kg) de 12/12 horas ou 500 mg de 6/6 horas.",
            via: "Só intravenosa em infusão (nunca IM nem EV direta).",
            diluicao: "Reconstituir 500 mg em 10 mL de água; diluir em SF 0,9%, SG 5% ou Ringer lactato, no máximo 5 mg/mL.",
            infusao: "No mínimo 60 minutos e no máximo 10 mg/min.",
            contraindicacoes: "Alergia à vancomicina ou a outro glicopeptídeo.",
            ajusteRenal: "Dose inicial de 15 mg/kg e intervalo conforme o ClCr (tabela da bula); dosar nível sérico.",
            efeitosAdversos: "Síndrome do homem vermelho, nefrotoxicidade, ototoxicidade, neutropenia, flebite.",
            interacoes: "Aminoglicosídeos, piperacilina-tazobactam, anfotericina, diuréticos de alça (nefro e ototoxicidade); anestésicos (reação na infusão).",
            fonteRevisao: AD_UPA_FONTE("Cloridrato de Vancomicina (genérico)", "19 e 23")
        }
    },
    "ad_ciprofloxacino_ev": {
        cat: "ad-cat-infeccao", nome: "Ciprofloxacino EV (Cipro Injetável)", apres: "Bolsa 2 mg/mL (100 mL = 200 mg; 200 mL = 400 mg)",
        kw: "ciprofloxacino cipro injetavel quinolona pielonefrite infeccao urinaria complicada pneumonia pseudomonas infeccao grave",
        opcoes: [
            { id: "itu", rotulo: "Infecção urinária complicada" },
            { id: "resp", rotulo: "Infecção respiratória" },
            { id: "grave", rotulo: "Infecção grave (Pseudomonas)" }
        ],
        calc: (pac, op) => {
            if (op === "resp") return { v: "400 mg 12/12h", r: `${AD_ATB_EV}1) CIPROFLOXACINO 400 MG/200 ML: 1 BOLSA, EV EM 60 MINUTOS, DE 12/12 HORAS, POR 7 A 14 DIAS.` };
            if (op === "grave") return { v: "400 mg 8/8h", r: `${AD_ATB_EV}1) CIPROFLOXACINO 400 MG/200 ML: 1 BOLSA, EV EM 60 MINUTOS, DE 8/8 HORAS, POR NO MÍNIMO 10 DIAS.` };
            return { v: "200 mg 12/12h", r: `${AD_ATB_EV}1) CIPROFLOXACINO 200 MG/100 ML: 1 BOLSA, EV EM 30 A 60 MINUTOS, DE 12/12 HORAS, POR 7 DIAS.` };
        },
        detalhes: {
            indicacao: "Escolha no card: infecção urinária complicada (pielonefrite); infecção respiratória; infecção grave com risco de vida (Pseudomonas, Staphylococcus, Streptococcus).",
            dose: "Dose usual: 100 a 400 mg EV de 12/12 horas, no máximo 400 mg de 8/8 horas. Infecção urinária complicada: 200 mg de 12/12 horas por 7 dias. Respiratória: 200 a 400 mg de 12/12 horas por 7 a 14 dias (o card usa 400 mg). Grave: 400 mg de 8/8 horas por no mínimo 10 dias (Whitebook).",
            atencao: "Infusão lenta (30 a 60 minutos). Acompanhar a função renal (ajustar a dose na insuficiência renal), glicemia em diabéticos e o QT. Risco de tendinite e ruptura de tendão (idoso, corticoide, transplantado), neuropatia, convulsão e confusão, dissecção de aorta. Contraindicado na amamentação; usar com cautela no idoso."
        },
        ficha: {
            apresentacoes: "Solução para infusão 2 mg/mL: bolsas de 100 mL (200 mg) e 200 mL (400 mg). Comprimidos de 250 e 500 mg (ver o card oral).",
            indicacoes: "Infecções respiratórias, urinárias, gonorreia, diarreia, otite média, sinusite e infecções graves com risco de vida; antraz após exposição.",
            dose: "Usual: 100 a 400 mg EV de 12/12 horas. Respiratória: 200 a 400 mg de 12/12 h por 7 a 14 dias. Urinária não complicada: 100 mg de 12/12 h por 7 dias; complicada: 200 mg de 12/12 h por 7 dias. Diarreia: 200 mg de 12/12 h. Grave: 400 mg de 8/8 h por no mínimo 10 dias. Antraz: 400 mg de 12/12 h por 60 dias.",
            doseMaxima: "400 mg de 8/8 horas.",
            via: "Intravenosa, infusão lenta de 30 a 60 minutos.",
            gestacao: "Categoria C. Amamentação: contraindicado.",
            idosos: "Usar com cautela (tendão, QT, confusão).",
            efeitosAdversos: "Náusea, diarreia (inclusive colite por Clostridioides difficile), reação no local da infusão, fotossensibilidade, tendinite e ruptura de tendão, neuropatia periférica, convulsão, confusão, alteração da glicemia, alargamento do QT, reação alérgica.",
            interacoes: "Teofilina, cafeína, tizanidina, duloxetina e clozapina (inibe o CYP1A2: sobem de nível); remédios que alargam o QT; hipoglicemiantes e insulina.",
            fonteRevisao: "Dose, tempo de tratamento e cuidados: Whitebook, telas enviadas pelo Dr. Jonas em 12/2026 (a bula do ciprofloxacino injetável não trazia a posologia na Consulta Remédios)."
        }
    },
    "ad_metronidazol_ev": {
        cat: "ad-cat-infeccao", nome: "Metronidazol 500 mg EV (Flagyl Injetável)", apres: "Bolsa 100 mL (5 mg/mL = 500 mg)",
        kw: "metronidazol flagyl injetavel anaerobio sepse abdominal diverticulite apendicite",
        calc: () => ({ v: "500 mg 8/8h", r: `${AD_ATB_EV}1) METRONIDAZOL 500 MG/100 ML: 1 BOLSA, EV EM 20 MINUTOS (5 ML/MIN), DE 8/8 HORAS. TROCAR PARA VIA ORAL ASSIM QUE POSSÍVEL.` }),
        detalhes: { indicacao: "Cobertura de anaeróbios: sepse de foco abdominal (com cefepima ou ceftriaxona), diverticulite e infecção pélvica graves.", dose: "500 mg de 8/8 horas (Guia da UPA e bula). Passar para 400 mg VO 3 vezes ao dia assim que possível.", atencao: "Não beber álcool até 3 dias depois (efeito antabuse). Aumenta o efeito da varfarina. Gosto metálico e náusea." },
        ficha: {
            apresentacoes: "Solução injetável 5 mg/mL, bolsa de 100 mL (500 mg).",
            indicacoes: "Infecções por anaeróbios (intra-abdominal, pélvica, pele, ossos, sistema nervoso central) e profilaxia cirúrgica.",
            dose: "500 mg EV de 8/8 horas ou 1.500 mg em dose única ao dia; profilaxia: 1.500 mg 1 hora antes da cirurgia.",
            via: "Intravenosa, 5 mL por minuto.",
            contraindicacoes: "Alergia ao metronidazol ou a outro imidazólico.",
            efeitosAdversos: "Náusea, gosto metálico, cefaleia, neuropatia (uso longo), efeito antabuse com álcool.",
            interacoes: "Álcool; varfarina (sangramento); lítio; dissulfiram; bussulfano.",
            fonteRevisao: AD_UPA_FONTE("Flagyl injetável (metronidazol)", "39 e 76")
        }
    },
    "ad_claritromicina_ev": {
        cat: "ad-cat-infeccao", nome: "Claritromicina 500 mg EV (Klaricid IV)", apres: "Frasco-ampola 500 mg (pó)",
        kw: "claritromicina klaricid iv macrolideo pneumonia grave atipico internacao",
        calc: pac => {
            const c = adultoClcr(pac), meia = c !== null && c < 30;
            return { v: meia ? "250 mg 12/12h" : "500 mg 12/12h", r: `${AD_ATB_EV}1) CLARITROMICINA 500 MG: RECONSTITUIR COM 10 ML DE ÁGUA PARA INJEÇÃO E DILUIR EM 250 ML DE SF 0,9%. FAZER ${meia ? "125 ML (250 MG)" : "TUDO (500 MG)"} EV EM 60 MINUTOS, DE 12/12 HORAS${meia ? adultoTxtRenal(c) : ""}.` };
        },
        detalhes: { indicacao: "Pneumonia comunitária grave internada, junto com ceftriaxona (cobre atípicos).", dose: "500 mg de 12/12 horas, máximo 1 g por dia (Guia da UPA e bula); ClCr < 30: metade da dose. Passar para via oral em 2 a 5 dias.", atencao: "Nunca em bolus nem IM. Alonga o QT. Muitas interações (sinvastatina, colchicina, varfarina, antiarrítmicos)." },
        ficha: {
            apresentacoes: "Pó liófilo 500 mg.",
            indicacoes: "Infecções respiratórias e de pele graves quando a via oral não é possível; micobactérias.",
            dose: "1 g por dia dividido em 2 doses (500 mg de 12/12 horas), cada uma em pelo menos 60 minutos.",
            doseMaxima: "1 g por dia.",
            via: "Só intravenosa, em infusão de pelo menos 60 minutos.",
            diluicao: "Reconstituir com 10 mL de água para injeção e diluir em 250 mL (SF 0,9% ou SG 5%).",
            contraindicacoes: "Alergia a macrolídeos; uso com sinvastatina, lovastatina, ergotamina, pimozida, colchicina (no rim ou fígado ruim); QT longo.",
            ajusteRenal: "ClCr < 30: metade da dose.",
            efeitosAdversos: "Flebite, gosto alterado, náusea, diarreia, prolongamento do QT.",
            interacoes: "Estatinas, colchicina, varfarina, digoxina, antiarrítmicos, benzodiazepínicos (inibe o CYP3A4).",
            fonteRevisao: AD_UPA_FONTE("Klaricid IV (claritromicina)", "18 e 76")
        }
    },
    "ad_clindamicina_ev": {
        cat: "ad-cat-infeccao", nome: "Clindamicina 600 mg EV", apres: "Ampola 150 mg/mL (4 mL = 600 mg)",
        kw: "clindamicina dalacin injetavel celulite grave pneumonia aspirativa anaerobio pele partes moles",
        calc: () => ({ v: "600 mg 6/6h", r: `${AD_ATB_EV}1) CLINDAMICINA 150 MG/ML: 4 ML (600 MG) + 100 ML DE SF 0,9%, EV EM 30 MINUTOS, DE 6/6 HORAS.` }),
        detalhes: { indicacao: "Pele e partes moles graves (com oxacilina) e pneumonia aspirativa.", dose: "600 mg de 6/6 horas (Guia da UPA; bula: infecções graves 2.400 a 2.700 mg por dia em 2 a 4 doses).", atencao: "Colite por C. difficile (diarreia: suspender e investigar). Nunca em bolus (arritmia)." },
        ficha: {
            apresentacoes: "Solução injetável 150 mg/mL, ampolas de 2, 4 e 6 mL.",
            indicacoes: "Infecções graves por anaeróbios e gram-positivos: pele, pulmão (aspiração, abscesso), pelve, intra-abdominal, ossos.",
            dose: "Graves: 2.400 a 2.700 mg por dia em 2, 3 ou 4 doses; moderadas: 1.200 a 1.800 mg por dia em 3 ou 4 doses.",
            via: "Intravenosa diluída (em infusão) ou intramuscular.",
            diluicao: "SF 0,9% ou SG 5%; 600 mg em 100 mL, correr em 20 a 30 minutos.",
            contraindicacoes: "Alergia à clindamicina ou à lincomicina.",
            efeitosAdversos: "Diarreia e colite pseudomembranosa, exantema, alteração de enzimas hepáticas.",
            interacoes: "Bloqueadores neuromusculares (potencializa); eritromicina (antagonismo).",
            fonteRevisao: AD_UPA_FONTE("Fosfato de Clindamicina (Hipolabor)", "23 e 76")
        }
    }
});
