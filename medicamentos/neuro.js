// =====================================================
// NEUROLOGIA — cards com cat: "cat-neuro"
// Cada remédio é um bloco só: card (nome, apresentação, cálculo e texto
// da receita) + "detalhes" (Indicação/Dose/Atenção abaixo do nome) +
// "ficha" (📋 Ficha completa padrão). Onde ele aparece no menu fica em
// medicamentos/menu.js.
// =====================================================
registrarMedicamentos({
    "neuro_diaz": {
        cat: "cat-neuro", sub: "🏥 Uso Hospitalar (Crise Convulsiva)", 
        kw: "diazepam convulsao estado de mal neuro hospitalar injetavel retal", nome: "Diazepam EV ou Retal (Ataque)", apres: "Ampola 10 mg / 2 mL",
        info: "<strong>Conduta:</strong> EV 0,2 mg/kg/dose (máx. 10 mg) | Retal 0,5 mg/kg/dose (máx. 20 mg).", badge: "Teto: EV 10 mg | Retal 20 mg", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            // EV: 0,2 mg/kg/dose, teto 10 mg. Retal: 0,5 mg/kg e repetição de 0,25 mg/kg, teto 20 mg por dose. Ampola de 5 mg/mL.
            let ev = Math.min(p * 0.04, 2).toFixed(2);
            let retal = Math.min(p * 0.1, 4).toFixed(2);
            let retal2 = Math.min(p * 0.05, 4).toFixed(2);
            return { v: `EV: ${ev} mL\nRetal: ${retal} mL`, r: `CRISE CONVULSIVA - DIAZEPAM (5 MG/ML)\n\nOPÇÃO ENDOVENOSA (0,2 MG/KG/DOSE):\n FAZER ${ev} ML DE DIAZEPAM EV. SE A CRISE PERSISTIR, PODE REPETIR A CADA 3 A 5 MINUTOS, ATÉ 2 VEZES.\n\nOPÇÃO RETAL (0,5 MG/KG/DOSE):\n FAZER ${retal} ML DE DIAZEPAM VIA RETAL. SE A CRISE PERSISTIR, PODE REPETIR APÓS 10 MINUTOS COM ${retal2} ML (0,25 MG/KG).` };
        },
        detalhes: {
            indicacao: "Crise convulsiva.",
            dose: "EV: 0,2 mg/kg/dose, pode repetir a cada 3 a 5 min, até 2 vezes. Retal: 0,5 mg/kg/dose, pode repetir após 10 min com 0,25 mg/kg.",
            atencao: "Máximo por dose: EV 10 mg (2 mL) | Retal 20 mg (4 mL). Risco de depressão respiratória: ter material de via aérea pronto."
        }
    },
    "neuro_midaz": {
        cat: "cat-neuro", sub: "🏥 Uso Hospitalar (Crise Convulsiva)", 
        kw: "midazolam convulsao estado de mal neuro hospitalar injetavel intramuscular", nome: "Midazolam IM (Se sem acesso)", apres: "Ampola 5 mg / mL",
        info: "<strong>Conduta:</strong> 0,2 mg/kg IM (Peso x 0,04 mL). Máx. 6 mg. Pode repetir em 10-15 min.", badge: "Teto Máx: 6 mg (1,2 mL)", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let v = Math.min(p * 0.04, 1.2).toFixed(2); /* SBP: 0,2 mg/kg IM, máx. 6 mg/dose (1,2 mL a 5 mg/mL), repetir em 10-15 min se necessário */ return { v: v + " mL", r: `VIA INTRAMUSCULAR (SEM ACESSO)\n\n FAZER ${v} ML DE MIDAZOLAM (5 MG/ML) IM IMEDIATAMENTE. PODE SER REPETIDO EM 10 A 15 MINUTOS, SE NECESSÁRIO.` }; },
        detalhes: {
            indicacao: "Crise convulsiva aguda sem acesso venoso.",
            dose: "0,2 mg/kg (Peso x 0,04 mL) IM. Pode ser repetido em 10-15 minutos, se necessário.",
            atencao: "Máximo 6 mg (1,2 mL) por dose (SBP). Risco de depressão respiratória: ter material de via aérea pronto."
        },
        ficha: {
            indicacoes: "Crise convulsiva aguda / estado de mal epiléptico sem acesso venoso.",
            dose: "Crise convulsiva sem acesso venoso: 0,2 mg/kg IM, podendo repetir em 10-15 minutos, se necessário\nEstado de mal refratário (EV): 0,15-0,2 mg/kg, seguidos de infusão contínua de 1 mcg/kg/min",
            doseMaxima: "6 mg por dose IM.",
            apresentacoes: "Ampola 5 mg/mL.",
            via: "Intramuscular.",
            alertasPediatricos: "O midazolam por vias não intravenosas (IM, intranasal) é eficaz e seguro no controle de crises agudas, comparável ao diazepam EV. Nos casos de persistência das crises, usar fenitoína, ácido valproico ou fenobarbital. Risco de depressão respiratória.",
            fonteRevisao: "SBP - Sedação, Analgesia e Bloqueio Neuromuscular: https://www.sbp.com.br/fileadmin/user_upload/pdfs/Sedacao_Analgesia_Bloqueio_Neuromuscular.pdf - consultado em out/2026."
        }
    },
    "neuro_midaz_nasal": {
        cat: "cat-neuro", sub: "🏥 Uso Hospitalar (Crise Convulsiva)",
        kw: "midazolam intranasal nasal convulsao estado de mal sem acesso neuro",
        nome: "Midazolam Intranasal (Se sem acesso)", apres: "Ampola 5 mg / mL",
        info: "<strong>Conduta:</strong> 0,2 mg/kg (Peso x 0,04 mL) intranasal. Máx. 10 mg (2 mL).", badge: "Teto Máx: 10 mg (2 mL)", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* Whitebook (Crise Convulsiva em Pediatria, 04/2025): sem acesso EV em 3 min, midazolam IM ou intranasal 0,2 mg/kg, máx. 10 mg; repetir a cada 10 min, até 3 vezes. Ampola 5 mg/mL. */
            let v = Math.min(parseFloat((p * 0.04).toFixed(2)), 2);
            let narina = (v / 2).toFixed(2);
            return { v: v.toFixed(2) + " mL", r: `VIA INTRANASAL (CRISE CONVULSIVA SEM ACESSO VENOSO)\n\nMIDAZOLAM 5 MG/ML: ${v.toFixed(2)} ML (0,2 MG/KG).\nAPLICAR ${narina} ML EM CADA NARINA, DE PREFERÊNCIA COM ATOMIZADOR (MAD).\n\nSE A CRISE PERSISTIR, PODE REPETIR A CADA 10 MINUTOS, ATÉ 3 VEZES.` };
        },
        detalhes: {
            indicacao: "Crise convulsiva sem acesso venoso obtido em 3 minutos.",
            dose: "0,2 mg/kg (Peso x 0,04 mL) intranasal, metade em cada narina. Pode repetir a cada 10 min, até 3 vezes.",
            atencao: "Máximo 10 mg (2 mL) por dose. Risco de depressão respiratória: ter material de via aérea pronto."
        },
        ficha: {
            indicacoes: "Crise convulsiva / estado de mal epiléptico sem acesso venoso.",
            dose: "0,2 mg/kg intranasal; repetir a cada 10 minutos, por até 3 vezes",
            doseMaxima: "10 mg por dose.",
            apresentacoes: "Ampola 5 mg/mL (usar a solução injetável pela mucosa nasal).",
            via: "Intranasal, com atomizador, metade do volume em cada narina.",
            alertasPediatricos: "Usar quando o acesso EV não for obtido em 3 minutos. Risco de depressão respiratória, maior com doses repetidas.",
            fonteRevisao: "Whitebook (Afya) - Crise Convulsiva em Pediatria (Prescrição Hospitalar), atualizado em 29/04/2025."
        }
    },
    "neuro_levetiracetam": {
        cat: "cat-neuro", sub: "🏥 Uso Hospitalar (Crise Convulsiva)",
        kw: "levetiracetam keppra convulsao crise persistente estado de mal epileptico segunda linha neuro hospitalar injetavel",
        nome: "Levetiracetam EV (Crise Persistente)", apres: "Frasco 500 mg / 5 mL (100 mg/mL)",
        info: "<strong>Conduta:</strong> 60 mg/kg EV em 10 a 15 min. Máx. 4.500 mg.", badge: "Máx: 4.500 mg (45 mL)", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* AES 2016 e ESETT 2019: 60 mg/kg EV, máx. 4500 mg, dose única, em 10 min. Frasco 100 mg/mL. */
            let mg = Math.min(p * 60, 4500);
            let ml = mg / 100;
            let fr = Math.ceil(ml / 5);
            /* Bula (DailyMed): diluir a no máximo 15 mg/mL (adulto: em 100 mL) e infundir em 15 min. */
            let total = Math.max(Math.ceil(mg / 15), Math.ceil(ml));
            let sf = Math.max(total - ml, 0);
            return { v: `${ml.toFixed(1)} mL (${mg.toFixed(0)} mg)`, r: `VIA ENDOVENOSA (CRISE CONVULSIVA PERSISTENTE - 2ª LINHA)\n\nLEVETIRACETAM 100 MG/ML (FRASCO 500 MG/5 ML) ---- ${fr} FR\nDOSE: ${mg.toFixed(0)} MG (60 MG/KG) = ${ml.toFixed(1)} ML.\n\nASPIRAR ${ml.toFixed(1)} ML DE LEVETIRACETAM + ${sf.toFixed(1)} ML DE SF 0,9% (TOTAL ${total} ML, NO MÁXIMO 15 MG/ML).\nCORRER EM BIC EM 15 MINUTOS (${(total * 4).toFixed(0)} ML/H), EM DOSE ÚNICA.` };
        },
        detalhes: {
            indicacao: "Crise convulsiva que persiste após 2 doses de benzodiazepínico (2ª linha, alternativa à fenitoína).",
            dose: "60 mg/kg EV em 10 a 15 minutos, dose única.",
            atencao: "Máximo 4.500 mg (45 mL). Não causa hipotensão nem arritmia e não precisa de monitor cardíaco para a infusão. Reduzir a manutenção na insuficiência renal."
        },
        ficha: {
            indicacoes: "Estado de mal epiléptico convulsivo refratário ao benzodiazepínico (2ª linha).",
            dose: "Ataque: 60 mg/kg EV, dose única, em 10 minutos (ESETT) a 15 minutos",
            doseMaxima: "4.500 mg por dose.",
            apresentacoes: "Solução injetável 100 mg/mL, frasco de 5 mL (500 mg).",
            via: "Endovenosa.",
            diluicao: "Diluir em SF 0,9%, Ringer lactato ou SG 5%, a no máximo 15 mg/mL (adulto: dose em 100 mL). Considerar o volume total de líquidos da criança. Usar em até 4 h após diluir.",
            infusao: "15 minutos (bula); 10 minutos no ESETT.",
            alertasPediatricos: "No ESETT (crianças e adultos), levetiracetam, fosfenitoína e valproato tiveram eficácia semelhante (cerca de 50% das crises controladas em 60 min) e eventos adversos parecidos. Sem hipotensão nem arritmia; pode causar sonolência e irritabilidade.",
            ajusteRenal: "Ajustar a manutenção pela função renal.",
            fonteRevisao: "Glauser T et al. AES Guideline. Epilepsy Curr 2016;16(1):48-61. doi:10.5698/1535-7597-16.1.48 | Kapur J et al. Randomized Trial of Three Anticonvulsant Medications for Status Epilepticus (ESETT). N Engl J Med 2019;381:2103-13. doi:10.1056/NEJMoa1905795 | Diluição: bula do levetiracetam injetável (FDA/DailyMed), consultada em out/2026."
        }
    },
    "neuro_midaz_continuo": {
        cat: "cat-neuro", sub: "🏥 Uso Hospitalar (Crise Convulsiva)",
        kw: "midazolam infusao continua estado de mal epileptico refratario uti coma neuro",
        nome: "Midazolam Contínuo (Estado de Mal Refratário)", apres: "Ampola 5 mg/mL · solução 1 mg/mL",
        info: "<strong>Conduta (UTI):</strong> ataque 0,2 mg/kg EV; infusão 0,05 a 2 mg/kg/h.", badge: "Ataque máx: 10 mg", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* Neurocritical Care Society 2012: ataque 0,2 mg/kg; bolus extra de 0,2-0,4 mg/kg a cada 5 min até parar (máx. 2 mg/kg); infusão 0,05-2 mg/kg/h. Solução 1 mg/mL: mL/h = peso x mg/kg/h. */
            let at = Math.min(p * 0.2, 10), atMl = at / 5;
            let t = d => (p * d).toFixed(1);
            return { v: `Ataque ${atMl.toFixed(2)} mL`, r: `VIA ENDOVENOSA (ESTADO DE MAL REFRATÁRIO - UTI)\n\nATAQUE: ${atMl.toFixed(2)} ML DE MIDAZOLAM 5 MG/ML (${at.toFixed(1)} MG = 0,2 MG/KG) EV.\n\nSOLUÇÃO: 10 ML DE MIDAZOLAM 5 MG/ML (50 MG) + 40 ML DE SF 0,9% (TOTAL 50 ML = 1 MG/ML).\nVELOCIDADES NA BIC:\n • 0,05 MG/KG/H: ${t(0.05)} ML/H\n • 0,1 MG/KG/H: ${t(0.1)} ML/H\n • 0,2 MG/KG/H: ${t(0.2)} ML/H\n • 0,5 MG/KG/H: ${t(0.5)} ML/H\n • 1 MG/KG/H: ${t(1)} ML/H\n • 2 MG/KG/H: ${t(2)} ML/H\n\nSE A CRISE CONTINUAR: BOLUS DE 0,2 A 0,4 MG/KG A CADA 5 MINUTOS E SUBIR A INFUSÃO. VIA AÉREA ASSEGURADA E EEG CONTÍNUO.` };
        },
        detalhes: {
            indicacao: "Estado de mal epiléptico refratário (persiste após benzodiazepínico e um fármaco de 2ª linha), em UTI.",
            dose: "Ataque 0,2 mg/kg EV; bolus de 0,2 a 0,4 mg/kg a cada 5 min se persistir (máx. 2 mg/kg somados); infusão 0,05 a 2 mg/kg/h.",
            atencao: "Uso em UTI, com via aérea assegurada, monitor e, de preferência, EEG contínuo. Causa hipotensão e depressão respiratória; tolerância com o uso prolongado."
        },
        ficha: {
            indicacoes: "Estado de mal epiléptico refratário.",
            dose: "Ataque: 0,2 mg/kg EV\nBolus adicionais: 0,2-0,4 mg/kg a cada 5 minutos até cessar a crise (máximo 2 mg/kg de ataque somado)\nInfusão contínua: 0,05-2 mg/kg/h, ajustada pela clínica e pelo EEG",
            apresentacoes: "Ampola 5 mg/mL.",
            via: "Endovenosa (infusão contínua em BIC).",
            diluicao: "Ex.: 50 mg (10 mL) em 40 mL de SF 0,9% = 1 mg/mL.",
            alertasPediatricos: "Hipotensão, depressão respiratória; taquifilaxia com uso prolongado. Manter a infusão por 24 a 48 h de controle eletrográfico antes de desmamar.",
            fonteRevisao: "Brophy GM et al. Guidelines for the evaluation and management of status epilepticus (Neurocritical Care Society). Neurocrit Care 2012;17(1):3-23. doi:10.1007/s12028-012-9695-z"
        }
    },
    "neuro_fenitoina": {
        cat: "cat-neuro", sub: "🏥 Uso Hospitalar (Crise Convulsiva)", 
        kw: "fenitoina hidantal convulsao crise persistente estado de mal epileptico neuro hospitalar injetavel", nome: "Fenitoína EV (Crise Persistente)", apres: "Ampola 50 mg / mL",
        info: "<strong>Conduta:</strong> 20 mg/kg EV (máx. 1.500 mg). Velocidade máx. 3 mg/kg/min, até 50 mg/min.", badge: "Máx: 1.500 mg (30 mL)", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            // 20 mg/kg (Whitebook: 15-20 mg/kg), teto de 1500 mg (Whitebook, Crise Convulsiva em Pediatria, 04/2025). Velocidade: até 3 mg/kg/min, nunca acima de 50 mg/min.
            let mg = Math.min(p * 20, 1500);
            let mlPuro = mg / 50;                       // ampola 50 mg/mL
            let mgMin = Math.min(p * 3, 50);            // velocidade máxima permitida
            let tempoMin = Math.ceil(mg / mgMin);       // tempo mínimo de infusão
            let volDiluido = mg / 5;                    // diluição final de 5 mg/mL
            let sf = volDiluido - mlPuro;
            let vazao = (mgMin / 5) * 60;               // mL/h na BIC
            return { v: `${mlPuro.toFixed(1)} mL (${mg.toFixed(0)} mg)`, r: `VIA ENDOVENOSA (CRISE CONVULSIVA PERSISTENTE)\n\nDOSE: ${mg.toFixed(0)} MG = ${mlPuro.toFixed(1)} ML DE FENITOÍNA 50 MG/ML.\n\nOPÇÃO A - SEM DILUIÇÃO:\n Fazer ${mlPuro.toFixed(1)} mL EV lento, em no mínimo ${tempoMin} minutos (máx. ${mgMin.toFixed(0)} mg/min).\n\nOPÇÃO B - DILUÍDA (5 MG/ML):\n Aspirar ${mlPuro.toFixed(1)} mL de Fenitoína + ${sf.toFixed(1)} mL de SF 0,9% (total ${volDiluido.toFixed(1)} mL).\n Correr em BIC a ${vazao.toFixed(0)} mL/h (${mgMin.toFixed(0)} mg/min), em no mínimo ${tempoMin} minutos.` };
        },
        detalhes: {
            indicacao: "Crise convulsiva que persiste por mais de 10 a 15 minutos mesmo após diazepam ou midazolam.",
            dose: "20 mg/kg EV (Whitebook: 15 a 20 mg/kg). Sem diluir ou diluída a 5 mg/mL, a no máximo 3 mg/kg/min e 50 mg/min.",
            atencao: "Máximo 1.500 mg (30 mL) por dose (Whitebook). Diluir só em SF 0,9% (precipita em soro glicosado). Monitorar ECG e PA: risco de arritmia e hipotensão se correr rápido."
        }
    },
    "fenobarbital": {
        cat: "cat-neuro", sub: "🏥 Uso Hospitalar (Crise Convulsiva)",
        kw: "fenobarbital gardenal anticonvulsivante barbiturico convulsao crise neonatal ataque sedacao hospitalar injetavel", nome: "Fenobarbital EV", apres: "Ampola 100 mg / mL",
        info: "<strong>Conduta:</strong> Ataque 10-20 mg/kg EV dose única (neonatal 20 mg/kg). Máx. 1 g/dose. Infundir até 60 mg/min.", badge: "Máx: 1 g/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            // Whitebook - ampola 100 mg/mL, diluir com SF e infundir no máximo a 60 mg/min.
            // Neonatal: ataque 20 mg/kg (repetir 10-20 mg/kg se necessário); manutenção 5 mg/kg/dia EV de 24/24h.
            // Lactentes, crianças e adolescentes: ataque 10-20 mg/kg (repetir 5-10 mg/kg); manutenção 3-6 mg/kg/dia de 12/12 ou 24/24h. Máximo 1 g/dose (Whitebook, Crise Convulsiva em Pediatria, 04/2025; escolha do Dr. Jonas).
            let f = n => n.toFixed(2), neo = i !== "" && parseFloat(i) < 0.08;
            let cap = mg => Math.min(mg, 1000), t = mg => Math.ceil(mg / 60);
            if (neo) {
                let a = cap(p * 20), r1 = cap(p * 10), r2 = cap(p * 20);
                return { v: f(a / 100) + " mL", r: `VIA ENDOVENOSA (PERÍODO NEONATAL) - FENOBARBITAL 100 MG/ML\n\nATAQUE (20 MG/KG): ${f(a / 100)} mL (${a.toFixed(0)} mg), diluído em SF 0,9%, EV em dose única (no mínimo ${t(a)} min, até 60 mg/min).\nSE NECESSÁRIO, REPETIR: ${f(r1 / 100)} a ${f(r2 / 100)} mL (10 a 20 mg/kg).\n\nMANUTENÇÃO: ${f(p * 5 / 100)} mL (${(p * 5).toFixed(1)} mg = 5 mg/kg/dia) EV de 24/24 horas.` };
            }
            let a1 = cap(p * 10), a2 = cap(p * 20), r1 = cap(p * 5), r2 = cap(p * 10);
            return { v: `${f(a1 / 100)}-${f(a2 / 100)} mL`, r: `VIA ENDOVENOSA - FENOBARBITAL 100 MG/ML\n\nATAQUE (10 A 20 MG/KG): ${f(a1 / 100)} a ${f(a2 / 100)} mL (${a1.toFixed(0)} a ${a2.toFixed(0)} mg), diluído em SF 0,9%, EV em dose única (até 60 mg/min; ${a2.toFixed(0)} mg em no mínimo ${t(a2)} min).\nPODE SER REPETIDO: ${f(r1 / 100)} a ${f(r2 / 100)} mL (5 a 10 mg/kg).\n\nMANUTENÇÃO: ${(p * 3).toFixed(0)} a ${(p * 6).toFixed(0)} mg/dia (3 a 6 mg/kg/dia) EV de 12/12 ou 24/24 horas.\n\nDOSE MÁXIMA: 1 g (10 mL) por dose.` };
        },
        detalhes: {
            indicacao: "Anticonvulsivante; sedação; efeitos hipnóticos.",
            dose: "Neonatal: ataque 20 mg/kg EV (repetir 10-20 mg/kg se necessário); manutenção 5 mg/kg/dia de 24/24h. Lactentes, crianças e adolescentes: ataque 10-20 mg/kg EV (repetir 5-10 mg/kg); manutenção 3-6 mg/kg/dia de 12/12 ou 24/24h.",
            atencao: "Dose máxima 1 g (10 mL) por dose. Diluir com SF e infundir no máximo a 60 mg/min. Pode causar hipotensão, depressão respiratória e rebaixamento do nível de consciência, podendo ser necessário manejo de via aérea avançada em doses repetidas."
        },
        ficha: {
            indicacoes: "Anticonvulsivante; sedação; efeitos hipnóticos.",
            dose: "Período neonatal - ataque: 20 mg/kg EV dose única; repetir 10-20 mg/kg se necessário\nPeríodo neonatal - manutenção: 5 mg/kg/dia EV de 24/24 horas\nLactentes, crianças e adolescentes - ataque: 10-20 mg/kg EV dose única; repetir 5-10 mg/kg se necessário\nLactentes, crianças e adolescentes - manutenção: 3-6 mg/kg/dia EV de 12/12 ou 24/24 horas",
            doseMaxima: "10 mL/dose (1 g) (Whitebook - Crise Convulsiva em Pediatria, 04/2025).",
            apresentacoes: "Ampola 100 mg/mL e 200 mg/mL; comprimido 50 mg e 100 mg; gotas 40 mg/mL (1 gota = 1 mg).",
            via: "Endovenosa.",
            diluicao: "Diluir com soro fisiológico.",
            infusao: "Infundir no máximo a 60 mg/minuto.",
            alertasPediatricos: "Pode causar hipotensão, depressão respiratória e rebaixamento do nível de consciência, podendo ser necessário inclusive manejo de via aérea avançada em uso de doses repetidas.",
            fonteRevisao: "Whitebook (Afya) - Drogas Pediátricas: Fenobarbital, atualizado em 14/08/2025."
        }
    },
    "fenobarbital_gts": {
        cat: "cat-neuro", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "fenobarbital gardenal gotas anticonvulsivante manutencao crise convulsiva oral", nome: "Fenobarbital Gotas (Manutenção)", apres: "40 mg / mL (1 gota = 1 mg)",
        info: "<strong>Posologia:</strong> Neonatos 5 mg/kg/dia 24/24h | >1 mês 3-6 mg/kg/dia de 12/12 ou 24/24h. Máx. 400 gotas/dia.", badge: "Máx: 400 gotas/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            // Whitebook - manutenção para crises convulsivas (VO, 1 gota = 1 mg). Dose máxima 400 gotas/dia (400 mg/dia).
            if (i !== "" && parseFloat(i) < 0.08) {
                let g = Math.min(Math.round(p * 5), 400);
                return { v: g + " gts", r: `${recHead}1) FENOBARBITAL GOTAS 40 MG/ML ------------- 1 FR\nDAR ${g} GOTAS (5 MG/KG/DIA), VIA ORAL, DE 24/24 HORAS.` };
            }
            let min = Math.min(Math.round(p * 3), 400), max = Math.min(Math.round(p * 6), 400);
            return { v: `${min}-${max} gts/dia`, r: `${recHead}1) FENOBARBITAL GOTAS 40 MG/ML ------------- 1 FR\nDAR ${min} A ${max} GOTAS POR DIA (3 A 6 MG/KG/DIA), VIA ORAL, EM DOSE ÚNICA (24/24 HORAS) OU DIVIDIDO DE 12/12 HORAS. MÁXIMO 400 GOTAS POR DIA.` };
        },
        detalhes: {
            indicacao: "Dose de manutenção para crises convulsivas.",
            dose: "Neonatos: 5 mg/kg/dia VO de 24/24h. >1 mês de idade: 3-6 mg/kg/dia VO de 12/12 ou 24/24h. 1 gota = 1 mg.",
            atencao: "Dose máxima: 400 gotas/dia (400 mg/dia)."
        },
        ficha: {
            indicacoes: "Dose de manutenção para crises convulsivas.",
            dose: "Manutenção em neonatos: 5 mg/kg/dia VO de 24/24 horas\nManutenção em > 1 mês de idade: 3-6 mg/kg/dia VO de 12/12 ou 24/24 horas",
            doseMaxima: "400 gotas/dia (400 mg/dia).",
            apresentacoes: "Gotas 40 mg/mL (1 gota = 1 mg); comprimido 50 mg e 100 mg.",
            via: "Oral.",
            intervalo: "12/12 ou 24/24 horas.",
            fonteRevisao: "Whitebook (Afya) - Drogas Pediátricas: Fenobarbital, atualizado em 14/08/2025."
        }
    },
    "hidrato_cloral": {
        cat: "cat-neuro", sub: "🏥 Uso Hospitalar (Sedação)",
        kw: "hidrato de cloral sedacao exame ecocardiograma eco sedativo oral", nome: "Hidrato de Cloral 4% (Sedação para Exames)", apres: "40 mg / mL",
        info: "<strong>Conduta:</strong> Peso ÷ 2 mL (20 mg/kg), 30 min antes do exame.", badge: "Máx: 20 mL acumulado", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let v = Math.min(parseFloat(round05(p / 2)), 20).toFixed(1);
            return { v: v + " mL", r: `${recHead}1) HIDRATO DE CLORAL 4% (40 MG/ML)\nDAR ${v} ML, VIA ORAL, 30 MINUTOS ANTES DO EXAME.\nOBSERVAR POR 60 MINUTOS. SE NÃO DORMIR, PODE REPETIR A DOSE, SEM PASSAR DE 20 ML SOMANDO TODAS AS DOSES.` };
        },
        detalhes: {
            indicacao: "Sedação leve para exames (ex.: ecocardiograma).",
            dose: "20 mg/kg (Peso ÷ 2 mL) VO, 30 min antes do exame. Pode repetir após 60 min se não dormir.",
            atencao: "Máximo 20 mL somando todas as doses. Não usar se estiver em uso de diazepam; metade da dose se usar clonazepam ou clobazam."
        }
    },
    "valproato_xpe": {
        cat: "cat-neuro", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "acido valproico valproato depakene depakote vpa anticonvulsivante epilepsia manutencao xarope", nome: "Ácido Valproico Xarope (Depakene)", apres: "250 mg / 5 mL",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 10 a 60 mg/kg/dia (usual 40 mg/kg/dia) VO, em 2 a 3 tomadas. Máx. 60 mg/kg/dia ou 3.000 mg/dia.", badge: "Máx: 3.000 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let mgDose = Math.min(p * 40 / 2, 1500), ml = (mgDose / 50).toFixed(1).replace('.', ',');
            return { v: `${ml} mL 12/12h`, r: `${recHead}1) ÁCIDO VALPROICO XAROPE 250 MG/5 ML ---------- 1 FR\nDAR ${ml} ML (${Math.round(mgDose)} MG), VIA ORAL, DE 12/12 HORAS (40 MG/KG/DIA).` };
        },
        detalhes: {
            indicacao: "Epilepsia (manutenção).",
            dose: "10 a 60 mg/kg/dia (usual 40 mg/kg/dia) em 2 a 3 tomadas. O card faz 40 mg/kg/dia de 12/12h.",
            atencao: "Máx. 60 mg/kg/dia ou 3.000 mg/dia. Intolerância digestiva, sedação, plaquetopenia, hepatotoxicidade, pancreatite. Interações: ver ficha."
        },
        ficha: {
            apresentacoes: "Xarope 250 mg/5 mL; comprimidos 300 e 500 mg; cápsula 250 mg; comprimido de liberação lenta 250 e 500 mg; Depakote Sprinkle 125 mg.",
            dose: "10 a 60 mg/kg/dia (usual 40 mg/kg/dia), em 2 a 3 tomadas.",
            doseMaxima: "60 mg/kg/dia ou 3.000 mg/dia.",
            via: "Oral.",
            intervalo: "12/12h ou 8/8h.",
            efeitosAdversos: "Intolerância digestiva, sedação, plaquetopenia, hepatotoxicidade, pancreatite.",
            interacoes: "Diminuem o valproato: fenobarbital, fenitoína, carbamazepina, lamotrigina. O valproato aumenta o epóxido da carbamazepina, a lamotrigina, o fenobarbital e a zidovudina.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "carbamazepina_susp": {
        cat: "cat-neuro", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "carbamazepina tegretol cbz anticonvulsivante epilepsia focal manutencao suspensao", nome: "Carbamazepina Suspensão (Tegretol)", apres: "20 mg / mL",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> início 5 a 10 mg/kg/dia; manutenção 10 a 20 mg/kg/dia VO de 8/8h ou 12/12h. Máx. 35 mg/kg/dia ou 2.000 mg/dia.", badge: "Máx: 2.000 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let f = x => x.toFixed(1).replace('.', ',');
            let a = p * 5 / 2 / 20, b = p * 10 / 2 / 20; /* início 5-10 mg/kg/dia ÷ 12/12h */
            return { v: `${f(a)}-${f(b)} mL`, r: `${recHead}1) CARBAMAZEPINA SUSPENSÃO 20 MG/ML ---------- 1 FR\nINICIAR COM ${f(a)} A ${f(b)} ML, VIA ORAL, DE 12/12 HORAS (5 A 10 MG/KG/DIA). AUMENTAR CONFORME ORIENTAÇÃO ATÉ A MANUTENÇÃO DE 10 A 20 MG/KG/DIA.` };
        },
        detalhes: {
            indicacao: "Epilepsia (manutenção).",
            dose: "Início 5 a 10 mg/kg/dia; manutenção 10 a 20 mg/kg/dia, de 8/8h ou 12/12h.",
            atencao: "Máx. 35 mg/kg/dia ou 2.000 mg/dia. Hiponatremia, leucopenia, anemia aplástica, rash e síndrome de Stevens-Johnson. Muitas interações (ver ficha)."
        },
        ficha: {
            apresentacoes: "Suspensão oral 20 mg/mL; comprimidos 200 e 400 mg; 100 mg/5 mL.",
            dose: "Início 5 a 10 mg/kg/dia; manutenção 10 a 20 mg/kg/dia, de 8/8h ou 12/12h.",
            doseMaxima: "35 mg/kg/dia ou 2.000 mg/dia.",
            via: "Oral.",
            intervalo: "8/8h ou 12/12h.",
            efeitosAdversos: "Hiponatremia, leucopenia, anemia aplástica, rash, síndrome de Stevens-Johnson.",
            interacoes: "Aumenta o nível de fenobarbital, lítio e furosemida. Diminui o nível de clobazam, clonazepam, lamotrigina, topiramato, valproato, clozapina, ciclosporina, haloperidol e varfarina.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "clobazam_cp": {
        cat: "cat-neuro", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "clobazam frisium urbanil clb benzodiazepinico anticonvulsivante epilepsia comprimido", nome: "Clobazam Comprimido (Frisium)", apres: "10 mg e 20 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 0,5 a 1 mg/kg/dia VO, em 2 a 3 tomadas. Máx. 60 mg/dia.", badge: "Máx: 60 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* 0,5-1 mg/kg/dia ÷ 12/12h; arredonda para 1/4 de comprimido de 10 mg (2,5 mg); teto 30 mg/dose */
            let r25 = x => Math.max(2.5, Math.round(x / 2.5) * 2.5), t = x => String(x).replace('.', ',');
            let a = Math.min(r25(p * 0.25), 30), b = Math.min(r25(p * 0.5), 30);
            let cp = x => { let q = x / 10; return q === 0.25 ? "1/4" : q === 0.5 ? "1/2" : q === 0.75 ? "3/4" : t(q); };
            return { v: `${t(a)}-${t(b)} mg 12/12h`, r: `${recHead}1) CLOBAZAM 10 MG ---------- 1 CX\nTOMAR ${t(a)} A ${t(b)} MG (${cp(a)} A ${cp(b)} COMPRIMIDO), VIA ORAL, DE 12/12 HORAS.` };
        },
        detalhes: {
            indicacao: "Epilepsia (terapia adjuvante).",
            dose: "0,5 a 1 mg/kg/dia em 2 a 3 tomadas (o card faz 12/12h, arredondado em 1/4 de comprimido de 10 mg).",
            atencao: "Máximo 60 mg/dia. Carbamazepina, fenobarbital e fenitoína diminuem o clobazam."
        },
        ficha: {
            apresentacoes: "Comprimidos de 10 mg e 20 mg.",
            dose: "0,5 a 1 mg/kg/dia, divididos em 2 a 3 tomadas.",
            doseMaxima: "60 mg/dia.",
            via: "Oral.",
            interacoes: "Diminuem o clobazam: carbamazepina, fenobarbital e fenitoína.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "clonazepam_gts": {
        cat: "cat-neuro", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "clonazepam rivotril gotas czp benzodiazepinico anticonvulsivante epilepsia distonia", nome: "Clonazepam Gotas (Rivotril)", apres: "2,5 mg / mL (1 gota = 0,1 mg)",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> início 0,01 a 0,03 mg/kg/dia (não exceder 0,05 mg/kg/dia), aumentar 0,25 a 0,5 mg a cada 3 dias; manutenção 0,1 a 0,2 mg/kg/dia de 8/8h ou 12/12h. Máx. 0,2 mg/kg/dia ou 20 mg/dia.", badge: "Máx: 20 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* início 0,01-0,03 mg/kg/dia ÷ 12/12h; 1 gota = 0,1 mg */
            let a = Math.max(1, Math.round(p * 0.01 / 2 / 0.1)), b = Math.max(1, Math.round(p * 0.03 / 2 / 0.1));
            return { v: `${a}-${b} gts 12/12h`, r: `${recHead}1) CLONAZEPAM GOTAS 2,5 MG/ML ---------- 1 FR\nINICIAR COM ${a === b ? a : a + " A " + b} GOTA(S), VIA ORAL, DE 12/12 HORAS. AUMENTAR CONFORME ORIENTAÇÃO.` };
        },
        detalhes: {
            indicacao: "Epilepsia; distonia.",
            dose: "Início 0,01 a 0,03 mg/kg/dia (não exceder 0,05 mg/kg/dia); aumentar 0,25 a 0,5 mg a cada 3 dias. Manutenção 0,1 a 0,2 mg/kg/dia de 8/8h ou 12/12h. Distonia > 10 anos ou > 30 kg: início 0,25 mg ao deitar; manutenção 1 a 3 mg/dia em 3 tomadas.",
            atencao: "Máx. 0,2 mg/kg/dia ou 20 mg/dia. Pode causar hipersecreção brônquica. Carbamazepina, fenobarbital e fenitoína diminuem o clonazepam."
        },
        ficha: {
            apresentacoes: "Gotas 2,5 mg/mL (1 gota = 0,1 mg; frasco 20 mL); comprimidos 0,25, 0,5, 1 e 2 mg; comprimido sublingual 0,25 mg.",
            indicacoes: "Epilepsia; distonia.",
            dose: "Epilepsia: início 0,01 a 0,03 mg/kg/dia (não exceder 0,05 mg/kg/dia); titular 0,25 a 0,5 mg a cada 3 dias; manutenção 0,1 a 0,2 mg/kg/dia de 8/8h ou 12/12h. Distonia: < 10 anos ou < 30 kg: início 0,01 mg/kg/dia, manutenção 0,1 a 0,2 mg/kg/dia em 3 doses; > 10 anos ou 30 kg: início 0,25 mg ao deitar, ajuste a cada 4 dias ou mais, manutenção 1 a 3 mg/dia em 3 doses.",
            doseMaxima: "0,2 mg/kg/dia ou 20 mg/dia.",
            via: "Oral.",
            efeitosAdversos: "Hipersecreção brônquica.",
            interacoes: "Diminuem o clonazepam: carbamazepina, fenobarbital e fenitoína.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "etossuximida_sol": {
        cat: "cat-neuro", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "etossuximida zarontin esm anticonvulsivante ausencia epilepsia solucao oral", nome: "Etossuximida Solução Oral", apres: "50 mg / mL",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> início 5 mg/kg/dia de 8/8h a 12/12h, aumentar 5 a 10 mg/kg/dia por semana; manutenção 20 a 30 mg/kg/dia. Máx. 40 mg/kg/dia ou 2.000 mg/dia. Não indicada abaixo de 3 anos.", badge: "Máx: 2.000 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade: a etossuximida não é indicada abaixo de 3 anos." };
            if (parseFloat(String(i).replace(',', '.')) < 3) return { v: "< 3 anos", r: "ATENÇÃO: etossuximida não indicada em menores de 3 anos (Manual HIAS)." };
            let ml = (p * 5 / 2 / 50).toFixed(1).replace('.', ',');
            return { v: `${ml} mL 12/12h`, r: `${recHead}1) ETOSSUXIMIDA SOLUÇÃO ORAL 50 MG/ML ---------- 1 FR\nINICIAR COM ${ml} ML, VIA ORAL, DE 12/12 HORAS (5 MG/KG/DIA). AUMENTAR 5 A 10 MG/KG/DIA POR SEMANA, CONFORME ORIENTAÇÃO, ATÉ 20 A 30 MG/KG/DIA.` };
        },
        detalhes: {
            indicacao: "Epilepsia (crises de ausência).",
            dose: "Início 5 mg/kg/dia; aumentar 5 a 10 mg/kg/dia por semana; manutenção 20 a 30 mg/kg/dia.",
            atencao: "Máx. 40 mg/kg/dia ou 2.000 mg/dia. Não indicada abaixo de 3 anos."
        },
        ficha: {
            apresentacoes: "Solução oral 50 mg/mL.",
            dose: "Inicial 5 mg/kg/dia de 8/8h a 12/12h; aumentar 5 a 10 mg/kg/dia a cada semana. Manutenção 20 a 30 mg/kg/dia.",
            doseMaxima: "40 mg/kg/dia ou 2.000 mg/dia.",
            via: "Oral.",
            alertasPediatricos: "Não indicada em menores de 3 anos.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49 (Purple Book), enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "lamotrigina_vpa": {
        cat: "cat-neuro", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "lamotrigina lamictal ltg anticonvulsivante epilepsia valproato", nome: "Lamotrigina: em uso de valproato", apres: "Comprimidos 25, 50 e 100 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> com valproato: início 0,5 mg/kg/dia, meta 1 a 5 mg/kg/dia em 2 tomadas (máx. 5 mg/kg/dia ou 200 mg/dia). Ajuste de 0,5 mg/kg/dia a cada 15 dias.", badge: "Máx: 200 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let mg = p * 0.5 / 2, t = x => (Math.round(x * 10) / 10).toString().replace('.', ',');
            return { v: `${t(mg)} mg 12/12h`, r: `${recHead}1) LAMOTRIGINA 25 MG COMPRIMIDO ---------- 1 CX\nINICIAR COM ${t(mg)} MG, VIA ORAL, DE 12/12 HORAS (0,5 MG/KG/DIA; PACIENTE EM USO DE VALPROATO). AUMENTAR 0,5 MG/KG/DIA A CADA 15 DIAS, CONFORME ORIENTAÇÃO.` };
        },
        detalhes: {
            indicacao: "Epilepsia, paciente em uso de valproato.",
            dose: "Início 0,5 mg/kg/dia; meta 1 a 5 mg/kg/dia em 2 tomadas; ajuste de 0,5 mg/kg/dia a cada 15 dias.",
            atencao: "Máx. 5 mg/kg/dia ou 200 mg/dia com valproato. Titulação lenta pelo risco de rash. Pode piorar mioclonias. Dose pequena: pode precisar de manipulação."
        },
        ficha: {
            apresentacoes: "Comprimidos de 25, 50 e 100 mg.",
            dose: "Com valproato: início 0,5 mg/kg/dia, meta 1 a 5 mg/kg/dia em 2 tomadas. Sem valproato: início 2 mg/kg/dia, meta 5 a 15 mg/kg/dia em 2 tomadas. Ajuste de 0,5 mg/kg/dia a cada 15 dias.",
            doseMaxima: "Com valproato: 5 mg/kg/dia ou 200 mg/dia. Sem valproato: 15 mg/kg/dia ou 700 mg/dia.",
            via: "Oral.",
            intervalo: "12/12 horas.",
            alertasPediatricos: "Titulação lenta: o rash cutâneo é mais frequente com introdução rápida ou dose alta. Pode piorar ou desencadear mioclonias.",
            interacoes: "Diminuem a lamotrigina: carbamazepina, fenobarbital, fenitoína, primidona e anticoncepcionais hormonais. O valproato aumenta a lamotrigina. A lamotrigina diminui o valproato em 25% e aumenta o epóxido da carbamazepina.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "lamotrigina_sem_vpa": {
        cat: "cat-neuro", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "lamotrigina lamictal ltg anticonvulsivante epilepsia", nome: "Lamotrigina: sem valproato", apres: "Comprimidos 25, 50 e 100 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> sem valproato: início 2 mg/kg/dia, meta 5 a 15 mg/kg/dia em 2 tomadas (máx. 15 mg/kg/dia ou 700 mg/dia). Ajuste de 0,5 mg/kg/dia a cada 15 dias.", badge: "Máx: 700 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let mg = p * 2 / 2, t = x => (Math.round(x * 10) / 10).toString().replace('.', ',');
            return { v: `${t(mg)} mg 12/12h`, r: `${recHead}1) LAMOTRIGINA 25 MG COMPRIMIDO ---------- 1 CX\nINICIAR COM ${t(mg)} MG, VIA ORAL, DE 12/12 HORAS (2 MG/KG/DIA; SEM VALPROATO). AUMENTAR 0,5 MG/KG/DIA A CADA 15 DIAS, CONFORME ORIENTAÇÃO.` };
        },
        detalhes: {
            indicacao: "Epilepsia, paciente sem valproato.",
            dose: "Início 2 mg/kg/dia; meta 5 a 15 mg/kg/dia em 2 tomadas; ajuste de 0,5 mg/kg/dia a cada 15 dias.",
            atencao: "Máx. 15 mg/kg/dia ou 700 mg/dia. Titulação lenta pelo risco de rash. Pode piorar mioclonias."
        },
        ficha: {
            apresentacoes: "Comprimidos de 25, 50 e 100 mg.",
            dose: "Sem valproato: início 2 mg/kg/dia, meta 5 a 15 mg/kg/dia em 2 tomadas. Com valproato: início 0,5 mg/kg/dia, meta 1 a 5 mg/kg/dia. Ajuste de 0,5 mg/kg/dia a cada 15 dias.",
            doseMaxima: "Sem valproato: 15 mg/kg/dia ou 700 mg/dia. Com valproato: 5 mg/kg/dia ou 200 mg/dia.",
            via: "Oral.",
            intervalo: "12/12 horas.",
            alertasPediatricos: "Titulação lenta: o rash cutâneo é mais frequente com introdução rápida ou dose alta. Pode piorar ou desencadear mioclonias.",
            interacoes: "Diminuem a lamotrigina: carbamazepina, fenobarbital, fenitoína, primidona e anticoncepcionais hormonais. O valproato aumenta a lamotrigina.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "oxcarbazepina_susp": {
        cat: "cat-neuro", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "oxcarbazepina trileptal oxc anticonvulsivante epilepsia focal suspensao", nome: "Oxcarbazepina Suspensão (Trileptal)", apres: "60 mg / mL",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> > 2 anos: início 8 a 10 mg/kg/dia (máx. 600 mg/dia), aumentar 2,5 a 5 mg/kg/dia por semana; meta 8 a 50 mg/kg/dia em 2 a 3 tomadas. Máx. 50 mg/kg/dia ou 2.400 mg/dia.", badge: "Máx: 2.400 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            if (i === "") return { v: "—", r: "Insira a idade: a oxcarbazepina do manual é para maiores de 2 anos." };
            if (parseFloat(String(i).replace(',', '.')) < 2) return { v: "< 2 anos", r: "ATENÇÃO: oxcarbazepina indicada acima de 2 anos (Manual HIAS)." };
            let f = x => x.toFixed(1).replace('.', ',');
            let a = Math.min(p * 8, 600) / 2 / 60, b = Math.min(p * 10, 600) / 2 / 60;
            return { v: `${f(a)}-${f(b)} mL 12/12h`, r: `${recHead}1) OXCARBAZEPINA SUSPENSÃO 60 MG/ML ---------- 1 FR\nINICIAR COM ${f(a)} A ${f(b)} ML, VIA ORAL, DE 12/12 HORAS (8 A 10 MG/KG/DIA). AUMENTAR 2,5 A 5 MG/KG/DIA POR SEMANA, CONFORME ORIENTAÇÃO.` };
        },
        detalhes: {
            indicacao: "Epilepsia (manutenção).",
            dose: "Início 8 a 10 mg/kg/dia (máx. 600 mg/dia); aumentar 2,5 a 5 mg/kg/dia por semana; meta 8 a 50 mg/kg/dia em 2 a 3 tomadas.",
            atencao: "Máx. 50 mg/kg/dia ou 2.400 mg/dia (ILAE: 3.000 mg/dia). Acima de 2 anos. Aumenta fenitoína, fenobarbital e carbamazepina."
        },
        ficha: {
            apresentacoes: "Suspensão oral 60 mg/mL; comprimidos 300 e 600 mg.",
            dose: "Inicial 8 a 10 mg/kg/dia (máx. 600 mg/dia); aumentar 2,5 a 5 mg/kg/dia a cada semana; meta 8 a 50 mg/kg/dia em 2 ou 3 tomadas.",
            doseMaxima: "50 mg/kg/dia ou 2.400 mg/dia (ILAE: 3.000 mg/dia).",
            via: "Oral.",
            alertasPediatricos: "Acima de 2 anos.",
            interacoes: "Aumenta fenitoína, fenobarbital e carbamazepina.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "topiramato_cp": {
        cat: "cat-neuro", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "topiramato topamax tpm anticonvulsivante epilepsia comprimido", nome: "Topiramato Comprimido (Topamax)", apres: "25, 50 e 100 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> início 1 a 3 mg/kg/dia, aumentar 1 a 2 mg/kg/dia a cada 1 a 2 semanas; meta 5 a 9 mg/kg/dia em 2 tomadas. Máx. 15 mg/kg/dia ou 600 mg/dia.", badge: "Máx: 600 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* início 1-3 mg/kg/dia ÷ 12/12h, arredondado em 1/2 comprimido de 25 mg (12,5 mg) */
            let r = x => Math.max(12.5, Math.round(x / 12.5) * 12.5), t = x => String(x).replace('.', ',');
            let a = r(p * 1 / 2), b = r(p * 3 / 2);
            return { v: `${t(a)}-${t(b)} mg 12/12h`, r: `${recHead}1) TOPIRAMATO 25 MG COMPRIMIDO ---------- 1 CX\nINICIAR COM ${t(a)} A ${t(b)} MG, VIA ORAL, DE 12/12 HORAS (1 A 3 MG/KG/DIA). AUMENTAR 1 A 2 MG/KG/DIA A CADA 1 A 2 SEMANAS, CONFORME ORIENTAÇÃO.` };
        },
        detalhes: {
            indicacao: "Epilepsia (manutenção).",
            dose: "Início 1 a 3 mg/kg/dia; meta 5 a 9 mg/kg/dia em 2 tomadas (o card arredonda em 1/2 comprimido de 25 mg).",
            atencao: "Máx. 15 mg/kg/dia ou 600 mg/dia. Fenitoína e carbamazepina diminuem o topiramato; ele aumenta a fenitoína e diminui o valproato."
        },
        ficha: {
            apresentacoes: "Comprimidos de 25, 50 e 100 mg; cápsula sprinkle 15 e 25 mg.",
            dose: "Inicial 1 a 3 mg/kg/dia; aumento de 1 a 2 mg/kg/dia a cada 1 a 2 semanas; meta 5 a 9 mg/kg/dia em 2 tomadas.",
            doseMaxima: "15 mg/kg/dia ou 600 mg/dia.",
            via: "Oral.",
            intervalo: "12/12 horas.",
            interacoes: "Diminuem o topiramato: fenitoína, carbamazepina (mais que o valproato). O topiramato aumenta a fenitoína e diminui o valproato.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "vigabatrina_cp": {
        cat: "cat-neuro", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "vigabatrina sabril vgb anticonvulsivante espasmos infantis west epilepsia comprimido", nome: "Vigabatrina Comprimido (Sabril)", apres: "500 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> início 50 mg/kg/dia, aumentar por semana conforme resposta até 150 mg/kg/dia em 2 tomadas. Máx. 200 mg/kg/dia (em geral 150).", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* início 50 mg/kg/dia ÷ 12/12h, arredondado em 1/4 de comprimido de 500 mg (125 mg) */
            let mg = Math.min(Math.max(125, Math.round(p * 25 / 125) * 125), 1500); /* teto 1.500 mg/dose = 3 g/dia (bula Sabril: acima de 3 g/dia só em casos excepcionais) */
            let q = mg / 500, cp = q === 0.25 ? "1/4" : q === 0.5 ? "1/2" : q === 0.75 ? "3/4" : String(q).replace('.', ',');
            return { v: `${mg} mg 12/12h`, r: `${recHead}1) VIGABATRINA 500 MG COMPRIMIDO ---------- 1 CX\nINICIAR COM ${mg} MG (${cp} COMPRIMIDO), VIA ORAL, DE 12/12 HORAS (${mg === 1500 ? "3 G/DIA, TETO DA BULA" : "50 MG/KG/DIA"}). AUMENTAR POR SEMANA, CONFORME A RESPOSTA, ATÉ 150 MG/KG/DIA.` };
        },
        detalhes: {
            indicacao: "Epilepsia (ex.: espasmos infantis).",
            dose: "Início 50 mg/kg/dia; aumentar a cada semana até 150 mg/kg/dia em 2 tomadas (o card arredonda em 1/4 de comprimido).",
            atencao: "Máx. 200 mg/kg/dia (em geral 150 mg/kg/dia); o card não passa de 1.500 mg/dose (3 g/dia, bula Sabril). Constrição concêntrica do campo visual, irreversível."
        },
        ficha: {
            apresentacoes: "Comprimido de 500 mg.",
            dose: "Inicial 50 mg/kg/dia, aumentando a cada semana conforme a resposta, até 150 mg/kg/dia em 2 tomadas.",
            doseMaxima: "200 mg/kg/dia (geralmente 150 mg/kg/dia).",
            via: "Oral.",
            intervalo: "12/12 horas.",
            efeitosAdversos: "Constrição concêntrica do campo visual, irreversível.",
            interacoes: "Não interage com outros fármacos; diminui a fenitoína em cerca de 20%.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "gabapentina": {
        cat: "cat-neuro", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "gabapentina neurontin dor neuropatica cronica anticonvulsivante capsula", nome: "Gabapentina (cápsula 300 mg em 10 mL)", apres: "Cápsula 300 mg (diluída: 30 mg/mL)",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> início 5 mg/kg/dia; média 15 mg/kg/dia; máx. 40 mg/kg/dia, em 3 tomadas. Não ultrapassar 3.600 mg/dia.", badge: "Máx: 3.600 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let ml = (Math.min(p * 5 / 3, 1200) / 30).toFixed(1).replace('.', ',');
            return { v: `${ml} mL 8/8h`, r: `${recHead}1) GABAPENTINA 300 MG CÁPSULA ---------- 1 CX\nABRIR 1 CÁPSULA E DILUIR EM 10 ML DE ÁGUA (30 MG/ML). INICIAR COM ${ml} ML, VIA ORAL, DE 8/8 HORAS (5 MG/KG/DIA). AUMENTAR CONFORME ORIENTAÇÃO.` };
        },
        detalhes: {
            indicacao: "Dor neuropática ou crônica; crises epilépticas (menos usada).",
            dose: "Início 5 mg/kg/dia; média 15 mg/kg/dia; máx. 40 mg/kg/dia, em 3 tomadas.",
            atencao: "Não ultrapassar 3.600 mg/dia. Ajustar pela função renal (ver ficha)."
        },
        ficha: {
            apresentacoes: "Cápsula de 300 mg (em geral, diluir 1 cápsula em 10 mL: 30 mg/mL).",
            indicacoes: "Crises epilépticas (menos usada); dor neuropática ou crônica.",
            dose: "Inicial 5 mg/kg/dia; média 15 mg/kg/dia; máximo 40 mg/kg/dia, divididos em 3 tomadas.",
            doseMaxima: "40 mg/kg/dia; não ultrapassar 3.600 mg/dia.",
            via: "Oral.",
            intervalo: "8/8 horas.",
            ajusteRenal: "ClCr < 15: 150 a 300 mg/dia. ClCr 15 a 29: 150 a 600 mg/dia. ClCr 30 a 59: 300 a 900 mg/dia. ClCr 60 a 90: 600 a 1.800 mg/dia.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "metadona_desmame": {
        cat: "cat-neuro", sub: "🏥 Uso Hospitalar (Desmame de Sedação)",
        kw: "metadona desmame fentanil abstinencia opioide sedacao uti", nome: "Metadona: Desmame do Fentanil", apres: "Comprimido 10 mg",
        info: "<strong>Conduta (Manual HIAS 2026):</strong> dose diária de metadona (mg) = média diária de fentanil (mg) dos últimos 3 dias, dividida de 12/12h VO.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        campoExtra: { rotulo: "Fentanil/dia", unidade: "mg", placeholder: "mg/dia", exemplo: "1.2" },
        calc: (p, i, extra) => {
            let fe = parseFloat(String(extra || "").replace(',', '.'));
            if (!(fe > 0)) return { v: "—", r: "Digite no card a média diária de fentanil (em mg) dos últimos 3 dias." };
            let dose = Math.round(fe / 2 * 100) / 100, t = x => String(x).replace('.', ',');
            return { v: `${t(dose)} mg 12/12h`, r: `VIA ORAL (DESMAME DE FENTANIL)\n\n1) METADONA 10 MG COMPRIMIDO: DAR ${t(dose)} MG VO DE 12/12 HORAS (DOSE DIÁRIA ${t(Math.round(fe * 100) / 100)} MG = MÉDIA DIÁRIA DE FENTANIL DOS ÚLTIMOS 3 DIAS).\n\nCONDUTA:\n Separar fentanil e midazolam em bombas distintas.\n Na 2ª dose de metadona, reduzir a vazão do fentanil em 50%; reduzir mais 50% a cada dose seguinte.\n Suspender o fentanil na 5ª ou 6ª dose de metadona.\n Após suspender o fentanil, reduzir a metadona em 20% a cada 48 horas.` };
        },
        detalhes: {
            indicacao: "Desmame de fentanil em infusão contínua.",
            dose: "Metadona (mg/dia) = média diária de fentanil (mg) dos últimos 3 dias, dividida de 12/12h VO.",
            atencao: "Digite no card a média diária de fentanil em mg (não em mcg). Reduzir o fentanil em 50% a partir da 2ª dose de metadona; suspender na 5ª ou 6ª dose; depois, reduzir a metadona 20% a cada 48 h."
        },
        ficha: {
            apresentacoes: "Comprimido de 10 mg.",
            indicacoes: "Desmame de fentanil.",
            dose: "1) Separar fentanil e midazolam em bombas distintas. 2) Calcular a média diária de fentanil (mg) dos últimos 3 dias. 3) Dose diária de metadona (mg) = essa média. 4) Dividir de 12/12h VO. 5) Na 2ª dose, reduzir a vazão do fentanil em 50%. 6) Reduzir mais 50% a cada dose seguinte. 7) Suspender o fentanil na 5ª ou 6ª dose. 8) Depois, reduzir a metadona em 20% a cada 48 horas.",
            via: "Oral.",
            intervalo: "12/12 horas.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "lorazepam_desmame": {
        cat: "cat-neuro", sub: "🏥 Uso Hospitalar (Desmame de Sedação)",
        kw: "lorazepam lorax desmame midazolam abstinencia benzodiazepinico sedacao uti", nome: "Lorazepam: Desmame do Midazolam", apres: "Comprimido 1 mg",
        info: "<strong>Conduta (Manual HIAS 2026):</strong> dose diária de lorazepam (mg) = 1/12 da média diária de midazolam (mg) dos últimos 3 dias, dividida de 6/6h VO.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        campoExtra: { rotulo: "Midazolam/dia", unidade: "mg", placeholder: "mg/dia", exemplo: "48" },
        calc: (p, i, extra) => {
            let mi = parseFloat(String(extra || "").replace(',', '.'));
            if (!(mi > 0)) return { v: "—", r: "Digite no card a média diária de midazolam (em mg) dos últimos 3 dias." };
            let dia = mi / 12, dose = Math.round(dia / 4 * 100) / 100, t = x => String(Math.round(x * 100) / 100).replace('.', ',');
            return { v: `${t(dose)} mg 6/6h`, r: `VIA ORAL (DESMAME DE MIDAZOLAM)\n\n1) LORAZEPAM 1 MG COMPRIMIDO: DAR ${t(dose)} MG VO DE 6/6 HORAS (DOSE DIÁRIA ${t(dia)} MG = 1/12 DA MÉDIA DIÁRIA DE MIDAZOLAM DOS ÚLTIMOS 3 DIAS).\n\nCONDUTA:\n Separar fentanil e midazolam em bombas distintas.\n Na 2ª dose de lorazepam, reduzir a vazão do midazolam em 50%; reduzir mais 50% a cada dose seguinte.\n Suspender o midazolam na 5ª ou 6ª dose de lorazepam (em geral após 48 a 72 h de sobreposição).\n Após suspender o midazolam, reduzir o lorazepam em 20% a cada 48 horas.` };
        },
        detalhes: {
            indicacao: "Desmame de midazolam em infusão contínua.",
            dose: "Lorazepam (mg/dia) = 1/12 da média diária de midazolam (mg) dos últimos 3 dias, dividido de 6/6h VO.",
            atencao: "Digite no card a média diária de midazolam em mg. Sem lorazepam: diazepam na mesma forma, com a dose total diária de midazolam (mg/kg/24h) dividida por 3."
        },
        ficha: {
            apresentacoes: "Comprimido de 1 mg.",
            indicacoes: "Desmame de midazolam.",
            dose: "1) Separar fentanil e midazolam em bombas distintas. 2) Calcular a média diária de midazolam (mg) dos últimos 3 dias. 3) Dose diária de lorazepam (mg) = 1/12 dessa média. 4) Dividir de 6/6h VO. 5) Na 2ª dose, reduzir a vazão do midazolam em 50%. 6) Reduzir mais 50% a cada dose seguinte. 7) Suspender o midazolam na 5ª ou 6ª dose (geralmente após 48 a 72 h de sobreposição). 8) Depois, reduzir o lorazepam em 20% a cada 48 horas. Na falta do lorazepam: diazepam da mesma forma, dose total diária de midazolam (mg/kg/24h) dividida por 3.",
            via: "Oral.",
            intervalo: "6/6 horas.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "triexifenidil": {
        cat: "cat-neuro", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "triexifenidil artane distonia anticolinergico comprimido", nome: "Triexifenidil (Artane)", apres: "Comprimido 2 mg e 5 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> distonia: dose inicial típica 2 mg 2x/dia; ajustes semanais de 2 a 5 mg/dia (máx. 100 mg/dia em 3 a 4 doses).", badgeSt: "static-blue", badge: "2 mg 12/12h", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "2 mg 12/12h", r: `${recHead}1) TRIEXIFENIDIL 2 MG COMPRIMIDO ---------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS. AJUSTAR SEMANALMENTE CONFORME ORIENTAÇÃO.` }),
        detalhes: {
            indicacao: "Distonia.",
            dose: "Início 2 mg 2 vezes ao dia; ajustes semanais de 2 a 5 mg/dia.",
            atencao: "Máximo 100 mg/dia em 3 a 4 doses. Quem não responde com 20 a 30 mg/dia raramente melhora com doses maiores."
        },
        ficha: {
            apresentacoes: "Comprimidos de 2 mg e 5 mg.",
            indicacoes: "Distonia.",
            dose: "Dose inicial típica: 2 mg 2 vezes ao dia; ajustes semanais de 2 a 5 mg por dia.",
            doseMaxima: "100 mg/dia em 3 a 4 doses.",
            via: "Oral.",
            alertasPediatricos: "Crianças e adolescentes sem resposta com 20 a 30 mg/dia raramente melhoram com doses mais altas.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "baclofeno": {
        cat: "cat-neuro", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "baclofeno lioresal distonia espasticidade relaxante muscular comprimido", nome: "Baclofeno", apres: "Comprimido 10 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> distonia: dose inicial típica 5 a 15 mg/dia em 3 tomadas, aumentar 5 a 15 mg/dia a cada 3 dias. Máx. 40 a 60 mg/dia em 3 tomadas.", badgeSt: "static-blue", badge: "5-15 mg/dia", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "5-15 mg/dia", r: `${recHead}1) BACLOFENO 10 MG COMPRIMIDO ---------- 1 CX\nINICIAR COM 5 A 15 MG POR DIA, VIA ORAL, DIVIDIDOS EM 3 TOMADAS (DE 8/8 HORAS). AUMENTAR 5 A 15 MG/DIA A CADA 3 DIAS, CONFORME ORIENTAÇÃO.` }),
        detalhes: {
            indicacao: "Distonia.",
            dose: "Início 5 a 15 mg/dia em 3 tomadas; aumentar 5 a 15 mg/dia a cada 3 dias.",
            atencao: "Máximo 40 a 60 mg/dia em 3 tomadas."
        },
        ficha: {
            apresentacoes: "Comprimido de 10 mg.",
            indicacoes: "Distonia.",
            dose: "Dose inicial típica: 5 a 15 mg/dia em 3 tomadas, com aumento de 5 a 15 mg/dia a cada 3 dias.",
            doseMaxima: "40 a 60 mg/dia em 3 tomadas.",
            via: "Oral.",
            intervalo: "8/8 horas.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    }
});
