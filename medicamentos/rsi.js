// =====================================================
// RSI (INTUBAÇÃO) — cards com cat: "cat-rsi"
// Cada remédio é um bloco só: card (nome, apresentação, cálculo e texto
// da receita) + "detalhes" (Indicação/Dose/Atenção abaixo do nome) +
// "ficha" (📋 Ficha completa padrão). Onde ele aparece no menu fica em
// medicamentos/menu.js.
// =====================================================
registrarMedicamentos({
    // RSI - MATERIAIS COM ARREDONDAMENTO DE 0.5 em 0.5
    "rsi_tubo": {
        cat: "cat-rsi", sub: "🏥 Uso Hospitalar (Materiais e Dispositivos)", 
        kw: "tubo fixacao laringo tamanho rsi dispositivos idade", nome: "Dispositivos de Via Aérea (Por Idade)", apres: "Cálculo anatômico",
        info: "<strong>Apoio Técnico:</strong> Tubos arredondados de 0,5 em 0,5 mm.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { 
            let id = i !== "" ? parseFloat(i) : Math.max(0.1, (p - 4) / 2);
            let tc_raw = (id / 4) + 3.5;
            let ts_raw = (id / 4) + 4;
            let lam = "1";
            
            if (id <= 0.3) { tc_raw = 3.0; ts_raw = 3.0; lam = "0"; } 
            else if (id <= 1) { tc_raw = 3.5; ts_raw = 4.0; lam = "1"; } 
            else if (id <= 5) { lam = "2"; } 
            else { lam = "3"; }
            
            let tc = Math.round(tc_raw * 2) / 2;
            let ts = Math.round(ts_raw * 2) / 2;
            
            return { v: `Lâmina: ${lam}\nTubo c/ cuff: ${tc.toFixed(1)}\nTubo s/ cuff: ${ts.toFixed(1)}\nFixação: ${(tc * 3).toFixed(1)} cm`, r: `DISPOSITIVOS SELECIONADOS PELA IDADE:\n\n• LÂMINA DE LARINGOSCÓPIO: LÂMINA ${lam}\n• TUBO COM CUFF: DIÂMETRO ${tc.toFixed(1)} MM\n• TUBO SEM CUFF: DIÂMETRO ${ts.toFixed(1)} MM\n• FIXAÇÃO: ALINHAR EM ${(tc * 3).toFixed(1)} CM NA RIMA LABIAL.` }; 
        },
        detalhes: {
            indicacao: "Intubação: escolher tubo, lâmina e profundidade de fixação.",
            dose: "Com cuff: idade ÷ 4 + 3,5. Sem cuff: idade ÷ 4 + 4. Fixação: tubo x 3 cm.",
            atencao: "Valores arredondados de 0,5 em 0,5 mm. Confirmar a posição com capnografia e ausculta."
        }
    },
    "rsi_lido": {
        cat: "cat-rsi", sub: "🏥 Uso Hospitalar (Vias Injetáveis)", 
        kw: "lidocaina tce pic pre-medicacao intubacao rsi hospitalar injetavel", nome: "Lidocaína 2% (Pré-medicação)", apres: "20 mg / mL",
        info: "<strong>Dose TCE:</strong> 1.5 mg/kg IV.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let v = (p * 1.5) / 20; return { v: v.toFixed(2) + " mL", r: `VIA ENDOVENOSA (RSI - PRÉ-MEDICAÇÃO TCE)\n\n FAZER ${v.toFixed(2)} ML DE LIDOCAÍNA 2% SEM VASOCONSTRITOR IV/IO, AGORA.` }; },
        detalhes: {
            indicacao: "Pré-medicação na intubação de pacientes com TCE.",
            dose: "1,5 mg/kg IV/IO.",
            atencao: "Usar só a apresentação sem vasoconstritor."
        }
    },
    "rsi_fent": {
        cat: "cat-rsi", sub: "🏥 Uso Hospitalar (Vias Injetáveis)", 
        kw: "fentanil analgesia sedacao intubacao rsi hospitalar injetavel", nome: "Fentanil (Analgesia e Sedação)", apres: "50 mcg / mL (Diluído 5 mcg/mL)",
        info: "<strong>Dose:</strong> 2 mcg/kg lento.", badge: "Teto Máx: 50 mcg", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let v = Math.min((p * 2), 50) / 5; /* Teto de 50 mcg por dose (10 mL da solução diluída) */ return { v: v.toFixed(1) + " mL", r: `VIA ENDOVENOSA (RSI - ANALGESIA)\n\n DILUIR 1 ML DE FENTANIL EM 9 ML DE AD. FAZER ${v.toFixed(1)} ML DA SOLUÇÃO DILUÍDA IV/IO LENTA, AGORA.` }; },
        detalhes: {
            indicacao: "Analgesia e sedação na intubação.",
            dose: "2 mcg/kg IV/IO lento.",
            atencao: "Teto 50 mcg por dose. Infusão rápida pode causar rigidez torácica."
        }
    },
    "rsi_ceta": {
        cat: "cat-rsi", sub: "🏥 Uso Hospitalar (Vias Injetáveis)", 
        kw: "cetamina ketamina inducao asma intubacao rsi hospitalar injetavel cetamina bólus", nome: "Cetamina (Bólus de Indução)", apres: "50 mg / mL",
        info: "<strong>Dose:</strong> 2 mg/kg IV (Choque/Asma).", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let v = (p * 2) / 50; return { v: v.toFixed(2) + " mL", r: `VIA ENDOVENOSA (RSI - INDUTOR BÓLUS)\n\n FAZER ${v.toFixed(2)} ML DE CETAMINA (50 MG/ML) IV/IO, AGORA.` }; },
        detalhes: {
            indicacao: "Indução na intubação; preferida em choque e asma.",
            dose: "2 mg/kg IV/IO.",
            atencao: "Pode aumentar secreção e causar reações na recuperação."
        }
    },
    "rsi_midaz": {
        cat: "cat-rsi", sub: "🏥 Uso Hospitalar (Vias Injetáveis)", 
        kw: "midazolam dormonid sedacao inducao intubacao rsi hospitalar injetavel", nome: "Midazolam (Sedação)", apres: "5 mg / mL",
        info: "<strong>Dose:</strong> 0,2 mg/kg.", badge: "Teto Máx: 10 mg", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let v = Math.min((p * 0.2) / 5, 2.0); return { v: v.toFixed(2) + " mL", r: `VIA ENDOVENOSA (RSI - SEDATIVO)\n\n FAZER ${v.toFixed(2)} ML DE MIDAZOLAM (5 MG/ML) IV/IO, AGORA.` }; },
        detalhes: {
            indicacao: "Sedação na intubação.",
            dose: "0,2 mg/kg IV/IO.",
            atencao: "Máximo 10 mg por dose. Causa hipotensão, cuidado no choque."
        }
    },
    "rsi_roc": {
        cat: "cat-rsi", sub: "🏥 Uso Hospitalar (Vias Injetáveis)", 
        kw: "rocuronio bloqueador neuromuscular relaxante intubacao rsi hospitalar injetavel", nome: "Rocurônio (Bloqueador)", apres: "10 mg / mL",
        info: "<strong>Dose:</strong> 1 mg/kg.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let v = p * 0.1; return { v: v.toFixed(1) + " mL", r: `VIA ENDOVENOSA (RSI - BLOQUEADOR)\n\n FAZER ${v.toFixed(1)} ML DE ROCURÔNIO (10 MG/ML) IV/IO, AGORA.` }; },
        detalhes: {
            indicacao: "Bloqueio neuromuscular na intubação.",
            dose: "1 mg/kg IV/IO.",
            atencao: "Só fazer depois do sedativo e com via aérea pronta. Antídoto: sugamadex."
        }
    },
    "rsi_propofol": {
        cat: "cat-rsi", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "propofol diprivan indutor sedativo bolus intubacao rsi hospitalar injetavel", nome: "Propofol 1% (Bólus de Indução)", apres: "10 mg / mL",
        info: "<strong>Dose:</strong> 1 mg/kg.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { /* trava de idade (bula) */ if (i !== "" && parseFloat(i) < 3) return { v: "< 3 anos", r: "ATENÇÃO: propofol liberado a partir de 3 anos (bula Diprivan). Usar outro indutor." };  let v = p * 0.1; return { v: v.toFixed(1) + " mL", r: `VIA ENDOVENOSA (RSI - INDUTOR BÓLUS)\n\n FAZER ${v.toFixed(1)} ML DE PROPOFOL 1% (10 MG/ML) PURO IV/IO, AGORA.` }; },
        detalhes: {
            indicacao: "Indução na sequência rápida de intubação.",
            dose: "1 mg/kg IV/IO, puro.",
            atencao: "Causa hipotensão: evitar no choque. Dose da folha de PCR enviada pelo Dr. Jonas."
        },
        ficha: {
            apresentacoes: "Emulsão injetável 1% (10 mg/mL).",
            indicacoes: "Indução anestésica na sequência rápida de intubação.",
            dose: "1 mg/kg IV/IO em bolus.",
            via: "IV ou IO, puro (agitar antes de usar).",
            alertasPediatricos: "Pela bula, não é recomendado para indução abaixo de 3 anos nem para sedação contínua em UTI pediátrica (síndrome da infusão do propofol: acidose metabólica, hipercalemia, rabdomiólise, insuficiência cardíaca e renal). Causa hipotensão e apneia: evitar no choque.",
            contraindicacoes: "Hipersensibilidade ao propofol, ao ovo ou à soja (a emulsão contém lecitina de ovo e óleo de soja).",
            fonteRevisao: "Folha de Parada Cardiorrespiratória — Connect Ped (dose), enviada pelo Dr. Jonas, 11/2026. Bula do propofol injetável (Diprivan, FDA)."
        }
    },
    "rsi_pancuronio": {
        cat: "cat-rsi", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "pancuronio pavulon bloqueador neuromuscular relaxante intubacao rsi hospitalar injetavel bolus", nome: "Pancurônio (Bloqueador)", apres: "2 mg / mL",
        info: "<strong>Dose:</strong> 0,1 mg/kg.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let v = p * 0.1 / 2; return { v: v.toFixed(1) + " mL", r: `VIA ENDOVENOSA (RSI - BLOQUEADOR)\n\n FAZER ${v.toFixed(1)} ML DE PANCURÔNIO (2 MG/ML) PURO IV/IO, AGORA.` }; },
        detalhes: {
            indicacao: "Bloqueio neuromuscular na intubação.",
            dose: "0,1 mg/kg IV/IO, puro.",
            atencao: "Só fazer depois do sedativo e com via aérea pronta. Ação longa. Dose da folha de PCR enviada pelo Dr. Jonas."
        },
        ficha: {
            apresentacoes: "Ampola 2 mg/mL.",
            indicacoes: "Bloqueio neuromuscular para intubação e ventilação mecânica.",
            dose: "0,1 mg/kg IV/IO (faixa usual 0,06 a 0,1 mg/kg).",
            via: "IV ou IO, puro.",
            alertasPediatricos: "Início em 2 a 5 minutos; duração de 45 a 60 minutos ou mais. Recém-nascidos são mais sensíveis (efeito mais longo). Só usar com sedação e via aérea garantida.",
            contraindicacoes: "Hipersensibilidade ao pancurônio ou ao brometo.",
            efeitosAdversos: "Taquicardia e aumento da PA (efeito vagolítico), reações por liberação de histamina (broncoespasmo, rubor, hipotensão), anafilaxia, paralisia prolongada.",
            ajusteRenal: "Na insuficiência renal, a recuperação do bloqueio é variável e pode ser muito lenta; pode ser preciso reduzir a dose de manutenção.",
            fonteRevisao: "Folha de Parada Cardiorrespiratória — Connect Ped (dose), enviada pelo Dr. Jonas, 11/2026. Bula do brometo de pancurônio (Pfizer/FDA) e PDR."
        }
    },
    "rsi_succi": {
        cat: "cat-rsi", sub: "🏥 Uso Hospitalar (Vias Injetáveis)", 
        kw: "succinilcolina succi bloqueador neuromuscular relaxante intubacao rsi hospitalar", nome: "Succinilcolina (Bloqueador)", apres: "FA 100 mg (Reconst. 10 mL AD)",
        info: "<strong>Dose:</strong> 1 mg/kg.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let v = p * 0.1; return { v: v.toFixed(1) + " mL", r: `VIA ENDOVENOSA (RSI - BLOQUEADOR RECONSTITUÍDO)\n\n RECONSTITUIR 1 FA DE SUCCINILCOLINA 100 MG EM 10 ML DE AD. FAZER ${v.toFixed(1)} ML IV/IO, AGORA.` }; },
        detalhes: {
            indicacao: "Bloqueio neuromuscular na intubação.",
            dose: "1 mg/kg IV/IO.",
            atencao: "Contraindicada em hipercalemia, queimaduras/trauma após 48h, doenças neuromusculares e história de hipertermia maligna."
        }
    },
    "rsi_cont_morfina": {
        cat: "cat-rsi", sub: "🏥 Uso Hospitalar (Infusão Contínua)", 
        kw: "morfina analgesia infusao continua manutenção sedacao rsi tabela contínuo morfina contínuo",
        nome: "Morfina (Infusão Contínua)", apres: "Amp 10 mg/10 mL",
        info: "Doses: 5 a 20 mcg/kg/h.", badge: "Fatores: 5mcg=0.075 | 10mcg=0.15 | 15mcg=0.22 | 20mcg=0.30", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => ({ v: 'Dose (5 mcg): ' + (p * 0.075).toFixed(1) + ' ml/h', r: 'VIA ENDOVENOSA (INFUSÃO CONTÍNUA)\n\n SOLUÇÃO: 4 mL Morfina (1 mg/mL) + 56 mL SG 5% (Total 60 mL).\n VELOCIDADES NA BIC:\n • 5 mcg/kg/h: ' + (p * 0.075).toFixed(1) + ' mL/h\n • 10 mcg/kg/h: ' + (p * 0.15).toFixed(1) + ' mL/h\n • 15 mcg/kg/h: ' + (p * 0.22).toFixed(1) + ' mL/h\n • 20 mcg/kg/h: ' + (p * 0.30).toFixed(1) + ' mL/h' }),
        detalhes: {
            indicacao: "Analgesia e sedação contínuas após a intubação.",
            dose: "5 a 20 mcg/kg/h.",
            atencao: "Monitorar depressão respiratória e hipotensão. Antídoto: naloxona."
        }
    },
    "rsi_cont_cetamina": {
        cat: "cat-rsi", sub: "🏥 Uso Hospitalar (Infusão Contínua)", 
        kw: "cetamina ketamina inducao asma sedacao infusao continua manutenção sedacao rsi tabela contínuo cetamina contínuo",
        nome: "Cetamina (Infusão Contínua)", apres: "10 mL + 50 mL SG 5% (Total 60 mL - 8.33 mg/mL)",
        info: "<strong>Diluição padrão:</strong> 10 mL Cetamina (50mg/mL) + 50 mL SG 5% (Total 60 mL - 8.33 mg/mL).",
        badge: "Tabela Oficial", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let r10 = (p * 0.072).toFixed(2);
            let r20 = (p * 0.15).toFixed(2);
            let r30 = (p * 0.22).toFixed(2);
            let r40 = (p * 0.29).toFixed(2);
            return {
                v: `10 mcg: ${r10} ml/h`,
                r: `VIA ENDOVENOSA (INFUSÃO CONTÍNUA - CETAMINA)\n\nSOLUÇÃO: 10 mL Cetamina (50 mg/mL) + 50 mL SG 5% (Totalizando 60 mL - 8.33 mg/mL).\n\nVELOCIDADES NA BOMBA DE INFUSÃO (BIC):\n• 10 mcg/kg/min: ${r10} mL/h\n• 20 mcg/kg/min: ${r20} mL/h\n• 30 mcg/kg/min: ${r30} mL/h\n• 40 mcg/kg/min: ${r40} mL/h`
            };
        },
        detalhes: {
            indicacao: "Sedação e analgesia contínuas após a intubação.",
            dose: "10 a 40 mcg/kg/min.",
            atencao: "Pode aumentar secreções e a pressão arterial."
        }
    },
    "rsi_cont_clonidina": {
        cat: "cat-rsi", sub: "🏥 Uso Hospitalar (Infusão Contínua)", 
        kw: "clonidina sedacao infusao continua manutenção sedacao rsi tabela contínuo clonidina contínuo",
        nome: "Clonidina (Infusão Contínua)", apres: "Ampola 1 mL (150 mcg/mL)",
        info: "Doses: 0,5 a 3 mcg/kg/h.", badge: "Fatores: 0.5mcg=0.1 | 1mcg=0.2 | 2mcg=0.4 | 3mcg=0.6", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => ({ v: 'Dose (0,5 mcg): ' + (p * 0.1).toFixed(1) + ' ml/h', r: 'VIA ENDOVENOSA (INFUSÃO CONTÍNUA)\n\n SOLUÇÃO: 2 mL Clonidina + 58 mL SG 5% (Total 60 mL).\n VELOCIDADES NA BIC:\n • 0,5 mcg/kg/h: ' + (p * 0.1).toFixed(1) + ' mL/h\n • 1 mcg/kg/h: ' + (p * 0.2).toFixed(1) + ' mL/h\n • 2 mcg/kg/h: ' + (p * 0.4).toFixed(1) + ' mL/h\n • 3 mcg/kg/h: ' + (p * 0.6).toFixed(1) + ' mL/h' }),
        detalhes: {
            indicacao: "Sedação contínua (adjuvante) após a intubação.",
            dose: "0,5 a 3 mcg/kg/h.",
            atencao: "Pode causar bradicardia e hipotensão."
        }
    },
    "rsi_cont_precedex": {
        cat: "cat-rsi", sub: "🏥 Uso Hospitalar (Infusão Contínua)", 
        kw: "precedex dexmedetomidina sedacao infusao continua manutenção sedacao rsi tabela contínuo precedex contínuo",
        nome: "Precedex (Infusão Contínua)", apres: "Ampola 2 mL (100 mcg/mL)",
        info: "Doses: 0,2 a 1 mcg/kg/h.", badge: "Fatores: 0.2mcg=0.05 | 0.4mcg=0.1 | 0.8mcg=0.2 | 1mcg=0.25", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => ({ v: 'Dose (0,2 mcg): ' + (p * 0.05).toFixed(1) + ' ml/h', r: 'VIA ENDOVENOSA (INFUSÃO CONTÍNUA)\n\n SOLUÇÃO: 2 mL Precedex + 48 mL SF 0,9% (Total 50 mL).\n VELOCIDADES NA BIC:\n • 0,2 mcg/kg/h: ' + (p * 0.05).toFixed(1) + ' mL/h\n • 0,4 mcg/kg/h: ' + (p * 0.1).toFixed(1) + ' mL/h\n • 0,8 mcg/kg/h: ' + (p * 0.2).toFixed(1) + ' mL/h\n • 1 mcg/kg/h: ' + (p * 0.25).toFixed(1) + ' mL/h' }),
        detalhes: {
            indicacao: "Sedação contínua após a intubação.",
            dose: "0,2 a 1 mcg/kg/h.",
            atencao: "Pode causar bradicardia e hipotensão."
        }
    },
    "rsi_cont_rocuronio": {
        cat: "cat-rsi", sub: "🏥 Uso Hospitalar (Infusão Contínua)", 
        kw: "rocuronio bloqueador neuromuscular infusao continua manutenção sedacao rsi tabela contínuo rocuronio contínuo",
        nome: "Rocurônio (Infusão Contínua)", apres: "Ampola 5 mL (10 mg/mL)",
        info: "Doses (SBP): 0,3 a 0,6 mg/kg/h (5 a 10 mcg/kg/min).", badge: "Fatores: 0,3mg=0.36 | 0,45mg=0.54 | 0,6mg=0.72", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => ({ v: 'Dose (0,3 mg/kg/h): ' + (p * 0.36).toFixed(1) + ' ml/h', r: 'VIA ENDOVENOSA (INFUSÃO CONTÍNUA)\n\n SOLUÇÃO: 5 mL Rocurônio + 55 mL SF 0,9% (Total 60 mL = 0,83 mg/mL).\n VELOCIDADES NA BIC:\n • 0,3 mg/kg/h (5 mcg/kg/min): ' + (p * 0.36).toFixed(1) + ' mL/h\n • 0,45 mg/kg/h (7,5 mcg/kg/min): ' + (p * 0.54).toFixed(1) + ' mL/h\n • 0,6 mg/kg/h (10 mcg/kg/min): ' + (p * 0.72).toFixed(1) + ' mL/h' }),
        detalhes: {
            indicacao: "Bloqueio neuromuscular contínuo após a intubação.",
            dose: "0,3 a 0,6 mg/kg/h (5 a 10 mcg/kg/min), em infusão contínua ou doses de hora em hora (SBP).",
            atencao: "Só com sedação e analgesia adequadas."
        }
    },
    "rsi_cont_pancuronio": {
        cat: "cat-rsi", sub: "🏥 Uso Hospitalar (Infusão Contínua)", 
        kw: "pancuronio bloqueador neuromuscular infusao continua manutenção sedacao rsi tabela contínuo pancuronio contínuo",
        nome: "Pancurônio (Infusão Contínua)", apres: "Ampola 2 mL (2 mg/mL)",
        info: "Doses (SBP): 0,05 a 0,1 mg/kg/h.", badge: "Fatores: 0,05mg=0.75 | 0,075mg=1.125 | 0,1mg=1.5", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => ({ v: 'Dose (0,05 mg/kg/h): ' + (p * 0.75).toFixed(1) + ' ml/h', r: 'VIA ENDOVENOSA (INFUSÃO CONTÍNUA)\n\n SOLUÇÃO: 2 mL Pancurônio + 58 mL SG 5% (Total 60 mL = 0,067 mg/mL).\n VELOCIDADES NA BIC:\n • 0,05 mg/kg/h: ' + (p * 0.75).toFixed(1) + ' mL/h\n • 0,075 mg/kg/h: ' + (p * 1.125).toFixed(1) + ' mL/h\n • 0,1 mg/kg/h: ' + (p * 1.5).toFixed(1) + ' mL/h' }),
        detalhes: {
            indicacao: "Bloqueio neuromuscular contínuo após a intubação.",
            dose: "0,05 a 0,1 mg/kg/h, em infusão contínua ou doses de hora em hora (SBP).",
            atencao: "Só com sedação e analgesia adequadas. Pode causar taquicardia."
        }
    },
    "rsi_cont_lidocaina": {
        cat: "cat-rsi", sub: "🏥 Uso Hospitalar (Infusão Contínua)", 
        kw: "lidocaina 2% pré-medicação arritmia infusao continua manutenção sedacao rsi tabela contínuo lidocaina contínuo",
        nome: "Lidocaína 2% (Infusão Contínua)", apres: "Ampola 20 mL (20 mg/mL)",
        info: "Doses: 1 a 3 mg/kg/h.", badge: "AVC ou Periférica", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => ({ v: 'Dose (1 mg AVC): ' + (p * 0.125).toFixed(1) + ' ml/h', r: 'VIA ENDOVENOSA (INFUSÃO CONTÍNUA)\n\n AVC: 20 mL Lidocaína + 30 mL SG 5% (Total 50 mL). 1 mg/kg/h = ' + (p * 0.125).toFixed(1) + ' mL/h.\n PERIFÉRICA: 20 mL Lidocaína + 380 mL SG 5% (Total 400 mL). 1 mg/kg/h = ' + (p * 1).toFixed(1) + ' mL/h.' }),
        detalhes: {
            indicacao: "Analgesia contínua e adjuvante da sedação.",
            dose: "1 a 3 mg/kg/h.",
            atencao: "Usar sem vasoconstritor. Monitorar ECG (risco de arritmia e convulsão em dose alta)."
        }
    },
    "rsi_cont_propofol": {
        cat: "cat-rsi", sub: "🏥 Uso Hospitalar (Infusão Contínua)", 
        kw: "propofol 1% inducao sedacao infusao continua manutenção sedacao rsi tabela contínuo propofol contínuo puro",
        nome: "Propofol 1% (Infusão Contínua)", apres: "Solução Pura (10 mg/mL)",
        info: "Doses (SBP): 25 a 250 mcg/kg/min.", badge: "Fatores: 25mcg=0.15 | 100mcg=0.6 | 250mcg=1.5", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => (i !== "" && parseFloat(i) < 3) ? { v: "< 3 anos", r: "ATENÇÃO: propofol contínuo (sedação na UTI) contraindicado em menores de 3 anos (bula Diprivan). Usar outra sedação." } : ({ v: 'Dose (25 mcg): ' + (p * 0.15).toFixed(1) + ' ml/h', r: 'VIA ENDOVENOSA (INFUSÃO CONTÍNUA - SOLUÇÃO PURA)\n\n VELOCIDADES NA BIC:\n • 25 mcg/kg/min: ' + (p * 0.15).toFixed(1) + ' mL/h\n • 100 mcg/kg/min: ' + (p * 0.6).toFixed(1) + ' mL/h\n • 250 mcg/kg/min: ' + (p * 1.5).toFixed(1) + ' mL/h' }),
        detalhes: {
            indicacao: "Sedação contínua após a intubação.",
            dose: "25 a 250 mcg/kg/min (SBP).",
            atencao: "Causa hipotensão. SBP: doses até 75 mcg/kg/min reduzem o risco de síndrome da infusão do propofol; não recomendado para sedação contínua prolongada na criança."
        }
    },
    "rsi_etomidato": {
        cat: "cat-rsi", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "etomidato hypnomidate sedativo inducao intubacao rsi tce hipotensao", nome: "Etomidato (Sedação)", apres: "2 mg / mL",
        info: "<strong>Dose (Manual HIAS 2026):</strong> 0,2 a 0,4 mg/kg EV. Regra prática: peso ÷ 10 em mL.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let a = (p * 0.1).toFixed(1).replace('.', ','), b = (p * 0.2).toFixed(1).replace('.', ','); return { v: `${a}-${b} mL`, r: `VIA ENDOVENOSA (RSI - SEDAÇÃO)\n\n FAZER ${a} A ${b} ML DE ETOMIDATO (2 MG/ML) IV/IO, AGORA (0,2 A 0,4 MG/KG).` }; },
        detalhes: {
            indicacao: "Sedação na sequência rápida de intubação; TCE (reduz PIC) e hipotensão (pouca depressão cardiovascular).",
            dose: "0,2 a 0,4 mg/kg EV (peso ÷ 10 = mL de 0,2 mg/kg).",
            atencao: "Cuidado: vômitos, epilepsia focal, sepse ou choque séptico (suprime a síntese de cortisol)."
        },
        ficha: {
            apresentacoes: "2 mg/mL.",
            indicacoes: "Sedação na intubação; neuroprotetor no TCE; paciente hipotenso (cardioestável).",
            dose: "0,2 a 0,4 mg/kg EV. Regra prática: peso ÷ 10 em mL.",
            via: "Endovenosa.",
            alertasPediatricos: "Evitar em sepse ou choque séptico (suprime a síntese de cortisol). Cuidado com vômitos e epilepsia focal.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "rsi_cisatracurio": {
        cat: "cat-rsi", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "cisatracurio nimbium bloqueador neuromuscular relaxante intubacao rsi", nome: "Cisatracúrio (Bloqueador)", apres: "2 mg / mL",
        info: "<strong>Dose (Manual HIAS 2026):</strong> 0,1 a 0,15 mg/kg EV.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let a = (p * 0.05).toFixed(2).replace('.', ','), b = (p * 0.075).toFixed(2).replace('.', ','); return { v: `${a}-${b} mL`, r: `VIA ENDOVENOSA (RSI - BLOQUEADOR)\n\n FAZER ${a} A ${b} ML DE CISATRACÚRIO (2 MG/ML) IV/IO, AGORA (0,1 A 0,15 MG/KG).` }; },
        detalhes: {
            indicacao: "Bloqueio neuromuscular na intubação.",
            dose: "0,1 a 0,15 mg/kg EV.",
            atencao: "Só depois do sedativo e com via aérea pronta. Pode causar broncoespasmo, hipotensão e bradicardia. Início de ação e duração moderados."
        },
        ficha: {
            apresentacoes: "2 mg/mL.",
            dose: "0,1 a 0,15 mg/kg EV.",
            via: "Endovenosa.",
            efeitosAdversos: "Broncoespasmo, hipotensão, bradicardia. Início de ação e duração moderados.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    }
});
