// =====================================================
// ESPECIALIDADES — cards com cat: "cat-especialidades"
// Cada remédio é um bloco só: card (nome, apresentação, cálculo e texto
// da receita) + "detalhes" (Indicação/Dose/Atenção abaixo do nome) +
// "ficha" (📋 Ficha completa padrão). Onde ele aparece no menu fica em
// medicamentos/menu.js.
// =====================================================
registrarMedicamentos({
    "espec_otociriax": {
        cat: "cat-especialidades", sub: "🏠 Tópicos Otológicos", 
        kw: "otociriax ciprofloxacino ouvido otite", nome: "Otociriax Gotas", apres: "Uso Otológico",
        info: "<strong>Conduta:</strong> 3 gotas no ouvido de 12/12h por 7 dias.", badgeSt: "static-blue", badge: "3 Gotas", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => (i !== "" && parseFloat(i) < 1) ? { v: "< 1 ano", r: "ATENÇÃO: Otociriax contraindicado em menores de 1 ano (bula). Não prescrever." } : ({ v: "3 Gotas", r: `USO OTOLÓGICO\n\n1) OTOCIRIAX GOTAS --------------------------------- 1 FR\nAPLICAR 03 GOTAS NO OUVIDO, DE 12 EM 12 HORAS, DURANTE 7 DIAS.` }),
        detalhes: {
            indicacao: "Otite externa.",
            dose: "3 gotas no ouvido afetado de 12/12h por 7 dias.",
            atencao: "Não usar se houver suspeita de perfuração da membrana timpânica."
        }
    },
    "espec_cerumin": {
        cat: "cat-especialidades", sub: "🏠 Tópicos Otológicos", 
        kw: "cerumin ouvido cera lavagem", nome: "Cerumin Gotas", apres: "Uso Otológico",
        info: "<strong>Conduta:</strong> 3 gotas de 8/8h por 7 dias.", badgeSt: "static-blue", badge: "3 Gotas", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "3 Gotas", r: `USO OTOLÓGICO\n\n1) CERUMIN GOTAS --------------------------------- 1 FR\nAPLICAR 03 GOTAS NO OUVIDO, DE 8 EM 8 HORAS, POR 7 DIAS (ANTES DA LAVAGEM).` }),
        detalhes: {
            indicacao: "Cerume impactado (amolecer antes da lavagem).",
            dose: "3 gotas no ouvido de 8/8h por 7 dias.",
            atencao: "Não usar se houver perfuração timpânica ou otite."
        }
    },
    "espec_tobra": {
        cat: "cat-especialidades", sub: "🏠 Tópicos Oftalmológicos", 
        kw: "tobramicina colirio olho conjuntivite", nome: "Tobramicina Colírio", apres: "Uso Oftalmológico",
        info: "<strong>Conduta:</strong> 1 gota de 6/6h por 7 dias.", badgeSt: "static-blue", badge: "1 Gota", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "1 Gota", r: `USO OFTALMOLÓGICO\n\n1) TOBRAMICINA COLÍRIO --------------------------------- 1 FR\nAPLICAR 1 GOTA EM CADA OLHO, DE 6/6 HORAS, POR 7 DIAS.` }),
        detalhes: {
            indicacao: "Conjuntivite bacteriana.",
            dose: "1 gota em cada olho de 6/6h por 7 dias.",
            atencao: "Lavar as mãos antes e depois. Reavaliar se não melhorar em 48 a 72h."
        }
    },
    "espec_tobra_dexa": {
        cat: "cat-especialidades", sub: "🏠 Tópicos Oftalmológicos", 
        kw: "tobramicina dexametasona tobradex colirio olho conjuntivite alergia", nome: "Tobramicina + Dexametasona", apres: "Colírio",
        info: "<strong>Conduta:</strong> 1 gota de 6/6h por 7 dias.", badgeSt: "static-blue", badge: "1 Gota", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => (i !== "" && parseFloat(i) < 2) ? { v: "< 2 anos", r: "ATENÇÃO: tobramicina + dexametasona não aprovada para menores de 2 anos (bula). Não prescrever." } : ({ v: "1 Gota", r: `USO OFTALMOLÓGICO\n\n1) TOBRAMICINA + DEXAMETASONA COLÍRIO ------------------ 1 FR\nAPLICAR 1 GOTA EM CADA OLHO, DE 6/6 HORAS, POR 7 DIAS.` }),
        detalhes: {
            indicacao: "Conjuntivite bacteriana com inflamação importante.",
            dose: "1 gota em cada olho de 6/6h por 7 dias.",
            atencao: "Contém corticoide: evitar se houver suspeita de herpes ocular. Não prolongar o uso."
        }
    },
    "espec_lacribell": {
        cat: "cat-especialidades", sub: "🏠 Tópicos Oftalmológicos", 
        kw: "lacribell colirio olho lubrificante lagrima", nome: "Lacribell Colírio", apres: "Uso Oftalmológico",
        info: "<strong>Conduta:</strong> 1 gota de 4/4h por 10 dias.", badgeSt: "static-blue", badge: "1 Gota", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "1 Gota", r: `USO OFTALMOLÓGICO\n\n1) LACRIBELL COLÍRIO --------------------------------- 1 FR\nAPLICAR 1 GOTA EM CADA OLHO, DE 4/4 HORAS, POR 10 DIAS.` }),
        detalhes: {
            indicacao: "Olho seco e irritação ocular (lubrificante).",
            dose: "1 gota em cada olho de 4/4h por 10 dias.",
            atencao: "Sem contraindicação importante."
        }
    },
    "sulfato_ferroso": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "sulfato ferroso ferro anemia ferropriva gotas antianemico tratamento", nome: "Sulfato Ferroso Gotas (Tratamento)", apres: "124,45 mg/mL = 25 mg/mL de ferro elementar (1 gota = 1 mg)",
        info: "<strong>Posologia:</strong> 3-6 mg de ferro elementar/kg/dia de 12/12 ou 24/24h, por 6 meses. Máx. 80 gotas/dia.", badge: "Máx: 80 gotas/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            // Whitebook - tratamento da anemia ferropriva: 3-6 mg de ferro elementar/kg/dia VO de 12/12 ou 24/24h, por 6 meses
            // ou até reposição dos estoques. Gotas 124,45 mg/mL (1 gota = 1 mg de ferro elementar). Dose máxima na pediatria: 80 gotas/dia.
            let min = Math.min(Math.round(p * 3), 80), max = Math.min(Math.round(p * 6), 80);
            return { v: `${min}-${max} gts/dia`, r: `${recHead}1) SULFATO FERROSO GOTAS 25 MG/ML (FERRO ELEMENTAR) -- 1 FR\nDAR ${min} A ${max} GOTAS POR DIA, VIA ORAL, EM DOSE ÚNICA (24/24 HORAS) OU DIVIDIDO DE 12/12 HORAS, POR 6 MESES.\nTOMAR COM O ESTÔMAGO VAZIO, COM ÁGUA OU SUCO CÍTRICO. NÃO DAR COM LEITE OU DERIVADOS.` };
        },
        detalhes: {
            indicacao: "Tratamento de anemia ferropriva.",
            dose: "3-6 mg de ferro elementar/kg/dia VO de 12/12 ou 24/24h, por 6 meses ou até reposição dos estoques corporais. 1 gota = 1 mg de ferro elementar.",
            atencao: "Dose máxima na pediatria: 80 gotas/dia (80 mg/dia). Tomar com estômago vazio, com água ou sucos cítricos. Não administrar com leite ou produtos lácteos."
        },
        ficha: {
            indicacoes: "Reposição de ferro: tratamento de anemia ferropriva.",
            dose: "Tratamento de anemia ferropriva: 3-6 mg de ferro elementar/kg/dia VO de 12/12 ou 24/24 horas, por 6 meses ou até reposição dos estoques corporais",
            doseMaxima: "Dose máxima na pediatria: 80 gotas/dia (80 mg/dia).",
            apresentacoes: "Comprimido revestido 121,72 mg, 121,75 mg, 124,4 mg e 125,545 mg (= 40 mg de ferro elementar), 152,19 mg (= 50 mg) e 190 mg (= 60 mg); drágea 190 mg (= 60 mg); solução oral 124,45 mg/mL e 125 mg/mL (= 25 mg/mL de ferro elementar) e 68 mg/mL (= 13,668 mg/mL); xarope 25 mg/mL (= 5 mg/mL e 5,025 mg/mL de ferro elementar) e 50 mg/mL (= 10 mg/mL).",
            via: "Oral.",
            intervalo: "12/12 ou 24/24 horas.",
            alertasPediatricos: "Tomar com estômago vazio, com água ou sucos cítricos para melhor absorção. Não administrar com leite ou produtos lácteos.",
            fonteRevisao: "Whitebook (Afya) - Drogas Pediátricas: Sulfato Ferroso, atualizado em 14/08/2025."
        }
    },
    "sulfato_ferroso_prof": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "sulfato ferroso ferro profilaxia anemia ferropriva sbp prematuro baixo peso suplementacao gotas", nome: "Sulfato Ferroso Gotas (Profilaxia - SBP 2021)", apres: "124,45 mg/mL = 25 mg/mL de ferro elementar (1 gota = 1 mg)",
        info: "<strong>Profilaxia (SBP 2021):</strong> 1 mg/kg/dia no termo AIG; 2-4 mg/kg/dia no baixo peso e prematuro (1-12 meses).", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            // Whitebook - profilaxia da anemia ferropriva (SBP 2021), VO de 24/24h:
            // termo AIG: 1 mg/kg/dia (6-24 meses sem fatores de risco; 3-24 meses com fatores de risco);
            // termo < 2.500 g ou prematuro > 1.500 g: 2 mg/kg/dia; prematuro 1.000-1.500 g: 3 mg/kg/dia; prematuro < 1.000 g: 4 mg/kg/dia (1-12 meses); depois 1 mg/kg/dia (12-24 meses).
            let g = n => Math.min(Math.round(p * n), 80);
            return { v: `${g(1)} gts/dia`, r: `${recHead}1) SULFATO FERROSO GOTAS 25 MG/ML (FERRO ELEMENTAR) -- 1 FR\nDAR ${g(1)} GOTAS (1 MG/KG/DIA), VIA ORAL, 1 VEZ AO DIA.\nTOMAR COM O ESTÔMAGO VAZIO, COM ÁGUA OU SUCO CÍTRICO. NÃO DAR COM LEITE OU DERIVADOS.\n\n* Outras doses de profilaxia (SBP 2021), de 1 a 12 meses: 2 mg/kg/dia = ${g(2)} gotas (termo < 2.500 g ou prematuro > 1.500 g); 3 mg/kg/dia = ${g(3)} gotas (prematuro 1.000-1.500 g); 4 mg/kg/dia = ${g(4)} gotas (prematuro < 1.000 g). De 12 a 24 meses: 1 mg/kg/dia.` };
        },
        detalhes: {
            indicacao: "Profilaxia da anemia ferropriva (protocolo da Sociedade Brasileira de Pediatria - 2021).",
            dose: "Termo AIG: 1 mg/kg/dia de 6 a 24 meses (sem fatores de risco) ou de 3 a 24 meses (com fatores de risco). Termo < 2.500 g ou prematuro > 1.500 g: 2 mg/kg/dia; prematuro 1.000-1.500 g: 3 mg/kg/dia; prematuro < 1.000 g: 4 mg/kg/dia, de 1 a 12 meses; depois 1 mg/kg/dia de 12 a 24 meses. VO de 24/24h.",
            atencao: "Dose máxima na pediatria: 80 gotas/dia. Tomar com estômago vazio, com água ou sucos cítricos. Não administrar com leite ou produtos lácteos."
        },
        ficha: {
            indicacoes: "Profilaxia da anemia ferropriva (protocolo da Sociedade Brasileira de Pediatria - 2021).",
            dose: "Termo AIG, aleitamento exclusivo até o 6º mês, sem fatores de risco: 1 mg/kg/dia VO de 24/24 horas, dos 6 aos 24 meses\nTermo AIG com fatores de risco (qualquer alimentação): 1 mg/kg/dia, dos 3 aos 24 meses\nTermo < 2.500 g: 2 mg/kg/dia de 1-12 meses; depois 1 mg/kg/dia de 12-24 meses\nPrematuro > 1.500 g: 2 mg/kg/dia de 1-12 meses; depois 1 mg/kg/dia de 12-24 meses\nPrematuro 1.000-1.500 g: 3 mg/kg/dia de 1-12 meses; depois 1 mg/kg/dia de 12-24 meses\nPrematuro < 1.000 g: 4 mg/kg/dia de 1-12 meses; depois 1 mg/kg/dia de 12-24 meses",
            doseMaxima: "Dose máxima na pediatria: 80 gotas/dia (80 mg/dia).",
            apresentacoes: "Gotas 124,45 mg/mL (= 25 mg/mL de ferro elementar; 1 gota = 1 mg).",
            via: "Oral.",
            intervalo: "24/24 horas.",
            alertasPediatricos: "Tomar com estômago vazio, com água ou sucos cítricos para melhor absorção. Não administrar com leite ou produtos lácteos.",
            fonteRevisao: "Whitebook (Afya) - Drogas Pediátricas: Sulfato Ferroso, atualizado em 14/08/2025."
        }
    },
    "hexomedine": {
        cat: "cat-especialidades", sub: "🏠 Tópicos Orais (Orofaringe)",
        kw: "hexomedine colutorio spray garganta dor de garganta orofaringe faringite hexamidina tetracaina antisseptico anestesico local",
        nome: "Hexomedine Colutório Spray", apres: "Hexamidina 1 mg/mL + Tetracaína 0,5 mg/mL",
        info: "<strong>Conduta:</strong> 3 jatos do spray na orofaringe de 4/4h, por no máximo 5 dias. Contraindicado < 3 anos.", badgeSt: "static-blue", badge: "3 Jatos", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            /* contraindicado < 3 anos: não prescreve (pedido do Dr. Jonas, 12/2026: aviso não pode ir para a receita) */
            if (i !== "" && parseFloat(i) < 3) return { v: "Contraind.", r: "ATENÇÃO: Hexomedine é contraindicado para menores de 3 anos." };
            return { v: "3 Jatos", r: `USO TÓPICO ORAL\n\n1) HEXOMEDINE COLUTÓRIO SPRAY ----------------------- 1 FR\nAPLICAR 3 JATOS NA CAVIDADE BUCAL, DIRECIONANDO O APLICADOR PARA A OROFARINGE, DE 4/4 HORAS, POR ATÉ 5 DIAS. NÃO USAR ANTES DE SE ALIMENTAR OU DE INGERIR BEBIDAS.` };
        },
        detalhes: {
            indicacao: "Antisséptico e anestésico local da orofaringe.",
            dose: "Ver 📋 Ficha completa, abaixo.",
            atencao: "Contraindicado para menores de 3 anos. Máximo 5 dias. Não usar antes de comer ou beber."
        },
        ficha: {
            apresentacoes: "Colutório: isetionato de hexamidina 1 mg/mL + cloridrato de tetracaína 0,5 mg/mL, frasco-spray com 50 mL (Hexomedine®).",
            indicacoes: "Antisséptico (hexamidina, grupo das diaminas) e anestésico local (tetracaína) de uso na orofaringe.",
            dose: "Dose usual: 3 jatos (aplicações do spray) de 4/4 horas, na cavidade bucal, direcionando o aplicador para a orofaringe.",
            via: "Tópica oral (spray na orofaringe).",
            intervalo: "4/4 horas, por no máximo 5 dias.",
            alertasPediatricos: "Contraindicado para menores de 3 anos. Não administrar antes da alimentação ou da ingestão de bebidas. Monitorar sinais de hipersensibilidade e reações adversas sistêmicas (neurológicas e cardiovasculares).",
            contraindicacoes: "Menores de 3 anos.",
            efeitosAdversos: "Hipersensibilidade; reações adversas sistêmicas (neurológicas e cardiovasculares).",
            fonteRevisao: "Whitebook (Afya) - Medicamentos/Bulário: Isetionato de Hexamidina + Cloridrato de Tetracaína, atualizado em 30/10/2025. No Whitebook a dose aparece como \"3 nebulizações\"; trata-se de 3 jatos do spray (correção do Dr. Jonas)."
        }
    },
    "hemacias": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar (Hemoderivados)",
        kw: "concentrado de hemacias transfusao anemia hemoderivado sangue", nome: "Concentrado de Hemácias", apres: "1 unidade = 250 a 300 mL",
        info: "<strong>Conduta:</strong> 10-15 mL/kg em 1 a 2 horas (máx. 4h).", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let a = Math.round(p * 10), b = Math.round(p * 15);
            return { v: `${a}-${b} mL`, r: `HEMOTRANSFUSÃO\n\n Transfundir ${a} a ${b} mL de Concentrado de Hemácias (10 a 15 mL/kg) EV, em 1 a 2 horas (não ultrapassar 4 horas).\n Não exceder 20 a 30 mL/kg/hora.\n Dosar Hb/Ht 1 a 2 horas após a transfusão.` };
        },
        detalhes: {
            indicacao: "Anemia com indicação de transfusão.",
            dose: "10-15 mL/kg EV em 1 a 2 horas.",
            atencao: "Não ultrapassar 4 horas nem 20-30 mL/kg/hora. Dosar Hb/Ht 1 a 2 horas depois."
        }
    },
    "plaquetas": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar (Hemoderivados)",
        kw: "concentrado de plaquetas transfusao plaquetopenia hemoderivado", nome: "Concentrado de Plaquetas", apres: "1 unidade = 50 a 70 mL",
        info: "<strong>Conduta:</strong> 1 unidade a cada 7-10 kg. Menores de 15 kg: 5-10 mL/kg. Em 30 min.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            if (p < 15) { let a = Math.round(p * 5), b = Math.round(p * 10); return { v: `${a}-${b} mL`, r: `HEMOTRANSFUSÃO\n\n Transfundir ${a} a ${b} mL de Concentrado de Plaquetas (5 a 10 mL/kg) EV, em 30 minutos.\n Não exceder 20 a 30 mL/kg/hora.\n Dosar plaquetas 1 hora após a transfusão.` }; }
            let u = Math.max(1, Math.round(p / 10)), u2 = Math.max(1, Math.round(p / 7));
            return { v: `${u}-${u2} unid.`, r: `HEMOTRANSFUSÃO\n\n Transfundir ${u} a ${u2} unidades de Concentrado de Plaquetas (1 unidade a cada 7 a 10 kg) EV, em 30 minutos.\n Não exceder 20 a 30 mL/kg/hora.\n Dosar plaquetas 1 hora após a transfusão.` };
        },
        detalhes: {
            indicacao: "Plaquetopenia com indicação de transfusão (falência medular, procedimentos).",
            dose: "1 unidade a cada 7-10 kg. Menores de 15 kg: 5-10 mL/kg. Em 30 minutos.",
            atencao: "Não transfundir em plaquetopenia imune (PTI, dengue) sem sangramento grave."
        }
    },
    "plasma": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar (Hemoderivados)",
        kw: "plasma fresco congelado pfc transfusao coagulopatia hemoderivado", nome: "Plasma Fresco Congelado", apres: "Bolsa",
        info: "<strong>Conduta:</strong> 10-20 mL/kg, correr aberto (máx. 1 hora).", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let a = Math.round(p * 10), b = Math.round(p * 20);
            return { v: `${a}-${b} mL`, r: `HEMOTRANSFUSÃO\n\n Transfundir ${a} a ${b} mL de Plasma Fresco Congelado (10 a 20 mL/kg) EV, correndo aberto, em no máximo 1 hora.` };
        },
        detalhes: {
            indicacao: "Coagulopatia com sangramento ou antes de procedimento.",
            dose: "10-20 mL/kg EV, correndo aberto.",
            atencao: "Tempo máximo de 1 hora."
        }
    },
    "ivig_neo": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar (Hemoderivados)",
        kw: "imunoglobulina humana endovenosa ivig igiv doenca hemolitica isoimune coombs ictericia neonatal hiperbilirrubinemia rn recem nascido escalada exsanguineotransfusao",
        nome: "Imunoglobulina Humana EV (IGIV) — Doença hemolítica isoimune do RN", apres: "Solução a 5% (50 mg/mL) ou 10% (100 mg/mL)",
        info: "<strong>Conduta (AAP 2022):</strong> 0,5 a 1 g/kg EV em 2 horas; pode repetir em 12 h.", badge: "Só com BT na escalada de cuidado", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* AAP 2022 (KAS 21): 0,5-1 g/kg EV em 2 h, pode repetir em 12 h. Volume para solução a 5% (50 mg/mL) e 10% (100 mg/mL). */
            let a = Math.round(p * 0.5 * 10) / 10, b = Math.round(p * 1 * 10) / 10;
            let f = x => String(x).replace('.', ',');
            return { v: `${f(a)}-${f(b)} g`, r: `VIA ENDOVENOSA (USO HOSPITALAR)\n\n1) IMUNOGLOBULINA HUMANA ENDOVENOSA\nFAZER ${f(a)} A ${f(b)} G (0,5 A 1 G/KG) EV EM 2 HORAS.\n(SOLUÇÃO A 5%: ${f(Math.round(a * 20))} A ${f(Math.round(b * 20))} ML | SOLUÇÃO A 10%: ${f(Math.round(a * 10))} A ${f(Math.round(b * 10))} ML)\nPODE REPETIR EM 12 HORAS.` };
        },
        detalhes: {
            indicacao: "Doença hemolítica isoimune (Coombs direto positivo) com BT na escalada de cuidado ou acima (2 mg/dL abaixo do limiar de exsanguineotransfusão).",
            dose: "0,5 a 1 g/kg EV em 2 horas. Pode repetir em 12 horas.",
            atencao: "Benefício incerto, sobretudo em Rh; possível risco de enterocolite necrosante. Não substitui fototerapia intensiva, hidratação EV, BT a cada 2 h nem o preparo para exsanguineotransfusão. Conferir a concentração do frasco disponível."
        },
        ficha: {
            apresentacoes: "Imunoglobulina humana endovenosa, solução a 5% (50 mg/mL) ou 10% (100 mg/mL). Conferir a concentração do produto disponível no serviço.",
            indicacoes: "RN ≥ 35 semanas com doença hemolítica isoimune (Coombs direto positivo) cuja BT atinge ou ultrapassa o limiar de escalada de cuidado (2 mg/dL abaixo do limiar de exsanguineotransfusão).",
            dose: "0,5 a 1 g/kg por dose.",
            via: "Endovenosa.",
            intervalo: "Dose única; pode ser repetida em 12 horas.",
            infusao: "Em 2 horas.",
            alertasPediatricos: "Evidência limitada de eficácia para evitar exsanguineotransfusão, especialmente em RN Rh positivo, com possível risco de enterocolite necrosante. Todas as medidas da escalada de cuidado devem continuar se a imunoglobulina for usada.",
            fonteRevisao: "Kemper AR et al. Clinical Practice Guideline Revision: Management of Hyperbilirubinemia in the Newborn Infant 35 or More Weeks of Gestation. Pediatrics. 2022;150(3):e2022058859 (KAS 21) - consultado em out/2026."
        }
    },
    "bismujet": {
        cat: "cat-especialidades", sub: "🏠 Tópicos Orais (Orofaringe)",
        kw: "bismu-jet bismujet aftas estomatite lesao oral", nome: "Bismu-Jet", apres: "Solução oral",
        info: "<strong>Conduta:</strong> 5 gotas na boca 3 vezes ao dia antes das refeições.", badgeSt: "static-blue", badge: "5 Gotas", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "5 Gotas", r: `USO TÓPICO ORAL\n\n1) BISMU-JET ------------------------------------- 1 FR\nAPLICAR 05 GOTAS NA BOCA 3 VEZES AO DIA, ANTES DAS REFEIÇÕES.` }),
        detalhes: {
            indicacao: "Aftas.",
            dose: "5 gotas na boca 3x/dia antes das refeições.",
            atencao: "—"
        }
    },
    "otosporin": {
        cat: "cat-especialidades", sub: "🏠 Tópicos Otológicos",
        kw: "otosporin polimixina neomicina hidrocortisona ouvido otite externa", nome: "Otosporin Solução Otológica", apres: "Uso Otológico (corticoide + antibiótico)",
        info: "<strong>Conduta:</strong> 3 gotas no ouvido de 8/8h por 7 dias.", badgeSt: "static-blue", badge: "3 Gotas", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => (i !== "" && parseFloat(i) < 1) ? { v: "< 1 ano", r: "ATENÇÃO: Otosporin contraindicado em menores de 1 ano (bula). Não prescrever." } : ({ v: "3 Gotas", r: `USO OTOLÓGICO\n\n1) OTOSPORIN SOLUÇÃO OTOLÓGICA ------------------- 1 FR\nAPLICAR 03 GOTAS NO OUVIDO ______ DE 8/8 HORAS POR 7 DIAS.` }),
        detalhes: {
            indicacao: "Otite externa (sem IVAS; manipulação ou piscina).",
            dose: "3 gotas no ouvido de 8/8h por 7 dias.",
            atencao: "Otite média aguda (IVAS recente + abaulamento, hiperemia ou otorreia): tratar com amoxicilina."
        }
    },
    "lacrifilm": {
        cat: "cat-especialidades", sub: "🏠 Tópicos Oftalmológicos",
        kw: "lacrifilm colirio lubrificante olho seco lagrima", nome: "Lacrifilm Colírio", apres: "Uso Oftalmológico (lubrificante)",
        info: "<strong>Conduta:</strong> 1 gota em cada olho de 4/4h.", badgeSt: "static-blue", badge: "1 Gota", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "1 Gota", r: `USO OFTALMOLÓGICO\n\n1) LACRIFILM ------------------------------------- 1 FR\nAPLICAR 1 GOTA EM CADA OLHO DE 4/4 HORAS.` }),
        detalhes: {
            indicacao: "Lubrificação ocular.",
            dose: "1 gota em cada olho de 4/4h.",
            atencao: "—"
        }
    },
    "tobracort": {
        cat: "cat-especialidades", sub: "🏠 Tópicos Oftalmológicos",
        kw: "tobracort pomada oftalmologica tobramicina dexametasona hordeolo terçol", nome: "Tobracort Pomada Oftalmológica", apres: "Tobramicina + Dexametasona (pomada)",
        info: "<strong>Conduta:</strong> Aplicar no olho de 8/8h por 7 dias.", badgeSt: "static-blue", badge: "Uso Oftálmico", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => (i !== "" && parseFloat(i) < 2) ? { v: "< 2 anos", r: "ATENÇÃO: Tobracort não aprovado para menores de 2 anos (bula). Não prescrever." } : ({ v: "Uso Oftálmico", r: `USO OFTALMOLÓGICO\n\n1) TOBRACORT POMADA OFTALMOLÓGICA -------------- 1 TUBO\nAPLICAR NO OLHO ______ DE 8/8 HORAS POR 7 DIAS.` }),
        detalhes: {
            indicacao: "Hordéolo (terçol).",
            dose: "Aplicar no olho de 8/8h por 7 dias.",
            atencao: "Associar compressa morna; considerar cefalexina oral."
        }
    },
    "compressa_morna": {
        cat: "cat-especialidades", sub: "🏠 Tópicos Oftalmológicos",
        kw: "compressa morna hordeolo tercol calazio olho", nome: "Compressa Morna (Hordéolo)", apres: "Orientação",
        info: "<strong>Conduta:</strong> Aplicar 4 vezes ao dia por 3 a 5 dias.", badgeSt: "static-blue", badge: "Orientação", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "Orientação", r: `ORIENTAÇÕES\n\n1) COMPRESSA MORNA ---------------------------------- —\nAPLICAR COMPRESSA MORNA NO OLHO 4 VEZES AO DIA POR 3 A 5 DIAS.` }),
        detalhes: {
            indicacao: "Hordéolo (terçol).",
            dose: "4 vezes ao dia por 3 a 5 dias.",
            atencao: "—"
        }
    },
    "premarin": {
        cat: "cat-especialidades", sub: "🏠 Tópicos Genitais",
        kw: "premarin creme vaginal estrogenio sinequia de pequenos labios coalescencia", nome: "Premarin Creme Vaginal (Sinéquia)", apres: "Creme vaginal (estrogênios conjugados)",
        info: "<strong>Conduta:</strong> Aplicar 2x ao dia com leve tração, por 3 meses.", badgeSt: "static-blue", badge: "Uso Tópico", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "Uso Tópico", r: `USO TÓPICO\n\n1) PREMARIN CREME VAGINAL ---------------------- 1 TUBO\nAPLICAR 2 VEZES AO DIA, COM A PELE LIMPA, FAZENDO UMA LEVE TRAÇÃO, POR 3 MESES.` }),
        detalhes: {
            indicacao: "Sinéquia de pequenos lábios.",
            dose: "Aplicar 2x/dia com leve tração por 3 meses.",
            atencao: "—"
        }
    },
    "postec": {
        cat: "cat-especialidades", sub: "🏠 Tópicos Genitais",
        kw: "postec pomada fimose betametasona hialuronidase prepucio", nome: "Postec (Fimose)", apres: "Pomada · betametasona 2,5 mg/g + hialuronidase 150 UTR/g",
        info: "<strong>Posologia (bula):</strong> aplicar na região do prepúcio 2x ao dia, de 12/12h, por 3 semanas; reavaliar. A partir de 1 ano.", badgeSt: "static-blue", badge: "Uso Tópico", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => {
            /* Bula Postec: uso tópico acima de 1 ano; 2x/dia de 12/12h por 3 semanas, depois reavaliar. Idade em branco: prescreve. */
            let id = parseFloat(String(i).replace(',', '.'));
            if (!isNaN(id) && id < 1) return { v: "Contraind.", r: "ATENÇÃO: Postec é contraindicado em menores de 1 ano (bula)." };
            return { v: "Uso Tópico", r: `USO TÓPICO\n\n1) POSTEC POMADA (BISNAGA 10 G) ---------------- 1 BISNAGA\nAPLICAR NA REGIÃO DO PREPÚCIO 2 VEZES AO DIA, DE 12/12 HORAS, POR 3 SEMANAS. REAVALIAR APÓS ESSE PERÍODO.` };
        },
        detalhes: {
            indicacao: "Tratamento clínico tópico da fimose, a partir de 1 ano.",
            dose: "Ver 📋 Ficha completa, abaixo.",
            atencao: "Contraindicado em menores de 1 ano. Contém corticoide: evitar grandes quantidades, uso prolongado e contato com os olhos."
        },
        ficha: {
            apresentacoes: "Pomada com 2,5 mg/g de valerato de betametasona e 150 UTR/g de hialuronidase. Caixa com bisnaga de 10 g ou 20 g.",
            indicacoes: "Tratamento clínico tópico da fimose.",
            dose: "Aplicar na região do prepúcio 2 vezes ao dia, de 12/12 horas, durante 3 semanas, ou conforme orientação médica. Após esse período, reavaliar; se necessário, repetir por mais um período.",
            via: "Tópica (prepúcio).",
            intervalo: "12/12 horas.",
            alertasPediatricos: "Uso pediátrico acima de 1 ano. Corticoide tópico em grandes quantidades, por longos períodos ou em áreas extensas: risco de supressão adrenal, principalmente em crianças. A absorção aumenta com curativo oclusivo.",
            contraindicacoes: "Hipersensibilidade aos componentes da fórmula. Crianças menores de 1 ano.",
            efeitosAdversos: "Hiperemia local, irritação com queimação, ardor ou edema. O desconforto pode inibir a micção e levar à retenção urinária. Desaparecem com a suspensão do tratamento.",
            interacoes: "Não aplicar junto com outros produtos no local: a ação pode ser prejudicada.",
            fonteRevisao: "Bula do Postec® (hialuronidase + valerato de betametasona), Apsen Farmacêutica: folheto enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "flogo_rosa": {
        cat: "cat-especialidades", sub: "🏠 Tópicos Genitais",
        kw: "flogo rosa benzidamina banho de assento vaginite vulvovaginite", nome: "Flogo-Rosa (Banho de Assento)", apres: "Sachê",
        info: "<strong>Conduta:</strong> 1 sachê em 1 L de água morna, banho de assento 2x ao dia por 5 dias.", badgeSt: "static-blue", badge: "1 Sachê", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: (p, i) => (i !== "" && parseFloat(i) < 2) ? { v: "< 2 anos", r: "ATENÇÃO: Flogo-Rosa liberado a partir de 2 anos (bula). Não prescrever." } : ({ v: "1 Sachê", r: `USO TÓPICO\n\n1) FLOGO-ROSA ------------------------------- 10 SACHÊS\nDILUIR 01 SACHÊ EM 1 LITRO DE ÁGUA MORNA E FAZER BANHO DE ASSENTO 2 VEZES AO DIA POR 5 DIAS.` }),
        detalhes: {
            indicacao: "Vulvovaginite.",
            dose: "1 sachê em 1 L de água morna, banho de assento 2x/dia por 5 dias.",
            atencao: "—"
        }
    },
    "carvao": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar (Toxicologia)",
        kw: "carvao ativado intoxicacao envenenamento sng sonda nasogastrica toxicologia", nome: "Carvão Ativado (Intoxicação)", apres: "Pó para suspensão",
        info: "<strong>Conduta:</strong> 1 g/kg/dose por SNG.", badge: "Máx: 50 g", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            let g = Math.min(p * 1, 50);
            return { v: `${g.toFixed(0)} g`, r: `VIA SONDA NASOGÁSTRICA\n\n1) CARVÃO ATIVADO: ${g.toFixed(0)} g (1 g/kg/dose) por SNG.` };
        },
        detalhes: {
            indicacao: "Intoxicações (descontaminação gastrointestinal).",
            dose: "1 g/kg/dose por SNG.",
            atencao: "Máximo 50 g por dose."
        }
    },
    // ===== Intoxicação por paracetamol: N-acetilcisteína (SBP, DC Toxicologia nº 1, 2018) =====
    "nac_ev": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar (Toxicologia)",
        kw: "n acetilcisteina nac antidoto paracetamol acetaminofeno intoxicacao endovenosa fluimucil injetavel 21 horas",
        nome: "N-Acetilcisteína EV (antídoto do paracetamol)", apres: "Ampola 100 mg/mL (10%, 3 mL = 300 mg)",
        info: "<strong>Conduta (SBP):</strong> 150 mg/kg em 40–60 min; depois 50 mg/kg em 4 h; depois 100 mg/kg em 16 h.", badge: "3 etapas (21 h)", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* SBP 2018 (DC Toxicologia nº 1): EV 150 mg/kg em 40-60 min; 50 mg/kg em 4 h; 100 mg/kg em 16 h. Ampola 100 mg/mL. Sem teto na fonte */
            let f = x => String(x).replace('.', ',');
            let d1 = Math.round(p * 150), d2 = Math.round(p * 50), d3 = Math.round(p * 100);
            let ml = mg => f(Math.round(mg / 100 * 10) / 10);
            return { v: `${d1} mg (1ª etapa)`, r: `VIA ENDOVENOSA (INTOXICAÇÃO POR PARACETAMOL)\n\n1) N-ACETILCISTEÍNA 100 MG/ML (10%)\n1ª ETAPA: ${d1} MG (150 MG/KG) = ${ml(d1)} ML, DILUÍDOS EM SG 5%, EV EM 40 A 60 MINUTOS.\n2ª ETAPA: ${d2} MG (50 MG/KG) = ${ml(d2)} ML, DILUÍDOS EM SG 5%, EV EM 4 HORAS.\n3ª ETAPA: ${d3} MG (100 MG/KG) = ${ml(d3)} ML, DILUÍDOS EM SG 5%, EV EM 16 HORAS.\nVOLUME DO DILUENTE CONFORME O PESO E O PROTOCOLO DO SERVIÇO.\n\n * Colher transaminases e TP. Lesão hepática: manter o tratamento até a melhora dos exames.` };
        },
        detalhes: {
            indicacao: "Intoxicação por paracetamol: nível sérico acima da linha de toxicidade possível no nomograma, ou sem nível disponível, ou ingestão crônica com critério (SBP 2018).",
            dose: "150 mg/kg em 40–60 min; 50 mg/kg em 4 h; 100 mg/kg em 16 h (SBP, DC Toxicologia nº 1, 2018).",
            atencao: "Iniciar o quanto antes, idealmente até 8 a 10 h da ingestão; o benefício diminui, mas não desaparece, depois de 12 a 16 h. Vômito: ondansetrona."
        }
    },
    "nac_vo": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar (Toxicologia)",
        kw: "n acetilcisteina nac antidoto paracetamol acetaminofeno intoxicacao via oral sng 140 mg/kg 70 mg/kg",
        nome: "N-Acetilcisteína VO (antídoto do paracetamol)", apres: "Envelope 200 ou 600 mg; xarope 20 mg/mL",
        info: "<strong>Conduta (SBP):</strong> ataque 140 mg/kg; manutenção 70 mg/kg de 4/4 h.", badge: "Ataque + 4/4 h", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* SBP 2018 (DC Toxicologia nº 1): VO 140 mg/kg ataque; 70 mg/kg 4/4 h. Arredonda de 50 em 50 mg. Sem teto na fonte */
            let r50 = x => Math.round(x / 50) * 50;
            let a = r50(p * 140), m = r50(p * 70);
            return { v: `${a} mg (ataque)`, r: `USO ORAL OU POR SONDA (INTOXICAÇÃO POR PARACETAMOL)\n\n1) N-ACETILCISTEÍNA\nATAQUE: ${a} MG (140 MG/KG), VO OU POR SNG.\nMANUTENÇÃO: ${m} MG (70 MG/KG), DE 4/4 HORAS.\nDISSOLVER A APRESENTAÇÃO DISPONÍVEL EM ÁGUA OU SUCO.\nVOMITOU EM ATÉ 1 HORA: REPETIR A DOSE (ONDANSETRONA ANTES).\n\n * Colher transaminases e TP. Duração conforme o protocolo e a evolução dos exames.` };
        },
        detalhes: {
            indicacao: "Intoxicação por paracetamol, quando a via oral é possível (SBP 2018).",
            dose: "Ataque 140 mg/kg; manutenção 70 mg/kg de 4/4 h (SBP, DC Toxicologia nº 1, 2018).",
            atencao: "O protocolo norte-americano usa 17 doses em 72 h; os protocolos europeus usam 20 h. Lesão hepática: manter até a melhora dos exames."
        }
    },
    // ===== Mordeduras: profilaxia da raiva e do tétano (Guia de Vigilância em Saúde, MS, 2024) =====
    "sar_raiva": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar / UBS (Vias Injetáveis)",
        kw: "soro antirrabico sar raiva mordedura mordida cachorro cao gato morcego arranhadura profilaxia pos exposicao heterologo equino",
        nome: "Soro Antirrábico (SAR)", apres: "Ampola 5 mL = 1.000 UI (200 UI/mL)",
        info: "<strong>Conduta (MS):</strong> 40 UI/kg, dose única no dia 0, infiltrada dentro e ao redor da(s) lesão(ões).", badge: "Dose única", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* GVS 2024 (MS): SAR 40 UI/kg; ampola 1.000 UI/5 mL = 200 UI/mL. Sem teto de dose na norma */
            let ui = Math.round(p * 40), ml = Math.round(p * 40 / 200 * 10) / 10, amp = Math.ceil(ml / 5), f = x => String(x).replace('.', ',');
            return { v: `${f(ml)} mL (${ui} UI)`, r: `VIA INTRAMUSCULAR / INFILTRAÇÃO (PROFILAXIA DA RAIVA)\n\n1) SORO ANTIRRÁBICO (SAR) 200 UI/ML ---- ${amp} AMPOLA(S)\nFAZER ${ui} UI (40 UI/KG) = ${f(ml)} ML, DOSE ÚNICA, NO DIA 0.\nINFILTRAR O MÁXIMO POSSÍVEL DENTRO E AO REDOR DA(S) LESÃO(ÕES). O RESTANTE, O MENOR POSSÍVEL, IM NO GRUPO MUSCULAR MAIS PRÓXIMO DA LESÃO, DIFERENTE DO DA VACINA.\nLESÕES EXTENSAS OU MÚLTIPLAS: DILUIR EM SF 0,9%, DE PREFERÊNCIA ATÉ 2 VEZES O VOLUME (MÁXIMO 3 VEZES).\nNÃO FAZER EV. OBSERVAR POR 2 HORAS APÓS A APLICAÇÃO.` };
        },
        detalhes: {
            indicacao: "Profilaxia da raiva pós-exposição, junto com a vacina, quando o Guia de Vigilância indica soro (acidente grave, morcego).",
            dose: "40 UI/kg, dose única no dia 0 (MS, Guia de Vigilância em Saúde 2024).",
            atencao: "Sem soro no dia 0: aplicar até o 7º dia após a 1ª dose da vacina; depois disso é contraindicado. Não usar em reexposição nem em quem já recebeu SAR. Risco de reação (soro equino prévio, contato frequente com cavalos, alergia grave): preferir IGHAR."
        }
    },
    "ighar_raiva": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar / UBS (Vias Injetáveis)",
        kw: "imunoglobulina humana antirrabica ighar raiva mordedura soro homologo crie profilaxia pos exposicao",
        nome: "Imunoglobulina Humana Antirrábica (IGHAR)", apres: "150 UI/mL (frascos de 150, 300 ou 1.500 UI)",
        info: "<strong>Conduta (MS):</strong> 20 UI/kg, dose única no dia 0, infiltrada dentro e ao redor da(s) lesão(ões). Disponível nos CRIE.", badge: "Dose única", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* GVS 2024 (MS): IGHAR 20 UI/kg; concentração 150 UI/mL. Sem teto de dose na norma */
            let ui = Math.round(p * 20), ml = Math.round(p * 20 / 150 * 10) / 10, f = x => String(x).replace('.', ',');
            return { v: `${f(ml)} mL (${ui} UI)`, r: `VIA INTRAMUSCULAR / INFILTRAÇÃO (PROFILAXIA DA RAIVA)\n\n1) IMUNOGLOBULINA HUMANA ANTIRRÁBICA (IGHAR) 150 UI/ML\nFAZER ${ui} UI (20 UI/KG) = ${f(ml)} ML, DOSE ÚNICA, NO DIA 0.\nINFILTRAR O MÁXIMO POSSÍVEL DENTRO E AO REDOR DA(S) LESÃO(ÕES). O RESTANTE IM NO GRUPO MUSCULAR MAIS PRÓXIMO DA LESÃO, DIFERENTE DO DA VACINA (MENOR DE 2 ANOS: COXA OPOSTA À DA VACINA).\nSE NECESSÁRIO, DILUIR EM SF 0,9% ATÉ O DOBRO DO VOLUME.` };
        },
        detalhes: {
            indicacao: "No lugar do SAR: hipersensibilidade ao SAR, uso prévio de soro de origem equina ou contato frequente com equinos.",
            dose: "20 UI/kg, dose única no dia 0 (MS, Guia de Vigilância em Saúde 2024).",
            atencao: "Sem IGHAR no dia 0: aplicar até o 7º dia após a 1ª dose da vacina; depois disso é contraindicada."
        }
    },
    "vacina_raiva": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar / UBS (Vias Injetáveis)",
        kw: "vacina raiva antirrabica inativada cultivo celular vero mordedura profilaxia pos exposicao dias 0 3 7 14",
        nome: "Vacina Raiva (Inativada)", apres: "Frasco 0,5 mL ou 1,0 mL (conforme o laboratório)",
        info: "<strong>Conduta (MS):</strong> 4 doses IM (dias 0, 3, 7 e 14), volume total do frasco. Não depende do peso nem da idade.", badgeSt: "static-blue", badge: "Dias 0, 3, 7, 14", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "Dias 0, 3, 7, 14", r: `VIA INTRAMUSCULAR (PROFILAXIA DA RAIVA)\n\n1) VACINA RAIVA (INATIVADA) ---- 4 DOSES\nAPLICAR TODO O VOLUME DO FRASCO (0,5 OU 1,0 ML, CONFORME O LABORATÓRIO), IM PROFUNDA, NOS DIAS 0, 3, 7 E 14.\nLOCAL: DELTOIDE; MENOR DE 2 ANOS: VASTO LATERAL DA COXA. NÃO APLICAR NO GLÚTEO.\nFALTOU A UMA DOSE: APLICAR NO DIA EM QUE COMPARECER E MANTER OS INTERVALOS (NUNCA ADIANTAR).` }),
        detalhes: {
            indicacao: "Profilaxia da raiva pós-exposição (esquema conforme o animal e o tipo de acidente); reexposição: dias 0 e 3.",
            dose: "4 doses IM nos dias 0, 3, 7 e 14 (MS, Guia de Vigilância em Saúde 2024). Via intradérmica: 0,2 mL divididos em 2 pontos de 0,1 mL, nos mesmos dias, só em serviços habilitados.",
            atencao: "Sem contraindicação na pós-exposição (qualquer idade, imunodeprimidos). Não interromper o esquema por reação leve."
        }
    },
    "vacina_raiva_reexposicao": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar / UBS (Vias Injetáveis)",
        kw: "vacina raiva antirrabica reexposicao novo acidente profilaxia anterior pre exposicao dias 0 3",
        nome: "Vacina Raiva (Inativada) — Reexposição", apres: "Frasco 0,5 mL ou 1,0 mL (conforme o laboratório)",
        info: "<strong>Reexposição (MS):</strong> 2 doses IM (dias 0 e 3), volume total do frasco. Sem soro.", badgeSt: "static-blue", badge: "Dias 0 e 3", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "Dias 0 e 3", r: `VIA INTRAMUSCULAR (PROFILAXIA DA RAIVA - REEXPOSIÇÃO)\n\n1) VACINA RAIVA (INATIVADA) ---- 2 DOSES\nAPLICAR TODO O VOLUME DO FRASCO (0,5 OU 1,0 ML, CONFORME O LABORATÓRIO), IM PROFUNDA, NOS DIAS 0 E 3.\nLOCAL: DELTOIDE; MENOR DE 2 ANOS: VASTO LATERAL DA COXA. NÃO APLICAR NO GLÚTEO.\nSEM SORO (SAR OU IGHAR NÃO INDICADOS NA REEXPOSIÇÃO).` }),
        detalhes: {
            indicacao: "Novo acidente em quem já fez pré-exposição completa, ou pós-exposição (pelo menos 2 doses) há mais de 90 dias.",
            dose: "2 doses IM, nos dias 0 e 3 (MS, Guia de Vigilância em Saúde 2024).",
            atencao: "Imunodeprimido: soro e vacina no esquema completo, com sorologia. Pós-exposição completa há até 90 dias: não indicar."
        }
    },
    "sat_tetano": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar / UBS (Vias Injetáveis)",
        kw: "soro antitetanico sat tetano ferimento mordedura profilaxia 5000 ui heterologo equino",
        nome: "Soro Antitetânico (SAT) — dose profilática", apres: "5.000 UI",
        info: "<strong>Conduta (MS):</strong> dose profilática 5.000 UI IM (em duas massas musculares diferentes) ou EV diluído.", badgeSt: "static-blue", badge: "5.000 UI", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "5.000 UI", r: `VIA INTRAMUSCULAR (PROFILAXIA DO TÉTANO)\n\n1) SORO ANTITETÂNICO (SAT) ---- 5.000 UI\nAPLICAR 5.000 UI IM, DIVIDIDO EM DUAS MASSAS MUSCULARES DIFERENTES, EM LOCAL DIFERENTE DO DA VACINA.\nSE EV: DILUIR EM SF 0,9% OU SG 5%.\nMANTER ACESSO VENOSO E OBSERVAR POR 2 HORAS APÓS A APLICAÇÃO.` }),
        detalhes: {
            indicacao: "Ferimento com alto risco de tétano em vacinação incerta ou com menos de 3 doses, e nas situações especiais do Guia de Vigilância.",
            dose: "Profilática 5.000 UI IM ou EV (MS, Guia de Vigilância em Saúde 2024).",
            atencao: "Soro de origem equina: imunodeprimido ou reação prévia a soro heterólogo deve receber IGHAT. Doses subsequentes de soro são contraindicadas."
        }
    },
    "ighat_tetano": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar / UBS (Vias Injetáveis)",
        kw: "imunoglobulina humana antitetanica ighat tetano ferimento profilaxia 250 ui crie imunodeprimido",
        nome: "Imunoglobulina Humana Antitetânica (IGHAT) — dose profilática", apres: "Frasco-ampola 250 UI",
        info: "<strong>Conduta (MS):</strong> dose profilática 250 UI IM, em grupo muscular diferente do da vacina.", badgeSt: "static-blue", badge: "250 UI", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "250 UI", r: `VIA INTRAMUSCULAR (PROFILAXIA DO TÉTANO)\n\n1) IMUNOGLOBULINA HUMANA ANTITETÂNICA (IGHAT) 250 UI ---- 1 FA\nAPLICAR 250 UI IM, DOSE ÚNICA, EM GRUPO MUSCULAR DIFERENTE DO DA VACINA COM TOXOIDE TETÂNICO.` }),
        detalhes: {
            indicacao: "No lugar do SAT: imunodeprimidos (sempre), reação prévia a soro heterólogo, recém-nascido de mãe não vacinada ou desconhecida, prematuro com lesão de risco.",
            dose: "Profilática 250 UI IM (MS, Guia de Vigilância em Saúde 2024).",
            atencao: "Disponível nos CRIE."
        }
    },
    // ===== Doença de Kawasaki: card próprio (AHA 2017) =====
    "ivig_kawasaki": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar (Hemoderivados)",
        kw: "imunoglobulina humana endovenosa ivig igiv kawasaki 2 g/kg aneurisma coronariano",
        nome: "Imunoglobulina Humana EV (IGIV) — Doença de Kawasaki", apres: "Solução a 5% (50 mg/mL) ou 10% (100 mg/mL)",
        info: "<strong>Conduta (AHA 2017):</strong> 2 g/kg EV em dose única, infundida em 10 a 12 horas, até o 10º dia de febre.", badge: "Dose única", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* AHA 2017: 2 g/kg EV dose única em 10 a 12 h. Volumes para 5% (50 mg/mL) e 10% (100 mg/mL); velocidade média em 12 h */
            let g = Math.round(p * 2 * 10) / 10, f = x => String(x).replace('.', ',');
            let v5 = Math.round(g * 20), v10 = Math.round(g * 10);
            return { v: `${f(g)} g`, r: `VIA ENDOVENOSA (USO HOSPITALAR - DOENÇA DE KAWASAKI)\n\n1) IMUNOGLOBULINA HUMANA ENDOVENOSA\nFAZER ${f(g)} G (2 G/KG) EV EM DOSE ÚNICA, EM 10 A 12 HORAS.\n SOLUÇÃO A 5%: ${v5} ML (EM 12 H: ${f(Math.round(v5 / 12 * 10) / 10)} ML/H).\n SOLUÇÃO A 10%: ${v10} ML (EM 12 H: ${f(Math.round(v10 / 12 * 10) / 10)} ML/H).\n\n * Começar devagar e aumentar conforme a bula do produto. Monitorar sinais vitais (reação à infusão).` };
        },
        detalhes: {
            indicacao: "Doença de Kawasaki completa ou incompleta com indicação de tratamento; resistência (2ª dose).",
            dose: "2 g/kg EV em dose única, em 10 a 12 h (AHA 2017).",
            atencao: "Até o 10º dia de febre (ideal até o 7º). Adiar vacinas de vírus vivo por 11 meses. Seguir a velocidade da bula do produto disponível."
        }
    },
    "aas_kawasaki_aguda": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar (Vias Orais)",
        kw: "aas acido acetilsalicilico aspirina kawasaki fase aguda dose anti inflamatoria moderada alta",
        nome: "AAS: Kawasaki fase aguda (anti-inflamatória)", apres: "Dose em mg (diluir o comprimido conforme o serviço)",
        info: "<strong>Conduta (AHA 2017):</strong> moderada 30 a 50 mg/kg/dia ou alta 80 a 100 mg/kg/dia, dividida de 6/6h, até 48 a 72 h sem febre.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* AHA 2017: 30-50 mg/kg/dia (moderada) ou 80-100 mg/kg/dia (alta) em 4 tomadas. Mostra só a dose em mg por tomada (arredondada de 5 em 5) */
            let r5 = x => Math.round(x / 5) * 5;
            let m1 = Math.min(r5(p * 30 / 4), 1000), m2 = Math.min(r5(p * 50 / 4), 1000), a1 = Math.min(r5(p * 80 / 4), 1000), a2 = Math.min(r5(p * 100 / 4), 1000); /* teto 1 g por tomada = 4 g/dia, a dose máxima diária da bula do AAS (8 comprimidos de 500 mg) */
            return { v: `${m1}-${m2} mg 6/6h`, r: `${recHead}1) ÁCIDO ACETILSALICÍLICO (AAS)\nOPÇÃO DOSE MODERADA (30 A 50 MG/KG/DIA): DAR ${m1} A ${m2} MG, VIA ORAL, DE 6/6 HORAS.\nOPÇÃO DOSE ALTA (80 A 100 MG/KG/DIA): DAR ${a1} A ${a2} MG, VIA ORAL, DE 6/6 HORAS.\nMANTER ATÉ 48 A 72 HORAS SEM FEBRE; DEPOIS, PASSAR PARA A DOSE BAIXA (ANTIAGREGANTE).` };
        },
        detalhes: {
            indicacao: "Doença de Kawasaki, fase aguda, junto com a imunoglobulina.",
            dose: "Moderada 30 a 50 mg/kg/dia ou alta 80 a 100 mg/kg/dia, de 6/6h, até 48 a 72 h sem febre (AHA 2017).",
            atencao: "Não usar ibuprofeno junto. Influenza ou varicela em uso de AAS: risco de síndrome de Reye, falar com o especialista."
        }
    },
    "aas_kawasaki_baixa": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "aas acido acetilsalicilico aspirina kawasaki dose baixa antiagregante alta 4 a 6 semanas",
        nome: "AAS: Kawasaki dose baixa (antiagregante)", apres: "Dose em mg (diluir o comprimido conforme o serviço)",
        info: "<strong>Conduta (AHA 2017):</strong> 3 a 5 mg/kg/dia, 1 vez ao dia, até o eco de 4 a 6 semanas normal (mais tempo se aneurisma).", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* AHA 2017: 3-5 mg/kg/dia, 1x/dia. Só a dose em mg (arredondada de 5 em 5, mínimo 5 mg) */
            let r5 = x => Math.max(5, Math.round(x / 5) * 5);
            let b1 = r5(p * 3), b2 = r5(p * 5);
            return { v: `${b1}-${b2} mg 1x/dia`, r: `${recHead}1) ÁCIDO ACETILSALICÍLICO (AAS)\nDAR ${b1} A ${b2} MG (3 A 5 MG/KG), VIA ORAL, 1 VEZ AO DIA, ATÉ A REAVALIAÇÃO COM O CARDIOLOGISTA (ECOCARDIOGRAMA DE 4 A 6 SEMANAS).\nNÃO DAR IBUPROFENO JUNTO. SE PEGAR GRIPE OU CATAPORA, PROCURAR O MÉDICO.` };
        },
        detalhes: {
            indicacao: "Doença de Kawasaki após 48 a 72 h sem febre, até o eco de 4 a 6 semanas; por mais tempo se aneurisma.",
            dose: "3 a 5 mg/kg/dia VO, 1 vez ao dia (AHA 2017).",
            atencao: "Vacina da influenza inativada enquanto usar AAS. Evitar ibuprofeno."
        }
    },
    "cipro_dexa_colirio": {
        cat: "cat-especialidades", sub: "🏠 Tópicos Oftalmológicos",
        kw: "ciprofloxacino dexametasona colirio cilodex biamotil conjuntivite olho oftalmico", nome: "Ciprofloxacino + Dexametasona Colírio", apres: "3,5 mg + 1 mg / mL",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 1 a 2 gotas de 2/2h nos 2 primeiros dias e de 4/4h nos 5 dias seguintes.", badgeSt: "static-blue", badge: "1-2 gotas", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true,
        calc: () => ({ v: "1-2 gotas", r: `USO OFTALMOLÓGICO\n\n1) CIPROFLOXACINO 3,5 MG/ML + DEXAMETASONA 1 MG/ML COLÍRIO ---------- 1 FR\nPINGAR 1 A 2 GOTAS NO(S) OLHO(S) AFETADO(S) DE 2/2 HORAS NOS 2 PRIMEIROS DIAS E DE 4/4 HORAS NOS 5 DIAS SEGUINTES.` }),
        detalhes: {
            indicacao: "Infecção ocular bacteriana com componente inflamatório.",
            dose: "1 a 2 gotas de 2/2h nos 2 primeiros dias; de 4/4h nos 5 dias seguintes.",
            atencao: "Também usado em nebulização no hospital: 10 gotas + 1 mL de SF 0,9% de 12/12h (manual HIAS)."
        },
        ficha: {
            apresentacoes: "Colírio 3,5 mg de ciprofloxacino + 1 mg de dexametasona por mL (1 mL = 30 gotas).",
            dose: "Uso ocular: 1 a 2 gotas de 2/2h nos primeiros 2 dias; de 4/4h nos 5 dias seguintes. Nebulização: 10 gotas + 1 mL de SF 0,9% de 12/12h.",
            via: "Oftálmica (ou nebulização).",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "nifedipina_urg": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "nifedipina adalat emergencia urgencia hipertensiva pressao alta", nome: "Nifedipina (Urgência Hipertensiva)", apres: "Comprimido 10 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 0,25 mg/kg/dose VO; repetir a cada 4 a 6 h (máx. 10 mg/dose).", badge: "Máx: 10 mg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); let mg = Math.min(p * 0.25, 10); return { v: `${m(mg)} mg`, r: `VIA ORAL (URGÊNCIA HIPERTENSIVA)\n\n Dar ${m(mg)} mg de nifedipina (comprimido 10 mg) VO agora (0,25 mg/kg/dose). Pode repetir a cada 4 a 6 horas.` }; },
        detalhes: {
            indicacao: "Emergência/urgência hipertensiva.",
            dose: "0,25 mg/kg/dose; repetir a cada 4 a 6 h.",
            atencao: "Máximo 10 mg/dose. Taquicardia, cefaleia e vertigem."
        },
        ficha: {
            apresentacoes: "Comprimidos 10 mg; 20 mg (liberação prolongada); 30 mg (liberação programada).",
            dose: "Emergência hipertensiva: 0,25 mg/kg/dose, repetir a cada 4 a 6 h (máx. 10 mg/dose). Tratamento crônico: 0,2 a 3 mg/kg/dia VO de 12/12h ou 24/24h, titular até 120 mg/dia.",
            doseMaxima: "10 mg/dose (emergência); 120 mg/dia (crônico).",
            via: "Oral.",
            efeitosAdversos: "Taquicardia, cefaleia, vertigem.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "hidralazina_ev": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "hidralazina apresolina emergencia hipertensiva endovenoso intramuscular", nome: "Hidralazina EV/IM (Emergência Hipertensiva)", apres: "Ampola 20 mg / mL",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> IV/IM (casos graves): 0,1 a 0,2 mg/kg/dose inicial a cada 4 a 6 h, até 0,4 a 0,6 mg/kg/dose (máx. 20 mg/dose).", badge: "Máx: 20 mg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); let a = Math.min(p * 0.1, 20), b = Math.min(p * 0.2, 20); return { v: `${f2(a / 20) === f2(b / 20) ? f2(a / 20) : `${f2(a / 20)}-${f2(b / 20)}`} mL`, r: `VIA ENDOVENOSA OU INTRAMUSCULAR (EMERGÊNCIA HIPERTENSIVA)\n\n Aspirar ${f2(a / 20) === f2(b / 20) ? f2(a / 20) : `${f2(a / 20)} a ${f2(b / 20)}`} mL (${m(a) === m(b) ? m(a) : `${m(a)} a ${m(b)}`} mg; 0,1 a 0,2 mg/kg) de hidralazina (20 mg/mL) e fazer EV ou IM. Pode repetir a cada 4 a 6 horas, aumentando até 0,4 a 0,6 mg/kg/dose (máx. 20 mg/dose).` }; },
        detalhes: {
            indicacao: "Emergência hipertensiva grave.",
            dose: "0,1 a 0,2 mg/kg/dose inicial a cada 4 a 6 h, até 0,4 a 0,6 mg/kg/dose.",
            atencao: "Máximo 20 mg/dose."
        },
        ficha: {
            apresentacoes: "Ampola 20 mg/mL (1 mL); comprimidos 25 e 50 mg.",
            dose: "IV/IM (casos graves): 0,1 a 0,2 mg/kg/dose inicial a cada 4 a 6 h, até 0,4 a 0,6 mg/kg/dose. VO (leves a moderados): 0,2 mg/kg/dose a cada 6 a 8 h (máx. 7,5 mg/kg/dia). Crônico: 0,18 a 0,2 mg/kg/dose de 6/6h a 8/8h (máx. 200 mg/dia ou 7,5 mg/kg/dia).",
            doseMaxima: "20 mg/dose (IV/IM).",
            via: "Endovenosa ou intramuscular.",
            efeitosAdversos: "Taquicardia, cefaleia, síndrome lúpus-like (rara em pediatria).",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "hidralazina_vo": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "hidralazina apresolina hipertensao arterial cronica comprimido", nome: "Hidralazina VO", apres: "Comprimidos 25 e 50 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> VO: 0,2 mg/kg/dose a cada 6 a 8 h (máx. 7,5 mg/kg/dia ou 200 mg/dia). Usada em casos refratários.", badge: "Máx: 200 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); let mg = Math.min(p * 0.2, 200 / 3); return { v: `${m(mg)} mg 8/8h`, r: `${recHead}1) HIDRALAZINA 25 MG COMPRIMIDO ---------- 1 CX\nDAR ${m(mg)} MG, VIA ORAL, DE 8/8 HORAS (0,2 MG/KG/DOSE).` }; },
        detalhes: {
            indicacao: "Hipertensão arterial (casos leves a moderados, refratários ou com contraindicação a outros fármacos).",
            dose: "0,2 mg/kg/dose de 6/6h a 8/8h.",
            atencao: "Máximo 7,5 mg/kg/dia ou 200 mg/dia. Dose pequena: pode precisar de manipulação."
        },
        ficha: {
            apresentacoes: "Comprimidos 25 e 50 mg; ampola 20 mg/mL.",
            dose: "0,18 a 0,2 mg/kg/dose de 6/6h a 8/8h.",
            doseMaxima: "7,5 mg/kg/dia ou 200 mg/dia.",
            via: "Oral.",
            efeitosAdversos: "Taquicardia, cefaleia, síndrome lúpus-like (rara em pediatria).",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "nitroprussiato": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "nitroprussiato de sodio nipride emergencia hipertensiva infusao continua", nome: "Nitroprussiato de Sódio (Infusão Contínua)", apres: "Ampola 25 mg / mL (2 mL)",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> EV: 0,3 a 0,5 mcg/kg/min (máx. 8 a 10 mcg/kg/min; em geral 1 a 2 mcg/kg/min bastam). Diluição padrão: 2 mL + 248 mL de SG 5%.", badge: "Máx: 8-10 mcg/kg/min", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); let mlh = d => p * d * 60 / 200; return { v: `${f1(mlh(0.3))} mL/h`, r: `VIA ENDOVENOSA (INFUSÃO CONTÍNUA - EMERGÊNCIA HIPERTENSIVA)\n\n Solução: 2 mL de nitroprussiato (50 mg) + 248 mL de SG 5% = 250 mL (200 mcg/mL). Proteger da luz.\n Iniciar 0,3 mcg/kg/min = ${f1(mlh(0.3))} mL/h (0,5 mcg/kg/min = ${f1(mlh(0.5))} mL/h).\n Em geral 1 a 2 mcg/kg/min bastam (${f1(mlh(1)) === f1(mlh(2)) ? f1(mlh(1)) : `${f1(mlh(1))} a ${f1(mlh(2))}`} mL/h). Máximo 8 a 10 mcg/kg/min (${f1(mlh(8)) === f1(mlh(10)) ? f1(mlh(8)) : `${f1(mlh(8))} a ${f1(mlh(10))}`} mL/h).` }; },
        detalhes: {
            indicacao: "Emergência hipertensiva.",
            dose: "0,3 a 0,5 mcg/kg/min, titular (em geral 1 a 2 mcg/kg/min).",
            atencao: "Máximo 8 a 10 mcg/kg/min. mL/h = peso × dose × 0,3 com a solução de 200 mcg/mL."
        },
        ficha: {
            apresentacoes: "Ampola 25 mg/mL (2 mL).",
            dose: "EV contínua: 0,3 a 0,5 mcg/kg/min; em geral 1 a 2 mcg/kg/min é suficiente.",
            doseMaxima: "8 a 10 mcg/kg/min.",
            via: "Endovenosa contínua.",
            diluicao: "2 mL + 248 mL de SG 5% (200 mcg/mL).",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "esmolol": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "esmolol brevibloc betabloqueador emergencia hipertensiva taquicardia supraventricular infusao", nome: "Esmolol EV", apres: "Ampola 10 mg/mL e 250 mg/mL",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> Bolus 100 a 500 mcg/kg em 1 min; depois 50 a 100 mcg/kg/min, até 300 mcg/kg/min, por até 48 h. TSV: bolus igual, depois 50 a 200 mcg/kg/min.", badge: "Máx: 300 mcg/kg/min", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); let mlh = d => p * d * 60 / 10000; return { v: `bolus ${f2(p * 0.01) === f2(p * 0.05) ? f2(p * 0.01) : `${f2(p * 0.01)}-${f2(p * 0.05)}`} mL`, r: `VIA ENDOVENOSA (ESMOLOL - AMPOLA 10 MG/ML)\n\nBOLUS: ${f2(p * 0.01) === f2(p * 0.05) ? f2(p * 0.01) : `${f2(p * 0.01)} a ${f2(p * 0.05)}`} mL (100 a 500 mcg/kg) EV em 1 minuto.\n\nINFUSÃO CONTÍNUA (ampola 10 mg/mL, sem diluir):\n 50 mcg/kg/min = ${f1(mlh(50))} mL/h; 100 mcg/kg/min = ${f1(mlh(100))} mL/h.\n Máximo 300 mcg/kg/min = ${f1(mlh(300))} mL/h, por até 48 horas.` }; },
        detalhes: {
            indicacao: "Emergência hipertensiva; taquicardia supraventricular.",
            dose: "Bolus 100 a 500 mcg/kg em 1 min; infusão 50 a 100 mcg/kg/min (TSV: 50 a 200).",
            atencao: "Máximo 300 mcg/kg/min, por até 48 h. Cuidado: bradicardia grave. Usar a ampola de 10 mg/mL (a de 250 mg/mL precisa de diluição)."
        },
        ficha: {
            apresentacoes: "Ampolas 10 mg/mL e 250 mg/mL.",
            dose: "Bolus de 100 a 500 mcg/kg em 1 minuto, seguido de infusão contínua de 50 a 100 mcg/kg/min, até 300 mcg/kg/min, por até 48 h. Taquicardia supraventricular: bolus de 100 a 500 mcg/kg em 1 min, seguido de 50 a 200 mcg/kg/min.",
            doseMaxima: "300 mcg/kg/min.",
            via: "Endovenosa.",
            efeitosAdversos: "Bradicardia grave.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "anlodipina": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "anlodipino anlodipina norvasc hipertensao arterial cronica bloqueador canal calcio", nome: "Anlodipina", apres: "Comprimidos 5 e 10 mg; solução 1 mg/mL",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> < 6 anos: 0,1 a 0,6 mg/kg/dia (máx. 5 mg/dia). ≥ 6 anos: 2,5 a 10 mg/dia (máx. 10 mg/dia). De 12/12h ou 24/24h.", badge: "Máx: 5 ou 10 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); if (i === "") return { v: "—", r: "Insira a idade: a dose da anlodipina muda antes e depois de 6 anos." }; let id = parseFloat(String(i).replace(",", ".")); if (id < 6) { let mg = Math.min(p * 0.1, 5); return { v: `${f1(mg)} mL 1x/dia`, r: `${recHead}1) ANLODIPINA SOLUÇÃO ORAL 1 MG/ML ---------- 1 FR\nINICIAR COM ${f1(mg)} ML (${m(mg)} MG), VIA ORAL, 1 VEZ AO DIA (0,1 MG/KG/DIA). AJUSTAR CONFORME A PRESSÃO ATÉ 0,6 MG/KG/DIA (MÁX. 5 MG/DIA).` }; } return { v: "2,5 mg 1x/dia", r: `${recHead}1) ANLODIPINA 5 MG COMPRIMIDO ---------- 1 CX\nINICIAR COM 1/2 COMPRIMIDO (2,5 MG), VIA ORAL, 1 VEZ AO DIA. AJUSTAR CONFORME A PRESSÃO ATÉ 10 MG/DIA.` }; },
        detalhes: {
            indicacao: "Hipertensão arterial (tratamento crônico); efetiva na doença renal crônica.",
            dose: "< 6 anos: 0,1 a 0,6 mg/kg/dia; ≥ 6 anos: 2,5 a 10 mg/dia; 12/12h ou 24/24h.",
            atencao: "Máximo 5 mg/dia abaixo de 6 anos e 10 mg/dia a partir de 6 anos."
        },
        ficha: {
            apresentacoes: "Comprimidos 5 e 10 mg; solução 1 mg/mL.",
            dose: "< 6 anos: 0,1 a 0,6 mg/kg/dia de 12/12h ou 24/24h. ≥ 6 anos: 2,5 a 10 mg/dia de 12/12h ou 24/24h.",
            doseMaxima: "5 mg/dia (< 6 anos); 10 mg/dia (≥ 6 anos).",
            via: "Oral.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "atenolol": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "atenolol atenol betabloqueador hipertensao arterial cronica", nome: "Atenolol", apres: "Comprimidos 25, 50 e 100 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 0,5 a 1 mg/kg/dia de 12/12h ou 24/24h (máx. 100 mg/dia).", badge: "Máx: 100 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); let r = x => Math.max(6.25, Math.round(x / 6.25) * 6.25); let a = Math.min(r(p * 0.5), 100), b = Math.min(r(p * 1), 100); return { v: `${m(a) === m(b) ? m(a) : `${m(a)}-${m(b)}`} mg/dia`, r: `${recHead}1) ATENOLOL 25 MG COMPRIMIDO ---------- 1 CX\nDAR ${m(a)} A ${m(b)} MG, VIA ORAL, 1 VEZ AO DIA (0,5 A 1 MG/KG/DIA).` }; },
        detalhes: {
            indicacao: "Hipertensão arterial (tratamento crônico).",
            dose: "0,5 a 1 mg/kg/dia de 12/12h ou 24/24h (o card arredonda em 1/4 de comprimido de 25 mg).",
            atencao: "Máximo 100 mg/dia. Cuidado: bradicardia e broncoespasmo."
        },
        ficha: {
            apresentacoes: "Comprimidos 25, 50 e 100 mg.",
            dose: "0,5 a 1 mg/kg/dia de 12/12h ou 24/24h.",
            doseMaxima: "100 mg/dia.",
            via: "Oral.",
            efeitosAdversos: "Bradicardia, broncoespasmo.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "carvedilol": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "carvedilol cardiomiopatia insuficiencia cardiaca betabloqueador hipertensao", nome: "Carvedilol", apres: "Comprimidos 3,125, 6,25, 12,5 e 25 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 0,05 a 0,1 mg/kg 2x/dia, titulando até 0,4 mg/kg 2x/dia (máx. 25 mg/dose). Dobrar a dose a cada 2 semanas.", badge: "Máx: 25 mg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); let a = Math.min(p * 0.05, 25), b = Math.min(p * 0.1, 25); return { v: `${m(a) === m(b) ? m(a) : `${m(a)}-${m(b)}`} mg 12/12h`, r: `${recHead}1) CARVEDILOL 3,125 MG COMPRIMIDO ---------- 1 CX\nINICIAR COM ${m(a)} A ${m(b)} MG, VIA ORAL, DE 12/12 HORAS (0,05 A 0,1 MG/KG/DOSE). DOBRAR A DOSE A CADA 2 SEMANAS, CONFORME ORIENTAÇÃO, ATÉ 0,4 MG/KG/DOSE.` }; },
        detalhes: {
            indicacao: "Hipertensão arterial; cardiomiopatia dilatada.",
            dose: "Início 0,05 a 0,1 mg/kg 2x/dia; titular até 0,4 mg/kg 2x/dia (cardiomiopatia dilatada: até 0,8 mg/kg/dia).",
            atencao: "Máximo 25 mg/dose (> 62,5 kg). Hipotensão e bradicardia. Dose pequena: pode precisar de manipulação."
        },
        ficha: {
            apresentacoes: "Comprimidos 3,125, 6,25, 12,5 e 25 mg.",
            dose: "0,05 a 0,1 mg/kg 2 vezes ao dia, titulando até 0,4 mg/kg 2 vezes ao dia. Cardiomiopatia dilatada: até 0,8 mg/kg/dia. Dobrar a dose a cada 2 semanas.",
            doseMaxima: "25 mg/dose.",
            via: "Oral.",
            intervalo: "12/12 horas.",
            efeitosAdversos: "Hipotensão, bradicardia.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "propranolol": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "propranolol inderal betabloqueador hipertensao arterial", nome: "Propranolol", apres: "Comprimidos 10 e 40 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> Dose inicial 1 a 2 mg/kg/dia, em 2 a 4 tomadas (máx. 240 mg/dia). Betabloqueador de 2ª linha.", badge: "Máx: 240 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); let r = x => Math.max(2.5, Math.round(x / 2.5) * 2.5); let a = Math.min(r(p * 1 / 2), 120), b = Math.min(r(p * 2 / 2), 120); return { v: `${m(a) === m(b) ? m(a) : `${m(a)}-${m(b)}`} mg 12/12h`, r: `${recHead}1) PROPRANOLOL 10 MG COMPRIMIDO ---------- 1 CX\nDAR ${m(a)} A ${m(b)} MG, VIA ORAL, DE 12/12 HORAS (1 A 2 MG/KG/DIA).` }; },
        detalhes: {
            indicacao: "Hipertensão arterial (2ª linha).",
            dose: "1 a 2 mg/kg/dia em 2 a 4 tomadas (o card faz 12/12h, arredondado em 1/4 de comprimido de 10 mg).",
            atencao: "Máximo 240 mg/dia. Cuidado: asma, ICC, hiperglicemia."
        },
        ficha: {
            apresentacoes: "Comprimidos 10 e 40 mg.",
            dose: "Inicial: 1 a 2 mg/kg/dia, 2 a 4 vezes ao dia.",
            doseMaxima: "240 mg/dia.",
            via: "Oral.",
            alertasPediatricos: "Cuidado na asma, ICC e hiperglicemia.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "captopril": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "captopril capoten ieca hipertensao arterial insuficiencia cardiaca", nome: "Captopril", apres: "Comprimidos 12,5, 25 e 50 mg; solução 1 mg/mL",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> Hipertensão: lactentes 0,05 até 0,5 mg/kg/dose de 8/8h (máx. 6 mg/kg/dia); crianças 0,5 mg/kg/dose de 8/8h até 6 mg/kg/dia. ICC: 0,05 a 0,1 mg/kg/dose de 8/8h.", badge: "Máx: 6 mg/kg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); if (i === "") return { v: "—", r: "Insira a idade: a dose do captopril muda no lactente." }; let id = parseFloat(String(i).replace(",", ".")); let k = id < 1 ? 0.05 : 0.5, mg = p * k; return { v: `${f1(mg)} mL 8/8h`, r: `${recHead}1) CAPTOPRIL SOLUÇÃO ORAL 1 MG/ML ---------- 1 FR\nINICIAR COM ${f1(mg)} ML (${m(mg)} MG; ${id < 1 ? "0,05" : "0,5"} MG/KG/DOSE), VIA ORAL, DE 8/8 HORAS (HIPERTENSÃO). AJUSTAR CONFORME A PRESSÃO ATÉ NO MÁXIMO 6 MG/KG/DIA.` }; },
        detalhes: {
            indicacao: "Hipertensão arterial; insuficiência cardíaca.",
            dose: "Hipertensão: lactentes 0,05 até 0,5 mg/kg/dose; crianças 0,5 mg/kg/dose, de 8/8h (máx. 6 mg/kg/dia). ICC: 0,05 a 0,1 mg/kg/dose de 8/8h.",
            atencao: "Hipercalemia, plaquetopenia, neutropenia, tosse; cautela na estenose de artéria renal; monitorar a TFG."
        },
        ficha: {
            apresentacoes: "Comprimidos 12,5, 25 e 50 mg; solução 1 mg/mL.",
            dose: "Hipertensão: lactentes 0,05 até 0,5 mg/kg/dose de 8/8h; crianças 0,5 mg/kg/dose até 6 mg/kg/dia de 8/8h. Insuficiência cardíaca: 0,05 a 0,1 mg/kg/dose de 8/8h, com progressão a cada 24 h, até 50 a 100 mg/dose ou 450 mg/dia.",
            doseMaxima: "6 mg/kg/dia (hipertensão); 450 mg/dia (ICC).",
            via: "Oral.",
            intervalo: "8/8 horas.",
            efeitosAdversos: "Hipercalemia, plaquetopenia, neutropenia, tosse.",
            alertasPediatricos: "Cautela na estenose de artéria renal; monitorar a TFG.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "enalapril": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "enalapril renitec ieca hipertensao arterial insuficiencia cardiaca", nome: "Enalapril", apres: "Comprimidos 5, 10 e 20 mg; solução 1 mg/mL",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 0,08 mg/kg/dose 1x/dia, titulando até 0,58 mg/kg ou 40 mg/dia. Não recomendado em neonatos, prematuros < 44 semanas de IG corrigida ou TFG < 30.", badge: "Máx: 40 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); if (i !== "" && parseFloat(String(i).replace(",", ".")) < 1 / 12) return { v: "Neonato", r: "ATENÇÃO: enalapril não recomendado para neonatos, prematuros < 44 semanas de IG corrigida ou TFG < 30 (Manual HIAS)." }; let mg = Math.min(p * 0.08, 40); return { v: `${f1(mg)} mL 1x/dia`, r: `${recHead}1) ENALAPRIL SOLUÇÃO ORAL 1 MG/ML ---------- 1 FR\nINICIAR COM ${f1(mg)} ML (${m(mg)} MG; 0,08 MG/KG), VIA ORAL, 1 VEZ AO DIA. AJUSTAR SEMANALMENTE CONFORME A PRESSÃO ATÉ 0,58 MG/KG (MÁX. 40 MG/DIA).` }; },
        detalhes: {
            indicacao: "Hipertensão arterial; insuficiência cardíaca.",
            dose: "0,08 mg/kg/dose 1x/dia, titulando até 0,58 mg/kg (máx. 40 mg/dia). IC: iniciar 2,5 mg 2x/dia, até 20 mg 2x/dia.",
            atencao: "Hipercalemia, plaquetopenia, leucopenia, queda da TFG. Não usar em neonatos, prematuros < 44 semanas de IG corrigida ou TFG < 30."
        },
        ficha: {
            apresentacoes: "Comprimidos 5, 10 e 20 mg; solução oral 1 mg/mL.",
            dose: "0,08 mg/kg/dose de 24/24h, titulando até 0,58 mg/kg; ajuste semanal pela PA. Insuficiência cardíaca: iniciar 2,5 mg 2 vezes ao dia, até 20 mg 2 vezes ao dia.",
            doseMaxima: "40 mg/dia.",
            via: "Oral.",
            efeitosAdversos: "Hipercalemia, plaquetopenia, leucopenia, diminuição da TFG.",
            contraindicacoes: "Não recomendado para neonatos, RNPT < 44 semanas de IG corrigida ou TFG < 30.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "losartana": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "losartana cozaar bra hipertensao arterial", nome: "Losartana", apres: "Comprimidos 12,5, 25, 50 e 100 mg; solução 2,5 mg/mL",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> ≥ 6 anos: 0,7 mg/kg/dia, 1x/dia (máx. 50 mg/dia).", badge: "Máx: 50 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); if (i === "") return { v: "—", r: "Insira a idade: a losartana do manual é a partir de 6 anos." }; if (parseFloat(String(i).replace(",", ".")) < 6) return { v: "< 6 anos", r: "ATENÇÃO: losartana a partir de 6 anos (Manual HIAS)." }; let mg = Math.min(p * 0.7, 50); return { v: `${f1(mg / 2.5)} mL 1x/dia`, r: `${recHead}1) LOSARTANA SOLUÇÃO ORAL 2,5 MG/ML ---------- 1 FR\nDAR ${f1(mg / 2.5)} ML (${m(mg)} MG; 0,7 MG/KG/DIA), VIA ORAL, 1 VEZ AO DIA.` }; },
        detalhes: {
            indicacao: "Hipertensão arterial.",
            dose: "≥ 6 anos: 0,7 mg/kg/dia 1x/dia.",
            atencao: "Máximo 50 mg/dia. A partir de 6 anos."
        },
        ficha: {
            apresentacoes: "Comprimidos 12,5, 25, 50 e 100 mg; solução 2,5 mg/mL.",
            dose: "≥ 6 anos: 0,7 mg/kg/dia, 1 vez ao dia.",
            doseMaxima: "50 mg/dia.",
            via: "Oral.",
            alertasPediatricos: "A partir de 6 anos.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "clonidina_vo": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "clonidina atensina alfa agonista hipertensao aguda", nome: "Clonidina VO (Hipertensão Aguda)", apres: "Comprimidos 0,1, 0,15 e 0,2 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 2 a 5 mcg/kg/dose, pode repetir a cada 6 a 8 h (máx. 10 mcg/kg/dose; dose total máx. 0,8 mg). Pouco recomendada para uso crônico.", badge: "Máx: 10 mcg/kg/dose", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); let a = Math.min(p * 2, 800), b = Math.min(p * 5, 800); return { v: `${Math.round(a) === Math.round(b) ? Math.round(a) : `${Math.round(a)}-${Math.round(b)}`} mcg`, r: `VIA ORAL (HIPERTENSÃO AGUDA)\n\n Dar ${Math.round(a) === Math.round(b) ? Math.round(a) : `${Math.round(a)} a ${Math.round(b)}`} mcg de clonidina (2 a 5 mcg/kg/dose) VO. Pode repetir a cada 6 a 8 horas (máx. 10 mcg/kg/dose; dose total máx. 0,8 mg).` }; },
        detalhes: {
            indicacao: "Hipertensão aguda sem sintomas ameaçadores à vida.",
            dose: "2 a 5 mcg/kg/dose; pode repetir a cada 6 a 8 h.",
            atencao: "Máximo 10 mcg/kg/dose; dose total máxima 0,8 mg. Pouco recomendada para uso crônico em crianças."
        },
        ficha: {
            apresentacoes: "Comprimidos 0,1, 0,15 e 0,2 mg.",
            dose: "2 a 5 mcg/kg/dose, podendo ser repetido a cada 6 a 8 horas.",
            doseMaxima: "10 mcg/kg/dose; dose total 0,8 mg.",
            via: "Oral.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "hidroclorotiazida": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "hidroclorotiazida clorana tiazidico diuretico hipertensao", nome: "Hidroclorotiazida", apres: "Comprimidos 25 e 50 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 1 a 2 mg/kg/dia de 12/12h ou 24/24h (máx. 100 mg/dia). A partir de 6 meses, pode ser 1x/dia, até 37,5 mg/dia.", badge: "Máx: 100 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); let r = x => Math.max(6.25, Math.round(x / 6.25) * 6.25); let a = Math.min(r(p * 1), 37.5), b = Math.min(r(p * 2), 37.5); return { v: `${m(a) === m(b) ? m(a) : `${m(a)}-${m(b)}`} mg 1x/dia`, r: `${recHead}1) HIDROCLOROTIAZIDA 25 MG COMPRIMIDO ---------- 1 CX\nDAR ${m(a)} A ${m(b)} MG, VIA ORAL, 1 VEZ AO DIA (1 A 2 MG/KG/DIA).` }; },
        detalhes: {
            indicacao: "Hipertensão arterial (diurético tiazídico).",
            dose: "1 a 2 mg/kg/dia de 12/12h ou 24/24h (o card faz 1x/dia, arredondado em 1/4 de comprimido de 25 mg).",
            atencao: "Máximo 100 mg/dia; em 1x/dia, até 37,5 mg/dia. Hipocalemia, hipomagnesemia, hiponatremia, hiperglicemia, hiperuricemia."
        },
        ficha: {
            apresentacoes: "Comprimidos 25 e 50 mg; solução HIAS 5 mg/mL.",
            dose: "1 a 2 mg/kg/dia de 12/12h ou 24/24h. A partir de 6 meses pode ser 1 vez ao dia, até 37,5 mg/dia.",
            doseMaxima: "100 mg/dia.",
            via: "Oral.",
            efeitosAdversos: "Hipocalemia, hipomagnesemia, hiponatremia, hiperglicemia, hiperuricemia.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "clortalidona": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "clortalidona higroton tiazidico diuretico hipertensao", nome: "Clortalidona", apres: "Comprimidos 25 e 50 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 0,3 a 2 mg/kg/dia de 24/24h (máx. 50 mg/dia).", badge: "Máx: 50 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); let r = x => Math.max(6.25, Math.round(x / 6.25) * 6.25); let a = Math.min(r(p * 0.3), 50), b = Math.min(r(p * 2), 50); return { v: `${m(a) === m(b) ? m(a) : `${m(a)}-${m(b)}`} mg 1x/dia`, r: `${recHead}1) CLORTALIDONA 25 MG COMPRIMIDO ---------- 1 CX\nDAR ${m(a)} A ${m(b)} MG, VIA ORAL, 1 VEZ AO DIA (0,3 A 2 MG/KG/DIA).` }; },
        detalhes: {
            indicacao: "Hipertensão arterial (diurético tiazídico).",
            dose: "0,3 a 2 mg/kg/dia 1x/dia (o card arredonda em 1/4 de comprimido de 25 mg).",
            atencao: "Máximo 50 mg/dia."
        },
        ficha: {
            apresentacoes: "Comprimidos de 25 e 50 mg.",
            dose: "0,3 a 2 mg/kg/dia, de 24/24 horas.",
            doseMaxima: "50 mg/dia.",
            via: "Oral.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "espironolactona": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "espironolactona aldactone diuretico poupador potassio hipertensao edema", nome: "Espironolactona", apres: "Comprimidos 25, 50 e 100 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 1 a 3 mg/kg/dia de 12/12h ou 24/24h (máx. 100 mg/dia).", badge: "Máx: 100 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); let r = x => Math.max(6.25, Math.round(x / 6.25) * 6.25); let a = Math.min(r(p * 1 / 2), 50), b = Math.min(r(p * 3 / 2), 50); return { v: `${m(a) === m(b) ? m(a) : `${m(a)}-${m(b)}`} mg 12/12h`, r: `${recHead}1) ESPIRONOLACTONA 25 MG COMPRIMIDO ---------- 1 CX\nDAR ${m(a)} A ${m(b)} MG, VIA ORAL, DE 12/12 HORAS (1 A 3 MG/KG/DIA).` }; },
        detalhes: {
            indicacao: "Hipertensão arterial; edema (diurético poupador de potássio).",
            dose: "1 a 3 mg/kg/dia de 12/12h ou 24/24h (o card faz 12/12h, arredondado em 1/4 de comprimido de 25 mg).",
            atencao: "Máximo 100 mg/dia. Cuidado: hipercalemia."
        },
        ficha: {
            apresentacoes: "Comprimidos 25, 50 ou 100 mg.",
            dose: "1 a 3 mg/kg/dia, de 12/12h ou 24/24h.",
            doseMaxima: "100 mg/dia.",
            via: "Oral.",
            efeitosAdversos: "Hipercalemia.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "minoxidil": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "minoxidil loniten vasodilatador hipertensao refrataria", nome: "Minoxidil", apres: "Comprimidos 1, 2, 4, 5 e 10 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 0,2 a 1 mg/kg/dia de 6/6h a 8/8h (máx. 50 mg/dia). > 12 anos: iniciar 5 mg/dia, até 100 mg/dia.", badge: "Máx: 50 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); let id = i === "" ? null : parseFloat(String(i).replace(",", ".")); if (id !== null && id > 12) return { v: "5 mg/dia", r: `${recHead}1) MINOXIDIL 5 MG COMPRIMIDO ---------- 1 CX\nINICIAR COM 1 COMPRIMIDO (5 MG), VIA ORAL, 1 VEZ AO DIA. TITULAR CONFORME ORIENTAÇÃO.` }; let a = Math.min(p * 0.2 / 3, 50 / 3), b = Math.min(p * 1 / 3, 50 / 3); return { v: `${m(a) === m(b) ? m(a) : `${m(a)}-${m(b)}`} mg 8/8h`, r: `${recHead}1) MINOXIDIL 1 MG COMPRIMIDO ---------- 1 CX\nDAR ${m(a)} A ${m(b)} MG, VIA ORAL, DE 8/8 HORAS (0,2 A 1 MG/KG/DIA).` }; },
        detalhes: {
            indicacao: "Hipertensão arterial refratária (vasodilatador direto).",
            dose: "0,2 a 1 mg/kg/dia de 6/6h a 8/8h. > 12 anos: início 5 mg/dia, titulando até 100 mg/dia.",
            atencao: "Máximo 50 mg/dia (> 12 anos: 100 mg/dia). Retenção de sal e água; hirsutismo."
        },
        ficha: {
            apresentacoes: "Comprimidos de 1, 2, 4, 5 e 10 mg.",
            dose: "0,2 a 1,0 mg/kg/dia, de 6/6h a 8/8h. Crianças > 12 anos: iniciar 5 mg/dia, titulando até 100 mg/dia.",
            doseMaxima: "50 mg/dia.",
            via: "Oral.",
            efeitosAdversos: "Retenção de sal e água; hirsutismo.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "enoxaparina_prof": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "enoxaparina clexane heparina baixo peso trombose anticoagulacao subcutanea profilática", nome: "Enoxaparina SC: Dose Profilática", apres: "Seringas 20, 40, 60, 80 e 100 mg (100 mg/mL)",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> Profilática: < 2 meses 0,75 mg/kg/dose 12/12h; > 2 meses 0,5 mg/kg/dose 12/12h.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); if (i === "") return { v: "—", r: "Insira a idade: a dose da enoxaparina muda antes e depois de 2 meses." }; let k = parseFloat(String(i).replace(",", ".")) < 2 / 12 ? 0.75 : 0.5, mg = p * k; return { v: `${f2(mg / 100)} mL`, r: `VIA SUBCUTÂNEA (ANTICOAGULAÇÃO - DOSE PROFILÁTICA)\n\n Aplicar ${f2(mg / 100)} mL (${m(mg)} mg; ${String(k).replace(".", ",")} mg/kg/dose) de enoxaparina (100 mg/mL) SC, de 12/12 horas.\n Insuficiência renal: mesma dose de 24/24 horas. Suspender se plaquetas < 100.000.` }; },
        detalhes: {
            indicacao: "Profilaxia de trombose.",
            dose: "Profilática: < 2 meses 0,75 mg/kg/dose 12/12h; > 2 meses 0,5 mg/kg/dose 12/12h.",
            atencao: "Insuficiência renal: mesma dose de 24/24h. Suspender e considerar outra droga se plaquetas < 100.000. Controle pelo antifator Xa (alvo 0,5 a 1 U/mL)."
        },
        ficha: {
            apresentacoes: "Seringas 20 mg/0,2 mL, 40 mg/0,4 mL, 60 mg/0,6 mL, 80 mg/0,8 mL e 100 mg/1 mL (SC).",
            dose: "Profilática: < 2 meses 0,75 mg/kg/dose 12/12h ou 1,5 mg/kg 1x/dia; > 2 meses 0,5 mg/kg/dose 12/12h ou 1 mg/kg 1x/dia. Terapêutica: < 2 meses 1,5 mg/kg/dose 12/12h; > 2 meses 1 mg/kg/dose 12/12h.",
            via: "Subcutânea.",
            intervalo: "12/12 horas.",
            ajusteRenal: "Insuficiência renal: mesma dose de 24/24h.",
            alertasPediatricos: "Suspender e considerar outra droga se plaquetas < 100.000. Antifator Xa 1 dia após o início, 4 h após a dose da manhã; no alvo, repetir em 1 semana e depois mensal. Alvo: 0,5 a 1 U/mL.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "enoxaparina_terap": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "enoxaparina clexane heparina baixo peso trombose anticoagulacao subcutanea terapêutica", nome: "Enoxaparina SC: Dose Terapêutica", apres: "Seringas 20, 40, 60, 80 e 100 mg (100 mg/mL)",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> Terapêutica: < 2 meses 1,5 mg/kg/dose 12/12h; > 2 meses 1 mg/kg/dose 12/12h.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); if (i === "") return { v: "—", r: "Insira a idade: a dose da enoxaparina muda antes e depois de 2 meses." }; let k = parseFloat(String(i).replace(",", ".")) < 2 / 12 ? 1.5 : 1, mg = p * k; return { v: `${f2(mg / 100)} mL`, r: `VIA SUBCUTÂNEA (ANTICOAGULAÇÃO - DOSE TERAPÊUTICA)\n\n Aplicar ${f2(mg / 100)} mL (${m(mg)} mg; ${String(k).replace(".", ",")} mg/kg/dose) de enoxaparina (100 mg/mL) SC, de 12/12 horas.\n Insuficiência renal: mesma dose de 24/24 horas. Suspender se plaquetas < 100.000.` }; },
        detalhes: {
            indicacao: "Tratamento de trombose.",
            dose: "Terapêutica: < 2 meses 1,5 mg/kg/dose 12/12h; > 2 meses 1 mg/kg/dose 12/12h.",
            atencao: "Insuficiência renal: mesma dose de 24/24h. Suspender e considerar outra droga se plaquetas < 100.000. Controle pelo antifator Xa (alvo 0,5 a 1 U/mL)."
        },
        ficha: {
            apresentacoes: "Seringas 20 mg/0,2 mL, 40 mg/0,4 mL, 60 mg/0,6 mL, 80 mg/0,8 mL e 100 mg/1 mL (SC).",
            dose: "Profilática: < 2 meses 0,75 mg/kg/dose 12/12h ou 1,5 mg/kg 1x/dia; > 2 meses 0,5 mg/kg/dose 12/12h ou 1 mg/kg 1x/dia. Terapêutica: < 2 meses 1,5 mg/kg/dose 12/12h; > 2 meses 1 mg/kg/dose 12/12h.",
            via: "Subcutânea.",
            intervalo: "12/12 horas.",
            ajusteRenal: "Insuficiência renal: mesma dose de 24/24h.",
            alertasPediatricos: "Suspender e considerar outra droga se plaquetas < 100.000. Antifator Xa 1 dia após o início, 4 h após a dose da manhã; no alvo, repetir em 1 semana e depois mensal. Alvo: 0,5 a 1 U/mL.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "heparina_continua": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "heparina nao fracionada hnf liquemine anticoagulacao trombose infusao continua ttpa", nome: "Heparina Não Fracionada (Infusão Contínua)", apres: "FA 5.000 UI/mL",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> Ataque 75 U/kg em 10 min; manutenção inicial < 1 ano 28 U/kg/h, > 1 ano 20 U/kg/h. Solução 100 UI/mL. Alvo TTPA 60 a 85 s.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); if (i === "") return { v: "—", r: "Insira a idade: a manutenção da heparina muda antes e depois de 1 ano." }; let k = parseFloat(String(i).replace(",", ".")) < 1 ? 28 : 20; return { v: `${f1(p * k / 100)} mL/h`, r: `VIA ENDOVENOSA (HEPARINA NÃO FRACIONADA)\n\n Solução: diluir a heparina a 100 UI/mL.\n ATAQUE: ${Math.round(p * 75).toLocaleString("pt-BR")} UI (75 U/kg) = ${f1(p * 0.75)} mL EV em 10 minutos.\n MANUTENÇÃO: ${k} U/kg/h = ${f1(p * k / 100)} mL/h EV em infusão contínua.\n Colher TTPA 4 horas após o início e 4 horas após cada mudança (alvo 60 a 85 segundos). Suspender se plaquetas < 100.000.` }; },
        detalhes: {
            indicacao: "Anticoagulação (só se não houver enoxaparina).",
            dose: "Ataque 75 U/kg em 10 min; manutenção < 1 ano 28 U/kg/h; > 1 ano 20 U/kg/h.",
            atencao: "Alvo TTPA 60 a 85 s; ajuste pela tabela (ficha). Monitorar sangramento e plaquetas."
        },
        ficha: {
            apresentacoes: "FA 5.000 UI/mL; 5.000 UI/0,25 mL.",
            indicacoes: "Anticoagulação quando não houver enoxaparina disponível.",
            dose: "Dose inicial 75 U/kg em 10 min. Manutenção inicial: < 1 ano 28 U/kg/h; > 1 ano 20 U/kg/h.",
            via: "Endovenosa contínua.",
            diluicao: "100 UI/mL.",
            alertasPediatricos: "TTPA 4 h após o início e após cada mudança. Ajuste: < 50 s: 50 U/kg em bolus e aumentar 10%; 50 a 59 s: aumentar 10%; 60 a 85 s: manter; 86 a 95 s: reduzir 10%; 96 a 120 s: pausar 30 min e reduzir 10%; > 120 s: pausar 60 min e reduzir 15%. Descontinuar se plaquetas < 100.000.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "varfarina": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "varfarina marevan coumadin anticoagulante oral inr trombose", nome: "Varfarina (Marevan): Dose Inicial", apres: "Comprimidos 2,5 e 5 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> Dose inicial (D1): 0,2 mg/kg (máx. 10 mg) VO 1x/dia; D2 a D4 conforme o INR; D5 em diante: média das doses de D1 a D4. Alvo INR 2 a 3.", badge: "Máx D1: 10 mg", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); let mg = Math.min(Math.round(p * 0.2 / 1.25) * 1.25 || 1.25, 10); return { v: `${m(mg)} mg D1`, r: `${recHead}1) VARFARINA 2,5 MG COMPRIMIDO ---------- 1 CX\nDIA 1: DAR ${m(mg)} MG (0,2 MG/KG), VIA ORAL, 1 VEZ AO DIA. DIAS 2 A 4: DOSE CONFORME O INR. A PARTIR DO DIA 5: MÉDIA DAS DOSES DOS DIAS 1 A 4, AJUSTADA PELO INR (ALVO 2 A 3).` }; },
        detalhes: {
            indicacao: "Anticoagulação oral (trombose).",
            dose: "D1: 0,2 mg/kg (máx. 10 mg); D2 a D4 pelo INR; D5: média de D1 a D4. Alvo INR 2 a 3.",
            atencao: "Iniciar durante heparina/enoxaparina (em geral no 3º dia); suspender a heparina com INR > 2 e pelo menos 5 dias de heparina. O card arredonda em 1/2 comprimido de 2,5 mg."
        },
        ficha: {
            apresentacoes: "Comprimidos 2,5 mg e 5 mg.",
            dose: "Dose inicial: 0,2 mg/kg (máx. 10 mg). D2, D3 e D4 baseados no INR (repetir INR no dia seguinte até o 4º dia). D5: dose de manutenção = média das doses de D1 a D4. Ajuste pelo INR: < 1,4 aumentar 20%; 1,5 a 1,9 aumentar 10%; 2 a 3 manter; 3,1 a 3,5 reduzir 10%; > 3,5 pausar, controle diário e reiniciar com redução de 20% quando < 3,5.",
            doseMaxima: "10 mg na dose inicial.",
            via: "Oral.",
            intervalo: "1 vez ao dia.",
            alertasPediatricos: "Iniciar durante o uso de heparina ou enoxaparina, geralmente no 3º dia; suspender a heparina quando INR > 2 e pelo menos 5 dias de heparina.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "rivaroxabana": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "rivaroxabana xarelto anticoagulante oral trombose tev", nome: "Rivaroxabana (Xarelto)", apres: "Comprimidos 2,5, 5, 10, 15 e 20 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> Dose pelo peso (tabela UpToDate 2022, reproduzida no manual), após 5 a 9 dias de anticoagulação parenteral. Comprimidos não devem ser partidos.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { if (p < 2.6) return { v: "< 2,6 kg", r: "ATENÇÃO: a tabela do manual começa em 2,6 kg." }; if (p < 12) { let t = [[3, 0.8], [4, 0.9], [5, 1.4], [7, 1.6], [8, 1.8], [9, 2.4], [10, 2.8], [12, 3]]; let d = t.find(x => p < x[0])[1]; return { v: `${String(d).replace(".", ",")} mg 8/8h`, r: `ATENÇÃO: abaixo de 12 kg a dose é ${String(d).replace(".", ",")} mg 3 vezes ao dia e os comprimidos não podem ser partidos: usar a apresentação líquida. Abaixo de 2 anos, preferir enoxaparina (Manual HIAS).` }; } if (p < 30) return { v: "5 mg 12/12h", r: `${recHead}1) RIVAROXABANA 5 MG COMPRIMIDO ---------- 1 CX\nTOMAR 1 COMPRIMIDO (5 MG), VIA ORAL, DE 12/12 HORAS. NÃO PARTIR O COMPRIMIDO.` }; let mg = p < 50 ? 15 : 20; return { v: `${mg} mg 1x/dia`, r: `${recHead}1) RIVAROXABANA ${mg} MG COMPRIMIDO ---------- 1 CX\nTOMAR 1 COMPRIMIDO (${mg} MG), VIA ORAL, 1 VEZ AO DIA. NÃO PARTIR O COMPRIMIDO.` }; },
        detalhes: {
            indicacao: "Tratamento e prevenção secundária de TEV, após a fase inicial parenteral, com função renal normal.",
            dose: "Pelo peso: 12 a < 30 kg 5 mg 2x/dia; 30 a < 50 kg 15 mg 1x/dia; ≥ 50 kg 20 mg 1x/dia (abaixo de 12 kg, 0,8 a 3 mg 3x/dia).",
            atencao: "Comprimidos não podem ser partidos. Boa opção a partir de 12 anos; abaixo de 2 anos preferir enoxaparina."
        },
        ficha: {
            apresentacoes: "Comprimidos 2,5, 5, 10, 15 e 20 mg (não partir).",
            indicacoes: "Tratamento e prevenção secundária de TEV, após 5 a 9 dias de anticoagulação parenteral inicial (HBPM ou HNF), com função renal normal.",
            dose: "2,6 a < 3 kg 0,8 mg 3x/dia; 3 a < 4 kg 0,9 mg 3x/dia; 4 a < 5 kg 1,4 mg 3x/dia; 5 a < 7 kg 1,6 mg 3x/dia; 7 a < 8 kg 1,8 mg 3x/dia; 8 a < 9 kg 2,4 mg 3x/dia; 9 a < 10 kg 2,8 mg 3x/dia; 10 a < 12 kg 3 mg 3x/dia; 12 a < 30 kg 5 mg 2x/dia; 30 a < 50 kg 15 mg 1x/dia; ≥ 50 kg 20 mg 1x/dia.",
            via: "Oral.",
            alertasPediatricos: "≥ 12 anos: boa opção (não exige monitorização). < 12 anos: escolha individualizada. < 2 anos: preferir HBPM.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49 (tabela UpToDate 2022), enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "vitamina_k": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "vitamina k fitomenadiona kanakion reversao varfarina anticoagulacao sangramento", nome: "Vitamina K (Reversão da Varfarina)", apres: "Ampola 10 mg / mL",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 1 mg/kg (máx. 10 mg) IM ou EV. Plaquetas < 50.000: não fazer IM.", badge: "Máx: 10 mg", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); let mg = Math.min(p, 10); return { v: `${f2(mg / 10)} mL`, r: `VIA ENDOVENOSA OU INTRAMUSCULAR (REVERSÃO DE ANTICOAGULAÇÃO)\n\n Aplicar ${f2(mg / 10)} mL (${m(mg)} mg; 1 mg/kg) de vitamina K (10 mg/mL) IM ou EV. Se plaquetas < 50.000, fazer EV (não fazer IM).` }; },
        detalhes: {
            indicacao: "Reversão da anticoagulação por antagonista da vitamina K (varfarina).",
            dose: "1 mg/kg (máx. 10 mg) IM ou EV.",
            atencao: "Máximo 10 mg. Plaquetas < 50.000: contraindicada a via IM."
        },
        ficha: {
            apresentacoes: "Ampola 10 mg/mL.",
            indicacoes: "Reversão de anticoagulação por antagonista da vitamina K (varfarina).",
            dose: "1 mg/kg.",
            doseMaxima: "10 mg.",
            via: "Intramuscular ou endovenosa (se plaquetas < 50.000, contraindicada a IM).",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "filgrastim": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "filgrastim granulokine fator estimulador colonia neutropenia febril", nome: "Filgrastim (Granulokine)", apres: "300 mcg / mL",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 5 a 10 mcg/kg (máx. 300 mcg) SC puro, por 5 dias ou até neutrófilos > 1.000.", badge: "Máx: 300 mcg", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); let a = Math.min(p * 5, 300), b = Math.min(p * 10, 300); return { v: `${f2(a / 300) === f2(b / 300) ? f2(a / 300) : `${f2(a / 300)}-${f2(b / 300)}`} mL`, r: `VIA SUBCUTÂNEA (NEUTROPENIA)\n\n Aplicar ${f2(a / 300) === f2(b / 300) ? f2(a / 300) : `${f2(a / 300)} a ${f2(b / 300)}`} mL (${Math.round(a) === Math.round(b) ? Math.round(a) : `${Math.round(a)} a ${Math.round(b)}`} mcg; 5 a 10 mcg/kg) de filgrastim (300 mcg/mL) SC puro, 1 vez ao dia, por 5 dias ou até neutrófilos > 1.000.` }; },
        detalhes: {
            indicacao: "Neutropenia.",
            dose: "5 a 10 mcg/kg SC 1x/dia por 5 dias ou até neutrófilos > 1.000.",
            atencao: "Máximo 300 mcg. EV só se plaquetas < 20.000: diluir em SG 5% (dose < 0,5 mL em 12 mL; > 0,5 mL em 20 mL) e correr em 30 min."
        },
        ficha: {
            apresentacoes: "300 mcg/mL.",
            dose: "5 a 10 mcg/kg, por 5 dias ou até recuperação dos neutrófilos (> 1.000).",
            doseMaxima: "300 mcg.",
            via: "Subcutânea, pura (EV reservada para plaquetas < 20.000).",
            diluicao: "EV: doses < 0,5 mL em 12 mL de SG 5%; > 0,5 mL em 20 mL de SG 5%.",
            infusao: "EV em 30 minutos.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "albumina_20": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "albumina humana 20% reposicao hipoalbuminemia edema derrame soro albuminado", nome: "Albumina 20%", apres: "20 g / 100 mL",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 0,5 a 1 g/kg EV, puro, em 2 a 3 h. Soro albuminado 5%: 10 a 20 mL/kg (1 mL de albumina 20% + 3 mL de SF 0,9%), 1 a 2 mL/min.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); return { v: `${f1(p * 2.5) === f1(p * 5) ? f1(p * 2.5) : `${f1(p * 2.5)}-${f1(p * 5)}`} mL`, r: `VIA ENDOVENOSA (REPOSIÇÃO DE ALBUMINA)\n\nALBUMINA 20% (0,5 A 1 G/KG):\n Infundir ${f1(p * 2.5) === f1(p * 5) ? f1(p * 2.5) : `${f1(p * 2.5)} a ${f1(p * 5)}`} mL de albumina 20%, pura, EV em 2 a 3 horas.\n Se necessário (risco de hipervolemia): furosemida 1 mg/kg (${f2(p / 10)} mL de 10 mg/mL), metade no meio e metade no fim da infusão.\n\nOU SORO ALBUMINADO 5% (10 A 20 ML/KG):\n Preparar 1 mL de albumina 20% para cada 3 mL de SF 0,9%. Infundir ${Math.round(p * 10) === Math.round(p * 20) ? Math.round(p * 10) : `${Math.round(p * 10)} a ${Math.round(p * 20)}`} mL EV a 1 a 2 mL/min.` }; },
        detalhes: {
            indicacao: "Oligúria, instabilidade hemodinâmica, edema de genitália com risco de Fournier, derrame cavitário com repercussão, piora da função renal.",
            dose: "Albumina 20%: 0,5 a 1 g/kg EV puro em 2 a 3 h (2,5 a 5 mL/kg). Soro albuminado 5%: 10 a 20 mL/kg.",
            atencao: "Furosemida 1 mg/kg pode ser associada (metade no meio, metade no fim) para evitar hipervolemia."
        },
        ficha: {
            apresentacoes: "Albumina 20% (20 g/100 mL).",
            indicacoes: "Oligúria, instabilidade hemodinâmica, edema de genitália com risco de Fournier, derrame cavitário importante com repercussão, piora da função renal.",
            dose: "0,5 a 1 g/kg EV, puro, em 2 a 3 h. Soro albuminado 5%: 0,5 a 1 g/kg/dose (10 a 20 mL/kg/dose da solução a 5%), vazão 1 a 2 mL/min.",
            via: "Endovenosa.",
            diluicao: "Soro albuminado 5%: 1 mL de albumina 20% para cada 3 mL de SF 0,9%.",
            infusao: "2 a 3 horas (albumina 20%); 1 a 2 mL/min (soro albuminado).",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "vitamina_b12": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "vitamina b12 cianocobalamina hidroxocobalamina citoneurin deficiencia anemia megaloblastica", nome: "Vitamina B12 IM (Cianocobalamina)", apres: "500 mcg/mL ou 2.500 mcg/mL",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 50 a 100 mcg IM 1x/semana até corrigir a deficiência. Sintomáticos (UpToDate): 1.000 mcg/dia na 1ª semana, dias alternados na 2ª, 2x/semana na 3ª e 1x/semana a partir da 4ª.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true, badgeSt: "static-blue",
        calc: () => ({ v: "50-100 mcg/sem", r: `VIA INTRAMUSCULAR\n\n1) CIANOCOBALAMINA 500 MCG/ML ---------- 1 AMP\nAPLICAR 0,1 A 0,2 ML (50 A 100 MCG) VIA INTRAMUSCULAR, 1 VEZ POR SEMANA, ATÉ CORRIGIR A DEFICIÊNCIA.` }),
        detalhes: {
            indicacao: "Deficiência de vitamina B12.",
            dose: "50 a 100 mcg IM 1x/semana até corrigir a deficiência.",
            atencao: "Criança sintomática: esquema de 1.000 mcg (ver ficha). Manutenção, se a causa persistir: 1x/mês (cianocobalamina) ou a cada 2 meses (hidroxocobalamina)."
        },
        ficha: {
            apresentacoes: "Cianocobalamina 500 mcg/mL ou 2.500 mcg/mL; hidroxocobalamina 5 mg/mL.",
            dose: "50 a 100 mcg IM 1x/semana até corrigir a deficiência. Crianças sintomáticas (UpToDate): 1.000 mcg/dia na 1ª semana; 1.000 mcg em dias alternados na 2ª; 1.000 mcg 2x/semana na 3ª; 1.000 mcg 1x/semana a partir da 4ª. Bebês e crianças pequenas: 50 a 100 mcg costumam bastar. Manutenção (causa persistente): 1x/mês (cianocobalamina) ou a cada 2 meses (hidroxocobalamina).",
            via: "Intramuscular.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "vitamina_d_trat": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "vitamina d colecalciferol hipovitaminose deficiencia raquitismo addera depura", nome: "Vitamina D: Tratamento da Hipovitaminose", apres: "Gotas (UI por gota conforme a marca)",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> Global Consensus 2016: < 3 meses e 3 a 12 meses 2.000 UI/dia; 1 a 12 anos 3.000 a 6.000 UI/dia; > 12 anos 6.000 UI/dia, por 12 semanas. Depois, manutenção 400 UI/dia (< 1 ano) ou 600 UI/dia.", badge: "", recLabel: "Texto para selecionar e copiar:", ignoraPeso: true, campoExtra: { rotulo: "UI por gota", unidade: "UI", placeholder: "UI/gota", exemplo: "200" },
        calc: (p, i, extra) => { let u = parseFloat(String(extra || "").replace(",", ".")); if (!(u > 0)) return { v: "—", r: "Digite no card quantas UI tem 1 gota da marca prescrita (ex.: 200, 400, 500, 1.000)." }; if (i === "") return { v: "—", r: "Insira a idade: a dose de vitamina D é por faixa etária." }; let id = parseFloat(String(i).replace(",", ".")); let ui = id < 1 ? [2000, 2000] : id <= 12 ? [3000, 6000] : [6000, 6000]; let g = ui.map(x => Math.round(x / u)), manut = id < 1 ? 400 : 600; let txt = g[0] === g[1] ? `${g[0]} GOTAS (${ui[0].toLocaleString("pt-BR")} UI)` : `${g[0]} A ${g[1]} GOTAS (${ui[0].toLocaleString("pt-BR")} A ${ui[1].toLocaleString("pt-BR")} UI)`; return { v: g[0] === g[1] ? `${g[0]} gts/dia` : `${g[0]}-${g[1]} gts/dia`, r: `${recHead}1) VITAMINA D3 (COLECALCIFEROL) GOTAS ${u.toLocaleString("pt-BR")} UI/GOTA ---------- 1 FR\nDAR ${txt}, VIA ORAL, 1 VEZ AO DIA, POR 12 SEMANAS. DEPOIS, MANUTENÇÃO COM ${Math.round(manut / u) || 1} GOTA(S) (${manut} UI) POR DIA.` }; },
        detalhes: {
            indicacao: "Hipovitaminose D (deficiência, com ou sem sintomas; insuficiência com fator de risco).",
            dose: "Global Consensus 2016, por 12 semanas: < 1 ano 2.000 UI/dia; 1 a 12 anos 3.000 a 6.000 UI/dia; > 12 anos 6.000 UI/dia. Manutenção 400 UI/dia (< 1 ano) ou 600 UI/dia.",
            atencao: "Digite no card as UI de 1 gota da marca. Transicionar para a manutenção quando o nível passar de 20 ng/mL; dosar a cada 3 meses."
        },
        ficha: {
            apresentacoes: "Várias marcas de colecalciferol: gotas de 200, 400, 500, 600, 1.000 ou 2.000 UI; cápsulas e comprimidos de 1.000 a 50.000 UI (Quadro 6 do manual).",
            indicacoes: "Deficiência de vitamina D (sintomáticos ou não); insuficiência com fator de risco.",
            dose: "Global Consensus 2016: < 3 meses 2.000 UI/dia; 3 a 12 meses 2.000 UI/dia; 1 a 12 anos 3.000 a 6.000 UI/dia; > 12 anos 6.000 UI/dia, por 12 semanas; manutenção 400 UI/dia (< 1 ano) ou 600 UI/dia. Endocrine Society 2011: < 18 anos 2.000 UI/dia ou 50.000 UI/semana por 6 semanas; manutenção 400 a 1.000 UI/dia (< 1 ano) ou 600 a 1.000 UI/dia. AAP: < 1 mês 1.000 UI/dia; 1 a 12 meses 1.000 a 5.000 UI/dia; > 12 meses 5.000 UI/dia, por 8 a 12 semanas.",
            via: "Oral.",
            alertasPediatricos: "Transicionar para a manutenção quando o nível passar de 20 ng/mL. Dosar a cada 3 meses; se raquitismo ou alteração bioquímica, dosar também cálcio, fósforo, magnésio, fosfatase alcalina e PTH.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "alopurinol_lise": {
        cat: "cat-especialidades", sub: "🏠 Uso Ambulatorial (Vias Orais)",
        kw: "alopurinol zyloric hiperuricemia lise tumoral acido urico", nome: "Alopurinol (Lise Tumoral)", apres: "Comprimido 100 mg",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> Hiperuricemia na lise tumoral: 100 mg/m²/dose via enteral (SC pela fórmula de Mosteller; sem altura, pela de Takahira).", badge: "", recLabel: "Texto para selecionar e copiar:", campoExtra: { rotulo: "Altura", unidade: "cm", placeholder: "cm", exemplo: "110" },
        calc: (p, i, extra) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); let h = parseFloat(String(extra || "").replace(",", ".")); let sc = h > 0 ? Math.sqrt(p * h / 3600) : (p * 4 + 7) / (p + 90); let mg = sc * 100; return { v: `${Math.round(mg)} mg/dose`, r: `VIA ORAL / ENTERAL (LISE TUMORAL - HIPERURICEMIA)\n\n Dar ${Math.round(mg)} mg de alopurinol (100 mg/m²/dose; SC ${f2(sc)} m² pela fórmula de ${h > 0 ? "Mosteller" : "Takahira"}) por via oral ou enteral. Intervalo conforme o protocolo do serviço.` }; },
        detalhes: {
            indicacao: "Hiperuricemia na síndrome de lise tumoral.",
            dose: "100 mg/m²/dose via enteral.",
            atencao: "Digite a altura no card para a SC pela fórmula de Mosteller (mais precisa). O manual não traz o intervalo: seguir o protocolo do serviço. Alternativa: rasburicase."
        },
        ficha: {
            apresentacoes: "Comprimido 100 mg.",
            indicacoes: "Hiperuricemia na síndrome de lise tumoral.",
            dose: "100 mg/m²/dose via enteral. Superfície corporal: Mosteller = √(peso × altura / 3600); Takahira = (peso × 4 + 7) / (peso + 90), menos precisa.",
            via: "Oral ou enteral.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "rasburicase": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar (Vias Injetáveis)",
        kw: "rasburicase fasturtec hiperuricemia lise tumoral acido urico", nome: "Rasburicase (Lise Tumoral)", apres: "Uso hospitalar",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> Hiperuricemia na lise tumoral: 0,2 mg/kg (máx. 6 mg/dia).", badge: "Máx: 6 mg/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); let mg = Math.min(p * 0.2, 6); return { v: `${m(mg)} mg`, r: `VIA ENDOVENOSA (LISE TUMORAL - HIPERURICEMIA)\n\n Rasburicase ${m(mg)} mg (0,2 mg/kg; máx. 6 mg/dia) EV.` }; },
        detalhes: {
            indicacao: "Hiperuricemia na síndrome de lise tumoral.",
            dose: "0,2 mg/kg.",
            atencao: "Máximo 6 mg/dia. Preparo e tempo de infusão: seguir a bula (o manual não traz)."
        },
        ficha: {
            indicacoes: "Hiperuricemia na síndrome de lise tumoral.",
            dose: "0,2 mg/kg.",
            doseMaxima: "6 mg/dia.",
            via: "Endovenosa.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    },
    "sorcal": {
        cat: "cat-especialidades", sub: "🏥 Uso Hospitalar",
        kw: "sorcal poliestirenossulfonato de calcio resina troca hipercalemia potassio", nome: "Sorcal (Resina de Troca: Hipercalemia)", apres: "Envelope 30 g",
        info: "<strong>Posologia (Manual HIAS 2026):</strong> 0,5 a 1 g/kg (máx. 15 g VO ou 30 g via retal), pode repetir a cada 6 a 8 h (até de 4/4h). Diluir 30 g em 60 mL (AD se VO; SG 5% se retal).", badge: "Máx: 15 g VO / 30 g retal", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => { let f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ","), m = x => String(Math.round(x * 100) / 100).replace(".", ","); let a = Math.min(p * 0.5, 15), b = Math.min(p * 1, 15), c = Math.min(p * 0.5, 30), d = Math.min(p * 1, 30); return { v: `${m(a) === m(b) ? m(a) : `${m(a)}-${m(b)}`} g VO`, r: `VIA ORAL OU RETAL (HIPERCALEMIA)\n\n Diluir 30 g de Sorcal em 60 mL (0,5 g/mL): água destilada se VO; SG 5% se via retal.\n VIA ORAL: ${m(a) === m(b) ? m(a) : `${m(a)} a ${m(b)}`} g (${f1(a * 2) === f1(b * 2) ? f1(a * 2) : `${f1(a * 2)} a ${f1(b * 2)}`} mL; 0,5 a 1 g/kg, máx. 15 g).\n VIA RETAL: ${m(c) === m(d) ? m(c) : `${m(c)} a ${m(d)}`} g (${f1(c * 2) === f1(d * 2) ? f1(c * 2) : `${f1(c * 2)} a ${f1(d * 2)}`} mL; 0,5 a 1 g/kg, máx. 30 g).\n Pode repetir a cada 6 a 8 horas (até de 4/4 horas).` }; },
        detalhes: {
            indicacao: "Hipercalemia leve a moderada (K < 6); lise tumoral.",
            dose: "0,5 a 1 g/kg; repetir a cada 6 a 8 h (até de 4/4h). Lise tumoral: 1 g/kg/dose.",
            atencao: "Máximo 15 g VO e 30 g via retal. 1 g reduz 0,5 a 1 mEq de K."
        },
        ficha: {
            apresentacoes: "Envelope 30 g (diluir em 60 mL: AD se VO; SG 5% se via retal).",
            indicacoes: "Hipercalemia; síndrome de lise tumoral.",
            dose: "0,5 a 1 g/kg, pode repetir a cada 6 a 8 h (até de 4/4h). Lise tumoral: 1 g/kg/dose.",
            doseMaxima: "15 g via oral; 30 g via retal (UpToDate).",
            via: "Oral ou retal.",
            fonteRevisao: "Manual de condutas do Hospital Infantil Albert Sabin (HIAS), atualizado em fevereiro/2026 pela turma 49, enviado pelo Dr. Jonas em 12/2026."
        }
    }
});
