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
        calc: () => ({ v: "1 cáps", r: `${AD_GIN_UO}1) FLUCONAZOL 150 MG ------------------------ 1 CÁPS\nTOMAR 1 CÁPSULA, VIA ORAL, DOSE ÚNICA.` }),
        detalhes: { indicacao: "Candidíase vulvovaginal.", dose: "150 mg em dose única (bula; padrão definido pelo Dr. Jonas).", atencao: "Gestante e lactante: só tratamento vaginal (oral contraindicado no manual). Não usar com cisaprida, pimozida, quinidina, eritromicina. Não tratar parceiro assintomático." },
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
        calc: () => ({ v: "1 aplic/noite", r: `${AD_GIN_VAG}1) MICONAZOL 2% CREME VAGINAL --------------- 1 BISNAGA\nAPLICAR 1 APLICADOR CHEIO (5 G) NA VAGINA, AO DEITAR, POR 14 NOITES. NÃO PARAR DURANTE A MENSTRUAÇÃO.` }),
        detalhes: { indicacao: "Candidíase vulvovaginal, sozinho ou junto com fluconazol nos sintomas intensos. Gestante e lactante: só via vaginal.", dose: "1 aplicador à noite por 14 noites (bula; o manual do PS usa 7 a 10 noites).", atencao: "Pode danificar preservativo e diafragma de látex." },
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
        opcoes: [{ id: "10", rotulo: "10 noites" }, { id: "20", rotulo: "20 noites" }],
        calc: (pac, opcao) => ({ v: "1 aplic/noite", r: `${AD_GIN_VAG}1) METRONIDAZOL GEL VAGINAL 100 MG/G --------- ${opcao === "20" ? 2 : 1} BISNAGA${opcao === "20" ? "S" : ""}\nAPLICAR 1 APLICADOR CHEIO (5 G) NA VAGINA, AO DEITAR, POR ${opcao === "20" ? 20 : 10} NOITES. NÃO BEBER ÁLCOOL.` }),
        detalhes: { indicacao: "Vaginose bacteriana (inclusive na gestante).", dose: "1 aplicador à noite por 10 a 20 noites (bula; o manual do PS usa 7 noites).", atencao: "Contraindicado em homens e crianças." },
        ficha: Object.assign({}, AD_FICHA_METRONIDAZOL, { apresentacoes: "Gel vaginal 100 mg/g; 5 g por aplicação.", dose: "1 aplicação (5 g) à noite por 10 a 20 dias (bula).", via: "Vaginal." })
    },

    // ---------- DIP e sífilis ----------
    "ad_doxiciclina_100": {
        cat: "ad-cat-gineco", nome: "Doxiciclina 100 mg", apres: "Comprimido 100 mg (Vibramicina)",
        kw: "doxiciclina vibramicina tetraciclina doenca inflamatoria pelvica dip sifilis alergia penicilina ist",
        calc: pac => adultoAvisoIdade(pac, 8, "Doxiciclina") || { v: "1 cp 12/12h", r: `${AD_GIN_UO}1) DOXICICLINA 100 MG ----------------------- 2 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, COM ÁGUA E SENTADO, DE 12/12 HORAS, POR 14 DIAS. NÃO DEITAR LOGO APÓS. EVITAR SOL.` },
        detalhes: { indicacao: "Doença inflamatória pélvica, com ceftriaxona 500 mg IM e metronidazol (14 dias); sífilis recente com alergia a penicilina, fora da gestação (14 dias).", dose: "100 mg de 12/12 horas por 14 dias (bula: DIP 14 dias, sífilis 2 semanas; o manual do PS usa 15 dias na sífilis).", atencao: "Contraindicada na gestação e amamentação. Separar de antiácidos e ferro. Esofagite: tomar com bastante água. Reavaliar a DIP em 72 horas." },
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
    },

    // ---------- Guia da UPA 2026: mulher ----------
    "ad_tranexamico_vo": {
        cat: "ad-cat-gineco", nome: "Ácido Tranexâmico 250 mg (Transamin)", apres: "Comprimido 250 mg",
        kw: "acido tranexamico transamin antifibrinolitico sangramento uterino menorragia epistaxe",
        opcoes: [{ id: "sua", rotulo: "Sangramento uterino (4 dias)" }, { id: "epistaxe", rotulo: "Epistaxe (5 dias)" }],
        calc: (pac, op) => op === "epistaxe"
            ? { v: "2 cp 8/8h", r: `${AD_GIN_UO}1) ÁCIDO TRANEXÂMICO 250 MG ---------------- 30 CP\nTOMAR 2 COMPRIMIDOS, VIA ORAL, DE 8/8 HORAS, POR 5 DIAS.` }
            : { v: "2 cp 8/8h", r: `${AD_GIN_UO}1) ÁCIDO TRANEXÂMICO 250 MG ---------------- 24 CP\nTOMAR 2 COMPRIMIDOS, VIA ORAL, DE 8/8 HORAS, POR 4 DIAS.` },
        detalhes: { indicacao: "Sangramento uterino anormal (menstruação excessiva) e epistaxe recorrente ou volumosa.", dose: "500 mg de 8/8 horas: 4 dias no sangramento uterino; 3 a 5 dias na epistaxe (Guia da UPA; bula: menstruação excessiva 2 a 3 comprimidos 3 a 4 vezes ao dia por 3 a 4 dias; epistaxe 2 comprimidos 3 vezes ao dia por 7 dias).", atencao: "Contraindicado com trombose ativa ou passada e coagulação intravascular. Rim ruim: reduzir a dose (bula)." },
        ficha: {
            apresentacoes: "Comprimido 250 mg; solução injetável 50 mg/mL.",
            indicacoes: "Sangramentos por aumento da fibrinólise: menstruação excessiva, epistaxe, cirurgia de próstata, extração dentária em hemofílico.",
            dose: "Sangramento localizado: 15 a 25 mg/kg (2 a 3 comprimidos) 2 a 3 vezes ao dia. Menstruação excessiva: 2 a 3 comprimidos 3 a 4 vezes ao dia por 3 a 4 dias. Epistaxe: 2 comprimidos 3 vezes ao dia por 7 dias.",
            via: "Oral, com líquido.",
            contraindicacoes: "Alergia; doença tromboembólica ativa; coagulação intravascular disseminada.",
            ajusteRenal: "Creatinina 120 a 250 micromol/L: 25 mg/kg 2 vezes ao dia; 250 a 500: 25 mg/kg 1 vez ao dia; acima de 500: 12,5 mg/kg 1 vez ao dia.",
            efeitosAdversos: "Náusea, diarreia, tontura; trombose (rara); alteração da visão de cores (parar).",
            interacoes: "Anticoncepcional hormonal e outros pró-trombóticos (mais risco de trombose).",
            fonteRevisao: AD_UPA_FONTE("Transamin (ácido tranexâmico)", "21 e 102")
        }
    },
    "ad_aciclovir_200": {
        cat: "ad-cat-gineco", nome: "Aciclovir 200 mg (Herpes Genital)", apres: "Comprimido 200 mg",
        kw: "aciclovir zovirax 200 herpes genital primeiro episodio supressao",
        opcoes: [{ id: "10d", rotulo: "5x/dia · 10 dias" }, { id: "supr", rotulo: "Supressão 12/12h" }],
        calc: (pac, op) => op === "supr"
            ? { v: "1 cp 12/12h", r: `${AD_GIN_UO}1) ACICLOVIR 200 MG ------------------------- 60 CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, CONTINUAMENTE. REAVALIAR EM 6 A 12 MESES.` }
            : { v: "1 cp 5x/dia", r: `${AD_GIN_UO}1) ACICLOVIR 200 MG ------------------------- 50 CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 4/4 HORAS, PULANDO A DOSE DA MADRUGADA (5 VEZES AO DIA), POR 10 DIAS.` },
        detalhes: { indicacao: "Herpes genital: primeiro episódio (10 dias) e supressão quando mais de 6 crises por ano.", dose: "200 mg 5 vezes ao dia por 10 dias; supressão 200 mg de 12/12 horas (Guia da UPA; bula: 200 mg 5 vezes ao dia por 5 dias, mais tempo na infecção inicial grave; supressão 200 mg 4 vezes ao dia ou 400 mg 2 vezes, podendo reduzir até 200 mg 2 vezes ao dia).", atencao: "Começar o quanto antes. Beber bastante água. Rim ruim: ajustar a dose." },
        ficha: {
            apresentacoes: "Comprimido 200 e 400 mg; creme 50 mg/g; injetável.",
            indicacoes: "Herpes simples (tratamento, supressão e prevenção) e herpes zóster.",
            dose: "Herpes simples: 200 mg 5 vezes ao dia (de 4/4 horas, pulando a noite) por 5 dias, prolongar na infecção inicial grave. Supressão (imunocompetente): 200 mg 4 vezes ao dia ou 400 mg 2 vezes ao dia; algumas pessoas ficam bem com 200 mg 2 a 3 vezes ao dia; interromper a cada 6 a 12 meses para reavaliar.",
            via: "Oral.",
            contraindicacoes: "Alergia ao aciclovir ou ao valaciclovir.",
            efeitosAdversos: "Náusea, vômito, diarreia, cefaleia; lesão renal e sintomas neurológicos em dose alta ou rim ruim.",
            interacoes: "Probenecida e cimetidina (aumentam o nível); outros nefrotóxicos.",
            fonteRevisao: AD_UPA_FONTE("Zovirax comprimido (aciclovir)", "106")
        }
    }
});
