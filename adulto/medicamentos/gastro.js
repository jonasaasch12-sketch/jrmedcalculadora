// =====================================================
// ADULTO · GASTROINTESTINAIS — cat: "ad-cat-gastro" (12/2026, pedido do Dr. Jonas: "pegar todo o material de dose" do manual do PS).
// Doses e durações: Manual de Prescrição Pronto Socorro (Medroute, p. 52 e 65 a 73), enviado pelo Dr. Jonas. Ficha: bula via Consulta Remédios.
// =====================================================
const AD_GI_CR = "via Consulta Remédios, consultada em 12/2026";
const AD_GI_PS = "Manual de Prescrição Pronto Socorro (Medroute, p. 52 e 65 a 73), enviado pelo Dr. Jonas em 12/2026";
const AD_GI_UO = "USO ORAL\n\n";
const AD_GI_FONTE = (bula) => `Dose e duração: ${AD_GI_PS}. Ficha: bula ${bula}, ${AD_GI_CR}.`;

registrarMedicamentosAdulto({
    // ---------- Constipação e hemorroida ----------
    "ad_psyllium": {
        cat: "ad-cat-gastro", nome: "Psyllium (Metamucil)", apres: "Pó: sachê 5,85 g ou colher de 7 g",
        kw: "psyllium plantago ovata metamucil fibrems fibra constipacao intestino preso hemorroida",
        calc: pac => adultoAvisoIdade(pac, 6, "Psyllium") || { v: "1 env 3x/dia", r: `${AD_GI_UO}1) PSYLLIUM (METAMUCIL) --------------------- 1 CX\nDILUIR 1 ENVELOPE EM 1 COPO GRANDE DE ÁGUA (240 ML) E TOMAR LOGO, ATÉ 3 VEZES AO DIA, COM AS REFEIÇÕES. NÃO TOMAR LOGO ANTES DE DEITAR.` },
        detalhes: { indicacao: "Constipação funcional.", dose: "1 dose em 240 mL de água até 3 vezes ao dia (manual do PS e bula: começar com 1 vez ao dia).", atencao: "Beber bastante água. Não usar com obstrução, impactação fecal ou disfagia. Separar 2 horas de outros remédios; não usar com digitálicos." },
        ficha: {
            apresentacoes: "Pó: sachê 5,85 g (laranja) ou 7 g por colher (original).",
            indicacoes: "Constipação.",
            dose: "1 dose em 240 mL de água, 1 a 3 vezes ao dia, com as refeições.",
            via: "Oral.",
            contraindicacoes: "Disfagia; obstrução ou impactação intestinal; menores de 6 anos.",
            gestacao: "Só com orientação.",
            efeitosAdversos: "Gases, distensão; raros: impactação, obstrução, anafilaxia.",
            interacoes: "Digitálicos (não usar); loperamida e opioides (obstrução); separar 2 horas de outros remédios.",
            fonteRevisao: AD_GI_FONTE("Metamucil (psyllium)")
        }
    },
    "ad_lactulose": {
        cat: "ad-cat-gastro", nome: "Lactulose 667 mg/mL", apres: "Xarope 667 mg/mL (Lactulona, Pentalac)",
        kw: "lactulose lactulona pentalac laxante constipacao intestino preso hemorroida",
        calc: () => ({ v: "15 mL/dia", r: `${AD_GI_UO}1) LACTULOSE 667 MG/ML XAROPE --------------- 1 FR\nTOMAR 15 ML, VIA ORAL, 1 VEZ AO DIA. AJUSTAR PARA 2 A 3 EVACUAÇÕES POR DIA.` }),
        detalhes: { indicacao: "Constipação; hemorroida com intestino preso.", dose: "15 mL por dia (manual do PS; bula: 15 a 30 mL por dia).", atencao: "Gases e cólica no início. Diarreia: reduzir. Não usar com obstrução ou intolerância a galactose." },
        ficha: {
            apresentacoes: "Xarope 667 mg/mL.",
            indicacoes: "Constipação; encefalopatia hepática.",
            dose: "15 a 30 mL por dia.",
            via: "Oral.",
            contraindicacoes: "Intolerância a lactose, galactose ou frutose; obstrução intestinal; apendicite; sangramento retal não esclarecido.",
            gestacao: "Categoria C; só com orientação.",
            idosos: "Uso contínuo em debilitados: monitorar eletrólitos.",
            efeitosAdversos: "Gases, distensão, cólica; diarreia (reduzir a dose).",
            interacoes: "Antiácidos e neomicina (menos efeito).",
            fonteRevisao: AD_GI_FONTE("Lactulona (lactulose)")
        }
    },
    "ad_macrogol": {
        cat: "ad-cat-gastro", nome: "Macrogol 3350 (Muvinlax)", apres: "Sachê 14 g",
        kw: "macrogol polietilenoglicol muvinlax laxante constipacao hemorroida",
        calc: pac => adultoAvisoIdade(pac, 7, "Macrogol") || { v: "1 env 12/12h", r: `${AD_GI_UO}1) MACROGOL 3350 (MUVINLAX) SACHÊ ------------ 1 CX\nDILUIR 1 SACHÊ EM MEIO COPO DE ÁGUA (125 ML) E TOMAR 2 VEZES AO DIA (2 SACHÊS POR DIA), SE INTESTINO PRESO.` },
        detalhes: { indicacao: "Constipação na hemorroida e na constipação funcional.", dose: "2 sachês por dia (padrão JR MED; bula: 1 a 2 sachês por dia; o manual do PS cita até 3).", atencao: "Efeito em 1 a 2 dias. Diarreia: reduzir. Não usar com obstrução, perfuração ou colite grave." },
        ficha: {
            apresentacoes: "Sachê 14 g de pó.",
            indicacoes: "Constipação funcional; preparo intestinal (adulto, supervisionado).",
            dose: "1 a 2 sachês por dia, cada um em 125 mL de água.",
            via: "Oral.",
            contraindicacoes: "Obstrução ou perfuração intestinal; colite grave ou tóxica; dor abdominal sem causa; menores de 7 anos.",
            gestacao: "Só com orientação.",
            idosos: "Pode usar.",
            efeitosAdversos: "Náusea, distensão; gases, diarreia; raros: alergia.",
            fonteRevisao: AD_GI_FONTE("Muvinlax (macrogol)")
        }
    },
    "ad_proctyl": {
        cat: "ad-cat-gastro", nome: "Policresuleno + Cinchocaína Pomada (Proctyl)", apres: "Pomada retal 30 g com aplicadores",
        kw: "proctyl policresuleno cinchocaina pomada hemorroida fissura anal",
        calc: () => ({ v: "3x/dia", r: `USO RETAL\n\n1) POLICRESULENO + CINCHOCAÍNA POMADA (PROCTYL) --- 1 BISNAGA\nAPLICAR NA REGIÃO ANAL ATÉ 3 VEZES AO DIA, DE PREFERÊNCIA APÓS EVACUAR, POR 7 DIAS. BANHO DE ASSENTO MORNO 15 MINUTOS, 2 A 3 VEZES AO DIA.` }),
        detalhes: { indicacao: "Doença hemorroidária.", dose: "Até 3 vezes ao dia por 7 dias (manual do PS; bula: 2 a 3 vezes ao dia até melhorar, depois 1 vez ao deitar).", atencao: "Sem melhora em 7 dias, reavaliar. Fibra e líquidos (3 L por dia); naproxeno se dor." },
        ficha: {
            apresentacoes: "Pomada (policresuleno 50 mg/g + cinchocaína 10 mg/g), 30 g; supositório.",
            indicacoes: "Hemorroidas, fissura anal, prurido anal.",
            dose: "2 a 3 vezes ao dia até melhorar; depois 1 vez ao deitar.",
            via: "Retal/anal.",
            contraindicacoes: "Alergia; uso pediátrico.",
            gestacao: "Só com orientação estrita.",
            efeitosAdversos: "Ardor e coceira locais; raros: alergia grave.",
            fonteRevisao: AD_GI_FONTE("Proctyl")
        }
    },

    // ---------- Diarreia e gastroenterite ----------
    "ad_sro": {
        cat: "ad-cat-gastro", nome: "Sais para Reidratação Oral (SRO)", apres: "Envelope para 1 litro ou sachê pronto",
        kw: "soro de reidratacao oral sro hidrafix sais diarreia gastroenterite desidratacao dengue",
        calc: () => ({ v: "à vontade", r: `${AD_GI_UO}1) SAIS PARA REIDRATAÇÃO ORAL ---------------- 4 ENV\nPREPARAR CONFORME A EMBALAGEM (ENVELOPE DO POSTO: 1 ENVELOPE EM 1 LITRO DE ÁGUA FILTRADA OU FERVIDA, FRIA). TOMAR AOS POUCOS AO LONGO DO DIA E APÓS CADA EVACUAÇÃO LÍQUIDA. DESCARTAR A SOBRA DEPOIS DE 24 HORAS.` }),
        detalhes: { indicacao: "Diarreia, gastroenterite, dengue (hidratação).", dose: "Junto com os outros líquidos, 4 a 5 litros por dia no total (manual do PS).", atencao: "Não ferver depois de pronto. Vômito incontrolável, íleo ou obstrução: hidratação venosa." },
        ficha: {
            apresentacoes: "Envelope de pó (1 litro) ou concentrado/solução pronta (Hidrafix).",
            indicacoes: "Reposição de água e sais na diarreia e na desidratação.",
            dose: "Várias vezes ao dia, conforme aceitação; após cada evacuação líquida.",
            via: "Oral.",
            contraindicacoes: "Íleo paralítico; obstrução ou perfuração intestinal; vômito muito intenso.",
            efeitosAdversos: "Não relatados.",
            fonteRevisao: AD_GI_FONTE("Hidrafix (sais para reidratação oral)")
        }
    },
    "ad_racecadotrila_100": {
        cat: "ad-cat-gastro", nome: "Racecadotrila 100 mg (Tiorfan)", apres: "Cápsula 100 mg",
        kw: "racecadotrila tiorfan avide antidiarreico diarreia aguda gastroenterite",
        calc: () => ({ v: "1 cáps 8/8h", r: `${AD_GI_UO}1) RACECADOTRILA 100 MG -------------------- 1 CX\nTOMAR 1 CÁPSULA, VIA ORAL, DE 8/8 HORAS, ANTES DAS REFEIÇÕES, ATÉ A DIARREIA PARAR, POR NO MÁXIMO 7 DIAS. SUSPENDER SE O INTESTINO PRENDER.` }),
        detalhes: { indicacao: "Diarreia aguda não infecciosa ou sem disenteria.", dose: "100 mg de 8/8 horas por até 7 dias (manual do PS e bula; máximo 400 mg por dia).", atencao: "Não usar com sangue nas fezes ou febre alta. Angioedema com IECA ou BRA." },
        ficha: {
            apresentacoes: "Cápsula 100 mg.",
            indicacoes: "Diarreia aguda no adulto.",
            dose: "1 cápsula e depois 1 de 8/8 horas até parar, por no máximo 7 dias.",
            doseMaxima: "400 mg por dia.",
            via: "Oral.",
            contraindicacoes: "Alergia; reação cutânea grave prévia.",
            gestacao: "Só com orientação.",
            ajusteRenal: "Não recomendado na insuficiência renal (sem experiência).",
            ajusteHepatico: "Não recomendado na insuficiência hepática.",
            efeitosAdversos: "Cefaleia, rash; angioedema e DRESS (suspender).",
            interacoes: "IECA e BRA (angioedema).",
            fonteRevisao: AD_GI_FONTE("Tiorfan (racecadotrila)")
        }
    },
    "ad_floratil_200": {
        cat: "ad-cat-gastro", nome: "Saccharomyces boulardii 200 mg (Floratil)", apres: "Cápsula 200 mg",
        kw: "floratil saccharomyces boulardii probiotico diarreia gastroenterite",
        calc: () => ({ v: "1 cáps 12/12h", r: `${AD_GI_UO}1) SACCHAROMYCES BOULARDII 200 MG (FLORATIL) --- 1 CX\nTOMAR 1 CÁPSULA, VIA ORAL, DE 12/12 HORAS, POR 3 DIAS.` }),
        detalhes: { indicacao: "Diarreia aguda (com ou sem antibiótico).", dose: "1 cápsula de 12/12 horas por 3 dias (manual do PS e bula).", atencao: "Não usar em imunodeprimido grave ou com cateter venoso central (fungemia). Separar do antifúngico." },
        ficha: {
            apresentacoes: "Cápsula 200 mg; envelope 200 mg.",
            indicacoes: "Diarreia aguda; alteração da flora intestinal.",
            dose: "1 cápsula 2 vezes ao dia; 2 a 3 dias costumam bastar.",
            via: "Oral.",
            contraindicacoes: "Imunodeprimido ou crítico com cateter venoso central; alergia.",
            gestacao: "Pode ser usado com prescrição.",
            efeitosAdversos: "Constipação, gases.",
            interacoes: "Antifúngicos (menos efeito); álcool.",
            fonteRevisao: AD_GI_FONTE("Floratil (Saccharomyces boulardii)")
        }
    },
    "ad_nitazoxanida_500": {
        cat: "ad-cat-gastro", nome: "Nitazoxanida 500 mg (Annita)", apres: "Comprimido 500 mg",
        kw: "nitazoxanida annita antiparasitario diarreia infecciosa gastroenterite viral giardia ameba",
        calc: pac => adultoAvisoIdade(pac, 12, "Nitazoxanida comprimido") || { v: "1 cp 12/12h", r: `${AD_GI_UO}1) NITAZOXANIDA 500 MG ---------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, COM ALIMENTO, DE 12/12 HORAS, POR 3 DIAS.` },
        detalhes: { indicacao: "Diarreia infecciosa (vírus, parasitas).", dose: "500 mg de 12/12 horas por 3 dias (manual do PS e bula).", atencao: "Contraindicada em doença renal ou hepática. Urina pode ficar amarelada." },
        ficha: {
            apresentacoes: "Comprimido 500 mg.",
            indicacoes: "Gastroenterite viral (rotavírus, norovírus); giardíase, amebíase, helmintíases.",
            dose: "500 mg de 12/12 horas por 3 dias, com alimento.",
            via: "Oral.",
            contraindicacoes: "Doença renal ou hepática; alergia; menores de 12 anos (comprimido).",
            gestacao: "Só se o benefício justificar.",
            efeitosAdversos: "Dor abdominal, diarreia, náusea, cefaleia.",
            interacoes: "Varfarina e fenitoína (cautela).",
            fonteRevisao: AD_GI_FONTE("Annita (nitazoxanida)")
        }
    },
    "ad_ciprofloxacino_500": {
        cat: "ad-cat-gastro", nome: "Ciprofloxacino 500 mg", apres: "Comprimido 500 mg",
        kw: "ciprofloxacino cipro quinolona antibiotico diarreia infecciosa disenteria diverticulite",
        opcoes: [{ id: "5", rotulo: "5 dias (diarreia)" }, { id: "10", rotulo: "10 dias (diverticulite)" }],
        calc: (pac, opcao) => adultoAvisoIdade(pac, 18, "Ciprofloxacino") || { v: "1 cp 12/12h", r: `${AD_GI_UO}1) CIPROFLOXACINO 500 MG -------------------- ${opcao === "10" ? 2 : 1} CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, POR ${opcao === "10" ? 10 : 5} DIAS. NÃO TOMAR JUNTO COM LEITE OU ANTIÁCIDO.` },
        detalhes: { indicacao: "Diarreia infecciosa com sinais de disenteria (5 dias); diverticulite não complicada, junto com metronidazol (10 dias).", dose: "500 mg de 12/12 horas (manual do PS e bula: 500 mg 1 a 2 vezes ao dia; outras infecções 7 a 14 dias).", atencao: "ClCr 30 a 60: máximo 1 g por dia; < 30: 500 mg por dia. Tendinite (idosos, corticoide), QT longo. Não usar com tizanidina." },
        ficha: {
            apresentacoes: "Comprimido 500 mg.",
            indicacoes: "Infecções urinárias, gastrointestinais, intra-abdominais, ossos, pele.",
            dose: "500 mg 1 a 2 vezes ao dia; infecções graves até 750 mg de 12/12 horas.",
            via: "Oral; separar 2 horas de antiácidos, ferro, cálcio e laticínios.",
            contraindicacoes: "Alergia a quinolonas; uso com tizanidina.",
            gestacao: "Não recomendado; não amamentar.",
            ajusteRenal: "ClCr 30 a 60: máximo 1.000 mg por dia. < 30: máximo 500 mg por dia.",
            ajusteHepatico: "Sem ajuste.",
            efeitosAdversos: "Náusea, diarreia; tendinite e ruptura de tendão, neuropatia, QT longo, convulsão, colite.",
            interacoes: "Tizanidina (contraindicada); antiácidos e minerais; teofilina; varfarina.",
            fonteRevisao: AD_GI_FONTE("Ciprofloxacino 500 mg")
        }
    },

    // ---------- Diverticulite ----------
    "ad_metronidazol_400_8h": {
        cat: "ad-cat-gastro", nome: "Metronidazol 400 mg de 8/8 h (Diverticulite)", apres: "Comprimido 400 mg (Flagyl)",
        kw: "metronidazol flagyl anaerobio antibiotico diverticulite",
        calc: () => ({ v: "1 cp 8/8h", r: `${AD_GI_UO}1) METRONIDAZOL 400 MG ---------------------- 2 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, APÓS AS REFEIÇÕES, DE 8/8 HORAS, POR 10 DIAS. NÃO BEBER ÁLCOOL ATÉ 1 DIA DEPOIS DO FIM.` }),
        detalhes: { indicacao: "Diverticulite não complicada, junto com ciprofloxacino ou sulfametoxazol + trimetoprima.", dose: "400 mg de 8/8 horas por 10 dias (bula: anaeróbios 400 mg 3 vezes ao dia). O manual do PS usa o comprimido de 500 mg, que não está na bula lida.", atencao: "Álcool: reação tipo dissulfiram. Gosto metálico, urina escura. Reavaliar em 48 a 72 horas." },
        ficha: {
            apresentacoes: "Comprimido 250 mg e 400 mg; gel vaginal; injetável 500 mg/100 mL.",
            indicacoes: "Infecções por anaeróbios; tricomoníase; vaginose; giardíase; amebíase.",
            dose: "Anaeróbios: 400 mg 3 vezes ao dia por 7 dias, após as refeições.",
            via: "Oral.",
            contraindicacoes: "Alergia a imidazólicos; QT longo ou arritmia recente; amamentação.",
            gestacao: "Avaliar com cuidado (atravessa a placenta).",
            ajusteRenal: "Sem ajuste.",
            ajusteHepatico: "Cautela na encefalopatia hepática.",
            efeitosAdversos: "Náusea, gosto metálico, diarreia; neuropatia, convulsão, ataxia; urina escura; reações cutâneas graves.",
            interacoes: "Álcool (dissulfiram); varfarina; lítio; ciclosporina; fenitoína e fenobarbital.",
            fonteRevisao: AD_GI_FONTE("Flagyl (metronidazol)")
        }
    },

    // ---------- Refluxo, dispepsia, cólica ----------
    "ad_pantoprazol_40": {
        cat: "ad-cat-gastro", nome: "Pantoprazol 40 mg", apres: "Comprimido 40 mg (Pantozol)",
        kw: "pantoprazol pantozol ibp refluxo dispepsia azia gastrite esofagite",
        calc: pac => adultoAvisoIdade(pac, 5, "Pantoprazol") || { v: "1 cp/dia", r: `${AD_GI_UO}1) PANTOPRAZOL 40 MG ------------------------ 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, DE MANHÃ EM JEJUM, POR 10 DIAS.` },
        detalhes: { indicacao: "Doença do refluxo e dispepsia.", dose: "40 mg 1 vez ao dia por 10 dias (manual do PS; bula: 40 mg por dia, 2 a 8 semanas conforme a doença).", atencao: "Idoso e insuficiência renal: não passar de 40 mg por dia. Insuficiência hepática grave: 40 mg a cada 2 dias." },
        ficha: {
            apresentacoes: "Comprimido 40 mg; injetável 40 mg.",
            indicacoes: "Úlcera, esofagite de refluxo, H. pylori, Zollinger-Ellison.",
            dose: "40 mg 1 vez ao dia, antes do café da manhã.",
            via: "Oral.",
            contraindicacoes: "Alergia; menores de 5 anos.",
            gestacao: "Só se absolutamente necessário.",
            idosos: "No máximo 40 mg por dia.",
            ajusteRenal: "No máximo 40 mg por dia.",
            ajusteHepatico: "Grave: 40 mg a cada 2 dias ou 20 mg por dia.",
            efeitosAdversos: "Cefaleia, diarreia, náusea; uso longo: hipomagnesemia, fraturas, nefrite intersticial.",
            interacoes: "Cetoconazol, atazanavir; metotrexato; varfarina.",
            fonteRevisao: AD_GI_FONTE("Pantozol (pantoprazol)")
        }
    },
    "ad_domperidona_10": {
        cat: "ad-cat-gastro", nome: "Domperidona 10 mg (Motilium)", apres: "Comprimido 10 mg",
        kw: "domperidona motilium peridal procinetico refluxo dispepsia nausea empachamento",
        calc: () => ({ v: "1 cp 12/12h", r: `${AD_GI_UO}1) DOMPERIDONA 10 MG ------------------------ 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, 30 MINUTOS ANTES DO ALMOÇO E DO JANTAR, POR 10 DIAS. PARAR SE DIARREIA.` }),
        detalhes: { indicacao: "Refluxo e dispepsia (empachamento).", dose: "10 mg 2 vezes ao dia por 10 dias (manual do PS; bula: até 10 mg 3 a 4 vezes ao dia, máximo 40 mg).", atencao: "QT longo e arritmia: contraindicada. Não usar com macrolídeo, azólico, amiodarona. Contraindicada na insuficiência hepática moderada ou grave." },
        ficha: {
            apresentacoes: "Comprimido 10 mg; suspensão 1 mg/mL.",
            indicacoes: "Dispepsia funcional, náusea e vômito.",
            dose: "10 mg 3 vezes ao dia, 15 a 30 minutos antes das refeições (mais 10 mg ao deitar, se preciso).",
            doseMaxima: "40 mg por dia. Náusea aguda: até 1 semana.",
            via: "Oral.",
            contraindicacoes: "Prolactinoma; QT longo ou arritmia; doença hepática moderada ou grave; sangramento digestivo; uso com azólicos, macrolídeos, amiodarona, ritonavir.",
            gestacao: "Só se o benefício superar o risco.",
            ajusteRenal: "Insuficiência grave: 1 a 2 vezes ao dia.",
            efeitosAdversos: "Boca seca, cefaleia, galactorreia; raros: arritmia ventricular, morte súbita.",
            interacoes: "Remédios que prolongam o QT; antiácidos (separar).",
            fonteRevisao: AD_GI_FONTE("Motilium (domperidona)")
        }
    },
    "ad_mylanta_plus": {
        cat: "ad-cat-gastro", nome: "Hidróxido de Alumínio + Magnésio + Simeticona (Mylanta Plus)", apres: "Suspensão 240 mL",
        kw: "mylanta plus antiacido hidroxido de aluminio magnesio azia queimacao refluxo gases",
        calc: pac => adultoAvisoIdade(pac, 12, "Mylanta Plus") || { v: "10 mL 3x/dia", r: `${AD_GI_UO}1) HIDRÓXIDO DE ALUMÍNIO + MAGNÉSIO + SIMETICONA (MYLANTA PLUS) --- 1 FR\nTOMAR 10 ML ENTRE AS REFEIÇÕES E AO DEITAR, ATÉ 3 VEZES AO DIA, SE AZIA, POR ATÉ 5 DIAS.` },
        detalhes: { indicacao: "Azia (queimação) na diarreia, diverticulite e refluxo.", dose: "1 colher 3 vezes ao dia por até 5 dias (manual do PS; bula: 10 a 20 mL, máximo 12 colheres por dia).", atencao: "Contraindicado na disfunção renal. Separar 2 a 3 horas de quinolonas, doxiciclina, tetraciclina, itraconazol." },
        ficha: {
            apresentacoes: "Suspensão: hidróxido de alumínio 80 mg + hidróxido de magnésio 80 mg + simeticona 6 mg por mL.",
            indicacoes: "Azia, má digestão, gases.",
            dose: "10 a 20 mL entre as refeições e ao deitar.",
            doseMaxima: "12 colheres-medida por dia; dose máxima por no máximo 2 semanas.",
            via: "Oral.",
            contraindicacoes: "Alergia; disfunção renal.",
            gestacao: "Só com orientação.",
            efeitosAdversos: "Constipação ou diarreia, náusea (raros).",
            interacoes: "Quinolonas, tetraciclinas, doxiciclina, itraconazol, captopril, rosuvastatina (separar 2 a 3 horas).",
            fonteRevisao: AD_GI_FONTE("Mylanta Plus")
        }
    },
    "ad_buscoduo": {
        cat: "ad-cat-gastro", nome: "Escopolamina + Paracetamol (BuscoDuo)", apres: "Comprimido 10 mg + 500 mg",
        kw: "buscoduo escopolamina paracetamol colica abdominal dor",
        calc: pac => adultoAvisoIdade(pac, 10, "BuscoDuo") || { v: "1 cp 6/6h", r: `${AD_GI_UO}1) ESCOPOLAMINA 10 MG + PARACETAMOL 500 MG (BUSCODUO) --- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 6/6 HORAS, SE CÓLICA, POR ATÉ 3 DIAS.` },
        detalhes: { indicacao: "Cólica abdominal (alternativa ao Buscopan Composto, sem dipirona).", dose: "1 comprimido de 6/6 horas se cólica (manual do PS; bula: 1 a 2 comprimidos 3 vezes ao dia, máximo 6 por dia).", atencao: "Não somar com outro paracetamol. Contraindicado em miastenia, íleo, megacólon e insuficiência hepática grave." },
        ficha: {
            apresentacoes: "Comprimido 10 mg + 500 mg.",
            indicacoes: "Cólica e dor abdominal.",
            dose: "1 a 2 comprimidos 3 vezes ao dia.",
            doseMaxima: "6 comprimidos por dia; não passar de 3 dias sem orientação.",
            via: "Oral.",
            contraindicacoes: "Miastenia; estenose mecânica, íleo, megacólon; insuficiência hepática grave.",
            gestacao: "Não recomendado.",
            efeitosAdversos: "Boca seca, sudorese, rash; raros: hipotensão, taquicardia, hepatite.",
            interacoes: "Outros paracetamóis; álcool; varfarina; anticolinérgicos.",
            fonteRevisao: AD_GI_FONTE("BuscoDuo")
        }
    },

    // ---------- Guia da UPA 2026: gastro e parasitoses ----------
    "ad_omeprazol_ev": {
        cat: "ad-cat-gastro", nome: "Omeprazol Injetável 40 mg", apres: "Frasco 40 mg (pó) + ampola diluente 10 mL",
        kw: "omeprazol injetavel endovenoso ev ibp hemorragia digestiva alta ulcera peptica sangramento profilaxia ulcera de estresse refluxo esofagite",
        opcoes: [
            { id: "hda", rotulo: "Úlcera com sangramento" },
            { id: "ulcera", rotulo: "Úlcera sem sangramento" },
            { id: "estresse", rotulo: "Profilaxia de úlcera de estresse" },
            { id: "refluxo", rotulo: "Esofagite de refluxo" }
        ],
        calc: (pac, op) => {
            const freq = op === "hda" ? "DE 12/12 HORAS" : "1 VEZ AO DIA";
            return { v: op === "hda" ? "40 mg EV 12/12h" : "40 mg EV 1x/dia", r: `VIA ENDOVENOSA\n\n1) OMEPRAZOL 40 MG: RECONSTITUIR COM O DILUENTE (10 ML) E DILUIR EM 100 ML DE SF 0,9%. CORRER EV EM 30 MINUTOS, ${freq}.` };
        },
        detalhes: {
            indicacao: "Escolha no card: úlcera péptica com sangramento ativo (hemorragia digestiva alta); úlcera sem sangramento; profilaxia de úlcera de estresse; esofagite de refluxo sem poder usar via oral.",
            dose: "Úlcera com sangramento: 40 mg EV de 12/12 horas. Úlcera sem sangramento e profilaxia de úlcera de estresse: 40 mg 1 vez ao dia. Esofagite de refluxo: 20 a 40 mg 1 vez ao dia; o card usa 40 mg, o frasco inteiro (Whitebook).",
            atencao: "Também pode ser feito direto: 40 mg reconstituídos em 10 mL, EV lento a 2,5 mL/min (máximo 4 mL/min). Usar em até 4 horas depois de reconstituído. Não misturar com outros remédios (solução alcalina)."
        },
        ficha: {
            apresentacoes: "Pó liofilizado 40 mg + ampola de diluente 10 mL.",
            indicacoes: "Úlcera péptica gástrica ou duodenal; esofagite de refluxo; síndrome de Zollinger-Ellison; profilaxia de aspiração de conteúdo gástrico na anestesia geral em pacientes de risco; profilaxia de úlcera de estresse.",
            dose: "Úlcera com sangramento ativo: 40 mg de 12/12 horas. Úlcera sem sangramento: 40 mg 1 vez ao dia. Profilaxia de úlcera de estresse: 40 mg 1 vez ao dia. Esofagite de refluxo: 20 a 40 mg 1 vez ao dia.",
            via: "Intravenosa (direta lenta ou diluída). Hipodermóclise também é possível (diluente de 10 mL em bolus lento, ou em 100 mL em 3 horas).",
            diluicao: "Direta: 40 mg em 10 mL do diluente, a 2,5 mL/min (máximo 4 mL/min). Diluída: 40 mg em 100 mL de SF 0,9% ou SG 5%, em 30 minutos.",
            conservacao: "Temperatura ambiente (15 a 30 °C), protegido da luz. Depois de reconstituído, usar em até 4 horas.",
            contraindicacoes: "Alergia ao omeprazol ou aos componentes.",
            ajusteRenal: "Sem ajuste.",
            efeitosAdversos: "Cefaleia, diarreia, constipação, dor abdominal, náusea, vômito, flatulência.",
            interacoes: "Clopidogrel (menos efeito; preferir pantoprazol); não misturar na mesma seringa ou equipo com outros remédios.",
            fonteRevisao: "Dose, preparo e cuidados: Whitebook, telas enviadas pelo Dr. Jonas em 12/2026 (a bula do omeprazol injetável não trazia a posologia na Consulta Remédios)."
        }
    },
    "ad_omeprazol_20": {
        cat: "ad-cat-gastro", nome: "Omeprazol 20 mg", apres: "Cápsula 20 mg",
        kw: "omeprazol ibp protetor gastrico gastrite refluxo drge dispepsia",
        opcoes: [{ id: "20x10", rotulo: "20 mg · 10 dias" }, { id: "40x8s", rotulo: "40 mg · 8 semanas (DRGE)" }],
        calc: (pac, op) => op === "40x8s"
            ? { v: "2 cáps em jejum", r: `${AD_GI_UO}1) OMEPRAZOL 20 MG -------------------------- 112 CÁPS\nTOMAR 2 CÁPSULAS, VIA ORAL, PELA MANHÃ, EM JEJUM, 30 MINUTOS ANTES DO CAFÉ, POR 8 SEMANAS.` }
            : { v: "1 cáps em jejum", r: `${AD_GI_UO}1) OMEPRAZOL 20 MG -------------------------- 10 CÁPS\nTOMAR 1 CÁPSULA, VIA ORAL, PELA MANHÃ, EM JEJUM, POR 10 DIAS.` },
        detalhes: { indicacao: "Proteção gástrica (junto com anti-inflamatório ou corticoide) e gastrite/DRGE.", dose: "20 mg 1 vez ao dia por 10 dias, ou 40 mg em jejum por 8 semanas na gastrite/DRGE (Guia da UPA; bula: 20 mg por dia, 40 mg nos casos que respondem pouco, por 4 a 8 semanas).", atencao: "Uso longo: risco de falta de B12 e magnésio, fratura e infecção intestinal. Diminui o efeito do clopidogrel." },
        ficha: {
            apresentacoes: "Cápsula ou comprimido 10, 20 e 40 mg; injetável.",
            indicacoes: "Úlcera gástrica e duodenal, esofagite de refluxo, sintomas de refluxo, dispepsia, prevenção de lesão por AINE, H. pylori (com antibióticos).",
            dose: "Úlcera e esofagite: 20 mg 1 vez ao dia por 4 a 8 semanas; casos que respondem pouco: 40 mg por dia.",
            via: "Oral, pela manhã, inteiro, com meio copo de água; não mastigar.",
            contraindicacoes: "Alergia ao omeprazol ou a benzimidazóis.",
            efeitosAdversos: "Cefaleia, dor abdominal, diarreia, náusea, flatulência; uso prolongado: hipomagnesemia, déficit de B12, fraturas.",
            interacoes: "Clopidogrel (menos efeito); atazanavir e nelfinavir (evitar); cetoconazol, itraconazol (menos absorção); diazepam, fenitoína, varfarina (mais nível); metotrexato.",
            fonteRevisao: AD_UPA_FONTE("Losec Mups (omeprazol)", "14, 16, 19 e 29")
        }
    },
    "ad_loperamida_2": {
        cat: "ad-cat-gastro", nome: "Loperamida 2 mg (Imosec)", apres: "Comprimido 2 mg",
        kw: "loperamida imosec antidiarreico diarreia aguda",
        calc: pac => adultoAvisoIdade(pac, 18, "Loperamida") || { v: "2 cp e 1 por evacuação", r: `${AD_GI_UO}1) LOPERAMIDA 2 MG ------------------------- 1 CX\nTOMAR 2 COMPRIMIDOS, VIA ORAL, E DEPOIS 1 COMPRIMIDO A CADA EVACUAÇÃO LÍQUIDA. NO MÁXIMO 8 COMPRIMIDOS POR DIA. PARAR SE AS FEZES FICAREM FIRMES OU SE PASSAR 24 HORAS SEM EVACUAR.` },
        detalhes: { indicacao: "Diarreia aguda com mais de 5 evacuações por dia, sem sangue, sem febre e sem suspeita de E. coli.", dose: "4 mg e depois 2 mg a cada evacuação líquida, até 16 mg por dia (bula e Guia da UPA, opção 2; a opção 1 do guia, 2 mg até de 6/6 horas, também cabe na bula).", atencao: "Não usar com sangue nas fezes, febre, colite ou suspeita de E. coli (megacólon tóxico, SHU). Só adulto." },
        ficha: {
            apresentacoes: "Comprimido 2 mg.",
            indicacoes: "Diarreia aguda e crônica no adulto.",
            dose: "Aguda: 4 mg (2 comprimidos) e depois 2 mg após cada evacuação líquida. Crônica: 4 mg por dia, ajustando para 2 a 12 mg por dia.",
            doseMaxima: "16 mg (8 comprimidos) por dia.",
            via: "Oral, com líquido.",
            contraindicacoes: "Crianças; diarreia com sangue ou com febre; colite ulcerativa aguda; colite pseudomembranosa; enterocolite bacteriana (Salmonella, Shigella, Campylobacter); quando a constipação deve ser evitada; alergia.",
            idosos: "Sem ajuste.",
            ajusteRenal: "Sem ajuste.",
            ajusteHepatico: "Usar com cuidado.",
            efeitosAdversos: "Constipação, náusea, flatulência, tontura; dose alta: arritmia (QT longo).",
            interacoes: "Itraconazol, cetoconazol, ritonavir, quinidina, genfibrozila (aumentam o nível).",
            fonteRevisao: AD_UPA_FONTE("Imosec (loperamida)", "31")
        }
    },
    "ad_albendazol_400": {
        cat: "ad-cat-gastro", nome: "Albendazol 400 mg (Zentel)", apres: "Comprimido mastigável 400 mg",
        kw: "albendazol zentel verme verminose parasitose ascaris ancilostomo oxiuro estrongiloides tenia",
        opcoes: [{ id: "1", rotulo: "Dose única" }, { id: "3", rotulo: "3 dias" }],
        calc: (pac, op) => adultoAvisoIdade(pac, 2, "Albendazol") || (pac && pac.gestante ? { v: "—", r: "ATENÇÃO: Albendazol é contraindicado na gestação." } : (op === "3"
            ? { v: "1 cp/dia por 3 dias", r: `${AD_GI_UO}1) ALBENDAZOL 400 MG ----------------------- 3 CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, NO MESMO HORÁRIO, POR 3 DIAS.` }
            : { v: "1 cp dose única", r: `${AD_GI_UO}1) ALBENDAZOL 400 MG ----------------------- 1 CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, EM DOSE ÚNICA.` })),
        detalhes: { indicacao: "Dose única: áscaris, ancilostomíase, tricuríase, oxiúros. 3 dias: estrongiloidíase, teníase, H. nana.", dose: "400 mg em dose única ou 1 vez ao dia por 3 dias (bula). O Guia da UPA repete após 10 dias e também usa 5 dias no adulto: fora da bula, não entrou.", atencao: "Contraindicado na gestação (afastar gravidez). Sem melhora em 3 semanas: novo ciclo." },
        ficha: {
            apresentacoes: "Comprimido mastigável 400 mg; suspensão oral 40 mg/mL.",
            indicacoes: "Verminoses intestinais e larva migrans cutânea.",
            dose: "Áscaris, ancilóstomo, tricúris, oxiúros: 400 mg dose única. Estrongiloides, tênia, H. nana: 400 mg por dia por 3 dias. Larva migrans: 400 mg por dia por 1 a 3 dias. Giardíase (2 a 12 anos): 400 mg por dia por 5 dias.",
            via: "Oral; pode engolir ou mastigar.",
            contraindicacoes: "Alergia ao albendazol ou a benzimidazóis (mebendazol, tiabendazol); gestação ou suspeita de gravidez.",
            gestacao: "Contraindicado.",
            efeitosAdversos: "Dor abdominal, náusea, diarreia, cefaleia, tontura; aumento de transaminases.",
            interacoes: "Cimetidina, praziquantel e dexametasona (aumentam o nível); carbamazepina, fenitoína e fenobarbital (diminuem).",
            fonteRevisao: AD_UPA_FONTE("Zentel (albendazol)", "35 e 36")
        }
    },
    "ad_secnidazol_1g": {
        cat: "ad-cat-gastro", nome: "Secnidazol 1 g (Secnidal)", apres: "Comprimido 1.000 mg",
        kw: "secnidazol secnidal amebiase giardiase tricomoniase protozoario diarreia",
        opcoes: [{ id: "unica", rotulo: "2 g dose única" }, { id: "5d", rotulo: "2 g/dia · 5 dias (amebíase hepática)" }],
        calc: (pac, op) => (pac && pac.gestante ? { v: "—", r: "ATENÇÃO: Secnidazol é contraindicado na gestação e na amamentação." } : (op === "5d"
            ? { v: "2 cp/dia por 5 dias", r: `${AD_GI_UO}1) SECNIDAZOL 1.000 MG ---------------------- 10 CP\nTOMAR 2 COMPRIMIDOS, VIA ORAL, 1 VEZ AO DIA, APÓS O JANTAR, POR 5 DIAS. NÃO TOMAR BEBIDA ALCOÓLICA DURANTE O TRATAMENTO E ATÉ 4 DIAS DEPOIS.` }
            : { v: "2 cp dose única", r: `${AD_GI_UO}1) SECNIDAZOL 1.000 MG ---------------------- 2 CP\nTOMAR 2 COMPRIMIDOS JUNTOS, VIA ORAL, EM DOSE ÚNICA, APÓS O JANTAR. NÃO TOMAR BEBIDA ALCOÓLICA ATÉ 4 DIAS DEPOIS.` })),
        detalhes: { indicacao: "Diarreia por protozoário (amebíase intestinal, giardíase) e tricomoníase: dose única. Amebíase hepática: 5 dias.", dose: "2 g em dose única; amebíase hepática 2 g por dia por 5 dias (Guia da UPA e bula: 1,5 a 2 g por dia por 5 a 7 dias).", atencao: "Sem álcool até 4 dias depois (efeito antabuse). Contraindicado na gestação e na amamentação. Na tricomoníase, tratar o parceiro." },
        ficha: {
            apresentacoes: "Comprimido revestido 1.000 mg (caixas com 2 ou 4).",
            indicacoes: "Tricomoníase, amebíase intestinal e hepática, giardíase.",
            dose: "Tricomoníase, amebíase intestinal e giardíase: 2 g em dose única (tratar o parceiro na tricomoníase). Amebíase hepática: 1,5 a 2 g por dia por 5 a 7 dias.",
            via: "Oral, com líquido, numa refeição (de preferência após o jantar); não partir nem mastigar.",
            contraindicacoes: "Alergia a derivados imidazólicos; gestação ou suspeita; amamentação.",
            efeitosAdversos: "Náusea, gosto metálico, dor abdominal, glossite; leucopenia, tontura (raros).",
            interacoes: "Álcool (efeito antabuse); dissulfiram; varfarina (aumenta o INR).",
            fonteRevisao: AD_UPA_FONTE("Secnidal (secnidazol)", "34 a 36")
        }
    },

    "ad_espironolactona_50": {
        cat: "ad-cat-gastro", nome: "Espironolactona 50 mg", apres: "Comprimido 50 mg",
        kw: "espironolactona aldactone diuretico cirrose ascite",
        calc: () => ({ v: "1 cp 12/12h", r: `${AD_GI_UO}1) ESPIRONOLACTONA 50 MG: 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS. DOSAR POTÁSSIO E CREATININA EM 1 SEMANA.` }),
        detalhes: { indicacao: "Ascite da cirrose (junto com furosemida).", dose: "100 mg por dia (Guia da UPA: 50 mg de 12/12 horas, até 400 mg/dia; bula na cirrose: 100 a 400 mg/dia conforme sódio e potássio urinários).", atencao: "Hipercalemia: cuidado com IECA, BRA e potássio. Contraindicada na insuficiência renal aguda ou importante, anúria, hipercalemia e doença de Addison. Ginecomastia." },
        ficha: {
            apresentacoes: "Comprimidos 25, 50 e 100 mg.",
            indicacoes: "Hipertensão, insuficiência cardíaca, cirrose com ascite, síndrome nefrótica, hiperaldosteronismo, hipocalemia por diurético.",
            dose: "Cirrose: 100 mg/dia (Na/K urinário > 1) ou 200 a 400 mg/dia (Na/K < 1). Insuficiência cardíaca: 25 a 200 mg/dia.",
            doseMaxima: "400 mg por dia.",
            via: "Oral, dose única ou fracionada.",
            contraindicacoes: "Insuficiência renal aguda ou importante; anúria; hipercalemia; doença de Addison; uso de eplerenona.",
            efeitosAdversos: "Hipercalemia, ginecomastia, distúrbio menstrual, piora da função renal.",
            interacoes: "IECA, BRA, suplemento de potássio, AINEs, trimetoprima (hipercalemia); digoxina; lítio.",
            fonteRevisao: AD_UPA_FONTE("Aldactone (espironolactona)", "39")
        }
    },
    "ad_albumina_20": {
        cat: "ad-cat-gastro", nome: "Albumina Humana 20% (Paracentese)", apres: "Frasco 50 mL (10 g)",
        kw: "albumina humana 20 paracentese de alivio cirrose ascite",
        opcoes: [{ id: "5", rotulo: "5 L retirados" }, { id: "6", rotulo: "6 L" }, { id: "8", rotulo: "8 L" }, { id: "10", rotulo: "10 L" }],
        calc: (pac, op) => {
            const l = Number(op) || 5, fr = Math.ceil(l * 0.8);
            return { v: `${fr} frascos`, r: `VIA ENDOVENOSA\n\n1) ALBUMINA HUMANA 20% (10 G/50 ML): ${fr} FRASCOS (${fr * 10} G, CERCA DE 8 G POR LITRO RETIRADO NOS ${l} LITROS), EV, CADA FRASCO EM 40 MINUTOS, DURANTE OU LOGO APÓS A PARACENTESE.` };
        },
        detalhes: { indicacao: "Paracentese de alívio com mais de 5 litros retirados.", dose: "8 a 10 g de albumina por litro retirado; frascos = litros × 0,8; cada frasco em 40 minutos (Guia da UPA). Bula: dose conforme o quadro, albumina 20% a 35 a 70 gotas/min.", atencao: "Sobrecarga de volume: cuidado na insuficiência cardíaca, hipertensão, varizes de esôfago, edema pulmonar, diátese hemorrágica, anemia grave e anúria (Whitebook: usar com cautela; a bula do Albumax põe varizes de esôfago entre as contraindicações). Albumina 20% devagar: no máximo 1 a 2 mL/min (cada frasco em 40 minutos dá cerca de 1,25 mL/min). Parar se surgir dispneia, cefaleia, turgência jugular ou subida da PA." },
        ficha: {
            apresentacoes: "Solução injetável 20% (0,2 g/mL), frasco de 50 mL (10 g).",
            indicacoes: "Hipovolemia, hipoalbuminemia, cirrose com ascite, queimaduras, edema cerebral.",
            dose: "Individual, conforme o quadro, o peso e a perda de líquido. Paracentese: 8 a 10 g por litro retirado (Guia da UPA). Velocidade da albumina 20%: no máximo 1 a 2 mL/min (Whitebook).",
            via: "Intravenosa. Não precisa diluir; se diluir, SF 0,9% ou SG 5%. Usar até 4 horas depois de aberto o frasco.",
            contraindicacoes: "Alergia à albumina ou a hemoderivados; desidratação sem reposição de líquido junto. Usar com cautela (risco de hipervolemia): insuficiência cardíaca, hipertensão, varizes de esôfago (contraindicação na bula do Albumax), edema pulmonar, diátese hemorrágica, anemia grave, anúria.",
            gestacao: "Categoria C. Amamentação: liberado (risco muito baixo).",
            idosos: "Usar com cautela (risco de sobrecarga de volume).",
            efeitosAdversos: "Sobrecarga de volume, edema pulmonar; raros: náusea, rubor, exantema, febre, reação alérgica ou anafilática.",
            fonteRevisao: `${AD_UPA_FONTE("Albumax (albumina humana 20%)", "39")} Velocidade, diluição e cuidados: Whitebook, telas enviadas pelo Dr. Jonas em 12/2026.`
        }
    }
});
