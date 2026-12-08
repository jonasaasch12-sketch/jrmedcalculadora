// =====================================================
// ADULTO · GINECOLÓGICAS E IST — cat: "ad-cat-gineco" (12/2026, pedido do Dr. Jonas: "pegar todo o material de dose" do manual do PS).
// Doses e durações: Manual de Prescrição Pronto Socorro (Medroute, p. 84 a 90 e 102), enviado pelo Dr. Jonas. Ficha: bula via Consulta Remédios.
// =====================================================
const AD_GIN_CR = "via Consulta Remédios, consultada em 12/2026";
const AD_GIN_PS = "Manual de Prescrição Pronto Socorro (Medroute, p. 84 a 90 e 102), enviado pelo Dr. Jonas em 12/2026";
const AD_GIN_UO = "USO ORAL\n\n";
const AD_GIN_VAG = "USO VAGINAL\n\n";
const AD_GIN_FONTE = (bula) => `Dose e duração: ${AD_GIN_PS}. Ficha: bula ${bula}, ${AD_GIN_CR}.`;

const AD_FICHA_METRONIDAZOL = {
    apresentacoes: "Comprimido 250 mg e 400 mg; gel vaginal 100 mg/g (5 g = 500 mg); injetável.",
    indicacoes: "Tricomoníase, vaginose bacteriana (Gardnerella), anaeróbios, giardíase, amebíase.",
    dose: "Tricomoníase: 2 g dose única (ou 400 mg 2 vezes ao dia por 7 dias). Vaginose: 400 a 500 mg 2 vezes ao dia por 7 dias (ou 2 g no dia 1 e no dia 3). Parceiro: 2 g dose única.",
    via: "Oral.",
    contraindicacoes: "Alergia a imidazólicos; QT longo ou arritmia recente; amamentação.",
    gestacao: "Avaliar com cuidado (atravessa a placenta); na gestante, preferir via vaginal (manual).",
    ajusteRenal: "Sem ajuste.",
    efeitosAdversos: "Náusea, gosto metálico, diarreia, cefaleia; neuropatia, convulsão; urina escura.",
    interacoes: "Álcool (efeito dissulfiram, até 1 dia depois); varfarina; lítio; dissulfiram.",
    fonteRevisao: AD_GIN_FONTE("Flagyl / metronidazol")
};

