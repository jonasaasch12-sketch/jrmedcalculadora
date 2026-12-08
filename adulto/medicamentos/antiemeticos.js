// =====================================================
// ADULTO · ANTIEMÉTICOS (náuseas e vômitos) — cat: "ad-cat-antiemeticos" (12/2026, pedido do Dr. Jonas).
// Fonte de cada card: bula do fabricante lida no Consulta Remédios (consultaremedios.com.br), consultada em 12/2026.
// Dose de casa: 1 unidade por vez (padrão JR MED); a faixa da bula fica na ficha. Injetáveis com escolha EV ou IM quando a bula permite.
// Preparo dos injetáveis no padrão da pediatria (medicamentos/vomitos.js): ondansetrona em 100 mL de SF 0,9%, bromoprida em 20 mL.
// =====================================================
const AD_UO = "USO ORAL\n\n";
const AD_CR = "via Consulta Remédios, consultada em 12/2026";
const AD_EV_IM = [{ id: "ev", rotulo: "EV" }, { id: "im", rotulo: "IM" }];

registrarMedicamentosAdulto({
    // ---------- Náuseas e vômitos (ambulatorial) ----------
    "ad_ondansetrona_8_cp": {
        cat: "ad-cat-antiemeticos", nome: "Ondansetrona Comprimido", apres: "Comprimido revestido 4 mg ou 8 mg",
        kw: "ondansetrona zofran vonau comprimido 4 mg 8 mg nausea vomito enjoo antiemetico",
        opcoes: [{ id: "8", rotulo: "8 mg" }, { id: "4", rotulo: "4 mg" }],
        calc: (pac, opcao) => adultoAvisoIdade(pac, 12, "Ondansetrona comprimido") || { v: `1 cp ${opcao === "4" ? 4 : 8} mg`, r: `${AD_UO}1) ONDANSETRONA ${opcao === "4" ? 4 : 8} MG ----------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 8/8 HORAS, SE NÁUSEAS OU VÔMITOS.` },
        detalhes: { indicacao: "Náuseas e vômitos.", dose: "4 mg ou 8 mg (escolha no card), 1 comprimido de 8/8 horas (padrão JR MED; bula: 8 mg de 12/12 h na quimioterapia, até 3 vezes ao dia na radioterapia).", atencao: "Prolonga o QT (dose-dependente). Hepatopatia moderada/grave: no máximo 8 mg por dia. Evitar no 1º trimestre." },
        ficha: {
            apresentacoes: "Comprimido revestido 4 mg e 8 mg.",
            indicacoes: "Prevenção e tratamento de náuseas e vômitos (quimioterapia, radioterapia e pós-operatório).",
            dose: "Quimio/radioterapia: 8 mg 1 a 2 h antes e depois 8 mg de 12/12 h, por até 5 dias. Quimioterapia muito emetogênica: até 24 mg em dose única com dexametasona. Pós-operatório: 16 mg 1 h antes da anestesia.",
            via: "Oral.",
            intervalo: "12/12 horas (quimioterapia) a 8/8 horas (radioterapia). O app prescreve de 8/8 horas, se náuseas ou vômitos.",
            contraindicacoes: "Alergia à ondansetrona; uso junto com apomorfina.",
            gestacao: "Não usar no 1º trimestre (suspeita de fenda orofacial); contracepção eficaz em idade fértil. Não amamentar durante o uso.",
            idosos: "Sem ajuste; a partir de 75 anos o efeito no QT é maior.",
            ajusteRenal: "Não precisa.",
            ajusteHepatico: "Insuficiência moderada ou grave: no máximo 8 mg por dia.",
            efeitosAdversos: "Cefaleia, constipação, prolongamento do QT.",
            interacoes: "Apomorfina (contraindicada); tramadol (menos analgesia); ISRS e IRSN (síndrome serotoninérgica); carbamazepina, fenitoína e rifampicina (menos efeito).",
            fonteRevisao: `Bula Cloridrato de Ondansetrona (Blau, comprimido), ${AD_CR}.`
        }
    },
    "ad_ondansetrona_8_odt": {
        cat: "ad-cat-antiemeticos", nome: "Ondansetrona Orodispersível (Vonau Flash)", apres: "Comprimido orodispersível 4 mg ou 8 mg",
        kw: "ondansetrona vonau flash orodispersivel sublingual 4 mg 8 mg nausea vomito enjoo antiemetico",
        opcoes: [{ id: "8", rotulo: "8 mg" }, { id: "4", rotulo: "4 mg" }],
        calc: (pac, opcao) => adultoAvisoIdade(pac, 11, "Ondansetrona orodispersível") || { v: `1 cp ${opcao === "4" ? 4 : 8} mg`, r: `${AD_UO}1) ONDANSETRONA ${opcao === "4" ? 4 : 8} MG (COMPRIMIDO ORODISPERSÍVEL) -- 1 CX\nCOLOCAR 1 COMPRIMIDO SOBRE A LÍNGUA, DE 8/8 HORAS, SE NÁUSEAS OU VÔMITOS.` },
        detalhes: { indicacao: "Náuseas e vômitos, quando engolir é difícil.", dose: "4 mg ou 8 mg (escolha no card), 1 comprimido de 8/8 horas (padrão JR MED; bula: 8 mg 2 a 3 vezes ao dia conforme a indicação).", atencao: "Dissolve na língua, sem água. Prolonga o QT. Contém fenilalanina (fenilcetonúria)." },
        ficha: {
            apresentacoes: "Comprimido orodispersível 4 mg e 8 mg.",
            indicacoes: "Prevenção e tratamento de náuseas e vômitos (quimioterapia, radioterapia e pós-operatório).",
            dose: "Quimioterapia moderada: 8 mg 30 min antes e 8 h depois; depois 8 mg de 12/12 h por 1 a 2 dias. Quimioterapia muito emetogênica: 24 mg em dose única. Radioterapia: 8 mg 3 vezes ao dia.",
            via: "Oral: pôr na ponta da língua com as mãos secas e deixar dissolver; engolir com a saliva (não precisa de água).",
            intervalo: "8/8 a 12/12 horas. O app prescreve de 8/8 horas, se náuseas ou vômitos.",
            contraindicacoes: "Alergia aos componentes; uso junto com apomorfina. Comprimido de 8 mg: a partir de 11 anos.",
            gestacao: "Não usar no 1º trimestre; cautela na amamentação.",
            idosos: "Sem ajuste; evitar em arritmia cardíaca.",
            ajusteRenal: "Não precisa.",
            ajusteHepatico: "Insuficiência grave: no máximo 8 mg por dia.",
            efeitosAdversos: "Constipação, diarreia, cefaleia, prolongamento do QT. Contém fenilalanina.",
            interacoes: "Apomorfina (contraindicada); ISRS/IRSN e outros serotoninérgicos (síndrome serotoninérgica); tramadol (menos analgesia).",
            fonteRevisao: `Bula Vonau Flash (ondansetrona orodispersível), ${AD_CR}.`
        }
    },
    "ad_metoclopramida_10_cp": {
        cat: "ad-cat-antiemeticos", nome: "Metoclopramida 10 mg Comprimido", apres: "Comprimido 10 mg (Plasil)",
        kw: "metoclopramida plasil comprimido 10 mg nausea vomito enjoo antiemetico procinetico",
        calc: () => ({ v: "1 cp", r: `${AD_UO}1) METOCLOPRAMIDA 10 MG ------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 8/8 HORAS, 30 MINUTOS ANTES DAS REFEIÇÕES, SE NÁUSEAS OU VÔMITOS. USAR NO MÁXIMO POR 5 DIAS.` }),
        detalhes: { indicacao: "Náuseas e vômitos.", dose: "1 comprimido de 8/8 horas, antes das refeições (bula: 10 mg até 3 vezes ao dia).", atencao: "Máximo 30 mg por dia e 5 dias. Sintomas extrapiramidais (mais em jovens). Não usar em Parkinson ou epilepsia." },
        ficha: {
            apresentacoes: "Comprimido 10 mg.",
            indicacoes: "Náuseas e vômitos.",
            dose: "10 mg até 3 vezes ao dia, 30 minutos antes das refeições.",
            doseMaxima: "30 mg por dia; intervalo mínimo de 6 horas (mesmo se vomitar a dose). Náuseas e vômitos: no máximo 5 dias.",
            via: "Oral, com líquido.",
            intervalo: "8/8 horas (mínimo 6 horas).",
            contraindicacoes: "Hemorragia, obstrução ou perfuração gastrintestinal; discinesia tardia prévia por neuroléptico ou metoclopramida; feocromocitoma; uso com levodopa ou agonistas dopaminérgicos; doença de Parkinson; metemoglobinemia prévia ou deficiência de NADH citocromo-b5 redutase; epilepsia.",
            gestacao: "Pode ser usada se necessário (dados de mais de 1.000 gestantes no 1º trimestre sem malformação); perto do parto, risco de sintomas extrapiramidais no recém-nascido. Não usar na amamentação.",
            idosos: "Risco de discinesia tardia; considerar dose menor conforme rim, fígado e fragilidade.",
            ajusteRenal: "ClCr 15 a 60 mL/min: reduzir a dose diária em 50%. ClCr ≤ 15 mL/min: reduzir em 75%.",
            ajusteHepatico: "Insuficiência grave: reduzir a dose em 50%.",
            efeitosAdversos: "Sonolência (muito comum), sintomas extrapiramidais, discinesia tardia (uso prolongado), síndrome neuroléptica maligna, prolongamento do QT, aumento de prolactina.",
            interacoes: "Levodopa e agonistas dopaminérgicos (contraindicado); álcool e depressores do SNC (mais sedação); neurolépticos (mais efeito extrapiramidal); ISRS (síndrome serotoninérgica); digoxina (menos nível); ciclosporina (mais nível); fluoxetina e outros inibidores do CYP2D6 (mais exposição).",
            fonteRevisao: `Bula Cloridrato de Metoclopramida (comprimido 10 mg; referência Plasil), ${AD_CR}.`
        }
    },
    "ad_bromoprida_10_cap": {
        cat: "ad-cat-antiemeticos", nome: "Bromoprida 10 mg Cápsula", apres: "Cápsula 10 mg (Digesan)",
        kw: "bromoprida digesan capsula 10 mg nausea vomito enjoo antiemetico procinetico",
        calc: () => ({ v: "1 cáps", r: `${AD_UO}1) BROMOPRIDA 10 MG ----------------------- 1 CX\nTOMAR 1 CÁPSULA, VIA ORAL, DE 8/8 HORAS, SE NÁUSEAS OU VÔMITOS.` }),
        detalhes: { indicacao: "Náuseas e vômitos.", dose: "1 cápsula de 8/8 horas (bula: 10 mg de 8/8 ou 12/12 horas).", atencao: "Sintomas extrapiramidais (mais em jovens). Não usar em epilepsia. Contém tartrazina." },
        ficha: {
            apresentacoes: "Cápsula 10 mg.",
            indicacoes: "Náuseas, vômitos e distúrbios da motilidade gastrintestinal.",
            dose: "1 cápsula (10 mg) de 12/12 ou de 8/8 horas.",
            doseMaxima: "60 mg por dia.",
            via: "Oral.",
            intervalo: "8/8 a 12/12 horas.",
            contraindicacoes: "Hemorragia, obstrução ou perfuração gastrintestinal; epilepsia ou uso de remédios que causam reações extrapiramidais; feocromocitoma; alergia à procaína ou procainamida.",
            gestacao: "Sem estudos adequados: usar só se o benefício superar o risco. Passa para o leite.",
            idosos: "Discinesia tardia com uso prolongado.",
            ajusteRenal: "ClCr < 40 mL/min: começar com cerca de metade da dose.",
            efeitosAdversos: "Sonolência, inquietação, cansaço, reações extrapiramidais (mesmo após dose única), aumento de prolactina. Contém tartrazina.",
            interacoes: "Anticolinérgicos e opioides (menos efeito); sedativos, hipnóticos e álcool (mais sedação); IMAO (cautela em hipertensos); digoxina (menos absorção).",
            fonteRevisao: `Bula Digesan (bromoprida, cápsula), ${AD_CR}.`
        }
    },
    "ad_dramin_b6_cp": {
        cat: "ad-cat-antiemeticos", nome: "Dimenidrinato + Piridoxina Comprimido (Dramin B6)", apres: "Comprimido 50 mg + 10 mg",
        kw: "dramin b6 dimenidrinato piridoxina comprimido nausea vomito enjoo labirintite cinetose antiemetico",
        calc: pac => adultoAvisoIdade(pac, 12, "Dramin B6 comprimido") || { v: "1 cp", r: `${AD_UO}1) DIMENIDRINATO 50 MG + PIRIDOXINA 10 MG (DRAMIN B6) -- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 8/8 HORAS, SE NÁUSEAS OU VÔMITOS.` },
        detalhes: { indicacao: "Náuseas, vômitos e tontura.", dose: "1 comprimido de 8/8 horas (padrão JR MED; bula: 1 a 2 comprimidos a cada 4 horas).", atencao: "Máximo 8 comprimidos (400 mg) por dia. Dá sono: cuidado ao dirigir. Contraindicado na porfiria." },
        ficha: {
            apresentacoes: "Comprimido revestido 50 mg de dimenidrinato + 10 mg de cloridrato de piridoxina.",
            indicacoes: "Náuseas, vômitos e tontura.",
            dose: "Acima de 12 anos: 1 a 2 comprimidos a cada 4 horas.",
            doseMaxima: "8 comprimidos (400 mg de dimenidrinato) por dia.",
            via: "Oral, antes ou durante as refeições.",
            intervalo: "4 horas (o app prescreve de 8/8 horas).",
            contraindicacoes: "Alergia aos componentes; porfiria; menores de 12 anos.",
            gestacao: "Só com orientação médica. Passa para o leite.",
            idosos: "Sem cuidados especiais; dose de adulto.",
            ajusteRenal: "Não precisa.",
            ajusteHepatico: "Pode-se considerar dose menor.",
            efeitosAdversos: "Sonolência. Cautela em asma, glaucoma, enfisema e dificuldade para urinar.",
            interacoes: "Álcool, sedativos, tranquilizantes, IMAO e levodopa (evitar); ototóxicos (pode mascarar os sinais).",
            fonteRevisao: `Bula Dramin B6 (comprimido), ${AD_CR}.`
        }
    },
    "ad_dramin_50_cap": {
        cat: "ad-cat-antiemeticos", nome: "Dimenidrinato 50 mg Cápsula (Dramin)", apres: "Cápsula mole 50 mg",
        kw: "dramin capsgel dimenidrinato capsula 50 mg nausea vomito enjoo labirintite cinetose antiemetico",
        calc: pac => adultoAvisoIdade(pac, 12, "Dramin 50 mg na dose de adulto") || { v: "1 cáps", r: `${AD_UO}1) DIMENIDRINATO 50 MG (DRAMIN) ----------- 1 CX\nTOMAR 1 CÁPSULA, VIA ORAL, DE 8/8 HORAS, SE NÁUSEAS OU VÔMITOS.` },
        detalhes: { indicacao: "Náuseas, vômitos e tontura.", dose: "1 cápsula de 8/8 horas (padrão JR MED; bula: 1 a 2 cápsulas a cada 4 a 6 horas).", atencao: "Máximo 8 cápsulas (400 mg) por dia. Dá sono: cuidado ao dirigir. Contraindicado na porfiria." },
        ficha: {
            apresentacoes: "Cápsula mole 25 mg e 50 mg.",
            indicacoes: "Náuseas, vômitos e tontura.",
            dose: "Acima de 12 anos: 1 a 2 cápsulas de 50 mg a cada 4 a 6 horas.",
            doseMaxima: "400 mg (8 cápsulas de 50 mg) por dia.",
            via: "Oral.",
            intervalo: "4 a 6 horas (o app prescreve de 8/8 horas).",
            contraindicacoes: "Alergia aos componentes; porfiria; menores de 6 anos.",
            gestacao: "Só com orientação médica. Passa para o leite.",
            idosos: "Sem restrições especiais.",
            ajusteHepatico: "Pode-se considerar dose menor.",
            efeitosAdversos: "Sonolência (muito comum). Cautela em asma, glaucoma, enfisema e dificuldade para urinar.",
            interacoes: "Álcool, sedativos, tranquilizantes e IMAO (evitar); ototóxicos (pode mascarar os sinais).",
            fonteRevisao: `Bula Dramin (dimenidrinato, cápsula), ${AD_CR}.`
        }
    },

    // ---------- Náuseas e vômitos (hospitalar) ----------
    "ad_ondansetrona_ev": {
        cat: "ad-cat-antiemeticos", nome: "Ondansetrona Injetável", apres: "Ampola 2 mg/mL (4 mL = 8 mg)",
        kw: "ondansetrona zofran injetavel endovenoso ev intramuscular im ampola 4 mg 8 mg nausea vomito hospitalar",
        opcoes: [{ id: "ev8", rotulo: "EV 8 mg" }, { id: "ev4", rotulo: "EV 4 mg" }, { id: "im8", rotulo: "IM 8 mg" }, { id: "im4", rotulo: "IM 4 mg" }],
        calc: (pac, opcao) => {
            const mg = /4$/.test(opcao || "") ? 4 : 8, ml = mg / 2;
            return /^im/.test(opcao || "")
                ? { v: `${ml} mL IM`, r: `VIA INTRAMUSCULAR\n\n1) ONDANSETRONA 2 MG/ML: ${ml} ML (${mg} MG), IM PROFUNDO, DE 8/8 HORAS, SE NÁUSEAS OU VÔMITOS.` }
                : { v: `${ml} mL EV`, r: `VIA ENDOVENOSA\n\n1) ONDANSETRONA 2 MG/ML: ${ml} ML (${mg} MG) + 100 ML DE SF 0,9%, EV EM 15 MINUTOS, DE 8/8 HORAS, SE NÁUSEAS OU VÔMITOS.` };
        },
        detalhes: { indicacao: "Náuseas e vômitos.", dose: "4 mg (2 mL) ou 8 mg (4 mL) por dose, EV ou IM (escolha no card). EV sempre em 100 mL de SF 0,9% (padrão JR MED).", atencao: "Dose EV única máxima de 16 mg (a partir de 75 anos, 8 mg). Hepatopatia moderada/grave: no máximo 8 mg por dia. Prolonga o QT." },
        ficha: {
            apresentacoes: "Solução injetável 2 mg/mL: ampolas de 2 mL (4 mg) e 4 mL (8 mg).",
            indicacoes: "Náuseas e vômitos (quimioterapia, radioterapia e pós-operatório).",
            dose: "Quimio/radioterapia: 8 mg EV ou IM antes; depois 2 doses de 8 mg com 2 a 4 horas de intervalo (ou 1 mg/h por até 24 h). Quimioterapia muito emetogênica: até 16 mg EV. Pós-operatório: 4 mg em dose única.",
            doseMaxima: "Dose EV única de no máximo 16 mg; a partir de 75 anos, dose inicial de no máximo 8 mg.",
            via: "Intravenosa ou intramuscular (escolha no card).",
            diluicao: "Até 8 mg pode ir sem diluir (EV lento em pelo menos 30 segundos ou IM). Acima de 8 mg: diluir em 50 a 100 mL de SF 0,9% ou SG 5%. Idosos: diluir sempre. O app dilui em 100 mL de SF 0,9% (padrão do Dr. Jonas).",
            infusao: "Diluída: em pelo menos 15 minutos.",
            intervalo: "O app prescreve de 8/8 horas, se náuseas ou vômitos.",
            contraindicacoes: "Alergia à ondansetrona; uso junto com apomorfina.",
            gestacao: "Não recomendada na gravidez (fenda orofacial no 1º trimestre); contracepção por até 2 dias após. Não amamentar durante o uso.",
            idosos: "Diluir e infundir em 15 minutos; a partir de 75 anos, dose inicial de no máximo 8 mg (efeito maior no QT).",
            ajusteRenal: "Não precisa.",
            ajusteHepatico: "Insuficiência moderada ou grave: no máximo 8 mg por dia (EV ou oral).",
            efeitosAdversos: "Prolongamento do QT (dose-dependente), arritmias e convulsão (incomuns), reação alérgica grave (rara).",
            interacoes: "Apomorfina (contraindicada); tramadol; ISRS e IRSN; carbamazepina, fenitoína e rifampicina.",
            fonteRevisao: `Bula Zofran (ondansetrona injetável), ${AD_CR}.`
        }
    },
    "ad_metoclopramida_ev": {
        cat: "ad-cat-antiemeticos", nome: "Metoclopramida Injetável (Plasil)", apres: "Ampola 5 mg/mL (2 mL = 10 mg)",
        kw: "metoclopramida plasil injetavel endovenoso ev intramuscular im ampola 10 mg nausea vomito hospitalar",
        opcoes: AD_EV_IM,
        calc: (pac, opcao) => opcao === "im"
            ? { v: "2 mL IM", r: `VIA INTRAMUSCULAR\n\n1) METOCLOPRAMIDA 5 MG/ML: 2 ML (10 MG), IM LENTO, DE 8/8 HORAS, SE NÁUSEAS OU VÔMITOS.` }
            : { v: "2 mL EV", r: `VIA ENDOVENOSA\n\n1) METOCLOPRAMIDA 5 MG/ML: 2 ML (10 MG) + 100 ML DE SF 0,9%, EV EM 15 MINUTOS, DE 8/8 HORAS, SE NÁUSEAS OU VÔMITOS.` },
        detalhes: { indicacao: "Náuseas e vômitos.", dose: "1 ampola (10 mg) de 8/8 horas, EV ou IM. EV diluída em 100 mL de SF 0,9% (padrão JR MED).", atencao: "EV em no mínimo 3 minutos (diluída: 15 minutos). Intervalo mínimo de 6 horas. Sintomas extrapiramidais (mais em jovens). Não usar em Parkinson ou epilepsia." },
        ficha: {
            apresentacoes: "Solução injetável 5 mg/mL, ampola de 2 mL (10 mg).",
            indicacoes: "Náuseas e vômitos.",
            dose: "1 ampola a cada 8 horas, IM ou EV.",
            via: "Intravenosa ou intramuscular (escolha no card). Não misturar com outros remédios na mesma aplicação.",
            diluicao: "A bula permite EV direto. O app dilui em 100 mL de SF 0,9% (padrão do Dr. Jonas).",
            infusao: "EV lento, em no mínimo 3 minutos (o app: 100 mL em 15 minutos). IM lento.",
            intervalo: "8/8 horas (no mínimo 6 horas entre as doses).",
            contraindicacoes: "Hemorragia, obstrução ou perfuração gastrintestinal; epilepsia; feocromocitoma; discinesia tardia prévia; uso com levodopa ou agonistas dopaminérgicos; doença de Parkinson; metemoglobinemia prévia.",
            gestacao: "Só com orientação médica. Não usar na amamentação.",
            idosos: "Considerar dose menor conforme rim, fígado e fragilidade.",
            ajusteRenal: "Insuficiência moderada a grave: reduzir a dose diária em 50%; grave: em 75%.",
            ajusteHepatico: "Insuficiência grave: reduzir a dose em 50%.",
            efeitosAdversos: "Sonolência, sintomas extrapiramidais (mesmo após dose única), síndrome neuroléptica maligna, torsade de pointes. Contém metabissulfito (alergia).",
            interacoes: "Levodopa e agonistas dopaminérgicos (contraindicado); álcool e depressores do SNC; neurolépticos; digoxina; ciclosporina; fluoxetina; mivacúrio e suxametônio (bloqueio neuromuscular mais longo).",
            fonteRevisao: `Bula Plasil (metoclopramida injetável), ${AD_CR}.`
        }
    },
    "ad_bromoprida_ev": {
        cat: "ad-cat-antiemeticos", nome: "Bromoprida Injetável", apres: "Ampola 5 mg/mL (2 mL = 10 mg)",
        kw: "bromoprida digesan injetavel endovenoso ev intramuscular im ampola 10 mg nausea vomito hospitalar",
        opcoes: AD_EV_IM,
        calc: (pac, opcao) => opcao === "im"
            ? { v: "2 mL IM", r: `VIA INTRAMUSCULAR\n\n1) BROMOPRIDA 5 MG/ML: 2 ML (10 MG), IM PROFUNDO, DE 12/12 HORAS, SE NÁUSEAS OU VÔMITOS.` }
            : { v: "2 mL EV", r: `VIA ENDOVENOSA\n\n1) BROMOPRIDA 5 MG/ML: 2 ML (10 MG) + 20 ML DE SF 0,9%, EV LENTO EM MAIS DE 3 MINUTOS, DE 12/12 HORAS, SE NÁUSEAS OU VÔMITOS.` },
        detalhes: { indicacao: "Náuseas e vômitos.", dose: "1 ampola (10 mg) de 12/12 horas, EV ou IM (bula: 1 a 2 ampolas por dia).", atencao: "EV lento (mais de 3 minutos): rápido dá ansiedade e agitação. Sintomas extrapiramidais. Não usar em epilepsia." },
        ficha: {
            apresentacoes: "Solução injetável em ampola (10 mg por ampola). A concentração 5 mg/mL (2 mL) é a usada na pediatria do app; a página da bula lida não traz o mL.",
            indicacoes: "Náuseas, vômitos e distúrbios da motilidade gastrintestinal.",
            dose: "1 a 2 ampolas (10 a 20 mg) por dia, EV ou IM.",
            doseMaxima: "2 ampolas (20 mg) por dia pela via injetável.",
            via: "Intravenosa ou intramuscular profunda (deltoide ou glúteo) (escolha no card).",
            diluicao: "EV: diluir em SF 0,9% ou SG 5%. O app usa 20 mL (mesmo volume da pediatria).",
            infusao: "EV lento, em mais de 3 minutos.",
            intervalo: "12/12 horas (o app).",
            contraindicacoes: "Hemorragia, obstrução ou perfuração gastrintestinal; epilepsia ou uso de remédios que causam reações extrapiramidais; feocromocitoma; alergia à procaína ou procainamida.",
            gestacao: "Categoria C: usar só se o benefício superar o risco. Passa para o leite.",
            idosos: "Discinesia tardia com uso prolongado.",
            ajusteRenal: "ClCr < 40 mL/min: começar com cerca de metade da dose.",
            ajusteHepatico: "Sem ajuste descrito.",
            efeitosAdversos: "Sonolência, reações extrapiramidais; EV rápido: ansiedade, agitação e sonolência.",
            interacoes: "Anticolinérgicos e opioides (menos efeito); sedativos e álcool (mais sedação); IMAO; digoxina.",
            fonteRevisao: `Bula Bromoprida (referência Digesan; cápsula, solução oral e injetável), ${AD_CR}.`
        }
    },
    "ad_dramin_b6_dl_ev": {
        cat: "ad-cat-antiemeticos", nome: "Dimenidrinato + Piridoxina Injetável (Dramin B6 DL)", apres: "Ampola 10 mL (30 mg de dimenidrinato)",
        kw: "dramin b6 dl dimenidrinato piridoxina injetavel endovenoso ev ampola nausea vomito labirintite hospitalar",
        calc: () => ({ v: "1 amp EV", r: `VIA ENDOVENOSA\n\n1) DIMENIDRINATO 3 MG/ML + PIRIDOXINA 5 MG/ML (DRAMIN B6 DL): 1 AMPOLA (10 ML) + 10 ML DE SF 0,9%, EV LENTO EM NO MÍNIMO 2 MINUTOS, DE 8/8 HORAS, SE NÁUSEAS OU VÔMITOS.` }),
        detalhes: { indicacao: "Náuseas, vômitos e tontura.", dose: "1 ampola diluída em 10 mL de SF 0,9%, de 8/8 horas se necessário (padrão JR MED; bula: a cada 4 a 6 horas).", atencao: "Só EV. Contraindicado na intolerância hereditária à frutose e na porfiria. Contém açúcar (diabéticos). Dá sono." },
        ficha: {
            apresentacoes: "Solução injetável, ampola de 10 mL: por mL, 3 mg de dimenidrinato + 5 mg de piridoxina + glicose e frutose (1 ampola = 30 mg de dimenidrinato).",
            indicacoes: "Náuseas, vômitos e tontura.",
            dose: "1 ampola diluída em 10 mL de SF 0,9%, a cada 4 a 6 horas, se necessário.",
            via: "Somente intravenosa.",
            diluicao: "10 mL de SF 0,9%.",
            infusao: "Lenta, em no mínimo 2 minutos.",
            intervalo: "4 a 6 horas (o app prescreve de 8/8 horas).",
            contraindicacoes: "Alergia aos componentes; porfiria; intolerância hereditária à frutose; menores de 2 anos.",
            gestacao: "Só com orientação médica.",
            idosos: "Sem cuidados especiais.",
            ajusteRenal: "Usar com precaução.",
            ajusteHepatico: "Pode-se considerar dose menor; cautela em doença hepática ou acidose.",
            efeitosAdversos: "Sonolência. Cautela em gota, asma, glaucoma, enfisema e dificuldade para urinar. Contém açúcar.",
            interacoes: "Álcool, sedativos, tranquilizantes, IMAO e levodopa (evitar); ototóxicos (pode mascarar os sinais).",
            fonteRevisao: `Bula Dramin B6 DL (solução injetável), ${AD_CR}.`
        }
    }
});
