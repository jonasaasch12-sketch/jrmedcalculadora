// =====================================================
// ADULTO · ANTIALÉRGICOS — cat: "ad-cat-antialergicos" (12/2026, pedido do Dr. Jonas: "próxima categoria", na ordem da pediatria).
// Mesmas seções da pediatria: via oral, corticoide nasal, anafilaxia e urticária hospitalar.
// Fonte de cada card: bula lida no Consulta Remédios (consultaremedios.com.br), consultada em 12/2026.
// Dose de casa: 1 comprimido por vez (padrão JR MED); a faixa da bula fica na ficha.
// =====================================================
const AD_ALG_UO = "USO ORAL\n\n";
const AD_ALG_UN = "USO NASAL\n\n";
const AD_ALG_CR = "via Consulta Remédios, consultada em 12/2026";
// Manual de Prescrição Pronto Socorro (Medroute), enviado pelo Dr. Jonas em 12/2026: referência de conferência (doses e condutas do PS). Não copiar texto.
const AD_ALG_PS = "Manual de Prescrição Pronto Socorro (Medroute, p. 30 e 31), enviado pelo Dr. Jonas em 12/2026";

registrarMedicamentosAdulto({
    // ---------- Prurido e rinite (vias orais) ----------
    "ad_hidroxizina_25_cp": {
        cat: "ad-cat-antialergicos", nome: "Hidroxizina 25 mg Comprimido (Hixizine)", apres: "Comprimido revestido 25 mg",
        kw: "hidroxizina hixizine comprimido 25 mg prurido coceira urticaria dermatite alergia antialergico anti-histaminico",
        calc: pac => adultoAvisoIdade(pac, 12, "Hidroxizina comprimido") || { v: "1 cp", r: `${AD_ALG_UO}1) HIDROXIZINA 25 MG ----------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 8/8 HORAS, SE COCEIRA.` },
        detalhes: { indicacao: "Prurido de causa alérgica (urticária, dermatite atópica e de contato).", dose: "1 comprimido de 8/8 horas (padrão JR MED; bula: 25 mg 3 a 4 vezes ao dia, de 6/6 a 8/8 horas).", atencao: "Dá muito sono. Prolonga o QT: não usar em arritmia nem com outros remédios que prolongam o QT. Idosos: no máximo 50 mg por dia." },
        ficha: {
            apresentacoes: "Comprimido revestido 25 mg; solução oral (xarope).",
            indicacoes: "Prurido de condições alérgicas da pele (urticária, dermatite atópica e de contato) e de outras doenças sistêmicas.",
            dose: "25 mg 3 a 4 vezes ao dia. Adultos: tratamento por até 10 dias, salvo orientação médica.",
            doseMaxima: "Idosos: 50 mg por dia, só quando o uso for inevitável. Para os demais adultos a bula não traz o máximo.",
            via: "Oral.",
            intervalo: "6/6 a 8/8 horas (o app prescreve de 8/8 horas).",
            contraindicacoes: "Alergia aos componentes; arritmia ou QT longo; uso com remédios que prolongam o QT (macrolídeos, fluoroquinolonas, antifúngicos azólicos, antiarrítmicos, alguns antidepressivos, domperidona). Comprimido: não usar abaixo de 12 anos ou de 30 kg.",
            gestacao: "Categoria C. Avisar o médico se amamenta.",
            idosos: "Considerar dose menor; mais boca seca e retenção urinária. No máximo 50 mg por dia.",
            ajusteRenal: "Avaliar com o médico (a bula não traz ajuste definido).",
            ajusteHepatico: "Avaliar com o médico (a bula não traz ajuste definido).",
            efeitosAdversos: "Sedação, sonolência e boca seca (muito comuns); náusea, prolongamento do QT e torsades de pointes (incomuns); convulsão, tremor e agitação (raros).",
            interacoes: "Álcool e depressores do SNC (somam a sedação); anticolinérgicos; remédios que prolongam o QT, baixam o potássio ou a frequência cardíaca. Suspender 72 horas antes de teste cutâneo de alergia. Comprimido contém lactose.",
            fonteRevisao: `Bula Hixizine (hidroxizina; Theraskin), ${AD_ALG_CR}.`
        }
    },
    "ad_dexclorfeniramina_2_cp": {
        cat: "ad-cat-antialergicos", nome: "Dexclorfeniramina 2 mg Comprimido (Polaramine)", apres: "Comprimido 2 mg",
        kw: "dexclorfeniramina polaramine comprimido 2 mg alergia prurido urticaria rinite antialergico anti-histaminico",
        calc: pac => adultoAvisoIdade(pac, 12, "Dexclorfeniramina comprimido") || { v: "1 cp", r: `${AD_ALG_UO}1) DEXCLORFENIRAMINA 2 MG ----------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 8/8 HORAS, SE COCEIRA OU ALERGIA.` },
        detalhes: { indicacao: "Alergia, prurido, urticária e rinite alérgica.", dose: "1 comprimido de 8/8 horas (padrão JR MED; bula: 2 mg 3 a 4 vezes ao dia).", atencao: "Máximo 12 mg (6 comprimidos) por dia. Dá sono: não dirigir. Não usar com IMAO nem no 3º trimestre." },
        ficha: {
            apresentacoes: "Comprimido 2 mg; drágea de liberação prolongada 6 mg; gotas 2,8 mg/mL; solução 0,4 mg/mL.",
            indicacoes: "Alergia, prurido, rinite alérgica, urticária, picada de inseto, conjuntivite alérgica, dermatite atópica e eczemas alérgicos.",
            dose: "Comprimido 2 mg: 1 comprimido 3 a 4 vezes ao dia. Drágea 6 mg: 1 de manhã e 1 ao deitar (casos resistentes, de 8/8 horas).",
            doseMaxima: "12 mg por dia (6 comprimidos de 2 mg).",
            via: "Oral.",
            intervalo: "6/6 a 8/8 horas (o app prescreve de 8/8 horas).",
            contraindicacoes: "Alergia aos componentes ou a anti-histamínicos parecidos; uso com IMAO; comprimido abaixo de 12 anos.",
            gestacao: "1º e 2º trimestres só se claramente necessário; não usar no 3º trimestre. Amamentação: com cautela.",
            idosos: "Acima de 60 anos: mais sonolência, tontura e pressão baixa.",
            efeitosAdversos: "Sonolência (comum); raros: pressão baixa, palpitação, cefaleia, reações de pele, retenção urinária, alterações do sangue.",
            interacoes: "IMAO (contraindicado: hipotensão grave); álcool e depressores do SNC (mais sedação); pode reduzir o efeito de anticoagulantes orais. Suspender 2 dias antes de teste cutâneo. Cautela em glaucoma, próstata aumentada, retenção urinária, doença cardíaca, hipertensão e epilepsia. Contém lactose.",
            fonteRevisao: `Bula Polaramine (dexclorfeniramina), ${AD_ALG_CR}.`
        }
    },
    "ad_desloratadina_5_cp": {
        cat: "ad-cat-antialergicos", nome: "Desloratadina 5 mg Comprimido (Desalex)", apres: "Comprimido revestido 5 mg",
        kw: "desloratadina desalex comprimido 5 mg rinite alergica urticaria antialergico anti-histaminico",
        calc: pac => adultoAvisoIdade(pac, 12, "Desloratadina comprimido") || { v: "1 cp", r: `${AD_ALG_UO}1) DESLORATADINA 5 MG -------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA.` },
        detalhes: { indicacao: "Rinite alérgica e urticária.", dose: "1 comprimido 1 vez ao dia (bula: 5 mg 1 vez ao dia).", atencao: "Não aumentar a dose. Não recomendada na amamentação." },
        ficha: {
            apresentacoes: "Comprimido revestido 5 mg; xarope 0,5 mg/mL.",
            indicacoes: "Rinite alérgica intermitente e persistente; urticária.",
            dose: "5 mg 1 vez ao dia, com ou sem alimento.",
            doseMaxima: "Não aumentar a dose nem a frequência.",
            via: "Oral; não partir nem mastigar.",
            intervalo: "24 horas.",
            contraindicacoes: "Alergia aos componentes. Comprimido: a partir de 12 anos.",
            gestacao: "Segurança não comprovada: só se o benefício superar o risco. Passa para o leite: não recomendada na amamentação.",
            efeitosAdversos: "Cansaço, boca seca, cefaleia (comuns); muito raros: anafilaxia, taquicardia, convulsão, hepatite.",
            interacoes: "Sem interações relevantes com cetoconazol, eritromicina, azitromicina, fluoxetina e cimetidina; alimento e suco de toranja não alteram. Contém lactose.",
            fonteRevisao: `Bula Desalex (desloratadina; Organon), ${AD_ALG_CR}.`
        }
    },
    "ad_fexofenadina_180_cp": {
        cat: "ad-cat-antialergicos", nome: "Fexofenadina 180 mg Comprimido (Allegra)", apres: "Comprimido revestido 180 mg",
        kw: "fexofenadina allegra comprimido 180 mg rinite alergica urticaria antialergico anti-histaminico",
        calc: pac => adultoAvisoIdade(pac, 12, "Fexofenadina 180 mg") || { v: "1 cp", r: `${AD_ALG_UO}1) FEXOFENADINA 180 MG ------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, COM ÁGUA.` },
        detalhes: { indicacao: "Rinite alérgica e urticária.", dose: "1 comprimido 1 vez ao dia (bula: 180 mg 1 vez ao dia, na rinite e na urticária).", atencao: "Tomar com água, longe de suco de fruta e de refeição gordurosa. Antiácido: esperar 2 horas. Não dá sono." },
        ficha: {
            apresentacoes: "Comprimido revestido 60 mg, 120 mg e 180 mg; suspensão 6 mg/mL (pediátrica).",
            indicacoes: "Rinite alérgica, conjuntivite alérgica e urticária.",
            dose: "Rinite: 60 mg de 12/12 h, ou 120 mg ou 180 mg 1 vez ao dia. Urticária: 60 mg de 12/12 h ou 180 mg 1 vez ao dia.",
            doseMaxima: "Não estabelecida pela bula.",
            via: "Oral, com água; não partir nem mastigar.",
            intervalo: "24 horas (180 mg).",
            contraindicacoes: "Alergia aos componentes; comprimido abaixo de 12 anos.",
            gestacao: "Sem estudos em gestantes ou na amamentação: só se o benefício superar o risco.",
            idosos: "Sem ajuste.",
            ajusteRenal: "Sem ajuste.",
            ajusteHepatico: "Sem ajuste.",
            efeitosAdversos: "Cefaleia, sonolência, tontura, náusea (comuns); raros: urticária, angioedema, anafilaxia.",
            interacoes: "Antiácido com alumínio/magnésio (esperar 2 horas); suco de frutas e refeição gordurosa (menos absorção). Eritromicina e cetoconazol sem efeito clínico relevante.",
            fonteRevisao: `Bula Allegra (fexofenadina; Sanofi), ${AD_ALG_CR}.`
        }
    },
    "ad_loratadina_10_cp": {
        cat: "ad-cat-antialergicos", nome: "Loratadina 10 mg Comprimido (Claritin)", apres: "Comprimido 10 mg",
        kw: "loratadina claritin comprimido 10 mg rinite alergica urticaria antialergico anti-histaminico",
        calc: pac => adultoAvisoIdade(pac, 12, "Loratadina comprimido") || { v: "1 cp", r: `${AD_ALG_UO}1) LORATADINA 10 MG ----------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA.` },
        detalhes: { indicacao: "Rinite alérgica, urticária e outras alergias de pele.", dose: "1 comprimido 1 vez ao dia (bula: 10 mg 1 vez ao dia).", atencao: "No máximo 1 comprimido em 24 horas. Doença do fígado: começar em dias alternados." },
        ficha: {
            apresentacoes: "Comprimido 10 mg; xarope 1 mg/mL.",
            indicacoes: "Rinite alérgica; urticária e outras alergias de pele.",
            dose: "10 mg 1 vez ao dia.",
            doseMaxima: "1 comprimido (10 mg) em 24 horas.",
            via: "Oral.",
            intervalo: "24 horas.",
            contraindicacoes: "Alergia aos componentes. Comprimido: a partir de 12 anos ou acima de 30 kg.",
            gestacao: "Preferível evitar. Passa para o leite: suspender a amamentação ou o remédio.",
            idosos: "Sem ajuste.",
            ajusteRenal: "A bula se contradiz: numa parte manda começar com 1 comprimido em dias alternados; noutra diz que a insuficiência renal não muda a farmacocinética.",
            ajusteHepatico: "Doença do fígado: começar com 1 comprimido em dias alternados.",
            efeitosAdversos: "Cefaleia, sonolência, cansaço, boca seca; raros: angioedema, taquicardia, palpitação, convulsão, alteração hepática.",
            interacoes: "A bula não lista interações específicas. Álcool sem efeito somado. Suspender 48 horas antes de teste cutâneo. Contém lactose.",
            fonteRevisao: `Bula Claritin (loratadina; Bayer), ${AD_ALG_CR}.`
        }
    },
    "ad_bilastina_20_cp": {
        cat: "ad-cat-antialergicos", nome: "Bilastina 20 mg Comprimido (Alektos)", apres: "Comprimido 20 mg",
        kw: "bilastina alektos comprimido 20 mg rinite rinoconjuntivite urticaria antialergico anti-histaminico",
        calc: pac => adultoAvisoIdade(pac, 12, "Bilastina 20 mg") || { v: "1 cp", r: `${AD_ALG_UO}1) BILASTINA 20 MG ------------------------ 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, 1 HORA ANTES OU 2 HORAS DEPOIS DE COMER OU BEBER SUCO.` },
        detalhes: { indicacao: "Rinoconjuntivite alérgica e urticária crônica.", dose: "1 comprimido 1 vez ao dia (bula: 20 mg 1 vez ao dia).", atencao: "Longe de comida e de suco de fruta (perde efeito). Contraindicada no QT longo congênito ou arritmia prévia." },
        ficha: {
            apresentacoes: "Comprimido 20 mg.",
            indicacoes: "Rinoconjuntivite alérgica; urticária crônica.",
            dose: "20 mg 1 vez ao dia.",
            doseMaxima: "20 mg por dia.",
            via: "Oral, 1 hora antes ou 2 horas depois de alimento ou suco de fruta (inclusive toranja).",
            intervalo: "24 horas.",
            contraindicacoes: "Alergia à bilastina; menores de 12 anos; QT longo congênito ou arritmia prévia.",
            gestacao: "Não usar, salvo se absolutamente necessário. Amamentação: com critério.",
            idosos: "Sem ajuste.",
            ajusteRenal: "Sem ajuste. Insuficiência moderada ou grave: evitar com inibidores da glicoproteína P (cetoconazol, eritromicina, ciclosporina, ritonavir, diltiazem).",
            ajusteHepatico: "Sem ajuste (sem experiência clínica).",
            efeitosAdversos: "Cefaleia e sonolência (comuns); tontura, náusea, cansaço, alterações no ECG (incomuns); palpitação, taquicardia, reação alérgica grave.",
            interacoes: "Alimento e suco de fruta (menos efeito); ritonavir e rifampicina (menos nível); remédios que prolongam o QT e antiarrítmicos. Cautela em bradicardia, insuficiência cardíaca e potássio ou magnésio baixos.",
            fonteRevisao: `Bula Alektos (bilastina), ${AD_ALG_CR}.`
        }
    },

    "ad_prednisolona_20_cp": {
        cat: "ad-cat-antialergicos", nome: "Prednisolona Comprimido (Predsim)", apres: "Comprimido 20 mg ou 40 mg",
        kw: "prednisolona predsim comprimido 20 mg 40 mg corticoide oral alergia urticaria rinite reacao alergica antialergico",
        opcoes: [{ id: "20", rotulo: "20 mg" }, { id: "40", rotulo: "40 mg" }],
        calc: (pac, opcao) => ({ v: `1 cp ${opcao === "40" ? 40 : 20} mg`, r: `${AD_ALG_UO}1) PREDNISOLONA ${opcao === "40" ? 40 : 20} MG --------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, PELA MANHÃ, DURANTE 5 DIAS.` }),
        detalhes: { indicacao: "Doenças alérgicas que respondem a corticoide (no lugar da dexametasona elixir da pediatria).", dose: "20 mg ou 40 mg (escolha no card), 1 vez ao dia, pela manhã, por 5 dias (padrão JR MED; bula: 5 a 60 mg por dia; manual do PS: 40 mg por dia por 5 dias na urticária).", atencao: "Máximo 80 mg por dia. Uso por mais de alguns dias: suspender aos poucos, nunca de uma vez. Contraindicada em infecção não controlada e micose sistêmica." },
        ficha: {
            apresentacoes: "Comprimido 5 mg, 10 mg, 20 mg e 40 mg.",
            indicacoes: "Anti-inflamatório e imunossupressor; doenças alérgicas, respiratórias, dermatológicas, reumáticas, endócrinas e outras que respondem a corticoide.",
            dose: "Adultos: 5 a 60 mg por dia, conforme a doença e a gravidade. Manutenção: reduzir aos poucos até a menor dose que mantenha a resposta.",
            doseMaxima: "80 mg por dia.",
            via: "Oral.",
            intervalo: "1 vez ao dia (o app prescreve pela manhã).",
            contraindicacoes: "Alergia à prednisolona, a outros corticoides ou aos componentes; infecção não controlada; micose sistêmica.",
            gestacao: "Só com orientação médica. Passa pouco para o leite (menos de 1% da dose).",
            idosos: "Cautela: mais efeitos adversos.",
            ajusteRenal: "Cautela; sem ajuste definido.",
            ajusteHepatico: "Pode ser preciso reduzir a dose; na cirrose o efeito é maior.",
            efeitosAdversos: "Aumento do apetite, dispepsia, úlcera, nervosismo, insônia, hiperglicemia, catarata e aumento da pressão ocular; incomuns: hipertensão, retenção de sal e água, perda de potássio, osteoporose, fraqueza muscular, alterações de humor.",
            interacoes: "Álcool e AINEs (úlcera e sangramento); anticoagulantes, antidiabéticos, digitálicos e diuréticos que perdem potássio (ajustar e monitorar); fenobarbital, fenitoína, carbamazepina e rifampicina (menos efeito); vacinas de vírus vivo (evitar). Contém lactose.",
            conservacao: "15 a 30 °C, protegido da luz e da umidade.",
            fonteRevisao: `Bula Predsim (prednisolona comprimidos), ${AD_ALG_CR}. Duração de 5 dias: ${AD_ALG_PS}.`
        }
    },

    // ---------- Rinite: corticoide nasal (spray) ----------
    "ad_budesonida_nasal_64": {
        cat: "ad-cat-antialergicos", nome: "Budesonida Spray Nasal 64 mcg (Busonid)", apres: "64 mcg/jato",
        kw: "budesonida busonid spray nasal 64 mcg rinite alergica polipo nasal corticoide nasal",
        calc: pac => adultoAvisoIdade(pac, 12, "Budesonida nasal na dose de adulto") || { v: "2 jatos", r: `${AD_ALG_UN}1) BUDESONIDA SPRAY NASAL 64 MCG/JATO ---------- 1 FR\nAPLICAR 2 JATOS EM CADA NARINA, 1 VEZ AO DIA, PELA MANHÃ. AGITAR ANTES DE USAR.` },
        detalhes: { indicacao: "Rinite alérgica e não alérgica; pólipo nasal.", dose: "2 jatos em cada narina 1 vez ao dia (bula: até 256 mcg por dia, em 1 ou 2 vezes).", atencao: "Após o controle, reduzir para a menor dose eficaz. Evitar com cetoconazol e outros inibidores do CYP3A4." },
        ficha: {
            apresentacoes: "Spray nasal 32 mcg e 64 mcg por jato (também 50 e 100 mcg), frascos de 60 ou 120 doses.",
            indicacoes: "Rinite alérgica sazonal e perene, rinite não alérgica; tratamento de pólipo nasal e prevenção após polipectomia.",
            dose: "64 mcg: 2 jatos em cada narina 1 vez ao dia, ou 1 jato em cada narina 2 vezes ao dia (256 mcg/dia). Manutenção: menor dose que controle os sintomas.",
            doseMaxima: "256 mcg por dia.",
            via: "Nasal: lavar e assoar o nariz, agitar, cabeça levemente inclinada para baixo, aplicar e respirar fundo; repetir na outra narina.",
            intervalo: "1 ou 2 vezes ao dia.",
            contraindicacoes: "Alergia à budesonida.",
            gestacao: "Só com orientação médica. Passa para o leite em quantidade mínima.",
            idosos: "Mesma dose do adulto.",
            ajusteHepatico: "Cautela; sem ajuste definido.",
            efeitosAdversos: "Sangramento e irritação nasal, rinite, sinusite, cefaleia, tosse; muito raro: perfuração do septo.",
            interacoes: "Cetoconazol e outros inibidores do CYP3A4 (risco de Cushing e supressão adrenal).",
            fonteRevisao: `Bula Busonid (budesonida spray nasal; Aché), ${AD_ALG_CR}.`
        }
    },
    "ad_mometasona_nasal": {
        cat: "ad-cat-antialergicos", nome: "Mometasona Spray Nasal 50 mcg (Nasonex)", apres: "50 mcg/jato",
        kw: "mometasona nasonex spray nasal 50 mcg rinite alergica sinusite polipo nasal corticoide nasal",
        calc: pac => adultoAvisoIdade(pac, 12, "Mometasona nasal na dose de adulto") || { v: "2 jatos", r: `${AD_ALG_UN}1) MOMETASONA SPRAY NASAL 50 MCG/JATO ---------- 1 FR\nAPLICAR 2 JATOS EM CADA NARINA, 1 VEZ AO DIA. AGITAR ANTES DE USAR.` },
        detalhes: { indicacao: "Rinite alérgica; também rinossinusite aguda (com antibiótico) e pólipo nasal.", dose: "2 jatos em cada narina 1 vez ao dia (bula, rinite: 200 mcg/dia; manutenção 1 jato em cada narina).", atencao: "Rinossinusite aguda e pólipo: a bula usa 2 jatos em cada narina 2 vezes ao dia." },
        ficha: {
            apresentacoes: "Spray nasal 50 mcg por jato, frascos de 60 e 120 jatos.",
            indicacoes: "Rinite alérgica sazonal e perene (tratamento e prevenção); rinossinusite aguda junto com antibiótico; pólipo nasal.",
            dose: "Rinite: 2 jatos em cada narina 1 vez ao dia; manutenção 1 jato em cada narina. Rinossinusite aguda e pólipo: 2 jatos em cada narina 2 vezes ao dia (pólipo, manutenção 1 vez ao dia).",
            doseMaxima: "Rinite: 4 jatos em cada narina por dia (400 mcg). Rinossinusite: 4 jatos em cada narina 2 vezes ao dia (800 mcg).",
            via: "Nasal: assoar, agitar bem; no primeiro uso acionar cerca de 10 vezes no ar.",
            intervalo: "1 vez ao dia (rinite).",
            contraindicacoes: "Alergia à mometasona; menores de 2 anos.",
            gestacao: "Só com orientação médica.",
            idosos: "Mesma dose do adulto.",
            efeitosAdversos: "Cefaleia, sangramento e ardor nasal, dor de garganta, visão turva; raro: reação alérgica.",
            interacoes: "A bula cita só o uso junto com loratadina, bem tolerado.",
            fonteRevisao: `Bula Nasonex (mometasona; Organon), ${AD_ALG_CR}.`
        }
    },
    "ad_fluticasona_furoato_nasal": {
        cat: "ad-cat-antialergicos", nome: "Fluticasona (Furoato) Spray Nasal 27,5 mcg (Avamys)", apres: "27,5 mcg/jato",
        kw: "fluticasona furoato avamys spray nasal 27,5 mcg rinite alergica corticoide nasal",
        calc: pac => adultoAvisoIdade(pac, 12, "Furoato de fluticasona nasal na dose de adulto") || { v: "2 jatos", r: `${AD_ALG_UN}1) FUROATO DE FLUTICASONA SPRAY NASAL 27,5 MCG/JATO -- 1 FR\nAPLICAR 2 JATOS EM CADA NARINA, 1 VEZ AO DIA. AGITAR ANTES DE USAR.` },
        detalhes: { indicacao: "Rinite alérgica (sintomas nasais e oculares).", dose: "2 jatos em cada narina 1 vez ao dia (bula: 110 mcg/dia; manutenção 1 jato em cada narina).", atencao: "Não usar com ritonavir ou cetoconazol." },
        ficha: {
            apresentacoes: "Spray nasal 27,5 mcg por jato, frasco de 120 doses.",
            indicacoes: "A partir de 12 anos: sintomas nasais e oculares da rinite alérgica sazonal e nasais da perene.",
            dose: "2 jatos em cada narina 1 vez ao dia (110 mcg); manutenção 1 jato em cada narina (55 mcg).",
            via: "Nasal: agitar bem; no primeiro uso, cerca de 6 jatos no ar; bico longe do septo.",
            intervalo: "1 vez ao dia.",
            contraindicacoes: "Alergia aos componentes; menores de 2 anos.",
            gestacao: "Só se o benefício superar o risco. Amamentação: com critério.",
            idosos: "Sem ajuste.",
            ajusteRenal: "Sem ajuste.",
            ajusteHepatico: "Sem ajuste.",
            efeitosAdversos: "Sangramento nasal (muito comum); ulceração nasal, cefaleia; raros: anafilaxia; muito raro: perfuração do septo.",
            interacoes: "Ritonavir e cetoconazol: uso junto não recomendado.",
            fonteRevisao: `Bula Avamys (furoato de fluticasona; GSK), ${AD_ALG_CR}.`
        }
    },
    "ad_fluticasona_propionato_nasal": {
        cat: "ad-cat-antialergicos", nome: "Fluticasona (Propionato) Spray Nasal 50 mcg (Flixonase)", apres: "50 mcg/jato",
        kw: "fluticasona propionato flixonase plurair spray nasal 50 mcg rinite alergica corticoide nasal",
        calc: pac => adultoAvisoIdade(pac, 12, "Propionato de fluticasona nasal na dose de adulto") || { v: "2 jatos", r: `${AD_ALG_UN}1) PROPIONATO DE FLUTICASONA SPRAY NASAL 50 MCG/JATO -- 1 FR\nAPLICAR 2 JATOS EM CADA NARINA, 1 VEZ AO DIA, PELA MANHÃ. AGITAR ANTES DE USAR.` },
        detalhes: { indicacao: "Rinite alérgica sazonal e perene.", dose: "2 jatos em cada narina 1 vez ao dia, pela manhã (bula; em alguns casos 2 vezes ao dia).", atencao: "Máximo 4 jatos em cada narina por dia. Evitar com ritonavir, cetoconazol e eritromicina." },
        ficha: {
            apresentacoes: "Spray nasal 50 mcg por dose, frascos de 60 ou 120 doses.",
            indicacoes: "Rinite alérgica sazonal e perene.",
            dose: "Acima de 12 anos: 2 jatos em cada narina 1 vez ao dia, de preferência de manhã; em alguns casos 2 vezes ao dia.",
            doseMaxima: "4 jatos em cada narina por dia.",
            via: "Nasal: agitar, assoar; no primeiro uso, 6 jatos no ar.",
            intervalo: "1 (ou 2) vezes ao dia.",
            contraindicacoes: "Alergia aos componentes; menores de 4 anos.",
            gestacao: "Só após avaliar risco e benefício.",
            idosos: "Mesma dose do adulto.",
            efeitosAdversos: "Sangramento nasal (muito comum); cefaleia, gosto e cheiro ruins, ressecamento do nariz e da garganta; muito raros: glaucoma, catarata, perfuração do septo.",
            interacoes: "Ritonavir, cetoconazol, eritromicina e outros antifúngicos orais: consultar antes de usar junto.",
            fonteRevisao: `Bula Flixonase (propionato de fluticasona), ${AD_ALG_CR}.`
        }
    },

    // ---------- Anafilaxia (emergência) ----------
    "ad_adrenalina_im": {
        cat: "ad-cat-antialergicos", nome: "Adrenalina IM (Anafilaxia)", apres: "Ampola 1 mg/mL (1:1000)",
        kw: "adrenalina epinefrina anafilaxia choque anafilatico intramuscular im ampola emergencia",
        calc: () => ({ v: "0,5 mL IM", r: `VIA INTRAMUSCULAR\n\n1) ADRENALINA 1 MG/ML (1:1000): 0,5 ML (0,5 MG), SEM DILUIR, IM NA FACE ANTEROLATERAL DA COXA, AGORA. REPETIR A CADA 5 MINUTOS, SE NECESSÁRIO.` }),
        detalhes: { indicacao: "Anafilaxia e choque anafilático.", dose: "0,5 mL (0,5 mg) IM, repetindo a cada 5 minutos se necessário (bula).", atencao: "Na emergência, toda contraindicação é relativa. Cuidado com betabloqueador (hipertensão grave). Local: vasto lateral da coxa (a bula não diz o local; o manual do PS e o card da pediatria usam a coxa)." },
        ficha: {
            apresentacoes: "Solução injetável 1 mg/mL (1:1000), ampola.",
            indicacoes: "Anafilaxia e choque anafilático; parada cardiorrespiratória e choque; crise asmática grave; hemorragia superficial; junto com anestésico local.",
            dose: "Anafilaxia: 0,5 mL da solução 1:1000 (500 mcg) IM, repetida a cada 5 minutos quando necessário. EV (só monitorado): 500 mcg diluídos a 1:10.000, a 1 mL por minuto ou menos.",
            via: "Intramuscular (anafilaxia). O local (face anterolateral da coxa) segue o card da pediatria; a bula não traz o local.",
            diluicao: "IM: sem diluir. EV: diluir a 1:10.000 (estável 24 horas em SG 5% ou SF 0,9%).",
            intervalo: "A cada 5 minutos, se necessário.",
            contraindicacoes: "Alergia aos componentes; na emergência, qualquer contraindicação é relativa.",
            gestacao: "Não recomendada no trabalho de parto (pode retardar o período expulsivo); atravessa a placenta.",
            efeitosAdversos: "Ansiedade, tremor, cefaleia, palpitação, taquicardia, arritmia, hiperglicemia, sudorese; superdose: AVC hemorrágico e edema pulmonar; isquemia e gangrena de extremidades.",
            interacoes: "Betabloqueadores (hipertensão grave e AVC hemorrágico); não aplicar na mesma via que bicarbonato; uso prévio de cocaína. Cautela em angina e asma antiga (arritmia).",
            conservacao: "Proteger da luz.",
            fonteRevisao: `Bula Epinefrina (bula do profissional, Adren), ${AD_ALG_CR}. Local (vasto lateral da coxa) conferido no ${AD_ALG_PS}.`
        }
    },

    "ad_sf_anafilaxia": {
        cat: "ad-cat-antialergicos", nome: "Soro Fisiológico 0,9% (Anafilaxia)", apres: "SF 0,9% 1000 mL",
        kw: "soro fisiologico sf expansao volume anafilaxia choque anafilatico hipotensao emergencia",
        calc: () => ({ v: "1000 mL EV", r: `VIA ENDOVENOSA\n\n1) SORO FISIOLÓGICO 0,9%: 1000 ML EV, AGORA.` }),
        detalhes: { indicacao: "Anafilaxia: expansão de volume, junto com a adrenalina.", dose: "1000 mL EV agora (manual do PS).", atencao: "Dois acessos calibrosos, monitorização e oxigênio se dessaturar. Reavaliar a pressão e os pulmões após a infusão." },
        ficha: {
            apresentacoes: "Cloreto de sódio 0,9%, bolsa ou frasco de 1000 mL.",
            indicacoes: "Expansão de volume na anafilaxia com sinais de risco (hipotensão, pulso fino).",
            dose: "1000 mL EV agora; repetir conforme a resposta da pressão.",
            via: "Intravenosa, por acesso calibroso.",
            fonteRevisao: `${AD_ALG_PS}.`
        }
    },


    // ---------- Urticária / reação alérgica (hospitalar) ----------
    "ad_difenidramina_inj": {
        cat: "ad-cat-antialergicos", nome: "Difenidramina Injetável (Difenidrin)", apres: "Ampola 50 mg/mL (1 mL)",
        kw: "difenidramina difenidrin injetavel endovenoso ev intramuscular im anti-histaminico reacao alergica urticaria anafilaxia hospitalar",
        opcoes: [{ id: "ev", rotulo: "EV" }, { id: "im", rotulo: "IM" }],
        calc: (pac, opcao) => opcao === "im"
            ? { v: "1 mL IM", r: `VIA INTRAMUSCULAR\n\n1) DIFENIDRAMINA 50 MG/ML: 1 ML (50 MG), IM PROFUNDO, AGORA.` }
            : { v: "1 mL EV", r: `VIA ENDOVENOSA\n\n1) DIFENIDRAMINA 50 MG/ML: 1 ML (50 MG), EV, AGORA.` },
        detalhes: { indicacao: "Reação alérgica e urticária; adjuvante da adrenalina na anafilaxia.", dose: "1 ampola (50 mg) EV ou IM (bula: 10 a 50 mg, até 100 mg se necessário; manual do PS: 50 mg EV em bolus).", atencao: "Máximo 400 mg por dia. Dá muito sono. Contraindicada em asma aguda, glaucoma de ângulo fechado, retenção urinária, hepatopatia e amamentação." },
        ficha: {
            apresentacoes: "Solução injetável 50 mg/mL, ampola de 1 mL.",
            indicacoes: "Reações alérgicas (inclusive por transfusão); adjuvante da adrenalina na anafilaxia; prevenção de reação alérgica em cirurgia; náusea, vertigem e cinetose.",
            dose: "10 a 50 mg EV ou IM profunda; até 100 mg se necessário.",
            doseMaxima: "400 mg por dia.",
            via: "Intravenosa ou intramuscular profunda (escolha no card).",
            diluicao: "A bula não traz diluição.",
            contraindicacoes: "Alergia à difenidramina; asma aguda; obstrução do colo vesical, hiperplasia prostática sintomática ou retenção urinária; glaucoma de ângulo estreito; alteração da função hepática; menores de 2 anos; amamentação.",
            gestacao: "Categoria B: só por pouco tempo, após avaliar risco e benefício. Contraindicada na amamentação.",
            idosos: "Começar com dose menor: sedação, confusão, quedas e hipotensão.",
            ajusteHepatico: "Contraindicada se a função hepática estiver alterada.",
            efeitosAdversos: "Sonolência, tontura, incoordenação, secreção brônquica espessa, efeitos anticolinérgicos (boca seca, visão turva, retenção urinária, taquicardia); raros: agitação e euforia.",
            interacoes: "Álcool e depressores do SNC; IMAO (mais efeito anticolinérgico); fenotiazínicos como a prometazina (arritmia); reduz o efeito de tramadol, codeína e oxicodona.",
            conservacao: "15 a 30 °C, protegido da luz; não congelar.",
            fonteRevisao: `Bula Difenidrin (difenidramina; Cristália), ${AD_ALG_CR}. Dose do PS: ${AD_ALG_PS}.`
        }
    },
    "ad_hidrocortisona_ev": {
        cat: "ad-cat-antialergicos", nome: "Hidrocortisona Injetável (Solu-Cortef)", apres: "Frasco-ampola 100 mg (pó)",
        kw: "hidrocortisona solu-cortef flebocortid injetavel endovenoso ev corticoide reacao alergica urticaria anafilaxia hospitalar",
        calc: () => ({ v: "100 mg EV", r: `VIA ENDOVENOSA\n\n1) HIDROCORTISONA 100 MG: RECONSTITUIR 1 FRASCO-AMPOLA COM O DILUENTE E FAZER 100 MG EV LENTO (EM PELO MENOS 30 SEGUNDOS), AGORA.` }),
        detalhes: { indicacao: "Reação alérgica, urticária e anafilaxia (corticoide sistêmico, junto com o anti-histamínico).", dose: "100 mg EV agora (manual do PS; bula: 100 a 500 mg EV ou IM, podendo repetir a cada 2, 4 ou 6 horas).", atencao: "Não age na fase aguda da anafilaxia: a adrenalina vem primeiro. Contraindicada em micose sistêmica." },
        ficha: {
            apresentacoes: "Pó para solução injetável 100 mg e 500 mg (frasco-ampola).",
            indicacoes: "Anafilaxia (adjuvante: pode prevenir a reação bifásica), asma, insuficiência adrenal, choque e outras doenças que respondem a corticoide.",
            dose: "100 a 500 mg EV (preferencial) ou IM, podendo repetir a cada 2, 4 ou 6 horas conforme a resposta.",
            doseMaxima: "500 mg por aplicação.",
            via: "Intravenosa (preferencial) ou intramuscular.",
            reconstituicao: "Dissolver o pó no diluente; usar em até 24 horas (ou 3 dias na geladeira).",
            infusao: "EV direto: 100 mg em 30 segundos; 500 mg ou mais em 10 minutos. Em infusão, diluir em 500 a 1000 mL de SG 5%, SF 0,9% ou soro glicofisiológico.",
            intervalo: "2, 4 ou 6 horas, se for repetir.",
            contraindicacoes: "Alergia aos componentes; micose sistêmica.",
            gestacao: "Categoria C. Não recomendada na amamentação.",
            idosos: "Mais risco de hipertensão e osteoporose.",
            ajusteRenal: "Cautela; sem ajuste definido.",
            ajusteHepatico: "Cirrose: resposta exagerada.",
            efeitosAdversos: "Retenção de sódio e água, perda de potássio, hipertensão, hiperglicemia, úlcera, alterações psíquicas, convulsão, infecções.",
            interacoes: "Fenobarbital, fenitoína e rifampicina (menos efeito); cetoconazol (mais efeito); anticoagulantes; diuréticos que perdem potássio e digitálicos; AINEs e álcool; antidiabéticos e insulina; vacinas de vírus vivo.",
            conservacao: "15 a 30 °C, protegido da luz.",
            fonteRevisao: `Bula Solu-Cortef (hidrocortisona; União Química), ${AD_ALG_CR}. Dose do PS: ${AD_ALG_PS}.`
        }
    },
    "ad_metilprednisolona_ev": {
        cat: "ad-cat-antialergicos", nome: "Metilprednisolona Injetável (Solu-Medrol)", apres: "Frasco-ampola 125 mg + 2 mL de diluente",
        kw: "metilprednisolona solu-medrol injetavel endovenoso ev corticoide reacao alergica urticaria hospitalar",
        calc: () => ({ v: "1 mL EV", r: `VIA ENDOVENOSA\n\n1) METILPREDNISOLONA 125 MG: RECONSTITUIR COM OS 2 ML DO DILUENTE (62,5 MG/ML) E FAZER 1 ML (62,5 MG) EV LENTO, AGORA.` }),
        detalhes: { indicacao: "Reação alérgica e urticária (alternativa à hidrocortisona).", dose: "62,5 mg (1 mL do frasco de 125 mg reconstituído) EV agora (manual do PS; a bula lida não traz a dose).", atencao: "Reconstituir só com o diluente da embalagem e usar logo. Contraindicada em micose sistêmica e por via intratecal ou peridural." },
        ficha: {
            apresentacoes: "Pó + diluente: 40 mg + 1 mL (40 mg/mL); 125 mg + 2 mL, 500 mg + 8 mL e 1 g + 16 mL (62,5 mg/mL).",
            indicacoes: "Estados alérgicos e outras doenças que respondem a corticoide.",
            dose: "Definida pelo médico (a bula lida não traz a dose). Manual do PS: 62,5 mg EV na urticária e reação alérgica.",
            via: "Intravenosa (escolha na emergência) ou intramuscular.",
            reconstituicao: "Somente com o diluente da embalagem; usar logo após reconstituir.",
            contraindicacoes: "Alergia aos componentes; micose sistêmica; via intratecal ou peridural. O frasco de 40 mg contém lactose (alergia ao leite de vaca).",
            gestacao: "Só se o benefício superar o risco. Passa para o leite.",
            ajusteRenal: "Cautela; sem ajuste definido.",
            efeitosAdversos: "Reação alérgica grave, infecção, retenção de líquido, hiperglicemia, alterações de humor, úlcera e sangramento, pancreatite, trombose.",
            interacoes: "Fenobarbital, fenitoína, rifampicina e carbamazepina (menos efeito); inibidores do CYP3A4 e suco de toranja (mais efeito); varfarina; AAS; diuréticos.",
            conservacao: "15 a 30 °C, protegido da luz.",
            fonteRevisao: `Bula Solu-Medrol (metilprednisolona; Pfizer), ${AD_ALG_CR}. Dose do PS: ${AD_ALG_PS}.`
        }
    },
    "ad_dexametasona_inj": {
        cat: "ad-cat-antialergicos", nome: "Dexametasona Injetável (Decadron)", apres: "Solução 4 mg/mL",
        kw: "dexametasona decadron injetavel endovenoso ev intramuscular im corticoide reacao alergica urticaria hospitalar gota lombalgia enxaqueca edema cerebral covid",
        opcoes: [
            { id: "alg4im", rotulo: "Alergia 4 mg IM" }, { id: "alg8im", rotulo: "Alergia 8 mg IM" }, { id: "alg4ev", rotulo: "Alergia 4 mg EV" },
            { id: "dor10", rotulo: "Dor e gota 10 mg EV" }, { id: "cerebral", rotulo: "Edema cerebral" }, { id: "covid", rotulo: "Covid grave 6 mg" }
        ],
        calc: (pac, opcao) => {
            switch (opcao) {
                case "alg8im": return { v: "2 mL IM", r: `VIA INTRAMUSCULAR\n\n1) DEXAMETASONA 4 MG/ML: 2 ML (8 MG), IM, DOSE ÚNICA.` };
                case "alg4ev": return { v: "1 mL EV", r: `VIA ENDOVENOSA\n\n1) DEXAMETASONA 4 MG/ML: 1 ML (4 MG), EV LENTO, SEM DILUIR, DOSE ÚNICA.` };
                case "dor10": return { v: "2,5 mL EV", r: `VIA ENDOVENOSA\n\n1) DEXAMETASONA 4 MG/ML: 2,5 ML (10 MG), EV EM BOLUS, AGORA.` };
                case "cerebral": return { v: "2,5 mL EV", r: `VIA ENDOVENOSA\n\n1) DEXAMETASONA 4 MG/ML: 2,5 ML (10 MG), EV, AGORA (ATAQUE).\n\nVIA INTRAMUSCULAR\n\n2) DEXAMETASONA 4 MG/ML: 1 ML (4 MG), IM, DE 6/6 HORAS, ATÉ MELHORA DOS SINTOMAS.` };
                case "covid": return { v: "1,5 mL EV", r: `VIA ENDOVENOSA\n\n1) DEXAMETASONA 4 MG/ML: 1,5 ML (6 MG), EV, 1 VEZ AO DIA, POR 7 A 10 DIAS.` };
                default: return { v: "1 mL IM", r: `VIA INTRAMUSCULAR\n\n1) DEXAMETASONA 4 MG/ML: 1 ML (4 MG), IM, DOSE ÚNICA.` };
            }
        },
        detalhes: { indicacao: "Escolha a indicação no card: reação alérgica aguda e urticária (4 ou 8 mg); gota, lombalgia e enxaqueca refratária ou estado migranoso (10 mg EV, manual do PS); edema cerebral (10 mg EV e depois 4 mg IM de 6/6 horas); covid-19 grave ou crítica (6 mg EV por dia, 7 a 10 dias).", dose: "Alergia: 4 a 8 mg IM no 1º dia, depois corticoide oral até o 7º dia (bula e Whitebook). Dose usual: 0,5 a 20 mg por dia.", atencao: "Não substitui a adrenalina na anafilaxia. Edema cerebral: reduzir aos poucos após 2 a 4 dias, até parar em 5 a 7 dias. Hiperglicemia em diabéticos. Contraindicada em micose sistêmica e com vacina de vírus vivo. Contém bissulfito (asmáticos)." },
        ficha: {
            apresentacoes: "Solução injetável 4 mg/mL (frasco-ampola de 2,5 mL) e 2 mg/mL (ampola de 1 mL).",
            indicacoes: "Doenças alérgicas graves ou incapacitantes; urticária medicamentosa em surto agudo; choque; edema cerebral; covid-19 grave; doenças reumáticas; outras doenças que respondem a corticoide.",
            dose: "Adultos: 0,5 a 20 mg por dia, conforme a doença. Alergia aguda autolimitada: 4 a 8 mg IM no 1º dia, depois dexametasona oral em doses decrescentes até o 7º dia. Edema cerebral: 10 mg EV, depois 4 mg IM de 6/6 horas até melhorar; reduzir após 2 a 4 dias e parar em 5 a 7 dias. Covid-19 grave: 6 mg EV por dia por 7 a 10 dias. Choque: 2 a 6 mg/kg EV.",
            doseMaxima: "Em geral não precisa passar de 80 mg por dia.",
            via: "Intravenosa ou intramuscular (conforme a indicação escolhida).",
            diluicao: "EV: pode ser aplicada direto da ampola, sem diluir; ou diluída em SF 0,9% ou SG 5% (usar em até 24 horas).",
            infusao: "A bula não traz a velocidade (o app prescreve EV lento).",
            intervalo: "Conforme a indicação escolhida no card.",
            contraindicacoes: "Micose sistêmica; alergia à dexametasona ou a sulfitos; vacina de vírus vivo.",
            gestacao: "Categoria C: só com orientação médica. Não amamentar em dose farmacológica.",
            ajusteRenal: "Cautela; sem ajuste definido.",
            ajusteHepatico: "Sem ajuste definido; na cirrose o efeito é maior.",
            efeitosAdversos: "Retenção de sódio e água, perda de potássio, hipertensão, hiperglicemia, úlcera, distúrbios psíquicos, convulsão, fraqueza muscular, aumento do risco de infecção.",
            interacoes: "Fenitoína, carbamazepina e rifampicina (menos efeito); itraconazol e ritonavir (mais nível); anticoagulantes cumarínicos; AAS (úlcera); fluoroquinolonas (ruptura de tendão); antidiabéticos e insulina (ajustar); diuréticos que perdem potássio; vacinas.",
            conservacao: "15 a 30 °C, protegido da luz e da umidade.",
            fonteRevisao: `Bula Decadron Injetável (dexametasona; Aché), ${AD_ALG_CR}. Doses por indicação: Whitebook (telas enviadas pelo Dr. Jonas em 12/2026); 10 mg EV na dor: Manual de Prescrição Pronto Socorro (Medroute).`
        }
    },
    "ad_prometazina_im": {
        cat: "ad-cat-antialergicos", nome: "Prometazina Injetável (Fenergan)", apres: "Ampola 25 mg/mL (2 mL = 50 mg)",
        kw: "prometazina fenergan injetavel intramuscular im ampola reacao alergica urticaria hospitalar anti-histaminico",
        calc: () => ({ v: "2 mL IM", r: `VIA INTRAMUSCULAR\n\n1) PROMETAZINA 25 MG/ML: 2 ML (50 MG), IM PROFUNDO, DOSE ÚNICA.` }),
        detalhes: { indicacao: "Reação alérgica e urticária (hospitalar).", dose: "1 ampola (50 mg) IM profundo (bula: 25 a 50 mg IM profundo).", atencao: "SÓ IM profundo: EV ou intra-arterial causa necrose e gangrena. Máximo 100 mg por dia. Dá muito sono." },
        ficha: {
            apresentacoes: "Solução injetável 25 mg/mL, ampola de 2 mL (50 mg).",
            indicacoes: "Reações alérgicas e anafiláticas (sintomas); vômitos pós-operatórios e cinetose; pré-anestesia.",
            dose: "25 a 50 mg IM profundo no quadro agudo; depois, passar para via oral assim que possível.",
            doseMaxima: "100 mg por dia.",
            via: "Somente intramuscular profunda. EV não recomendada; subcutânea e intra-arterial proibidas (necrose).",
            intervalo: "A bula não define o intervalo; o app prescreve dose única, como o manual do PS.",
            contraindicacoes: "Alergia à prometazina ou a fenotiazínicos; discrasia sanguínea ou agranulocitose prévia; retenção urinária por próstata/uretra; glaucoma; coma ou depressão do SNC; uso com álcool ou sultoprida; amamentação; menores de 2 anos.",
            gestacao: "Não recomendada (evitar no 1º trimestre). Contraindicada na amamentação.",
            idosos: "Cautela: mais sintomas extrapiramidais e tremor.",
            ajusteRenal: "Cautela na insuficiência grave (acúmulo).",
            ajusteHepatico: "Cautela na insuficiência grave (acúmulo).",
            efeitosAdversos: "Sedação (muito comum); anafilaxia, síndrome neuroléptica maligna, distonia, efeitos anticolinérgicos, agranulocitose, arritmia e QT longo, hipotensão, depressão respiratória.",
            interacoes: "Álcool e sultoprida (contraindicados); IMAO; depressores do SNC (opioides, sedativos); anticolinérgicos; remédios que prolongam o QT; anti-hipertensivos. Suspender 3 dias antes de teste cutâneo. Contém sulfitos.",
            conservacao: "15 a 30 °C, protegido da luz.",
            fonteRevisao: `Bula Fenergan Injetável (prometazina), ${AD_ALG_CR}. Dose única de 50 mg IM conferida no ${AD_ALG_PS}.`
        }
    },

    // ---------- Guia da UPA 2026: antialérgicos ----------
    "ad_fexofenadina_60_cp": {
        cat: "ad-cat-antialergicos", nome: "Fexofenadina 60 mg (Allegra)", apres: "Comprimido 60 mg",
        kw: "fexofenadina allegra 60 antialergico rinite urticaria",
        calc: pac => adultoAvisoIdade(pac, 12, "Fexofenadina comprimido") || { v: "1 cp 12/12h", r: `${AD_ALG_UO}1) FEXOFENADINA 60 MG ------------------------ 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, COM ÁGUA.` },
        detalhes: { indicacao: "Rinite alérgica e urticária (também coriza na síndrome gripal).", dose: "60 mg de 12/12 horas (Guia da UPA e bula).", atencao: "Não tomar com suco de fruta nem com antiácido de alumínio ou magnésio (menos absorção)." },
        ficha: {
            apresentacoes: "Comprimido revestido 60, 120 e 180 mg; suspensão oral pediátrica.",
            indicacoes: "Rinite alérgica e urticária crônica.",
            dose: "Rinite: 60 mg de 12/12 horas, ou 120 ou 180 mg 1 vez ao dia. Urticária: 60 mg de 12/12 horas ou 180 mg 1 vez ao dia.",
            via: "Oral, com água; não partir nem mastigar.",
            contraindicacoes: "Alergia aos componentes; comprimido: menores de 12 anos.",
            efeitosAdversos: "Cefaleia, sonolência, tontura, náusea.",
            interacoes: "Antiácidos com alumínio ou magnésio e sucos de fruta (reduzem a absorção).",
            fonteRevisao: AD_UPA_FONTE("Allegra (fexofenadina)", "21")
        }
    },
    "ad_allegra_d": {
        cat: "ad-cat-antialergicos", nome: "Fexofenadina 60 mg + Pseudoefedrina 120 mg (Allegra D)", apres: "Comprimido 60 + 120 mg",
        kw: "allegra d fexofenadina pseudoefedrina descongestionante espirros coriza rinite",
        calc: pac => adultoAvisoIdade(pac, 12, "Allegra D") || { v: "1 cp 12/12h", r: `${AD_ALG_UO}1) FEXOFENADINA 60 MG + PSEUDOEFEDRINA 120 MG (ALLEGRA D) --- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, SE ESPIRROS OU CORIZA, PODENDO REPETIR DE 12/12 HORAS. NÃO TOMAR COM ALIMENTO.` },
        detalhes: { indicacao: "Rinite alérgica com nariz entupido (espirros, coriza, congestão).", dose: "1 comprimido de 12/12 horas (Guia da UPA e bula). Rim ruim: começar com 1 por dia (bula).", atencao: "Pseudoefedrina sobe a pressão e acelera o coração: cuidado na hipertensão, doença coronariana, glaucoma, hipertireoidismo e próstata aumentada. Não usar com IMAO." },
        ficha: {
            apresentacoes: "Comprimido fexofenadina 60 mg + pseudoefedrina 120 mg.",
            indicacoes: "Sintomas da rinite alérgica, inclusive congestão nasal.",
            dose: "1 comprimido 2 vezes ao dia.",
            via: "Oral, com líquido, longe dos alimentos; não partir nem mastigar.",
            contraindicacoes: "Alergia à fexofenadina, à pseudoefedrina ou aos componentes.",
            ajusteRenal: "Função renal reduzida: começar com 1 comprimido por dia.",
            ajusteHepatico: "Sem ajuste.",
            idosos: "Sem ajuste.",
            efeitosAdversos: "Insônia, cefaleia, boca seca, nervosismo, palpitação; parar se cefaleia súbita intensa, confusão, convulsão ou alteração visual.",
            interacoes: "IMAO e outros simpaticomiméticos; anti-hipertensivos (menos efeito); antiácidos com alumínio ou magnésio.",
            fonteRevisao: AD_UPA_FONTE("Allegra D (fexofenadina + pseudoefedrina)", "81")
        }
    },
    "ad_celestrat": {
        cat: "ad-cat-antialergicos", nome: "Betametasona + Dexclorfeniramina (Celestrat)", apres: "Comprimido 0,25 mg + 2 mg",
        kw: "celestrat betametasona dexclorfeniramina corticoide antialergico rinite alergia",
        calc: pac => adultoAvisoIdade(pac, 12, "Celestrat comprimido") || { v: "1 cp 8/8h", r: `${AD_ALG_UO}1) BETAMETASONA 0,25 MG + DEXCLORFENIRAMINA 2 MG (CELESTRAT) --- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 8/8 HORAS, SE ALERGIA, APÓS AS REFEIÇÕES.` },
        detalhes: { indicacao: "Crise de rinite alérgica e outras alergias.", dose: "1 comprimido de 8/8 horas (Guia da UPA; bula: 1 a 2 comprimidos 3 a 4 vezes ao dia).", atencao: "Tem corticoide: uso curto. Máximo 8 comprimidos por dia. Dá sono. Contraindicado com IMAO e na micose sistêmica." },
        ficha: {
            apresentacoes: "Comprimido betametasona 0,25 mg + maleato de dexclorfeniramina 2 mg; xarope.",
            indicacoes: "Alergias respiratórias e de pele que precisam de corticoide junto com anti-histamínico.",
            dose: "Adulto e maior de 12 anos: 1 a 2 comprimidos 3 a 4 vezes ao dia, após as refeições e ao deitar.",
            doseMaxima: "8 comprimidos por dia.",
            via: "Oral; não partir nem mastigar.",
            contraindicacoes: "Alergia aos componentes; infecção fúngica sistêmica; uso de IMAO; recém-nascidos e prematuros; comprimido: menores de 12 anos.",
            efeitosAdversos: "Sonolência, boca seca; com uso prolongado, os efeitos do corticoide (glicemia, pressão, retenção de líquido).",
            interacoes: "IMAO (contraindicado); álcool e sedativos; AINEs; diuréticos espoliadores de potássio.",
            fonteRevisao: AD_UPA_FONTE("Celestrat (betametasona + dexclorfeniramina)", "18")
        }
    },
    "ad_budesonida_nasal_100": {
        cat: "ad-cat-antialergicos", nome: "Budesonida Spray Nasal 100 mcg (Busonid)", apres: "100 mcg/jato",
        kw: "budesonida busonid 100 spray nasal corticoide rinite",
        calc: pac => adultoAvisoIdade(pac, 6, "Budesonida nasal 100 mcg") || { v: "2 jatos 12/12h", r: `${AD_ALG_UN}1) BUDESONIDA SPRAY NASAL 100 MCG/JATO --------- 1 FR\nAPLICAR 2 JATOS EM CADA NARINA DE 12/12 HORAS. AGITAR ANTES DE USAR.` },
        detalhes: { indicacao: "Rinite alérgica.", dose: "2 jatos em cada narina de 12/12 horas (Guia da UPA, confirmado pelo Dr. Jonas em 12/2026). A bula traz 400 mcg por dia (1 jato 2 vezes ao dia ou 2 jatos 1 vez ao dia): este esquema (800 mcg por dia) fica acima da bula.", atencao: "Efeito pleno em alguns dias: uso diário. Lavar o nariz antes." },
        ficha: {
            apresentacoes: "Suspensão nasal 32, 50, 64 e 100 mcg por jato, 60 ou 120 doses.",
            indicacoes: "Rinite alérgica e não alérgica; pólipos nasais.",
            dose: "100 mcg/jato: 1 jato em cada narina 2 vezes ao dia ou 2 jatos em cada narina 1 vez ao dia (400 mcg por dia). Pólipos: 200 a 400 mcg 2 vezes ao dia.",
            doseMaxima: "Rinite: 400 mcg por dia.",
            via: "Nasal; agitar 3 vezes, cabeça levemente para baixo.",
            contraindicacoes: "Alergia à budesonida; 50 e 100 mcg: menores de 6 anos.",
            efeitosAdversos: "Irritação e sangramento nasal leve, espirros.",
            interacoes: "Cetoconazol e itraconazol (aumentam a budesonida).",
            fonteRevisao: AD_UPA_FONTE("Busonid (budesonida)", "18")
        }
    },

    "ad_cetirizina_10": {
        cat: "ad-cat-antialergicos", nome: "Cetirizina 10 mg (Zyrtec)", apres: "Comprimido 10 mg",
        kw: "cetirizina zyrtec antialergico rinite urticaria coceira",
        calc: pac => adultoAvisoIdade(pac, 12, "Cetirizina comprimido") || { v: "1 cp/dia", r: `${AD_ALG_UO}1) CETIRIZINA 10 MG ------------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, NO MESMO HORÁRIO, POR 5 DIAS.` },
        detalhes: { indicacao: "Alergia, rinite e coceira.", dose: "10 mg 1 vez ao dia por 5 dias (Guia da UPA e bula: 10 mg 1 vez ao dia).", atencao: "Contraindicada na insuficiência renal grave e na alergia à hidroxizina. Pode dar sono." },
        ficha: {
            apresentacoes: "Comprimido revestido 10 mg; solução oral 1 mg/mL.",
            indicacoes: "Rinite alérgica e urticária.",
            dose: "Adulto e maior de 12 anos: 10 mg 1 vez ao dia.",
            via: "Oral, com líquido; não partir nem mastigar.",
            contraindicacoes: "Alergia à cetirizina, à hidroxizina ou a derivados piperazínicos; insuficiência renal grave.",
            idosos: "Sem ajuste com função renal normal.",
            ajusteHepatico: "Sem ajuste na insuficiência hepática isolada.",
            efeitosAdversos: "Sonolência, cansaço, boca seca, cefaleia.",
            interacoes: "Álcool e sedativos.",
            fonteRevisao: AD_UPA_FONTE("Zyrtec (cetirizina)", "79 e 85")
        }
    }
});
