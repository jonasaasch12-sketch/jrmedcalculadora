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
        calc: () => ({ v: "3 Gotas", r: `USO OTOLÓGICO\n\n1) OTOCIRIAX GOTAS --------------------------------- 1 FR\nAPLICAR 03 GOTAS NO OUVIDO, DE 12 EM 12 HORAS, DURANTE 7 DIAS.` }),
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
        calc: () => ({ v: "1 Gota", r: `USO OFTALMOLÓGICO\n\n1) TOBRAMICINA + DEXAMETASONA COLÍRIO ------------------ 1 FR\nAPLICAR 1 GOTA EM CADA OLHO, DE 6/6 HORAS, POR 7 DIAS.` }),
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
        calc: () => ({ v: "3 Gotas", r: `USO OTOLÓGICO\n\n1) OTOSPORIN SOLUÇÃO OTOLÓGICA ------------------- 1 FR\nAPLICAR 03 GOTAS NO OUVIDO ______ DE 8/8 HORAS POR 7 DIAS.` }),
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
        calc: () => ({ v: "Uso Oftálmico", r: `USO OFTALMOLÓGICO\n\n1) TOBRACORT POMADA OFTALMOLÓGICA -------------- 1 TUBO\nAPLICAR NO OLHO ______ DE 8/8 HORAS POR 7 DIAS.` }),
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
        calc: () => ({ v: "1 Sachê", r: `USO TÓPICO\n\n1) FLOGO-ROSA ------------------------------- 10 SACHÊS\nDILUIR 01 SACHÊ EM 1 LITRO DE ÁGUA MORNA E FAZER BANHO DE ASSENTO 2 VEZES AO DIA POR 5 DIAS.` }),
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
            let m1 = r5(p * 30 / 4), m2 = r5(p * 50 / 4), a1 = r5(p * 80 / 4), a2 = r5(p * 100 / 4);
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
    }
});