registrarMedicamentosAdulto({
    // ---------- Candidíase vulvovaginal ----------
    "ad_fluconazol_150": {
        cat: "ad-cat-gineco", nome: "Fluconazol 150 mg", apres: "Cápsula 150 mg (Zoltec)",
        kw: "fluconazol zoltec antifungico candidiase vaginal corrimento",
        opcoes: [{ id: "1", rotulo: "Dose única" }, { id: "3", rotulo: "3 doses (intensa)" }],
        calc: (pac, opcao) => opcao === "3"
            ? { v: "1 cáps 72/72h", r: `${AD_GIN_UO}1) FLUCONAZOL 150 MG ------------------------ 3 CÁPS\nTOMAR 1 CÁPSULA, VIA ORAL, A CADA 72 HORAS, NO TOTAL DE 3 DOSES (HOJE, DAQUI A 3 DIAS E DAQUI A 6 DIAS).` }
            : { v: "1 cáps", r: `${AD_GIN_UO}1) FLUCONAZOL 150 MG ------------------------ 1 CÁPS\nTOMAR 1 CÁPSULA, VIA ORAL, DOSE ÚNICA.` },
        detalhes: { indicacao: "Candidíase vulvovaginal: dose única nos sintomas leves; 3 doses (com miconazol creme) nos sintomas intensos.", dose: "150 mg dose única ou a cada 72 horas por 3 doses (manual do PS; bula: 150 mg dose única).", atencao: "Gestante e lactante: só tratamento vaginal (oral contraindicado no manual). Não usar com cisaprida, pimozida, quinidina, eritromicina. Não tratar parceiro assintomático." },
        ficha: {
            apresentacoes: "Cápsula 50, 100 e 150 mg; solução EV 2 mg/mL.",
            indicacoes: "Candidíase vaginal, oral, sistêmica; criptococose.",
            dose: "Candidíase vaginal: 150 mg dose única. Recorrente: 150 mg 1 vez por mês por 4 a 12 meses.",
            via: "Oral.",
            contraindicacoes: "Alergia a azóis; uso com cisaprida, terfenadina, astemizol, pimozida, quinidina, eritromicina.",
            gestacao: "Evitar.",
            ajusteRenal: "Dose única de 150 mg: sem ajuste. Uso repetido com ClCr ≤ 50: metade da dose.",
            efeitosAdversos: "Cefaleia, dor abdominal, náusea, diarreia, rash; raros: hepatotoxicidade, QT longo, Stevens-Johnson.",
            interacoes: "Varfarina, sulfonilureias, estatinas, fenitoína, ciclosporina, tacrolimo, amiodarona.",
            fonteRevisao: AD_GIN_FONTE("Fluconazol (Zoltec)")
        }
    },
    "ad_miconazol_vaginal": {
        cat: "ad-cat-gineco", nome: "Miconazol 2% Creme Vaginal", apres: "Creme vaginal 20 mg/g com aplicador",
        kw: "miconazol gyno daktarin creme vaginal candidiase corrimento gestante",
        opcoes: [{ id: "7", rotulo: "7 noites" }, { id: "10", rotulo: "10 noites" }],
        calc: (pac, opcao) => ({ v: "1 aplic/noite", r: `${AD_GIN_VAG}1) MICONAZOL 2% CREME VAGINAL --------------- 1 BISNAGA\nAPLICAR 1 APLICADOR CHEIO (5 G) NA VAGINA, AO DEITAR, POR ${opcao === "10" ? 10 : 7} NOITES. NÃO PARAR DURANTE A MENSTRUAÇÃO.` }),
        detalhes: { indicacao: "Candidíase vulvovaginal: 7 noites (leve) ou 10 noites junto com fluconazol (intensa). Gestante e lactante: só via vaginal.", dose: "1 aplicador à noite por 7 ou 10 noites (manual do PS; bula: 14 noites).", atencao: "Pode danificar preservativo e diafragma de látex." },
        ficha: {
            apresentacoes: "Creme vaginal 2%.",
            indicacoes: "Candidíase vulvovaginal.",
            dose: "1 aplicador (5 g) ao deitar por 14 dias.",
            doseMaxima: "1 aplicador por dia.",
            via: "Vaginal.",
            contraindicacoes: "Alergia ao miconazol.",
            gestacao: "Só com orientação (é a via indicada na gestante).",
            efeitosAdversos: "Prurido, ardor, irritação vaginal.",
            interacoes: "Varfarina, hipoglicemiantes, fenitoína; látex.",
            fonteRevisao: AD_GIN_FONTE("Nitrato de miconazol creme vaginal")
        }
    },

    // ---------- Vaginose, tricomoníase ----------
    "ad_metronidazol_250_12h": {
        cat: "ad-cat-gineco", nome: "Metronidazol 250 mg: 2 cp de 12/12 h", apres: "Comprimido 250 mg",
        kw: "metronidazol flagyl vaginose bacteriana gardnerella doenca inflamatoria pelvica dip corrimento",
        opcoes: [{ id: "7", rotulo: "7 dias (vaginose)" }, { id: "14", rotulo: "14 dias (DIP)" }],
        calc: (pac, opcao) => ({ v: "2 cp 12/12h", r: `${AD_GIN_UO}1) METRONIDAZOL 250 MG ---------------------- ${opcao === "14" ? 3 : 2} CX\nTOMAR 2 COMPRIMIDOS (500 MG), VIA ORAL, DE 12/12 HORAS, POR ${opcao === "14" ? 14 : 7} DIAS. NÃO BEBER ÁLCOOL ATÉ 1 DIA DEPOIS DO FIM.` }),
        detalhes: { indicacao: "Vaginose bacteriana (7 dias); doença inflamatória pélvica, com ceftriaxona e doxiciclina (14 dias).", dose: "500 mg de 12/12 horas (manual do PS; bula: 400 a 500 mg 2 vezes ao dia por 7 dias).", atencao: "Álcool: reação tipo dissulfiram. Gestante com vaginose: preferir gel vaginal. Não precisa tratar parceiro homem na vaginose." },
        ficha: Object.assign({}, AD_FICHA_METRONIDAZOL)
    },
    "ad_metronidazol_2g": {
        cat: "ad-cat-gineco", nome: "Metronidazol 2 g Dose Única (Tricomoníase)", apres: "Comprimido 250 mg",
        kw: "metronidazol flagyl tricomoniase tricomonas dose unica ist",
        calc: () => ({ v: "8 cp", r: `${AD_GIN_UO}1) METRONIDAZOL 250 MG ---------------------- 1 CX\nTOMAR 8 COMPRIMIDOS (2 G), VIA ORAL, DE UMA VEZ, DOSE ÚNICA. NÃO BEBER ÁLCOOL ATÉ 1 DIA DEPOIS.` }),
        detalhes: { indicacao: "Tricomoníase.", dose: "2 g dose única (manual do PS e bula). Alternativa: 500 mg de 12/12 horas por 7 dias.", atencao: "Tratar sempre as parcerias, com o mesmo esquema. Náusea e gosto metálico." },
        ficha: Object.assign({}, AD_FICHA_METRONIDAZOL)
    },
    "ad_metronidazol_gel": {
        cat: "ad-cat-gineco", nome: "Metronidazol Gel Vaginal 100 mg/g", apres: "Gel vaginal com aplicador (5 g = 500 mg)",
        kw: "metronidazol gel vaginal flagyl vaginose bacteriana gestante corrimento",
        calc: () => ({ v: "1 aplic/noite", r: `${AD_GIN_VAG}1) METRONIDAZOL GEL VAGINAL 100 MG/G --------- 1 BISNAGA\nAPLICAR 1 APLICADOR CHEIO (5 G) NA VAGINA, AO DEITAR, POR 7 NOITES. NÃO BEBER ÁLCOOL.` }),
        detalhes: { indicacao: "Vaginose bacteriana (inclusive na gestante).", dose: "1 aplicador à noite por 7 noites (manual do PS; bula: 10 a 20 noites).", atencao: "Contraindicado em homens e crianças." },
        ficha: Object.assign({}, AD_FICHA_METRONIDAZOL, { apresentacoes: "Gel vaginal 100 mg/g; 5 g por aplicação.", dose: "1 aplicação (5 g) à noite por 10 a 20 dias (bula).", via: "Vaginal." })
    },

    // ---------- DIP e sífilis ----------
    "ad_doxiciclina_100": {
        cat: "ad-cat-gineco", nome: "Doxiciclina 100 mg", apres: "Comprimido 100 mg (Vibramicina)",
        kw: "doxiciclina vibramicina tetraciclina doenca inflamatoria pelvica dip sifilis alergia penicilina ist",
        opcoes: [{ id: "14", rotulo: "14 dias (DIP)" }, { id: "15", rotulo: "15 dias (sífilis)" }],
        calc: (pac, opcao) => adultoAvisoIdade(pac, 8, "Doxiciclina") || { v: "1 cp 12/12h", r: `${AD_GIN_UO}1) DOXICICLINA 100 MG ----------------------- 2 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, COM ÁGUA E SENTADO, DE 12/12 HORAS, POR ${opcao === "15" ? 15 : 14} DIAS. NÃO DEITAR LOGO APÓS. EVITAR SOL.` },
        detalhes: { indicacao: "Doença inflamatória pélvica, com ceftriaxona 500 mg IM e metronidazol (14 dias); sífilis recente com alergia a penicilina, fora da gestação (15 dias).", dose: "100 mg de 12/12 horas (manual do PS; bula: DIP 14 dias, sífilis 2 semanas).", atencao: "Contraindicada na gestação e amamentação. Separar de antiácidos e ferro. Esofagite: tomar com bastante água. Reavaliar a DIP em 72 horas." },
        ficha: {
            apresentacoes: "Comprimido 100 mg.",
            indicacoes: "DIP, sífilis (alergia a penicilina), clamídia, doenças por riquétsias, acne.",
            dose: "DIP: 100 mg de 12/12 horas por 14 dias, com ceftriaxona IM. Sífilis recente: 100 mg 2 vezes ao dia por 2 semanas.",
            via: "Oral.",
            contraindicacoes: "Alergia a tetraciclinas; gestação; amamentação; menores de 8 anos.",
            gestacao: "Contraindicada.",
            efeitosAdversos: "Náusea, dispepsia, esofagite, fotossensibilidade; colite, hepatotoxicidade, hipertensão intracraniana benigna.",
            interacoes: "Antiácidos, ferro, cálcio (menos absorção); varfarina; anticoncepcional; isotretinoína.",
            fonteRevisao: AD_GIN_FONTE("Vibramicina (doxiciclina)")
        }
    },

    // ---------- Contracepção de emergência ----------
    "ad_levonorgestrel": {
        cat: "ad-cat-gineco", nome: "Levonorgestrel 1,5 mg (Contracepção de Emergência)", apres: "2 comprimidos de 0,75 mg ou 1 de 1,5 mg",
        kw: "levonorgestrel postinor pozato pilula do dia seguinte contracepcao de emergencia anticoncepcao",
        calc: () => ({ v: "1,5 mg", r: `${AD_GIN_UO}1) LEVONORGESTREL 0,75 MG ------------------- 2 CP\nTOMAR 2 COMPRIMIDOS JUNTOS (1,5 MG), VIA ORAL, DOSE ÚNICA, O QUANTO ANTES. SE VOMITAR EM ATÉ 2 HORAS, REPETIR A DOSE.` }),
        detalhes: { indicacao: "Contracepção de emergência (melhor até 72 horas; pode até 5 dias).", dose: "1,5 mg dose única (manual do PS; bula do 1,5 mg). A bula do Postinor-2 orienta 1 comprimido de 0,75 mg e outro 12 horas depois.", atencao: "Única contraindicação absoluta: gravidez confirmada. Anticonvulsivantes, rifampicina, griseofulvina, efavirenz e ritonavir reduzem a eficácia." },
        ficha: {
            apresentacoes: "Comprimido 1,5 mg (dose única) ou cartela com 2 comprimidos de 0,75 mg.",
            indicacoes: "Contracepção de emergência.",
            dose: "1,5 mg o mais cedo possível, até 72 horas (0,75 mg: 1 comprimido e outro após 12 horas).",
            via: "Oral.",
            contraindicacoes: "Gravidez confirmada ou suspeita; sangramento genital sem causa; alergia.",
            gestacao: "Contraindicado (categoria X).",
            efeitosAdversos: "Náusea, vômito, cefaleia, tontura, sangramento irregular, dor no baixo-ventre.",
            interacoes: "Fenitoína, carbamazepina, barbitúricos, rifampicina, griseofulvina, efavirenz, ritonavir (menos eficácia).",
            fonteRevisao: AD_GIN_FONTE("Levonorgestrel 1,5 mg e Postinor-2")
        }
    },
    "ad_penicilina_benzatina_sifilis": {
        cat: "ad-cat-gineco", nome: "Penicilina Benzatina 2.400.000 UI (Sífilis Recente)", apres: "Frasco-ampola 1.200.000 UI (Benzetacil)",
        kw: "penicilina benzatina benzetacil sifilis recente primaria secundaria ist intramuscular",
        calc: () => ({ v: "2,4 milhões UI", r: `VIA INTRAMUSCULAR\n\n1) PENICILINA G BENZATINA 1.200.000 UI --------- 2 FA\nAPLICAR 1 FRASCO-AMPOLA (1.200.000 UI) EM CADA GLÚTEO, IM PROFUNDO, DOSE ÚNICA (TOTAL 2.400.000 UI).` }),
        detalhes: { indicacao: "Sífilis recente (primária, secundária, latente recente).", dose: "2.400.000 UI IM dose única, metade em cada glúteo (manual do PS e bula).", atencao: "Tratar parceria. Reação de Jarisch-Herxheimer nas primeiras 24 horas (some em 12 a 24 h). Alergia: doxiciclina 15 dias (gestante: dessensibilizar)." },
        ficha: {
            apresentacoes: "Suspensão injetável 1.200.000 UI (300.000 UI/mL), 4 mL.",
            indicacoes: "Sífilis, faringite estreptocócica, profilaxia da febre reumática.",
            dose: "Sífilis recente: 2.400.000 UI IM dose única.",
            via: "Somente IM profunda no glúteo; aspirar antes.",
            contraindicacoes: "Alergia às penicilinas.",
            gestacao: "Usar se necessário (é o tratamento da sífilis na gestante).",
            ajusteRenal: "Ajustar à função renal.",
            efeitosAdversos: "Dor local, náusea, cefaleia; anafilaxia (rara); lesão no local.",
            interacoes: "Metotrexato, probenecida, tetraciclinas, anticoncepcional.",
            fonteRevisao: AD_GIN_FONTE("Benzetacil (penicilina benzatina)")
        }
    }
});
