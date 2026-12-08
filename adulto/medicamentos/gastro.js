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
    }
});
