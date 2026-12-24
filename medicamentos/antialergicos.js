// =====================================================
// ANTIALÉRGICOS — cards com cat: "cat-antialergicos"
// Cada remédio é um bloco só: card (nome, apresentação, cálculo e texto
// da receita) + "detalhes" (Indicação/Dose/Atenção abaixo do nome) +
// "ficha" (📋 Ficha completa padrão). Onde ele aparece no menu fica em
// medicamentos/menu.js.
// =====================================================
registrarMedicamentos({
    "hixizine": {
        cat: "cat-antialergicos", sub: "🏠 Uso Ambulatorial (Vias Orais)", 
        kw: "hixizine hidroxizina coceira alergia antialergico oral ambulatorial", nome: "Hixizine Xarope (Hidroxizina)", apres: "2 mg / mL",
        info: "<strong>Posologia (bula):</strong> acima de 6 meses: 0,7 mg/kg (0,35 mL/kg) de 8/8h. Acima de 40 kg: máx. 100 mg/dia.", badge: "Máx: 16,5 mL/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            /* Bula: crianças 0,7 mg/kg 3x ao dia (2 mg/mL = 0,35 mL/kg). > 40 kg: máx. 100 mg/dia (33 mg = 16,5 mL por dose). A partir de 6 meses. */
            if (i !== "" && parseFloat(i) < 0.5) return { v: "Contraind.", r: "ATENÇÃO: Hixizine só acima de 6 meses (bula)." };
            let v = Math.min(parseFloat(round05(p * 0.35)), 16.5), t = String(v).replace('.', ',');
            return { v: v + " mL", r: `${recHead}1) HIXIZINE XAROPE 2 MG/ML ---------------- 1 FR\nDAR ${t} ML, VIA ORAL, DE 8/8 HORAS POR 5 DIAS.` };
        },
        detalhes: {
            indicacao: "Prurido, urticária e dermatites alérgicas.",
            dose: "0,7 mg/kg/dose (0,35 mL/kg) VO de 8/8h por 5 dias (bula).",
            atencao: "Acima de 6 meses. Bula: até 40 kg, não passar de 2 mg/kg/dia; acima de 40 kg, máx. 100 mg/dia. Causa sonolência."
        }
    },
    "dexclor": {
        cat: "cat-antialergicos", sub: "🏠 Uso Ambulatorial (Vias Orais)", 
        kw: "dexclorfeniramina polaramine histamin coceira alergia antialergico oral ambulatorial", nome: "Dexclorfeniramina Sol. (Polaramine / Histamin)", apres: "2 mg / 5 mL",
        info: "<strong>Posologia:</strong> 2-6a: 1,25 mL | 6-12a: 2,5 mL | >12a: 5 mL. De 8/8h.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade acima." };
            let id = parseFloat(i);
            if (id < 2) return { v: "Contraind.", r: "ATENÇÃO: Dexclorfeniramina solução não indicada para menores de 2 anos." };
            // Dose fixa por idade, 3x ao dia. Máximo: 3 mg/dia (2-6a), 6 mg/dia (6-12a), 12 mg/dia (>12a).
            let dose = "5 ML", max = "30 ML (12 MG)";
            if (id < 6) { dose = "1,25 ML"; max = "7,5 ML (3 MG)"; }
            else if (id <= 12) { dose = "2,5 ML"; max = "15 ML (6 MG)"; }
            return { v: dose.toLowerCase().replace("ml", "mL"), r: `${recHead}1) DEXCLORFENIRAMINA 2 MG/5 ML (POLARAMINE / HISTAMIN) -- 1 FR\nDAR ${dose} VIA ORAL, DE 8/8 HORAS, SE COCEIRA. MÁXIMO ${max} POR DIA.` };
        },
        detalhes: {
            indicacao: "Prurido, urticária e rinite alérgica.",
            dose: "2-6 anos: 1,25 mL | 6-12 anos: 2,5 mL | >12 anos: 5 mL. VO 3x ao dia (8/8h).",
            atencao: "Máximo por dia: 7,5 mL (3 mg) de 2-6 anos | 15 mL (6 mg) de 6-12 anos | 30 mL (12 mg) acima de 12 anos. Não usar em menores de 2 anos. Causa sonolência."
        }
    },
    "deslo": {
        cat: "cat-antialergicos", sub: "🏠 Uso Ambulatorial (Vias Orais)", 
        kw: "desloratadina alergia rinite antialergico oral ambulatorial", nome: "Desloratadina Xarope", apres: "0,5 mg / mL",
        info: "<strong>Posologia:</strong> 6m a 2a: 2mL | 2a a 5a: 2,5mL | 5a a 10a: 5mL | >10a: 10mL.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade acima." };
            let id = parseFloat(i);
            if (id < 0.5) return { v: "< 6 meses", r: "ATENÇÃO: desloratadina liberada a partir de 6 meses. Abaixo disso, não prescrever." };
            let t = "10 ML"; if(id<2) t="2 ML"; else if(id<5) t="2,5 ML"; else if(id<10) t="5 ML";
            return { v: t.replace("ML", "mL"), r: `${recHead}1) DESLORATADINA XAROPE 0,5 MG/ML ---------- 1 FR\nDAR ${t} VIA ORAL UMA VEZ AO DIA, POR 5 DIAS.` };
        },
        detalhes: {
            indicacao: "Rinite alérgica e urticária.",
            dose: "6m-2a: 2 mL | 2-5a: 2,5 mL | 5-10a: 5 mL | >10a: 10 mL. 1x ao dia, por 5 dias.",
            atencao: "Liberado a partir de 6 meses. Pouca sonolência. Precisa da idade para calcular."
        }
    },
    "fexofenadina": {
        cat: "cat-antialergicos", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "fexofenadina allegra allexofedrin antialergico anti-histaminico rinite alergica urticaria cronica prurido oral ambulatorial",
        nome: "Fexofenadina Suspensão (Allegra Pediátrico)", apres: "6 mg / mL",
        info: "<strong>Posologia (Whitebook):</strong> rinite alérgica: 2–11 anos (≥ 10,5 kg) 5 mL (30 mg) de 12/12h; ≥ 12 anos 10 mL (60 mg) de 12/12h ou 30 mL (180 mg) 1x/dia. Urticária crônica: 6 meses a < 2 anos 2,5 mL (15 mg) de 12/12h; 2–11 anos 5 mL de 12/12h; ≥ 12 anos 10 mL de 12/12h ou 30 mL 1x/dia.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            /* Whitebook (Fexofenadina, Drogas Pediátricas): dose pela idade; < 6 meses fora da faixa da fonte */
            if (i === "") return { v: "—", r: "Insira a idade acima para calcular a dose." };
            let id = parseFloat(String(i).replace(',', '.'));
            if (id < 0.5) return { v: "< 6 meses", r: "ATENÇÃO: o Whitebook traz a fexofenadina a partir de 6 meses (urticária crônica). Abaixo disso, não prescrever." };
            let cab = `${recHead}1) FEXOFENADINA SUSPENSÃO ORAL 6 MG/ML ------- 1 FR\n`;
            if (id < 2) return { v: "2,5 mL 12/12h", r: cab + "DAR 2,5 ML, VIA ORAL, DE 12/12 HORAS, POR 5 DIAS.\n(6 MESES A MENOS DE 2 ANOS: INDICAÇÃO SÓ NA URTICÁRIA CRÔNICA.)" };
            if (id < 12) return { v: "5 mL 12/12h", r: cab + "DAR 5 ML, VIA ORAL, DE 12/12 HORAS, POR 5 DIAS." };
            return { v: "10 mL 12/12h", r: cab + "TOMAR 10 ML, VIA ORAL, DE 12/12 HORAS, POR 5 DIAS.\n(OU 30 ML, VIA ORAL, 1 VEZ AO DIA, POR 5 DIAS.)" };
        },
        detalhes: {
            indicacao: "Rinite alérgica (a partir de 2 anos) e urticária crônica (a partir de 6 meses).",
            dose: "6 m a < 2 anos (só urticária crônica): 2,5 mL (15 mg) 12/12h | 2–11 anos: 5 mL (30 mg) 12/12h | ≥ 12 anos: 10 mL (60 mg) 12/12h ou 30 mL (180 mg) 1x/dia (Whitebook).",
            atencao: "Precisa da idade. Na rinite alérgica de 2 a 11 anos, o Whitebook pede peso ≥ 10,5 kg. Também há comprimidos de 60, 120 e 180 mg. Duração na receita: 5 dias (escolha do Dr. Jonas, 11/2026; o Whitebook não traz duração)."
        }
    },
    "adrenalina_im": {
        cat: "cat-antialergicos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "adrenalina epinefrina intramuscular anafilaxia choque anafilatico alergia grave reacao alergica emergencia", nome: "Adrenalina IM (Anafilaxia)", apres: "Ampola 1 mg / mL (1:1000)",
        info: "<strong>Conduta:</strong> 0,01 mg/kg (0,01 mL/kg) IM na face anterolateral da coxa. Repetir a cada 5-15 min.", badge: "Máx: 0,3 mg (criança) / 0,5 mg", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            // SBP (Anafilaxia: atualização 2021): 0,01 mg/kg da solução 1:1000 (1 mg/mL) IM na face anterolateral da coxa,
            // máximo 0,3 mg em crianças e 0,5 mg em adultos; repetir a cada 5-15 min se necessário.
            let teto = (i !== "" && parseFloat(i) >= 12) ? 0.5 : 0.3;
            let mg = Math.min(p * 0.01, teto);
            return { v: mg.toFixed(2) + " mL", r: `🚨 VIA INTRAMUSCULAR (ANAFILAXIA)\n\nAspirar ${mg.toFixed(2)} mL de Adrenalina 1 mg/mL (1:1000), sem diluir = ${mg.toFixed(2)} mg.\nAplicar IM na face anterolateral da coxa, AGORA.\nRepetir a cada 5 a 15 minutos, se necessário.\n\n(Dose máxima por aplicação: ${teto.toFixed(1)} mg.)` };
        },
        detalhes: {
            indicacao: "Anafilaxia.",
            dose: "0,01 mg/kg (0,01 mL/kg da solução 1 mg/mL) IM na face anterolateral da coxa. Repetir a cada 5-15 minutos, se necessário.",
            atencao: "Máximo 0,3 mg em crianças e 0,5 mg em adolescentes/adultos por aplicação. Não diluir. É a medicação de 1ª linha: não atrasar por anti-histamínico ou corticoide."
        },
        ficha: {
            indicacoes: "Anafilaxia.",
            dose: "Anafilaxia: 0,01 mg/kg (0,01 mL/kg da solução 1 mg/mL) IM na face anterolateral da coxa, repetir a cada 5-15 minutos, se necessário",
            doseMaxima: "0,3 mg em crianças; 0,5 mg em adultos.",
            apresentacoes: "Ampola 1 mg/mL (1:1000). Autoinjetores: 0,15 mg (crianças de 7,5 kg a 25-30 kg) e 0,3 mg (a partir de 25-30 kg, adolescentes e adultos).",
            via: "Intramuscular (face anterolateral da coxa).",
            intervalo: "A cada 5-15 minutos, se necessário.",
            fonteRevisao: "SBP - Guia Prático de Atualização Anafilaxia: atualização 2021: https://www.sbp.com.br/fileadmin/user_upload/22970c-GPA-Anafilaxia_-_Atualizacao_2021.pdf; ASBAI - Autoinjetores de adrenalina no manejo da anafilaxia (2024) - consultados em out/2026."
        }
    },
    "anaf_expansao": {
        cat: "cat-antialergicos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "anafilaxia choque anafilatico expansao volemica soro fisiologico ringer bolus hipotensao", nome: "Expansão na Anafilaxia (SF 0,9% / Ringer)", apres: "SF 0,9% ou Ringer lactato",
        info: "<strong>Conduta:</strong> 5 a 10 mL/kg EV nos primeiros 5 minutos e até 30 mL/kg na primeira hora.", badge: "Máx: 30 mL/kg na 1ª hora", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* SBP (Anafilaxia: atualização 2021): crianças 5-10 mL/kg IV nos primeiros 5 min e 30 mL/kg na 1ª hora; adultos/adolescentes 1-2 L rápido. */
            let b5 = Math.min(p * 5, 1000), b10 = Math.min(p * 10, 1000), h1 = Math.min(p * 30, 2000);
            return { v: `${b5.toFixed(0)}–${b10.toFixed(0)} mL em 5 min`, r: `VIA ENDOVENOSA (ANAFILAXIA - EXPANSÃO)\n\nSF 0,9% OU RINGER LACTATO ${b5.toFixed(0)} a ${b10.toFixed(0)} mL (5 a 10 mL/kg) EV EM 5 MINUTOS.\nRepetir conforme pulso e pressão arterial, até ${h1.toFixed(0)} mL (30 mL/kg) na primeira hora.\n\n* Acesso venoso do maior calibre possível. Monitorar sobrecarga de volume.\n* Manter decúbito dorsal com membros inferiores elevados.` };
        },
        detalhes: {
            indicacao: "Anafilaxia com hipotensão ou má perfusão (sempre depois da adrenalina IM).",
            dose: "5 a 10 mL/kg EV nos primeiros 5 minutos e até 30 mL/kg na primeira hora. Adolescentes/adultos: 1 a 2 L rápido.",
            atencao: "A velocidade é regulada pelo pulso e pela pressão arterial. Monitorar sobrecarga de volume."
        },
        ficha: {
            indicacoes: "Expansão volêmica na anafilaxia com hipotensão ou sinais de má perfusão.",
            dose: "Crianças: 5-10 mL/kg EV nos primeiros 5 minutos e 30 mL/kg na primeira hora\nAdultos/adolescentes: 1-2 litros EV rapidamente",
            doseMaxima: "Teto do app: 1.000 mL por bolus e 2.000 mL na primeira hora.",
            apresentacoes: "Soro fisiológico 0,9% ou Ringer lactato.",
            via: "Endovenosa, pelo acesso de maior calibre possível.",
            intervalo: "Bolus repetidos conforme pulso e pressão arterial.",
            alertasPediatricos: "Levantar-se ou sentar-se subitamente está associado a desfechos fatais (síndrome do ventrículo vazio): manter decúbito dorsal com membros inferiores elevados. Monitorar sobrecarga de volume.",
            fonteRevisao: "SBP - Guia Prático de Atualização Anafilaxia: atualização 2021 (Quadro 3): https://www.sbp.com.br/fileadmin/user_upload/22970c-GPA-Anafilaxia_-_Atualizacao_2021.pdf - consultado em out/2026."
        }
    },
    "prometa": {
        cat: "cat-antialergicos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)", 
        kw: "prometazina fenergan alergia prurido injetavel im hospitalar", nome: "Prometazina IM", apres: "Ampola 25 mg / mL",
        info: "<strong>Conduta (SBP):</strong> 1 mg/kg/dose (0,04 mL/kg), máx. 50 mg (2 mL), de 6/6h. Contraindicado em menores de 2 anos.", badge: "Dose Máx: 2 mL (50 mg)", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            /* SBP (Anafilaxia 2021): prometazina crianças 1 mg/kg até máx. 50 mg. Ampola 25 mg/mL: 0,04 mL/kg, máx. 2 mL. */
            let v = Math.min((p * 0.04), 2.0);
            if (i !== "" && parseFloat(i) < 2) return { v: "Contraind.", r: "ATENÇÃO: Prometazina é CONTRAINDICADA para menores de 2 anos." };
            return { v: v.toFixed(2) + " mL", r: `VIA INTRAMUSCULAR (USO HOSPITALAR)\n\n Fazer ${v.toFixed(2)} mL de Prometazina (25 mg/mL) por via INTRAMUSCULAR profunda, de 6/6 horas.` };
        },
        detalhes: {
            indicacao: "Reação alérgica e urticária em ambiente hospitalar.",
            dose: "1 mg/kg/dose (0,04 mL/kg) IM de 6/6h. Máx. 50 mg (2 mL) por dose (SBP).",
            atencao: "Contraindicado em menores de 2 anos (risco de depressão respiratória). Máximo 2 mL (50 mg) por dose."
        }
    },
    "loratadina": {
        cat: "cat-antialergicos", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "loratadina claritin antialergico rinite urticaria xarope oral", nome: "Loratadina Xarope (Claritin)", apres: "1 mg / mL",
        info: "<strong>Posologia (bula):</strong> 2 a 12 anos: até 30 kg 5 mL; acima de 30 kg 10 mL. Acima de 12 anos: 10 mL. 1x ao dia.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            /* Bula: 2-12 anos com peso <= 30 kg: 5 mL (5 mg); > 30 kg: 10 mL; > 12 anos: 10 mL, 1x ao dia. */
            if (i === "") return { v: "—", r: "Insira a idade acima." };
            let id = parseFloat(i);
            if (id < 2) return { v: "Evitar", r: "ATENÇÃO: Evitar loratadina em menores de 2 anos." };
            let ml = (id > 12 || p > 30) ? "10 ML" : "5 ML";
            return { v: ml.toLowerCase().replace("ml", "mL"), r: `${recHead}1) LORATADINA XAROPE 1 MG/ML ------------- 1 FR\nDAR ${ml}, VIA ORAL, 1 VEZ AO DIA.` };
        },
        detalhes: {
            indicacao: "Rinite alérgica e urticária.",
            dose: "2 a 12 anos: até 30 kg 5 mL (5 mg); acima de 30 kg 10 mL (10 mg). Acima de 12 anos: 10 mL. VO 1x ao dia (bula).",
            atencao: "Evitar em menores de 2 anos. Precisa da idade para calcular."
        }
    },
    "bilastina": {
        cat: "cat-antialergicos", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "bilastina hisbila alektos antialergico anti-histaminico rinite urticaria conjuntivite comprimido adolescente", nome: "Bilastina Comprimido (Hisbila)", apres: "20 mg",
        info: "<strong>Posologia (bula):</strong> a partir de 12 anos: 20 mg VO 1x/dia, 1 h antes ou 2 h depois de comer ou beber (inclusive suco de frutas).", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            /* Bula (Hisbila 20 mg): adultos e crianças maiores de 12 anos, 1 cp 1x/dia, 1 h antes ou 2 h depois de alimentos/bebidas. < 12 anos: contraindicado. */
            if (i === "") return { v: "—", r: "Insira a idade acima." };
            let id = parseFloat(String(i).replace(',', '.'));
            if (id < 12) return { v: "Contraind.", r: "ATENÇÃO: Bilastina comprimido 20 mg só a partir de 12 anos (bula). Abaixo disso, usar outro antialérgico (loratadina, desloratadina, fexofenadina)." };
            return { v: "20 mg 1x/dia", r: `${recHead}1) BILASTINA 20 MG COMPRIMIDO ---------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, 1 HORA ANTES OU 2 HORAS DEPOIS DE COMER OU BEBER (INCLUSIVE SUCO DE FRUTAS).` };
        },
        detalhes: {
            indicacao: "Rinoconjuntivite alérgica e urticária, a partir de 12 anos.",
            dose: "Ver 📋 Ficha completa, abaixo.",
            atencao: "Só a partir de 12 anos. Tomar longe da comida e do suco de frutas (diminuem a absorção)."
        },
        ficha: {
            apresentacoes: "Comprimido 20 mg (caixas com 15 ou 30).",
            indicacoes: "Anti-histamínico H1 de 2ª geração: rinoconjuntivite alérgica (sazonal e perene) e urticária.",
            dose: "A partir de 12 anos: 20 mg (1 comprimido) VO 1 vez ao dia.",
            doseMaxima: "20 mg/dia.",
            via: "Oral, 1 hora antes ou 2 horas depois de alimentos ou bebidas, inclusive suco de frutas.",
            intervalo: "24/24 horas.",
            alertasPediatricos: "O comprimido de 20 mg é contraindicado em menores de 12 anos.",
            contraindicacoes: "Hipersensibilidade à bilastina. Menores de 12 anos.",
            efeitosAdversos: "Cefaleia, sonolência, tontura, fadiga.",
            interacoes: "Suco de toranja e de outras frutas e alimentos reduzem a absorção. Cetoconazol, eritromicina e diltiazem aumentam o nível. Cuidado com inibidores da glicoproteína P na insuficiência renal.",
            ajusteRenal: "Não precisa de ajuste; evitar junto com inibidores da glicoproteína P na insuficiência renal moderada ou grave.",
            fonteRevisao: "Bula do Hisbila® (bilastina), Momenta Farma: folheto Memento Clínica Médica (06/2026), enviado pelo Dr. Jonas em 11/2026."
        }
    },
    "dexa_elixir": {
        cat: "cat-antialergicos", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "dexametasona elixir decadron corticoide oral alergia inflamacao", nome: "Dexametasona Elixir (Decadron)", apres: "0,1 mg / mL",
        info: "<strong>Posologia:</strong> peso/3 mL por dose, de 8/8h, por 3 a 5 dias.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let ml = (p / 3).toFixed(1);
            return { v: `${ml} mL`, r: `${recHead}1) DEXAMETASONA ELIXIR 0,1 MG/ML (DECADRON) --------- 1 FR\nTOMAR ${ml} ML DE 8/8 HORAS POR 3 A 5 DIAS.` };
        },
        detalhes: {
            indicacao: "Corticoide oral (alergia / inflamação).",
            dose: "Peso/3 mL por dose (≈ 0,033 mg/kg/dose) de 8/8h, por 3 a 5 dias.",
            atencao: "—"
        }
    },
    "bud_nasal_32": {
        cat: "cat-antialergicos", sub: "🏠 Uso Ambulatorial (Spray Nasal)", 
        kw: "budesonida spray nasal rinite alergica corticoide nasal budecort aqua busonid noex budesonida ems generico 32 mcg", nome: "Budesonida Spray Nasal 32 mcg", apres: "32 mcg / jato",
        info: "<strong>Posologia (bula):</strong> ≥ 6 anos: 256 mcg/dia = 4 jatos em cada narina 1x/dia pela manhã, ou 2 jatos em cada narina de 12/12h. Após controle (1 a 2 semanas), reduzir para a menor dose eficaz.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade: a budesonida nasal é a partir de 6 anos." };
            let id = parseFloat(String(i).replace(',', '.'));
            if (id < 6) return { v: "< 6 anos", r: "ATENÇÃO: budesonida nasal 32 mcg é a partir de 6 anos (bula). Abaixo de 6 anos, eficácia e segurança não estabelecidas." };
            return { v: "4 jatos", r: `USO NASAL\n\n1) BUDESONIDA SPRAY NASAL 32 MCG/JATO ---------- 1 FR\nAPLICAR 4 JATOS EM CADA NARINA, 1 VEZ AO DIA, PELA MANHÃ (OU 2 JATOS EM CADA NARINA DE 12/12 HORAS). AGITAR ANTES DE USAR. APÓS O CONTROLE DOS SINTOMAS, REDUZIR PARA A MENOR DOSE EFICAZ.` };
        },
        detalhes: {
            indicacao: "Rinite alérgica (sazonal e perene) e não alérgica; tratamento e prevenção de pólipo nasal após polipectomia.",
            dose: "≥ 6 anos: 256 mcg/dia = 4 jatos em cada narina 1x/dia pela manhã, ou 2 jatos em cada narina de 12/12h. Após controle (1 a 2 semanas), reduzir para a menor dose eficaz.",
            atencao: "A partir de 6 anos (idade em branco: o card pede a idade). Efeito em 1 a 2 semanas; depois, reduzir para a menor dose que controle os sintomas. Criança aplica com supervisão de um adulto. Uso prolongado: acompanhar o crescimento."
        },
        ficha: {
            apresentacoes: "Suspensão spray nasal 32 mcg/dose, frasco com 120 doses.",
            indicacoes: "Rinite alérgica sazonal e perene e rinite não alérgica perene; tratamento de pólipo nasal e prevenção após polipectomia. A partir de 6 anos.",
            dose: "A partir de 6 anos: iniciar com 256 mcg/dia = 4 jatos em cada narina 1x/dia pela manhã, ou 2 jatos em cada narina pela manhã e à noite. Controlado, reduzir para a menor dose eficaz.",
            doseMaxima: "256 mcg/dia.",
            via: "Intranasal. Agitar antes de usar. Na primeira vez (ou após 24 h sem uso), carregar a válvula com 8 acionamentos. Não inclinar a cabeça para trás.",
            intervalo: "1x/dia pela manhã ou dividida em 2 tomadas (manhã e noite).",
            alertasPediatricos: "A partir de 6 anos, com supervisão de um adulto. Uso prolongado ou dose excessiva: risco de supressão do eixo hipotálamo-hipófise-adrenal e de redução do crescimento; acompanhar o crescimento.",
            contraindicacoes: "Hipersensibilidade à budesonida ou a qualquer componente.",
            efeitosAdversos: "Comuns: secreção nasal com sangue, epistaxe, irritação nasal. Incomuns: urticária, exantema, dermatite, angioedema, prurido. Muito raras: ulceração da mucosa, perfuração do septo, anafilaxia.",
            interacoes: "Cetoconazol (e outros antifúngicos azólicos) aumenta o nível da budesonida. Cimetidina: efeito discreto, sem importância clínica.",
            ajusteHepatico: "Doença hepática pode reduzir a eliminação, com importância clínica limitada.",
            conservacao: "Temperatura ambiente (15 a 30 °C), protegido da luz. Recolocar a tampa após o uso.",
            fonteRevisao: "Bula Noex® (budesonida spray nasal), Eurofarma, bula para paciente aprovada pela Anvisa em 31/08/2016, enviada pelo Dr. Jonas em 12/2026."
        }
    },
    "bud_nasal_50": {
        cat: "cat-antialergicos", sub: "🏠 Uso Ambulatorial (Spray Nasal)", 
        kw: "budesonida spray nasal rinite alergica corticoide nasal budecort aqua busonid noex  50 mcg", nome: "Budesonida Spray Nasal 50 mcg", apres: "50 mcg / jato",
        info: "<strong>Posologia (bula):</strong> ≥ 6 anos: 400 mcg/dia = 2 jatos em cada narina de 12/12h, ou 4 jatos em cada narina 1x/dia pela manhã. Máximo 4 jatos por narina ao dia. Após controle, reduzir para a menor dose eficaz.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade: a budesonida nasal é a partir de 6 anos." };
            let id = parseFloat(String(i).replace(',', '.'));
            if (id < 6) return { v: "< 6 anos", r: "ATENÇÃO: budesonida nasal 50 mcg é a partir de 6 anos (bula). Abaixo de 6 anos, eficácia e segurança não estabelecidas." };
            return { v: "2 jatos", r: `USO NASAL\n\n1) BUDESONIDA SPRAY NASAL 50 MCG/JATO ---------- 1 FR\nAPLICAR 2 JATOS EM CADA NARINA, DE 12/12 HORAS (OU 4 JATOS EM CADA NARINA, 1 VEZ AO DIA, PELA MANHÃ). AGITAR ANTES DE USAR. APÓS O CONTROLE DOS SINTOMAS, REDUZIR PARA A MENOR DOSE EFICAZ.` };
        },
        detalhes: {
            indicacao: "Rinite alérgica (sazonal e perene) e não alérgica; tratamento e prevenção de pólipo nasal após polipectomia.",
            dose: "≥ 6 anos: 400 mcg/dia = 2 jatos em cada narina de 12/12h, ou 4 jatos em cada narina 1x/dia pela manhã. Máximo 4 jatos por narina ao dia. Após controle, reduzir para a menor dose eficaz.",
            atencao: "A partir de 6 anos (idade em branco: o card pede a idade). Efeito em 1 a 2 semanas; depois, reduzir para a menor dose que controle os sintomas. Criança aplica com supervisão de um adulto. Uso prolongado: acompanhar o crescimento."
        },
        ficha: {
            apresentacoes: "Suspensão spray nasal 50 mcg/dose, frasco com 200 doses (Noex).",
            indicacoes: "Rinite alérgica sazonal e perene e rinite não alérgica perene; tratamento de pólipo nasal e prevenção após polipectomia. A partir de 6 anos.",
            dose: "A partir de 6 anos: 400 mcg/dia = 2 jatos em cada narina 2x/dia, ou 4 jatos em cada narina pela manhã. Controlado, reduzir para a menor dose eficaz.",
            doseMaxima: "400 mcg/dia.",
            via: "Intranasal. Agitar antes de usar. Na primeira vez (ou após 24 h sem uso), carregar a válvula com 8 acionamentos. Não inclinar a cabeça para trás.",
            intervalo: "1x/dia pela manhã ou dividida em 2 tomadas (manhã e noite).",
            alertasPediatricos: "A partir de 6 anos, com supervisão de um adulto. Uso prolongado ou dose excessiva: risco de supressão do eixo hipotálamo-hipófise-adrenal e de redução do crescimento; acompanhar o crescimento.",
            contraindicacoes: "Hipersensibilidade à budesonida ou a qualquer componente.",
            efeitosAdversos: "Comuns: secreção nasal com sangue, epistaxe, irritação nasal. Incomuns: urticária, exantema, dermatite, angioedema, prurido. Muito raras: ulceração da mucosa, perfuração do septo, anafilaxia.",
            interacoes: "Cetoconazol (e outros antifúngicos azólicos) aumenta o nível da budesonida. Cimetidina: efeito discreto, sem importância clínica.",
            ajusteHepatico: "Doença hepática pode reduzir a eliminação, com importância clínica limitada.",
            conservacao: "Temperatura ambiente (15 a 30 °C), protegido da luz. Recolocar a tampa após o uso.",
            fonteRevisao: "Bula Noex® (budesonida spray nasal), Eurofarma, bula para paciente aprovada pela Anvisa em 31/08/2016, enviada pelo Dr. Jonas em 12/2026."
        }
    },
    "bud_nasal_64": {
        cat: "cat-antialergicos", sub: "🏠 Uso Ambulatorial (Spray Nasal)", 
        kw: "budesonida spray nasal rinite alergica corticoide nasal budecort aqua busonid noex budesonida ems generico 64 mcg", nome: "Budesonida Spray Nasal 64 mcg", apres: "64 mcg / jato",
        info: "<strong>Posologia (bula):</strong> ≥ 6 anos: 256 mcg/dia = 2 jatos em cada narina 1x/dia pela manhã, ou 1 jato em cada narina de 12/12h. Após controle (1 a 2 semanas), reduzir para a menor dose eficaz.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade: a budesonida nasal é a partir de 6 anos." };
            let id = parseFloat(String(i).replace(',', '.'));
            if (id < 6) return { v: "< 6 anos", r: "ATENÇÃO: budesonida nasal 64 mcg é a partir de 6 anos (bula). Abaixo de 6 anos, eficácia e segurança não estabelecidas." };
            return { v: "2 jatos", r: `USO NASAL\n\n1) BUDESONIDA SPRAY NASAL 64 MCG/JATO ---------- 1 FR\nAPLICAR 2 JATOS EM CADA NARINA, 1 VEZ AO DIA, PELA MANHÃ (OU 1 JATO EM CADA NARINA DE 12/12 HORAS). AGITAR ANTES DE USAR. APÓS O CONTROLE DOS SINTOMAS, REDUZIR PARA A MENOR DOSE EFICAZ.` };
        },
        detalhes: {
            indicacao: "Rinite alérgica (sazonal e perene) e não alérgica; tratamento e prevenção de pólipo nasal após polipectomia.",
            dose: "≥ 6 anos: 256 mcg/dia = 2 jatos em cada narina 1x/dia pela manhã, ou 1 jato em cada narina de 12/12h. Após controle (1 a 2 semanas), reduzir para a menor dose eficaz.",
            atencao: "A partir de 6 anos (idade em branco: o card pede a idade). Efeito em 1 a 2 semanas; depois, reduzir para a menor dose que controle os sintomas. Criança aplica com supervisão de um adulto. Uso prolongado: acompanhar o crescimento."
        },
        ficha: {
            apresentacoes: "Suspensão spray nasal 64 mcg/dose, frasco com 120 doses.",
            indicacoes: "Rinite alérgica sazonal e perene e rinite não alérgica perene; tratamento de pólipo nasal e prevenção após polipectomia. A partir de 6 anos.",
            dose: "A partir de 6 anos: iniciar com 256 mcg/dia = 2 jatos em cada narina 1x/dia pela manhã, ou 1 jato em cada narina pela manhã e à noite. Controlado, reduzir para a menor dose eficaz.",
            doseMaxima: "256 mcg/dia.",
            via: "Intranasal. Agitar antes de usar. Na primeira vez (ou após 24 h sem uso), carregar a válvula com 8 acionamentos. Não inclinar a cabeça para trás.",
            intervalo: "1x/dia pela manhã ou dividida em 2 tomadas (manhã e noite).",
            alertasPediatricos: "A partir de 6 anos, com supervisão de um adulto. Uso prolongado ou dose excessiva: risco de supressão do eixo hipotálamo-hipófise-adrenal e de redução do crescimento; acompanhar o crescimento.",
            contraindicacoes: "Hipersensibilidade à budesonida ou a qualquer componente.",
            efeitosAdversos: "Comuns: secreção nasal com sangue, epistaxe, irritação nasal. Incomuns: urticária, exantema, dermatite, angioedema, prurido. Muito raras: ulceração da mucosa, perfuração do septo, anafilaxia.",
            interacoes: "Cetoconazol (e outros antifúngicos azólicos) aumenta o nível da budesonida. Cimetidina: efeito discreto, sem importância clínica.",
            ajusteHepatico: "Doença hepática pode reduzir a eliminação, com importância clínica limitada.",
            conservacao: "Temperatura ambiente (15 a 30 °C), protegido da luz. Recolocar a tampa após o uso.",
            fonteRevisao: "Bula Noex® (budesonida spray nasal), Eurofarma, bula para paciente aprovada pela Anvisa em 31/08/2016, enviada pelo Dr. Jonas em 12/2026."
        }
    },
    "bud_nasal_100": {
        cat: "cat-antialergicos", sub: "🏠 Uso Ambulatorial (Spray Nasal)", 
        kw: "budesonida spray nasal rinite alergica corticoide nasal budecort aqua busonid noex  100 mcg", nome: "Budesonida Spray Nasal 100 mcg", apres: "100 mcg / jato",
        info: "<strong>Posologia (bula):</strong> ≥ 6 anos: 400 mcg/dia = 1 jato em cada narina de 12/12h, ou 2 jatos em cada narina 1x/dia pela manhã. Após controle, reduzir para a menor dose eficaz.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade: a budesonida nasal é a partir de 6 anos." };
            let id = parseFloat(String(i).replace(',', '.'));
            if (id < 6) return { v: "< 6 anos", r: "ATENÇÃO: budesonida nasal 100 mcg é a partir de 6 anos (bula). Abaixo de 6 anos, eficácia e segurança não estabelecidas." };
            return { v: "1 jato", r: `USO NASAL\n\n1) BUDESONIDA SPRAY NASAL 100 MCG/JATO ---------- 1 FR\nAPLICAR 1 JATO EM CADA NARINA, DE 12/12 HORAS (OU 2 JATOS EM CADA NARINA, 1 VEZ AO DIA, PELA MANHÃ). AGITAR ANTES DE USAR. APÓS O CONTROLE DOS SINTOMAS, REDUZIR PARA A MENOR DOSE EFICAZ.` };
        },
        detalhes: {
            indicacao: "Rinite alérgica (sazonal e perene) e não alérgica; tratamento e prevenção de pólipo nasal após polipectomia.",
            dose: "≥ 6 anos: 400 mcg/dia = 1 jato em cada narina de 12/12h, ou 2 jatos em cada narina 1x/dia pela manhã. Após controle, reduzir para a menor dose eficaz.",
            atencao: "A partir de 6 anos (idade em branco: o card pede a idade). Efeito em 1 a 2 semanas; depois, reduzir para a menor dose que controle os sintomas. Criança aplica com supervisão de um adulto. Uso prolongado: acompanhar o crescimento."
        },
        ficha: {
            apresentacoes: "Suspensão spray nasal 100 mcg/dose, frasco com 100 doses (Noex).",
            indicacoes: "Rinite alérgica sazonal e perene e rinite não alérgica perene; tratamento de pólipo nasal e prevenção após polipectomia. A partir de 6 anos.",
            dose: "A partir de 6 anos: 400 mcg/dia = 1 jato em cada narina 2x/dia, ou 2 jatos em cada narina 1x/dia. Controlado, reduzir para a menor dose eficaz.",
            doseMaxima: "400 mcg/dia.",
            via: "Intranasal. Agitar antes de usar. Na primeira vez (ou após 24 h sem uso), carregar a válvula com 8 acionamentos. Não inclinar a cabeça para trás.",
            intervalo: "1x/dia pela manhã ou dividida em 2 tomadas (manhã e noite).",
            alertasPediatricos: "A partir de 6 anos, com supervisão de um adulto. Uso prolongado ou dose excessiva: risco de supressão do eixo hipotálamo-hipófise-adrenal e de redução do crescimento; acompanhar o crescimento.",
            contraindicacoes: "Hipersensibilidade à budesonida ou a qualquer componente.",
            efeitosAdversos: "Comuns: secreção nasal com sangue, epistaxe, irritação nasal. Incomuns: urticária, exantema, dermatite, angioedema, prurido. Muito raras: ulceração da mucosa, perfuração do septo, anafilaxia.",
            interacoes: "Cetoconazol (e outros antifúngicos azólicos) aumenta o nível da budesonida. Cimetidina: efeito discreto, sem importância clínica.",
            ajusteHepatico: "Doença hepática pode reduzir a eliminação, com importância clínica limitada.",
            conservacao: "Temperatura ambiente (15 a 30 °C), protegido da luz. Recolocar a tampa após o uso.",
            fonteRevisao: "Bula Noex® (budesonida spray nasal), Eurofarma, bula para paciente aprovada pela Anvisa em 31/08/2016, enviada pelo Dr. Jonas em 12/2026."
        }
    },
    "mometasona_nasal": {
        cat: "cat-antialergicos", sub: "🏠 Uso Ambulatorial (Spray Nasal)", 
        kw: "mometasona furoato spray nasal rinite alergica corticoide nasal nasonex monax nasomet", nome: "Mometasona Spray Nasal", apres: "50 mcg / jato",
        info: "<strong>Posologia (bula):</strong> 2 a 11 anos: 1 jato em cada narina 1x/dia (100 mcg/dia). ≥ 12 anos: 2 jatos em cada narina 1x/dia (200 mcg/dia); controlado, 1 jato em cada narina.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade: mometasona spray nasal é a partir de 2 anos." };
            let id = parseFloat(String(i).replace(',', '.'));
            if (id < 2) return { v: "< 2 anos", r: "ATENÇÃO: mometasona nasal é contraindicada em menores de 2 anos (bula)." };
            if (id < 12) return { v: "1 jato", r: `USO NASAL\n\n1) FUROATO DE MOMETASONA SPRAY NASAL 50 MCG/JATO ---------- 1 FR\nAPLICAR 1 JATO EM CADA NARINA, 1 VEZ AO DIA. AGITAR BEM ANTES DE USAR.` };
            return { v: "2 jatos", r: `USO NASAL\n\n1) FUROATO DE MOMETASONA SPRAY NASAL 50 MCG/JATO ---------- 1 FR\nAPLICAR 2 JATOS EM CADA NARINA, 1 VEZ AO DIA. AGITAR BEM ANTES DE USAR. APÓS O CONTROLE DOS SINTOMAS, REDUZIR PARA 1 JATO EM CADA NARINA, 1 VEZ AO DIA.` };
        },
        detalhes: {
            indicacao: "Rinite alérgica sazonal e perene (a partir de 2 anos). Rinossinusite aguda e complemento ao antibiótico na rinossinusite: só a partir de 12 anos.",
            dose: "2 a 11 anos: 1 jato (50 mcg) em cada narina 1x/dia (100 mcg/dia). ≥ 12 anos: 2 jatos em cada narina 1x/dia (200 mcg/dia); máximo 4 jatos em cada narina (400 mcg/dia); controlado, reduzir para 1 jato em cada narina.",
            atencao: "Contraindicada abaixo de 2 anos (idade em branco: o card pede a idade). Início de ação em 7 a 12 h; efeito máximo em 1 a 2 semanas. Não aumentar a dose nem usar mais de 1 vez ao dia para tentar acelerar o efeito. Criança aplica com ajuda de um adulto."
        },
        ficha: {
            apresentacoes: "Suspensão spray nasal 50 mcg/acionamento: frasco com 60 acionamentos (9 mL) ou 120 acionamentos (17,5 mL).",
            indicacoes: "Rinite alérgica sazonal e perene (a partir de 2 anos); profilaxia da rinite sazonal (a partir de 12 anos, iniciar 2 a 4 semanas antes da estação). Rinossinusite aguda e complemento ao antibiótico na rinossinusite: a partir de 12 anos. Pólipos nasais: a partir de 18 anos.",
            dose: "Rinite, 2 a 11 anos: 1 jato em cada narina 1x/dia (100 mcg/dia). A partir de 12 anos: 2 jatos em cada narina 1x/dia (200 mcg/dia); controlado, 1 jato em cada narina (100 mcg). Rinossinusite (≥ 12 anos): 2 jatos em cada narina 2x/dia (400 mcg/dia).",
            doseMaxima: "Rinite a partir de 12 anos: 4 jatos em cada narina 1x/dia (400 mcg/dia). Na rinossinusite, até 800 mcg/dia (4 jatos em cada narina 2x/dia).",
            via: "Intranasal. Agitar bem por pelo menos 10 segundos antes de cada aplicação. Na primeira vez, carregar a válvula com 10 acionamentos; após 14 dias sem uso, 2 acionamentos.",
            intervalo: "24/24 horas na rinite.",
            alertasPediatricos: "Contraindicado abaixo de 2 anos. A aplicação em crianças deve ser auxiliada por um adulto. Não aumentar a dose nem usar mais de 1x/dia para acelerar o efeito (início em 7 a 12 h; efeito máximo em 1 a 2 semanas).",
            contraindicacoes: "Hipersensibilidade ao furoato de mometasona ou a qualquer componente. Menores de 2 anos.",
            efeitosAdversos: "Cefaleia, epistaxe, ardor ou irritação nasal, dor de garganta, visão turva. Raramente, reações alérgicas.",
            interacoes: "Bem tolerado junto com loratadina. Cuidado ao trocar corticoide sistêmico de uso prolongado por mometasona nasal (risco de insuficiência adrenal).",
            conservacao: "Temperatura ambiente (15 a 30 °C). Não congelar. Depois de aberto, validade de 3 meses.",
            fonteRevisao: "Bula do furoato de mometasona spray nasal 50 mcg, Eurofarma (genérico), bula para paciente do bulário da Anvisa, lida em 12/2026."
        }
    },
    "flutic_furoato": {
        cat: "cat-antialergicos", sub: "🏠 Uso Ambulatorial (Spray Nasal)", 
        kw: "fluticasona furoato avamys spray nasal rinite alergica corticoide nasal 27,5", nome: "Fluticasona Spray Nasal: Furoato (Avamys)", apres: "27,5 mcg / jato",
        info: "<strong>Posologia (bula):</strong> 2 a 11 anos: 1 jato em cada narina 1x/dia (55 mcg/dia); sem resposta, 2 jatos. ≥ 12 anos: 2 jatos em cada narina 1x/dia (110 mcg/dia); controlado, 1 jato.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade: fluticasona spray nasal é a partir de 2 anos." };
            let id = parseFloat(String(i).replace(',', '.'));
            if (id < 2) return { v: "< 2 anos", r: "ATENÇÃO: furoato de fluticasona nasal é contraindicado em menores de 2 anos (bula)." };
            if (id < 12) return { v: "1 jato", r: `USO NASAL\n\n1) FUROATO DE FLUTICASONA SPRAY NASAL 27,5 MCG/JATO (AVAMYS) ---------- 1 FR\nAPLICAR 1 JATO EM CADA NARINA, 1 VEZ AO DIA. AGITAR BEM ANTES DE USAR.` };
            return { v: "2 jatos", r: `USO NASAL\n\n1) FUROATO DE FLUTICASONA SPRAY NASAL 27,5 MCG/JATO (AVAMYS) ---------- 1 FR\nAPLICAR 2 JATOS EM CADA NARINA, 1 VEZ AO DIA. AGITAR BEM ANTES DE USAR. APÓS O CONTROLE DOS SINTOMAS, REDUZIR PARA 1 JATO EM CADA NARINA, 1 VEZ AO DIA.` };
        },
        detalhes: {
            indicacao: "Rinite alérgica sazonal e perene.",
            dose: "2 a 11 anos: 1 jato (27,5 mcg) em cada narina 1x/dia (55 mcg/dia); se resposta insuficiente, 2 jatos em cada narina (110 mcg/dia) e, controlado, voltar a 1 jato. ≥ 12 anos: 2 jatos em cada narina 1x/dia (110 mcg/dia); controlado, 1 jato em cada narina.",
            atencao: "Contraindicado abaixo de 2 anos (idade em branco: o card pede a idade). Usar a menor dose que controle os sintomas, pelo menor tempo possível; uso prolongado: acompanhar o crescimento."
        },
        ficha: {
            apresentacoes: "Suspensão spray nasal 27,5 mcg/jato, frasco de vidro âmbar em dispositivo plástico com 120 doses.",
            indicacoes: "2 a 11 anos: sintomas nasais da rinite alérgica sazonal e perene. A partir de 12 anos: sintomas nasais e oculares da rinite alérgica sazonal e sintomas nasais da rinite alérgica perene.",
            dose: "2 a 11 anos: 1 jato em cada narina 1x/dia (55 mcg/dia); sem resposta, 2 jatos em cada narina 1x/dia (110 mcg/dia) e, controlado, voltar a 1 jato. A partir de 12 anos: 2 jatos em cada narina 1x/dia (110 mcg/dia); controlado, 1 jato em cada narina (55 mcg/dia).",
            doseMaxima: "110 mcg/dia (2 jatos em cada narina 1x/dia).",
            via: "Intranasal. Agitar vigorosamente antes de cada aplicação. Na primeira vez (ou se parecer não funcionar), preparar o dispositivo antes.",
            intervalo: "24/24 horas.",
            alertasPediatricos: "Contraindicado abaixo de 2 anos. Redução da velocidade de crescimento com 110 mcg/dia por 1 ano (−0,27 cm/ano): usar a menor dose que controle os sintomas e acompanhar o crescimento. Atenção a efeitos sistêmicos (incluindo alterações oculares, como coriorretinopatia serosa central).",
            contraindicacoes: "Hipersensibilidade a qualquer componente. Menores de 2 anos.",
            efeitosAdversos: "Muito comum: epistaxe (mais no uso por mais de 6 semanas). Comum: ulceração nasal, cefaleia. Incomuns: dor, queimação, irritação e ressecamento nasal. Raras: anafilaxia, angioedema, urticária. Muito rara: perfuração do septo nasal. Crianças: retardo do crescimento.",
            interacoes: "Metabolizado pela CYP3A4: não associar com ritonavir (aumenta a exposição sistêmica). Cetoconazol aumentou pouco o nível, sem alterar o cortisol.",
            ajusteRenal: "Não é necessário.",
            ajusteHepatico: "Não é necessário.",
            conservacao: "Temperatura ambiente (15 a 30 °C). Não refrigerar nem congelar. Validade de 36 meses.",
            fonteRevisao: "Bula Avamys® (furoato de fluticasona), GSK, bula do profissional de saúde aprovada pela Anvisa em 06/05/2025 (registro 1.0107.0271), enviada pelo Dr. Jonas em 12/2026."
        }
    },
    "flutic_propionato": {
        cat: "cat-antialergicos", sub: "🏠 Uso Ambulatorial (Spray Nasal)", 
        kw: "fluticasona propionato flixonase plurair spray nasal rinite alergica corticoide nasal 50", nome: "Fluticasona Spray Nasal: Propionato (Flixonase)", apres: "50 mcg / jato",
        info: "<strong>Posologia (bula):</strong> 4 a 11 anos: 1 jato em cada narina 1x/dia (100 mcg/dia). ≥ 12 anos: 2 jatos em cada narina 1x/dia (200 mcg/dia); controlado, 1 jato.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade: fluticasona spray nasal é a partir de 4 anos." };
            let id = parseFloat(String(i).replace(',', '.'));
            if (id < 4) return { v: "< 4 anos", r: "ATENÇÃO: propionato de fluticasona nasal é a partir de 4 anos. Entre 2 e 3 anos, usar o furoato de fluticasona (Avamys) ou a mometasona." };
            if (id < 12) return { v: "1 jato", r: `USO NASAL\n\n1) PROPIONATO DE FLUTICASONA SPRAY NASAL 50 MCG/JATO (FLIXONASE) ---------- 1 FR\nAPLICAR 1 JATO EM CADA NARINA, 1 VEZ AO DIA. AGITAR BEM ANTES DE USAR.` };
            return { v: "2 jatos", r: `USO NASAL\n\n1) PROPIONATO DE FLUTICASONA SPRAY NASAL 50 MCG/JATO (FLIXONASE) ---------- 1 FR\nAPLICAR 2 JATOS EM CADA NARINA, 1 VEZ AO DIA. AGITAR BEM ANTES DE USAR. APÓS O CONTROLE DOS SINTOMAS, REDUZIR PARA 1 JATO EM CADA NARINA, 1 VEZ AO DIA.` };
        },
        detalhes: {
            indicacao: "Rinite alérgica sazonal e perene.",
            dose: "4 a 11 anos: 1 jato (50 mcg) em cada narina 1x/dia (100 mcg/dia). ≥ 12 anos: 2 jatos em cada narina 1x/dia (200 mcg/dia); controlado, 1 jato em cada narina.",
            atencao: "A partir de 4 anos (idade em branco: o card pede a idade). Usar a menor dose que controle os sintomas; uso prolongado: acompanhar o crescimento."
        },
        ficha: {
            apresentacoes: "Spray nasal aquoso 50 mcg/dose, frasco com 60 ou 120 doses.",
            indicacoes: "Tratamento e prevenção da rinite alérgica sazonal e perene, a partir de 4 anos.",
            dose: "4 a 11 anos: 1 jato em cada narina 1x/dia (pela manhã); se preciso, 1 jato em cada narina 2x/dia.\n12 anos ou mais: 2 jatos em cada narina 1x/dia (pela manhã); se preciso, 2 jatos em cada narina 2x/dia.",
            doseMaxima: "4 a 11 anos: 2 jatos em cada narina por dia. 12 anos ou mais: 4 jatos em cada narina por dia.",
            via: "Nasal. Agitar; na 1ª vez, acionar 6 vezes no ar (1 vez se ficou 1 semana sem uso).",
            alertasPediatricos: "Contraindicado em menores de 4 anos. Corticoide nasal pode reduzir a velocidade de crescimento: usar a menor dose que controle os sintomas. Efeito começa em 12 h; alívio pleno em 3 a 4 dias de uso regular.",
            contraindicacoes: "Hipersensibilidade ao propionato de fluticasona; menores de 4 anos.",
            efeitosAdversos: "Muito comum: sangramento nasal. Comuns: cefaleia, gosto e cheiro desagradáveis, ressecamento e irritação do nariz e da garganta. Muito raros: reação alérgica grave, glaucoma, catarata, perfuração do septo, feridas no nariz.",
            interacoes: "Ritonavir, cetoconazol, eritromicina e outros inibidores do CYP3A4: evitar (aumentam o corticoide no sangue). Cuidado com corticoide oral ou injetável prolongado.",
            conservacao: "Temperatura ambiente (15 °C a 30 °C), na embalagem original. Limpar o aplicador 1 vez por semana.",
            fonteRevisao: "Bula Flixonase® spray nasal aquoso (propionato de fluticasona), GSK, via Consulta Remédios, consultada em 12/2026."
        }
    },
    "difenidramina_ev": {
        cat: "cat-antialergicos", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "difenidramina difenidrin benadryl anti histaminico alergia urticaria reacao alergica distonia endovenoso", nome: "Difenidramina EV/IM", apres: "Frasco-ampola 50 mg / mL",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 1 mg/kg/dose EV de 6/6h ou 8/8h (máx. 50 mg/dose), infundir em 10 a 15 min.", badge: "Máx: 50 mg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { /* trava de idade (bula) */ if (i !== "" && parseFloat(i) < 2) return { v: "< 2 anos", r: "ATENÇÃO: difenidramina injetável contraindicada em menores de 2 anos (bula Difenidrin). Não prescrever." }; 
            let mg = Math.min(p, 50), ml = (mg / 50).toFixed(2).replace('.', ',');
            return { v: `${ml} mL`, r: `VIA ENDOVENOSA (ANTI-HISTAMÍNICO)\n\n Aspirar ${ml} mL (${Math.round(mg)} mg) de difenidramina (50 mg/mL), diluir em 10 mL de SF 0,9% e infundir EV em 10 a 15 minutos, de 6/6 horas.` };
        },
        detalhes: {
            indicacao: "Reações alérgicas (anti-histamínico).",
            dose: "1 mg/kg/dose EV de 6/6h ou 8/8h.",
            atencao: "Máximo 50 mg/dose. Velocidade máxima 25 mg/min; infundir em 10 a 15 minutos. Sem ajuste renal."
        },
        ficha: {
            apresentacoes: "Frasco-ampola 50 mg/mL (EV/IM).",
            dose: "1 mg/kg/dose de 6/6h ou 8/8h.",
            doseMaxima: "50 mg/dose.",
            via: "Endovenosa ou intramuscular.",
            intervalo: "6/6h ou 8/8h.",
            diluicao: "SF 0,9% ou SG 5%; velocidade máxima 25 mg/min.",
            infusao: "10 a 15 minutos.",
            ajusteRenal: "Sem ajuste.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    }
});
