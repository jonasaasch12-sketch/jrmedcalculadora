// =====================================================
// ADULTO · UROLÓGICAS — cat: "ad-cat-urologico" (12/2026, pedido do Dr. Jonas: "pegar todo o material de dose" do manual do PS).
// Doses e durações: Manual de Prescrição Pronto Socorro (Medroute, p. 49 a 56), enviado pelo Dr. Jonas. Ficha: bula via Consulta Remédios.
// =====================================================
const AD_URO_CR = "via Consulta Remédios, consultada em 12/2026";
const AD_URO_PS = "Manual de Prescrição Pronto Socorro (Medroute, p. 49 a 56), enviado pelo Dr. Jonas em 12/2026";
const AD_URO_UO = "USO ORAL\n\n";
const AD_URO_FONTE = (bula) => `Dose e duração: ${AD_URO_PS}. Ficha: bula ${bula}, ${AD_URO_CR}.`;

registrarMedicamentosAdulto({
    // ---------- Cistite e pielonefrite ----------
    "ad_fosfomicina_3g": {
        cat: "ad-cat-urologico", nome: "Fosfomicina 3 g Envelope (Monuril)", apres: "Envelope de fosfomicina trometamol 5,631 g (= 3 g)",
        kw: "fosfomicina monuril traturil cistite itu infeccao urinaria baixa dose unica",
        calc: pac => adultoAvisoIdade(pac, 12, "Fosfomicina") || { v: "1 env", r: `${AD_URO_UO}1) FOSFOMICINA TROMETAMOL 3 G (ENVELOPE) ------ 1 ENV\nÀ NOITE, DEPOIS DE ESVAZIAR A BEXIGA, DISSOLVER 1 ENVELOPE EM 100 ML DE ÁGUA E TOMAR EM DOSE ÚNICA. NÃO PRECISA REPETIR.` },
        detalhes: { indicacao: "Cistite não complicada.", dose: "1 envelope em dose única, à noite (manual do PS e bula).", atencao: "ClCr < 10 ou diálise: contraindicada. Melhora em 2 a 3 dias; se não, reavaliar. Não precisa de EAS para tratar cistite não complicada." },
        ficha: {
            apresentacoes: "Granulado: envelope com 5,631 g de fosfomicina trometamol (3 g de fosfomicina).",
            indicacoes: "Cistite aguda não complicada; bacteriúria assintomática da gestante.",
            dose: "1 envelope em dose única, em jejum, de preferência à noite após urinar, em água (bula: 50 a 75 mL; padrão JR MED: 100 mL).",
            via: "Oral.",
            contraindicacoes: "Alergia; ClCr < 10; hemodiálise; menores de 12 anos.",
            gestacao: "Pode ser usada se necessário.",
            ajusteRenal: "ClCr < 10: contraindicada.",
            efeitosAdversos: "Diarreia, náusea, dispepsia, vulvovaginite, cefaleia; raros: anafilaxia, colite por C. difficile.",
            interacoes: "Metoclopramida (menos efeito); alimento atrasa a absorção.",
            fonteRevisao: AD_URO_FONTE("Monuril (fosfomicina trometamol)")
        }
    },
    "ad_nitrofurantoina_100": {
        cat: "ad-cat-urologico", nome: "Nitrofurantoína 100 mg (Macrodantina)", apres: "Cápsula 100 mg",
        kw: "nitrofurantoina macrodantina cistite itu infeccao urinaria baixa",
        calc: () => ({ v: "1 cáps 6/6h", r: `${AD_URO_UO}1) NITROFURANTOÍNA 100 MG ------------------- 1 CX\nTOMAR 1 CÁPSULA, VIA ORAL, COM ALIMENTO, DE 6/6 HORAS, POR 7 DIAS.` }),
        detalhes: { indicacao: "Cistite não complicada.", dose: "100 mg de 6/6 horas por 7 dias (manual do PS e bula: 7 a 10 dias).", atencao: "Contraindicada na insuficiência renal moderada ou grave e no fim da gestação (38 a 42 semanas). Tomar com alimento." },
        ficha: {
            apresentacoes: "Cápsula 100 mg.",
            indicacoes: "Infecções urinárias por germes sensíveis.",
            dose: "100 mg de 6/6 horas por 7 a 10 dias. Profilaxia: 100 mg ao deitar.",
            via: "Oral, com alimento.",
            contraindicacoes: "Alergia; anúria, oligúria, insuficiência renal moderada ou significativa; hepatite prévia por nitrofurantoína; gestação de 38 a 42 semanas; amamentação; menores de 1 mês.",
            idosos: "Cautela; monitorar a função renal.",
            efeitosAdversos: "Náusea, vômito, cefaleia, diarreia; raros: reação pulmonar (pneumonite, fibrose), hepatite, neuropatia, anafilaxia.",
            interacoes: "Antiácidos com magnésio (menos absorção); probenecida; anticoncepcional oral.",
            fonteRevisao: AD_URO_FONTE("Macrodantina (nitrofurantoína)")
        }
    },
    "ad_cefuroxima_250_itu": {
        cat: "ad-cat-urologico", nome: "Cefuroxima 500 mg (Cistite na Gestante)", apres: "Comprimido 500 mg (Zinnat)",
        kw: "cefuroxima 500 zinnat cistite gestante gravida itu infeccao urinaria",
        calc: () => ({ v: "1 cp 12/12h", r: `${AD_URO_UO}1) CEFUROXIMA 500 MG ------------------------ 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, COM ALIMENTO, DE 12/12 HORAS, POR 7 DIAS.` }),
        detalhes: { indicacao: "Cistite na gestante.", dose: "500 mg de 12/12 horas por 7 dias (padrão JR MED, definido pelo Dr. Jonas; bula: ITU 125 mg de 12/12 horas, maior dose do adulto 500 mg de 12/12 horas).", atencao: "Alergia grave a betalactâmico: não usar. Gestante com cistite: urocultura de controle." },
        ficha: {
            apresentacoes: "Comprimido 250 e 500 mg; suspensão 250 mg/5 mL.",
            indicacoes: "Infecções urinárias, respiratórias, otite, pele.",
            dose: "ITU: 125 mg de 12/12 horas (bula). Maior dose do adulto: 500 mg de 12/12 horas.",
            via: "Oral, com alimento.",
            contraindicacoes: "Alergia a cefalosporinas; alergia grave a outros betalactâmicos.",
            gestacao: "Usar se o benefício superar o risco.",
            ajusteRenal: "Reduzir conforme o ClCr.",
            efeitosAdversos: "Candidíase, cefaleia, diarreia, náusea; colite por C. difficile; anafilaxia (rara).",
            interacoes: "Antiácidos; probenecida; anticoagulante oral; anticoncepcional.",
            fonteRevisao: AD_URO_FONTE("Zinnat (cefuroxima)")
        }
    },
    "ad_fenazopiridina_200": {
        cat: "ad-cat-urologico", nome: "Fenazopiridina 200 mg (Pyridium)", apres: "Comprimido 200 mg",
        kw: "fenazopiridina pyridium analgesico urinario ardor disuria cistite",
        calc: () => ({ v: "1 cp 8/8h", r: `${AD_URO_UO}1) FENAZOPIRIDINA 200 MG -------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, APÓS AS REFEIÇÕES, DE 8/8 HORAS, POR 2 DIAS. A URINA FICA LARANJA-AVERMELHADA.` }),
        detalhes: { indicacao: "Ardor ao urinar na cistite e na pielonefrite.", dose: "200 mg de 8/8 horas por 2 dias (manual do PS e bula: com antibiótico, no máximo 2 dias).", atencao: "Contraindicada em doença renal e hepática grave. Avisar que urina e fezes ficam alaranjadas." },
        ficha: {
            apresentacoes: "Comprimido 100 e 200 mg.",
            indicacoes: "Alívio da dor e ardor urinários.",
            dose: "200 mg de 8/8 horas, após as refeições; com antibiótico, no máximo 2 dias.",
            via: "Oral.",
            contraindicacoes: "Alergia; doença renal; doença hepática grave.",
            gestacao: "Só com orientação.",
            idosos: "Atenção à função renal.",
            efeitosAdversos: "Urina alaranjada, náusea, rash; raros: anemia hemolítica, metemoglobinemia, hepatite, lesão renal.",
            interacoes: "Interfere em exames de urina.",
            fonteRevisao: AD_URO_FONTE("Pyridium (fenazopiridina)")
        }
    },

    // ---------- Cólica renal (no PS) ----------
    "ad_tenoxicam_ev": {
        cat: "ad-cat-urologico", nome: "Tenoxicam 20 mg EV (Tilatil)", apres: "Frasco-ampola 20 mg + diluente 2 mL",
        kw: "tenoxicam tilatil aine endovenoso colica renal ureterolitiase gota lombalgia dor",
        calc: pac => adultoAvisoIdade(pac, 18, "Tenoxicam") || { v: "20 mg EV", r: `VIA ENDOVENOSA\n\n1) TENOXICAM 20 MG: RECONSTITUIR 1 FRASCO-AMPOLA COM O DILUENTE (2 ML) E FAZER EV EM BOLUS, AGORA.` },
        detalhes: { indicacao: "Cólica renal, crise de gota, lombalgia, cervicalgia (AINE de 1ª linha no PS).", dose: "20 mg EV agora (manual do PS e bula; gota: bula permite 40 mg por dia por 2 dias).", atencao: "Não usar com úlcera, sangramento digestivo, asma por AINE, insuficiência renal, gestação. Não é para infusão: fazer em bolus." },
        ficha: {
            apresentacoes: "Frasco-ampola 20 mg com ampola de diluente de 2 mL.",
            indicacoes: "Dor e inflamação: osteoartrose, artrite, gota, dor pós-operatória, partes moles.",
            dose: "20 mg 1 vez ao dia. Gota aguda: 40 mg por dia por 2 dias e depois 20 mg por 5 dias.",
            via: "EV ou IM; usar logo após reconstituir; não recomendado em infusão.",
            contraindicacoes: "Alergia; asma, rinite ou urticária por AAS/AINE; gastrite ou úlcera; menores de 18 anos.",
            gestacao: "Evitar (categoria D no 3º trimestre).",
            idosos: "Mesma dose; monitorar rim e coração.",
            efeitosAdversos: "Dispepsia, náusea, cefaleia, tontura; raros: úlcera com perfuração, sangramento, Stevens-Johnson.",
            interacoes: "Outros AINEs e AAS; metotrexato; lítio; diuréticos poupadores de potássio; anti-hipertensivos; anticoagulantes.",
            fonteRevisao: AD_URO_FONTE("Tenoxicam (Tilatil)")
        }
    },
    "ad_morfina_ev": {
        cat: "ad-cat-urologico", nome: "Morfina 10 mg/mL EV (diluída 1 mg/mL)", apres: "Ampola 10 mg/mL (Dimorf)",
        kw: "morfina dimorf opioide endovenoso colica renal dor intensa refrataria",
        opcoes: [{ id: "bolus", rotulo: "EV lento" }, { id: "bic", rotulo: "Bomba (sedação contínua)" }],
        calc: (pac, op) => adultoAvisoIdade(pac, 18, "Morfina") || (op === "bic"
            /* protocolo de sedoanalgesia contínua do Dr. Jonas (12/2026): 50 mg em 50 mL = 1 mg/mL, 2 a 10 mg/h */
            ? { v: "2 a 10 mL/h", r: `VIA ENDOVENOSA\n\n1) MORFINA 10 MG/ML: 5 ML (50 MG) + 45 ML DE SF 0,9% (1 MG/ML), EM BOMBA DE INFUSÃO. CORRER 2 A 10 ML/H (2 A 10 MG/H), TITULANDO PELA DOR (BPS < 5 OU CPOT < 3). EVITAR NA INSUFICIÊNCIA RENAL.` } : null) || { v: "2 a 4 mg", r: `VIA ENDOVENOSA\n\n1) MORFINA 10 MG/ML: 1 ML + 9 ML DE SG 5% (FICA 1 MG/ML). FAZER 2 A 4 ML (2 A 4 MG) EV LENTO, ATÉ DE 4/4 HORAS, SE DOR INTENSA.` },
        detalhes: { indicacao: "Cólica renal com dor refratária ou muito intensa (junto com o AINE).", dose: "2 a 4 mg EV até de 4/4 horas, diluída a 1 mg/mL (manual do PS; bula: 2 a 10 mg EV lento, máximo de 60 a 90 mg por dia). Bomba na ventilação mecânica (protocolo do Dr. Jonas, 12/2026): 50 mg em 50 mL (1 mg/mL), 2 a 10 mg/h; evitar na insuficiência renal (metabólito ativo acumula).", atencao: "Depressão respiratória e hipotensão: monitorar. Ter naloxona disponível. Cuidado com benzodiazepínico junto." },
        ficha: {
            apresentacoes: "Ampola 10 mg/mL (1 mL); também 1 mg/mL e 0,1 a 0,2 mg/mL (raqui/peridural).",
            indicacoes: "Dor aguda e crônica intensa.",
            dose: "EV: 2 a 10 mg por dose, injeção lenta, diluída. IM: 5 a 20 mg.",
            doseMaxima: "EV: 60 a 90 mg por dia.",
            via: "EV lenta (diluída), IM, peridural, raqui.",
            contraindicacoes: "Alergia a opioide; depressão respiratória; asma aguda; coma; choque; hipertensão intracraniana; íleo paralítico.",
            gestacao: "Categoria C; depressão respiratória no recém-nascido.",
            idosos: "Doses menores.",
            ajusteRenal: "Reduzir a dose inicial na insuficiência grave.",
            ajusteHepatico: "Reduzir a dose inicial na insuficiência grave.",
            efeitosAdversos: "Depressão respiratória (até 24 h), hipotensão, sedação, náusea, vômito, prurido, retenção urinária, constipação.",
            interacoes: "Benzodiazepínicos, álcool e outros depressores do SNC; IMAO (não usar).",
            fonteRevisao: AD_URO_FONTE("Dimorf injetável (morfina)")
        }
    },

    // ---------- Cálculo ureteral: alta ----------
    "ad_tansulosina_04": {
        cat: "ad-cat-urologico", nome: "Tansulosina 0,4 mg (Secotex)", apres: "Cápsula/comprimido 0,4 mg",
        kw: "tansulosina secotex alfabloqueador calculo ureteral ureterolitiase expulsao colica renal",
        calc: () => ({ v: "1 cp/dia", r: `${AD_URO_UO}1) TANSULOSINA 0,4 MG ----------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, POR 4 SEMANAS. NÃO PARTIR NEM MASTIGAR.` }),
        detalhes: { indicacao: "Cálculo ureteral não complicado (ajuda a eliminar a pedra).", dose: "0,4 mg 1 vez ao dia por 4 a 6 semanas (manual do PS; bula: 0,4 mg por dia, para hiperplasia de próstata).", atencao: "Uso na pedra ureteral fora da bula. Tontura e hipotensão ao levantar. Contraindicada na insuficiência hepática grave e com cetoconazol." },
        ficha: {
            apresentacoes: "Comprimido de liberação prolongada 0,4 mg.",
            indicacoes: "Hiperplasia prostática benigna.",
            dose: "0,4 mg 1 vez ao dia.",
            via: "Oral; não partir.",
            contraindicacoes: "Alergia; hipotensão ortostática prévia; insuficiência hepática grave; uso com cetoconazol.",
            efeitosAdversos: "Tontura, ejaculação anormal; raros: síncope, angioedema, priapismo.",
            interacoes: "Cetoconazol (contraindicado); outros alfabloqueadores e anti-hipertensivos (hipotensão).",
            fonteRevisao: AD_URO_FONTE("Secotex (tansulosina)")
        }
    },

    // ---------- Uretrite no homem ----------
    "ad_ceftriaxona_500_im": {
        cat: "ad-cat-urologico", nome: "Ceftriaxona 500 mg IM (IST)", apres: "Frasco-ampola 500 mg + lidocaína 1% 2 mL",
        kw: "ceftriaxona rocefin intramuscular uretrite gonorreia ist doenca inflamatoria pelvica dip",
        calc: () => ({ v: "500 mg IM", r: `VIA INTRAMUSCULAR\n\n1) CEFTRIAXONA 500 MG: RECONSTITUIR COM O DILUENTE (LIDOCAÍNA 1%, 2 ML) E APLICAR IM PROFUNDO NO GLÚTEO, DOSE ÚNICA.` }),
        detalhes: { indicacao: "Uretrite no homem (com azitromicina 1 g) e doença inflamatória pélvica (com doxiciclina e metronidazol).", dose: "500 mg IM dose única (manual do PS; a bula do Rocefin IM traz 250 mg na gonorreia).", atencao: "Tratar as parcerias sexuais. Sem relação sexual até 7 dias após a dose única. Quinolona não serve mais para gonorreia." },
        ficha: {
            apresentacoes: "Frasco-ampola 500 mg com ampola de lidocaína 1% (2 mL).",
            indicacoes: "Infecções por germes sensíveis; gonorreia.",
            dose: "Gonorreia (bula): 250 mg IM dose única. Faixa geral: 1 a 2 g por dia.",
            via: "Somente IM com o diluente de lidocaína (nunca EV).",
            contraindicacoes: "Alergia a cefalosporinas ou à lidocaína.",
            gestacao: "Cautela no 1º trimestre.",
            ajusteRenal: "ClCr < 10: no máximo 2 g por dia.",
            efeitosAdversos: "Diarreia, rash, eosinofilia, elevação de enzimas hepáticas; graves: anafilaxia, anemia hemolítica, colite.",
            interacoes: "Aminoglicosídeos; anticoagulantes orais.",
            fonteRevisao: AD_URO_FONTE("Rocefin IM (ceftriaxona)")
        }
    },
    "ad_azitromicina_1g": {
        cat: "ad-cat-urologico", nome: "Azitromicina 1 g Dose Única (IST)", apres: "Comprimido 500 mg",
        kw: "azitromicina uretrite clamidia gonorreia ist dose unica",
        calc: () => ({ v: "2 cp", r: `${AD_URO_UO}1) AZITROMICINA 500 MG ---------------------- 1 CX\nTOMAR 2 COMPRIMIDOS (1 G), VIA ORAL, DE UMA VEZ, DOSE ÚNICA.` }),
        detalhes: { indicacao: "Uretrite no homem (com ceftriaxona 500 mg IM).", dose: "1 g dose única (manual do PS).", atencao: "Tratar as parcerias sexuais. QT longo." },
        ficha: Object.assign({}, AD_FICHA_AZITRO, { dose: "IST (uretrite, cervicite por clamídia): 1 g dose única. Vias aéreas: 500 mg 1 vez ao dia por 3 dias.", fonteRevisao: AD_URO_FONTE("Azitromicina 500 mg") })
    },

    "ad_norfloxacino_400": {
        cat: "ad-cat-urologico", nome: "Norfloxacino 400 mg", apres: "Comprimido 400 mg",
        kw: "norfloxacino floxacin quinolona cistite itu infeccao urinaria",
        opcoes: [{ id: "3", rotulo: "3 dias" }, { id: "5", rotulo: "5 dias" }],
        calc: (pac, op) => { const d = op === "5" ? 5 : 3; return adultoAvisoIdade(pac, 18, "Norfloxacino") || { v: "1 cp 12/12h", r: `${AD_URO_UO}1) NORFLOXACINO 400 MG ---------------------- ${d * 2} CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, POR ${d} DIAS.` }; },
        detalhes: { indicacao: "Cistite não complicada (segunda linha).", dose: "400 mg de 12/12 horas por 3 ou 5 dias (Guia da UPA e bula: 400 mg de 12/12 horas por 3 a 7 dias).", atencao: "Quinolona: evitar em menor de 18 anos, gestação e amamentação; risco de tendinite e QT longo. Antiácido e ferro: separar 2 horas." },
        ficha: {
            apresentacoes: "Comprimido 400 mg.",
            indicacoes: "Infecção urinária (cistite aguda não complicada; infecção urinária crônica recidivante).",
            dose: "Cistite aguda não complicada: 400 mg de 12/12 horas por 3 a 7 dias. Infecção recidivante: 400 mg de 12/12 horas, até 12 semanas.",
            via: "Oral.",
            contraindicacoes: "Alergia ao norfloxacino ou a outras quinolonas.",
            fonteRevisao: AD_UPA_FONTE("Floxacin (norfloxacino)", "70")
        }
    }
});
