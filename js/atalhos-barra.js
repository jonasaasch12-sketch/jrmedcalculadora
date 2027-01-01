// =====================================================
// ATALHOS EM BARRA (ideia 3, escolhida pelo Dr. Jonas em 01/2027 para experimentar; só no teste)
// A janelinha dos Atalhos diminuída vira uma barra de botões que já funciona: um clique copia o exame físico,
// sem abrir nada. Dose, receita, orientações de alta e "meus atalhos" abrem um painel embaixo e fecham depois de copiar.
// Os dados são os mesmos de js/atalhos.js (atalhosMeus, receita do app, textos dos cards): aqui só tem a tela e a busca.
// Peso e idade são os MESMOS do app (#pesoInput / #idadeInput), porque a receita também é a mesma.
// Não gostou: ATALHOS_BARRA_LIBERADA decide. A ideia 1 ("uma busca só") ficou combinada como a próxima opção.
// =====================================================
const ATALHOS_BARRA_LIBERADA = false; /* false = só no teste; no oficial continua a janela de js/atalhos.js */
function atalhosEmBarra() { return ATALHOS_BARRA_LIBERADA || (typeof MODO_TESTE !== "undefined" && MODO_TESTE); }

/* Medidas por dentro da janela. 60 é perto do mínimo que o Chrome e o Edge aceitam na janela por cima dos outros programas. */
const BARRA_LARGURA = 360, BARRA_ALTURA = 60, BARRA_ALTURA_ABERTA = 560;

let barraEstado = null; /* { painel, busca, aviso, aba, novo, apagar, limpar, pedirPaciente, relogio } — criado ao abrir a janela */

// ===== O mesmo remédio em vários cards (apresentação, via ou doença) aparece UMA vez, com um botão para cada um =====
// (regra fixa da busca, CLAUDE.md). Card novo de um remédio que já está aqui: acrescentar na linha dele.
const BARRA_MESMO = [
    ["Dipirona", [["dip_gts", "Gotas"], ["dip_xpe", "Xarope"], ["dip_cp", "Comprimido"], ["dip_inj", "Injetável"]]],
    ["Paracetamol", [["pct_gts", "Gotas"], ["pct_bebe", "Bebê"], ["pct_cp", "Comprimido"]]],
    ["Ibuprofeno", [["ibu_gts", "Gotas 100 mg/mL"], ["ibu_50", "Gotas 50 mg/mL"]]],
    ["Buscopan Composto (Hioscina + Dipirona)", [["buscopan_composto", "Gotas"], ["buscopan_composto_ev", "EV"]]],
    ["Tramadol", [["tramadol_gts", "Gotas"], ["tramadol_ev", "EV"]]],
    ["Ondansetrona", [["ondan_vo", "Solução oral"], ["ondif_cp", "Filme na língua"], ["ondan_ev", "EV"], ["ondan_im", "IM"]]],
    ["Bromoprida", [["broma_vo", "Gotas"], ["broma_ev", "EV"]]],
    ["Dimenidrinato (Dramin)", [["dramin_vo", "Gotas"], ["dramin_sol", "Solução oral"], ["dramin_im", "IM"]]],
    ["Budesonida Spray Nasal", [["bud_nasal_32", "32 mcg"], ["bud_nasal_50", "50 mcg"], ["bud_nasal_64", "64 mcg"], ["bud_nasal_100", "100 mcg"]]],
    ["Fluticasona Spray Nasal", [["flutic_furoato", "Furoato (Avamys)"], ["flutic_propionato", "Propionato (Flixonase)"]]],
    ["Salbutamol Spray", [["salb_spray", "Para casa"], ["salb_crise", "Crise (emergência)"]]],
    ["Prednisolona", [["pred_sol", "Solução"], ["predsin_cp", "Comprimido"]]],
    ["Fenoterol (Berotec)", [["fenoterol_gts", "Nebulização"], ["fenoterol_spray", "Spray"]]],
    ["Antux", [["antux_xpe", "Xarope"], ["antux_gts", "Gotas"]]],
    ["Rinosoro Spray", [["rinosoro_inf", "Infantil 0,9%"], ["rinosoro_3", "Hipertônico 3%"]]],
    ["Dexametasona", [["dexa_elixir", "Elixir"], ["dexa_crupe", "Crupe (EV/IM)"], ["dexa_meningite", "Meningite (EV)"]]],
    ["Hidrocortisona EV", [["hidro_ev", "Crise de asma"], ["hidrocortisona_sepse", "Choque séptico"]]],
    ["Sulfato de Magnésio EV", [["magnesio_ev", "Crise de asma"], ["magnesio_pals", "Torsades"]]],
    ["Adrenalina", [["adrenalina_im", "Anafilaxia (IM)"], ["adrenalina_neb", "Crupe (nebulização)"], ["epinefrina_pals", "PCR"], ["adrenalina_sepse", "Choque (contínua)"], ["adrenalina_rn_iv", "RN na sala de parto (IV)"], ["adrenalina_rn_tot", "RN na sala de parto (tubo)"]]],
    ["Amoxicilina", [["amox_oma", "Otite média aguda"], ["amox_faringo", "Faringoamigdalite"], ["amox_faringo400", "Faringoamigdalite"], ["amox_sinusite", "Sinusite"], ["amox", "Pneumonia, 8/8h"], ["amox400", "Pneumonia, 12/12h"], ["amox_erisipela", "Erisipela"]]],
    ["Amoxicilina + Clavulanato", [["clav_oma", "Otite média aguda"], ["clav_sinusite", "Sinusite"], ["clav", "Pneumonia"], ["amoxclav_ev", "Pneumonia (EV)"], ["urina_clav", "ITU"], ["clav_erisipela", "Erisipela"]]],
    ["Ceftriaxona", [["cef_oma", "Otite (IM)"], ["cef_sinusite", "Sinusite (IM)"], ["cef_resp_im", "Pneumonia (IM)"], ["cef_resp_ev", "Pneumonia (EV)"], ["urina_ceft", "Pielonefrite (EV)"], ["cef_disenteria", "Disenteria"], ["cef_erisipela", "Erisipela (EV)"], ["cef_orbitaria", "Celulite orbitária (EV)"], ["cef_fssl", "Febre sem foco (IM)"], ["cef_meningo", "Meningite (EV)"], ["cef_sepse", "Sepse (EV)"], ["cef_profilaxia_meningo", "Profilaxia meningocócica (IM)"]]],
    ["Cefalexina", [["urina_cefa", "Cistite / ITU"], ["cefalexina_impetigo", "Impetigo"], ["cefalexina_celulite", "Celulite"], ["cefalexina_erisipela", "Erisipela"]]],
    ["Cefadroxila", [["cefadroxila", "Uso geral"], ["cefadroxila_celulite", "Celulite"]]],
    ["Cefuroxima", [["cefuroxima_vo_itu", "ITU (oral)"], ["cefuroxima_ev_itu", "ITU (EV)"]]],
    ["Cefotaxima EV", [["cefotax_pac", "Pneumonia / disenteria"], ["cefotax_orbitaria", "Celulite orbitária"], ["cefotax_neo_sepse", "Sepse neonatal"]]],
    ["Azitromicina", [["azi_oral", "Pneumonia"], ["azitro_faringo", "Faringoamigdalite"], ["tgi_azitro", "Disenteria"], ["azi_ev", "Pneumonia (EV)"]]],
    ["Claritromicina", [["claritro_pac", "Pneumonia"], ["claritro_impetigo", "Impetigo"]]],
    ["Eritromicina", [["eritro_pac", "Pneumonia"], ["eritro_impetigo", "Impetigo"]]],
    ["Ampicilina EV", [["ampicilina", "Pneumonia"], ["amp_itu", "ITU < 2 meses"], ["amp_neo_sepse", "Sepse neonatal"]]],
    ["Gentamicina", [["genta", "Uso geral"], ["genta_itu_neo", "ITU < 2 meses"], ["genta_neo_sepse", "Sepse neonatal"]]],
    ["Penicilina Cristalina EV", [["pen_cristalina_pac", "Pneumonia"], ["pen_cristalina", "Uso geral"]]],
    ["Sulfametoxazol + Trimetoprima (Bactrim)", [["smx_tmp", "Uso geral"], ["smx_impetigo", "Impetigo / furúnculo"], ["smx_celulite", "Celulite"]]],
    ["Metronidazol", [["metronidazol_vo", "Suspensão"], ["metro_parasitas", "Ameba / giárdia"], ["metronidazol_ev", "EV"], ["metro_orbitaria", "Celulite orbitária (EV)"]]],
    ["Clindamicina", [["clinda_vo_impetigo", "Oral"], ["clindamicina", "EV / IM"]]],
    ["Vancomicina EV", [["vancomicina", "Uso geral"], ["vanco_orbitaria", "Celulite orbitária"]]],
    ["Oxacilina EV", [["oxacilina", "Uso geral"], ["oxa_erisipela", "Erisipela"]]],
    ["Ciprofloxacino", [["cipro_vo", "Comprimido"], ["cipro_disenteria", "Disenteria"], ["cipro_ev", "EV"]]],
    ["Rifampicina (Quimioprofilaxia)", [["rifampicina_profilaxia", "Meningocócica"], ["rifampicina_hib", "Hib"]]],
    ["Anfotericina B EV", [["anfo_convencional", "Convencional"], ["anfo_lipossomal", "Lipossomal"]]],
    ["Aciclovir", [["pele_acicl", "Pomada"], ["aciclovir_varicela_vo", "Varicela (oral)"], ["aciclovir_varicela_ev", "Varicela grave (EV)"], ["aciclovir_sepse", "Encefalite (EV)"]]],
    ["Midazolam", [["neuro_midaz", "Convulsão (IM)"], ["neuro_midaz_nasal", "Convulsão (nasal)"], ["neuro_midaz_continuo", "Estado de mal (contínuo)"], ["rsi_midaz", "Intubação"]]],
    ["Cetamina", [["rsi_ceta", "Intubação (bólus)"], ["rsi_cont_cetamina", "Infusão contínua"]]],
    ["Propofol 1%", [["rsi_propofol", "Intubação (bólus)"], ["rsi_cont_propofol", "Infusão contínua"]]],
    ["Rocurônio", [["rsi_roc", "Intubação (bólus)"], ["rsi_cont_rocuronio", "Infusão contínua"]]],
    ["Pancurônio", [["rsi_pancuronio", "Intubação (bólus)"], ["rsi_cont_pancuronio", "Infusão contínua"]]],
    ["Lidocaína 2%", [["rsi_lido", "Intubação"], ["lidocaina_pals", "Arritmia"], ["rsi_cont_lidocaina", "Infusão contínua"]]],
    ["Clonidina", [["clonidina_vo", "Oral"], ["rsi_cont_clonidina", "Infusão contínua"]]],
    ["Fenobarbital", [["fenobarbital", "EV"], ["fenobarbital_gts", "Gotas (manutenção)"]]],
    ["Lamotrigina", [["lamotrigina_vpa", "Com valproato"], ["lamotrigina_sem_vpa", "Sem valproato"]]],
    ["Omeprazol", [["omeprazol", "Oral"], ["omeprazol_ev", "EV"]]],
    ["Sucralfato (Sucrafilm)", [["sucra_susp", "Suspensão"], ["sucra_flaconete", "Flaconete"], ["sucra_cp", "Comprimido"]]],
    ["Ácido Ursodesoxicólico (Ursacol)", [["ursacol_atresia", "Atresia de vias biliares"], ["ursacol_npt", "Colestase por NPT"], ["ursacol_fc", "Fibrose cística"], ["ursacol_prurido", "Prurido por colestase"]]],
    ["Clister", [["clister_glicerina", "Glicerinado 12,5%"], ["clister_sf", "SF 0,9%"]]],
    ["Vitamina A", [["vit_a_diarreia", "Megadose"], ["vit_a_sarampo", "Sarampo"]]],
    ["Cloreto de Potássio (KCl)", [["kcl_xarope", "Xarope 6%"], ["kcl_ev", "EV 19,1%"]]],
    ["NaCl 3%", [["nacl3_hiponatremia", "Hiponatremia"], ["cad_nacl3", "Edema cerebral na CAD"]]],
    ["Bicarbonato de Sódio 8,4%", [["bicarbonato_pals", "PCR"], ["cad_bicarbonato", "CAD"]]],
    ["Venóclise de Manutenção", [["vig_4", "VIG 4"], ["vig_5", "VIG 5"]]],
    ["Permetrina", [["pele_perme", "Loção 5% (sarna)"], ["pele_perme_shampoo", "Shampoo 1% (piolho)"]]],
    ["Tobramicina + Dexametasona", [["espec_tobra_dexa", "Colírio"], ["tobracort", "Pomada (Tobracort)"]]],
    ["Sulfato Ferroso Gotas", [["sulfato_ferroso", "Tratamento"], ["sulfato_ferroso_prof", "Profilaxia"]]],
    ["N-Acetilcisteína (antídoto do paracetamol)", [["nac_ev", "EV"], ["nac_vo", "Oral / sonda"]]],
    ["Imunoglobulina Humana EV (IGIV)", [["ivig_kawasaki", "Kawasaki"], ["ivig_neo", "Doença hemolítica do RN"]]],
    ["AAS (Kawasaki)", [["aas_kawasaki_aguda", "Fase aguda"], ["aas_kawasaki_baixa", "Dose baixa"]]],
    ["Vacina da Raiva", [["vacina_raiva", "Esquema completo"], ["vacina_raiva_reexposicao", "Reexposição"]]],
    ["Insulina (CAD)", [["insulina_cad", "EV"], ["cad_insulina_sc", "SC (transição)"]]],
    ["Hidralazina", [["hidralazina_vo", "Oral"], ["hidralazina_ev", "EV / IM"]]],
    ["Enoxaparina SC (Clexane)", [["enoxaparina_prof", "Profilática"], ["enoxaparina_terap", "Terapêutica"]]]
];
const BARRA_GRUPO_DO_CARD = {};
BARRA_MESMO.forEach(([nome, cards]) => cards.forEach(([id]) => { BARRA_GRUPO_DO_CARD[id] = nome; }));

// ===== Sinônimos: leigo, sigla e termo técnico → palavras do NOME DA SEÇÃO do menu (medicamentos/menu.js) =====
// 3º campo (opcional) = seção que vem primeiro quando empata. Seção nova no menu: acrescentar a linha dela aqui.
const BARRA_SINONIMOS = [
    ["febre|febril|antitermico|quente", "febre dor|antitermico", "febre dor"],
    ["dor|analgesico|dor de cabeca|cefaleia|dor no corpo", "febre dor|dor moderada|analgesia", "febre dor"],
    ["dor forte|dor intensa|opioide", "dor moderada intensa|analgesia"],
    ["colica|colicas|gases|barriga inchada|dor de barriga|dor abdominal", "colicas distensao"],
    ["vomito|vomitos|vomitando|enjoo|nausea|nauseas|emese|antiemetico", "nauseas vomitos", "nauseas vomitos ambulatorial"],
    ["alergia|alergico|antialergico|coceira|prurido|comichao|anti histaminico", "prurido|urticaria alergica", "prurido"],
    ["urticaria|empolado|placas vermelhas", "urticaria|prurido", "prurido"],
    ["rinite|espirro|espirros|corticoide nasal", "rinite"],
    ["anafilaxia|choque anafilatico|edema de glote|angioedema", "anafilaxia"],
    ["ivas|resfriado|coriza|nariz entupido|nariz escorrendo|lavagem nasal", "lavagem nasal"],
    ["bronquiolite|bva|vsr", "bronquiolite"],
    ["crupe|laringite|tosse de cachorro|estridor|rouquidao", "laringite crupe"],
    ["asma|chiado|chiadeira|sibilancia|broncoespasmo|falta de ar|bombinha|cansaco para respirar", "asma"],
    ["pneumonia|pac|broncopneumonia|infeccao no pulmao", "pneumonia"],
    ["garganta|dor de garganta|amigdalite|faringite|faringoamigdalite|pus na garganta|escarlatina", "faringoamigdalite|orofaringe", "faringoamigdalite"],
    ["otite|oma|dor de ouvido|ouvido", "otite|ouvido", "otite"],
    ["sinusite|rinossinusite", "sinusite"],
    ["tosse|catarro|secrecao|expectorante|xarope para tosse|mucolitico", "tosse"],
    ["gripe|influenza|h1n1|srag|sindrome gripal", "influenza"],
    ["meningite|meningococcemia|meningococica|rigidez de nuca", "meningite|meningococica"],
    ["febre sem foco|fssl|bacteremia oculta", "febre sinais localizatorios"],
    ["convulsao|convulsionando|crise convulsiva|estado de mal", "crise convulsiva"],
    ["epilepsia|anticonvulsivante", "anticonvulsivantes"],
    ["intubacao|intubar|iot|rsi|sri|sequencia rapida", "pre medicacao inducao|escolha material", "pre medicacao inducao"],
    ["sedacao|sedar|sedacao continua", "pre medicacao inducao|manutencao infusao|sedacao"],
    ["pcr|parada|parada cardiaca|rcp|arritmia|taquicardia|bradicardia|tsv", "parada arritmias"],
    ["sepse|septico|choque|choque septico", "sepse choque septico|sepse neonatal", "sepse choque septico"],
    ["itu|infeccao urinaria|infeccao de urina|cistite|pielonefrite|ardencia para urinar|ardencia ao urinar|xixi", "infeccao trato urinario"],
    ["gnpe|nefritica|inchaco|edema", "nefritica edema"],
    ["geca|diarreia|gastroenterite|caganeira|piriri|intestino solto|desidratacao|desidratado|reidratacao|soro caseiro", "gastroenterite|hidratacao|diarreia cronica", "gastroenterite"],
    ["disenteria|sangue nas fezes|diarreia com sangue", "disenteria|gastroenterite", "disenteria"],
    ["dengue|arbovirose", "dengue"],
    ["verme|vermes|lombriga|oxiuros|giardia|giardiase|ameba|amebiase|parasita|parasitose|verminose|vermifugo", "parasitoses intestinais"],
    ["constipacao|prisao de ventre|intestino preso|ressecado|ressecamento|fezes duras", "constipacao"],
    ["refluxo|drge|azia|gastrite|queimacao", "refluxo"],
    ["afta|aftas|mucosite|estomatite", "mucosite|orofaringe"],
    ["hipocalemia|hipopotassemia|potassio baixo|hiponatremia|sodio baixo", "correcao potassio sodio"],
    ["hipercalemia|hiperpotassemia|potassio alto|lise tumoral", "lise tumoral hipercalemia"],
    ["impetigo|ferida com crosta|piodermite", "impetigo"],
    ["furunculo|abscesso|foliculite", "foliculite furunculo abscesso"],
    ["celulite|infeccao de pele", "celulite"],
    ["erisipela", "erisipela"],
    ["celulite orbitaria|celulite periorbitaria|olho inchado", "celulite orbitaria"],
    ["varicela|catapora", "varicela"],
    ["sarampo", "sarampo"],
    ["conjuntivite|olho vermelho|tercol|hordeolo|remela", "oftalmologia"],
    ["cetoacidose|cad|diabetes descompensado", "cad"],
    ["pressao alta|hipertensao|hipertensiva|has", "hipertensao", "hipertensao tratamento cronico"],
    ["trombose|tvp|tep|anticoagulante|anticoagulacao", "anticoagulacao"],
    ["anemia|ferro|transfusao|sangue", "hematologia"],
    ["intoxicacao|envenenamento|overdose|antidoto", "toxicologia"],
    ["mordida|mordedura|mordida de cachorro|mordida de gato|raiva|tetano|antirrabica", "mordeduras"],
    ["fimose|sinequia|vulvovaginite|corrimento", "genital"],
    ["kawasaki", "kawasaki"],
    ["reanimacao neonatal|sala de parto|recem nascido|rn", "reanimacao neonatal|sepse neonatal", "reanimacao neonatal"]
];
const BARRA_PALAVRAS_VAZIAS = new Set(["de", "da", "do", "das", "dos", "e", "a", "o", "as", "os", "em", "no", "na", "para", "com", "por", "um", "uma", "ao"]);
/* palavras do nome da seção que não dizem a doença */
const BARRA_PALAVRAS_GERAIS = new Set([...BARRA_PALAVRAS_VAZIAS, "hospitalar", "ambulatorial", "via", "vias", "oral", "orais", "aguda", "agudo", "ev", "emergencia", "tratamento", "outros"]);

function barraNorm(t) { return normalizar(String(t || "").replace(/<[^>]+>/g, " ")).replace(/[^a-z0-9]+/g, " ").trim(); }
function barraPalavras(t) { return [...new Set(barraNorm(t).split(" ").filter(Boolean))]; }
const BARRA_FINS = ["ivos", "ivas", "icos", "icas", "oes", "ivo", "iva", "ico", "ica", "ao", "os", "as", "es", "a", "o", "e", "s"];
function barraRaiz(p) { for (let f of BARRA_FINS) if (p.length - f.length >= 6 && p.endsWith(f)) return p.slice(0, -f.length); return p; }
/* 1 = palavra inteira, 0,9 = começo, 0,7 = mesma raiz, 0 = não casa ("asma" não acha "plasma") */
function barraCasa(t, p, tipo) {
    if (p === t) return 1;
    if ((t.length >= 5 || (tipo === "nome" && t.length >= 2) || (tipo === "secao" && t.length >= 4)) && p.startsWith(t)) return 0.9;
    if (t.length >= 7 && p.length >= 7) { let r = barraRaiz(t); if (r.length >= 6 && r === barraRaiz(p)) return 0.7; }
    return 0;
}
function barraCasaComErro(t, p) {
    if (t.length < 5) return 0;
    let max = t.length >= 8 ? 2 : 1;
    if (Math.abs(t.length - p.length) <= max && distanciaLevenshtein(t, p) <= max) return 0.6;
    if (t.length >= 6 && p.length > t.length && distanciaLevenshtein(t, p.slice(0, t.length)) <= max) return 0.5; /* ainda digitando */
    return 0;
}

// ===== Índice da busca: cada card em cada seção do menu é uma entrada =====
let barraIndice = null, barraIndiceTotal = -1;
function barraMontarIndice() {
    let ids = Object.keys(farmaciaJR).concat(Object.keys(typeof medsCustomizados !== "undefined" ? medsCustomizados : {}));
    if (barraIndice && barraIndiceTotal === ids.length) return barraIndice;
    let secoes = {}, ord = 0;
    (typeof categorias !== "undefined" ? categorias : []).forEach(c => (c.patologias || []).forEach(s => (s.remedios || []).forEach(id => {
        (secoes[id] = secoes[id] || []).push({ sec: s.nome, cat: c.nome, ord: ord++ });
    })));
    barraIndice = [];
    ids.forEach(id => {
        let m = buscarMed(id);
        if (!m || m.referencia || /^exame_/.test(id)) return; /* o exame físico tem botão próprio na barra */
        let d = m.detalhes || {}, f = m.ficha || {}, rot = "", g = BARRA_GRUPO_DO_CARD[id];
        if (g) rot = BARRA_MESMO.find(x => x[0] === g)[1].find(x => x[0] === id)[1];
        let fixos = [
            { peso: 4, tipo: "nome", p: barraPalavras(`${m.nome || ""} ${g || ""} ${rot}`) },
            { peso: 3, tipo: "kw", p: barraPalavras(m.kw) },
            { peso: 2, tipo: "indicacao", p: barraPalavras(`${d.indicacao || ""} ${f.indicacoes || ""}`) }, /* nunca a contraindicação nem o "atenção" */
            { peso: 1, tipo: "apres", p: barraPalavras(m.apres) }
        ];
        (secoes[id] || [{ sec: m.sub || "", cat: "", ord: 9999 }]).forEach(s => barraIndice.push({
            id, ord: s.ord, campos: [{ peso: 5, tipo: "secao", p: barraPalavras(s.sec) }, { peso: 2, tipo: "cat", p: barraPalavras(s.cat) }, ...fixos]
        }));
    });
    barraIndiceTotal = ids.length;
    return barraIndice;
}

/* o que foi digitado → grupos; cada grupo tem alternativas (o digitado e os sinônimos), e toda palavra da alternativa precisa casar */
function barraGruposBusca(q) {
    let txt = " " + barraNorm(q) + " ", grupos = [], limpo = t => t.split(" ").filter(w => w && !BARRA_PALAVRAS_VAZIAS.has(w));
    let todos = [];
    BARRA_SINONIMOS.forEach(([jeitos, para, primeiro]) => jeitos.split("|").forEach(de => todos.push([de, para, primeiro])));
    todos.sort((a, b) => b[0].length - a[0].length).forEach(([de, para, primeiro]) => {
        if (!txt.includes(" " + de + " ")) return;
        txt = txt.replace(" " + de + " ", " ");
        let g = [limpo(de), ...para.split("|").map(limpo)];
        if (primeiro) g.primeiro = limpo(primeiro);
        grupos.push(g);
    });
    limpo(txt.trim()).forEach(w => grupos.push([[w]]));
    return grupos;
}
function barraNota(campos, grupos) {
    let total = 0, erro = false, secao = campos.find(c => c.tipo === "secao").p.filter(p => !BARRA_PALAVRAS_GERAIS.has(p));
    for (let g of grupos) {
        let melhor = 0, melhorErro = 0;
        g.forEach((alt, k) => {
            if (!alt.length) return;
            let soma = 0, somaErro = 0, ok = true, okErro = true, fator = k === 0 ? 1 : 0.9; /* o digitado vale um pouco mais que o sinônimo */
            alt.forEach(t => {
                let m = 0, me = 0, extra = 0;
                campos.forEach(c => {
                    let mc = 0;
                    c.p.forEach(p => { let v = barraCasa(t, p, c.tipo) * c.peso; if (v > mc) mc = v; });
                    if (!mc && k === 0) c.p.forEach(p => { let v = barraCasaComErro(t, p) * c.peso; if (v > me) me = v; });
                    extra += mc; if (mc > m) m = mc;
                });
                if (m) m += 0.05 * (extra - m); /* desempate: casou em mais de uma parte */
                if (!m) ok = false;
                if (!m && !me) okErro = false;
                soma += m; somaErro += m || me;
            });
            if (ok) {
                let cobre = secao.length ? secao.filter(p => alt.some(t => barraCasa(t, p, "secao"))).length / secao.length : 0; /* seção cujo nome casa mais inteiro sobe */
                melhor = Math.max(melhor, (soma / alt.length + cobre) * fator);
            } else if (okErro) melhorErro = Math.max(melhorErro, somaErro / alt.length * fator);
        });
        if (melhor && g.primeiro && g.primeiro.every(w => campos[0].p.includes(w))) melhor += 1.5;
        if (melhor) total += melhor;
        else if (melhorErro) { total += melhorErro; erro = true; }
        else return { n: 0, erro: false };
    }
    return { n: total, erro };
}
/* Devolve [{ nome, cards: [[id, rótulo]] }], do mais parecido para o menos, cada remédio uma vez só */
function barraBuscar(q) {
    let grupos = barraGruposBusca(q); if (!grupos.length) return [];
    let notas = new Map(), certo = false;
    barraMontarIndice().forEach(({ id, campos, ord }) => {
        let r = barraNota(campos, grupos); if (!r.n) return;
        if (!r.erro) certo = true;
        let ja = notas.get(id);
        if (!ja || r.n > ja.n) notas.set(id, { n: r.n, erro: r.erro, ord }); /* ord = lugar no menu: desempata */
    });
    if (certo) notas.forEach((r, id) => { if (r.erro) notas.delete(id); }); /* erro de digitação só quando nada casa certo */
    /* nome do remédio que casa mais inteiro sobe ("amox" → Amoxicilina antes de Amoxicilina + Clavulanato) */
    let digitado = grupos.map(g => g[0]).flat(), nomeCasa = nome => {
        let p = barraPalavras(nome).filter(w => !BARRA_PALAVRAS_VAZIAS.has(w));
        return p.filter(w => digitado.some(t => barraCasa(t, w, "nome") || (!certo && barraCasaComErro(t, w)))).length / (p.length || 1);
    };
    let remedios = new Map();
    [...notas.entries()].map(([id, r]) => {
        let nome = BARRA_GRUPO_DO_CARD[id] || buscarMed(id).nome;
        return [id, r, nome, Math.round((r.n + nomeCasa(nome)) * 2) / 2]; /* notas quase iguais empatam: vale a ordem do menu */
    }).sort((a, b) => (b[3] - a[3]) || (a[1].ord - b[1].ord)).forEach(([id, r, nome]) => {
        let chave = BARRA_GRUPO_DO_CARD[id] || id;
        if (!remedios.has(chave)) remedios.set(chave, { nome, topo: r.n, cards: [] });
        let x = remedios.get(chave);
        x.topo = Math.max(x.topo, r.n);
        /* buscou pela doença: só os botões daquela doença (os que casaram bem menos ficam de fora) */
        if (r.n >= x.topo * 0.75) x.cards.push(id);
    });
    return [...remedios.entries()].map(([chave, x]) => {
        let g = BARRA_MESMO.find(l => l[0] === chave);
        return { nome: x.nome, cards: g ? g[1].filter(([id]) => x.cards.includes(id)) : x.cards.map(id => [id, ""]) };
    });
}

// ===== Paciente: o mesmo do app =====
function barraCampoApp(id) { return (document.getElementById(id) || {}).value || ""; }
function barraPeso() { return parseFloat(barraCampoApp("pesoInput")); }
function barraTemPeso() { let p = barraPeso(); return !isNaN(p) && p > 0; }
function barraTemPaciente() { return barraTemPeso() && idadeComoAnos() !== ""; }
function barraEscreverNoApp(id, valor) {
    let c = document.getElementById(id); if (!c) return;
    c.value = valor;
    c.dispatchEvent(new Event(c.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
    calcularTudo(); /* recalcula o app e avisa todas as telas (jr-paciente) */
}
function barraRotuloPaciente() {
    let p = barraCampoApp("pesoInput"), n = barraCampoApp("idadeInput"), u = barraCampoApp("idadeUnidade") || "anos";
    let um = { anos: "ano", meses: "mês", dias: "dia" }, v = t => String(t).replace(".", ",");
    return [barraTemPeso() ? `${v(p)} kg` : "Peso", n !== "" ? `${v(n)} ${parseFloat(n) === 1 ? um[u] : u}` : "Idade"];
}

// ===== Desenho =====
const BARRA_ICONES = {
    masc: '<circle cx="10" cy="14" r="5.5"/><path d="M14 10l6-6M15 4h5v5"/>',
    fem: '<circle cx="12" cy="9" r="5.5"/><path d="M12 14.5V22M8.5 18.5h7"/>',
    casa: '<path d="M4 11l8-7 8 7v9H4zM9.5 20v-6h5v6"/>',
    pilula: '<path d="M10.5 20.5l10-10a4.95 4.95 0 0 0-7-7l-10 10a4.95 4.95 0 0 0 7 7zM8.5 8.5l7 7"/>',
    estrela: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9-4.3-4.1 5.9-.8z"/>',
    receita: '<path d="M5 3h14v18l-3.5-2-3.5 2-3.5-2L5 21zM9 8.5h6M9 12.5h6"/>',
    lupa: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    copiar: '<rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.5"/><path d="M15.5 8.5V6A2.5 2.5 0 0 0 13 3.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5"/>',
    mais: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', ok: '<path d="m4.5 12.5 5 5 10-11"/>',
    novo: '<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4.5h4.5"/>', sobe: '<path d="m6 14.5 6-6 6 6"/>',
    texto: '<path d="M6 3h8l4.5 4.5V21H6zM9 12h6M9 16h6"/>', lixo: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'
};
function barraIc(n) { return `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${BARRA_ICONES[n]}</svg>`; }

/* As cores vêm do padrão do app (--p-*, css/padrao.css): claro e escuro saem de lá, nada escrito à mão aqui */
const BARRA_CORES = ["--p-azul", "--p-azul-claro", "--p-azul-texto", "--p-botao", "--p-tarja-escura", "--p-texto", "--p-legenda", "--p-borda", "--p-campo", "--p-fundo", "--p-cartao", "--p-cartao-2", "--p-perigo", "--p-perigo-claro", "--p-perigo-texto", "--p-atencao-claro", "--p-atencao-texto", "--p-seguro", "--p-seguro-claro"];
const BARRA_CSS = `
*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}
html,body{height:100%;margin:0}
body{font:15px/1.4 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--p-tarja-escura);color:var(--p-texto);display:flex;flex-direction:column;overflow:hidden}
button,input,select,textarea{font:inherit;color:inherit}button{cursor:pointer}
:focus-visible{outline:2px solid var(--p-azul);outline-offset:-2px}
svg.i{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.barra{flex:none;height:100%;max-height:72px;display:flex;align-items:stretch;gap:1px;padding:5px 6px 5px 4px;background:var(--p-tarja-escura);color:#fff}
body.aberta .barra{height:60px}
.barra button{flex:1;border:0;padding:0;background:none;color:rgba(255,255,255,.9);border-radius:9px;font-size:12px;font-weight:500;line-height:1.2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;position:relative;white-space:nowrap}
.barra button:hover{background:rgba(255,255,255,.12)}
.barra button:focus-visible{outline-color:#fff}
.barra button[aria-expanded=true]{background:#fff;color:#005eb8;font-weight:700}
.barra .pac{flex:1.2;gap:1px;font-size:14px;font-weight:700;border-right:1px solid rgba(255,255,255,.2);border-radius:9px 0 0 9px}
.barra .pac small{font-size:12px;font-weight:500;opacity:.85}
.barra .pac.falta{background:rgba(255,255,255,.16)}
.barra .x{flex:none;width:34px}
.nb{position:absolute;top:2px;left:calc(50% + 6px);min-width:17px;height:17px;border-radius:9px;background:var(--p-perigo);color:#fff;font-size:11px;font-weight:700;line-height:17px;padding:0 4px;text-align:center}
.feito-barra{flex:1;display:flex;align-items:center;justify-content:center;gap:9px;border:0;border-radius:9px;background:#0f7a3d!important;color:#fff!important;font-size:15px!important;font-weight:600!important;flex-direction:row!important}
.painel{flex:1;overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--p-campo) transparent;overscroll-behavior:contain;scrollbar-gutter:stable;background:var(--p-cartao);padding:10px 6px 14px 12px}
.cab{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 8px}
.cab h2{margin:0;font-size:16px;font-weight:700;letter-spacing:-.01em}
.lig{border:0;background:none;color:var(--p-azul-texto);font-weight:600;font-size:14px;display:inline-flex;align-items:center;gap:5px;min-height:34px;padding:0 6px;border-radius:8px}
.lig:hover{background:var(--p-azul-claro)}.lig svg{width:17px;height:17px}
.lig.perigo{color:var(--p-perigo-texto)}.lig.perigo:hover{background:var(--p-perigo-claro)}
h3{margin:14px 0 6px;font-size:13px;font-weight:600;color:var(--p-legenda)}
.campo{height:44px;border:1px solid var(--p-campo);border-radius:10px;background:var(--p-cartao);padding:0 12px;font-size:16px;width:100%;outline:0}
input[type=number]{appearance:textfield;-moz-appearance:textfield}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{appearance:none;-webkit-appearance:none;margin:0}
.campo:focus{border-color:var(--p-azul);box-shadow:0 0 0 2px var(--p-azul-claro)}
.campo::placeholder,textarea::placeholder{color:var(--p-legenda);opacity:1}
textarea.campo{height:130px;padding:10px 12px;font-size:14px;line-height:1.45;resize:vertical}
.pacl{display:grid;grid-template-columns:1fr 1.5fr;gap:8px;margin-bottom:10px}
.pacl label{font-size:13px;color:var(--p-legenda);display:block}
.pacl .campo{margin-top:3px;font-weight:700}
.pacl .ju{display:flex}.pacl .ju .campo:first-child{border-radius:10px 0 0 10px;flex:1}.pacl .ju select{border-radius:0 10px 10px 0;border-left:0;width:84px;flex:none;padding:0 6px;font-weight:500;font-size:14px}
.bus{position:relative}.bus svg{position:absolute;left:12px;top:12px;color:var(--p-legenda)}.bus .campo{padding-left:40px}
.sug{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px}
.sug button{min-height:36px;padding:0 13px;border:0;border-radius:99px;background:var(--p-cartao-2);font-size:14px;font-weight:500}
.sug button:hover{background:var(--p-azul-claro)}
.dica{font-size:13px;color:var(--p-legenda);margin:10px 0 0}
.av{background:var(--p-atencao-claro);color:var(--p-atencao-texto);border-radius:10px;padding:9px 12px;font-size:14px;line-height:1.4;margin:0 0 10px}
.rem{padding:11px 0;border-top:1px solid var(--p-borda)}.rem:first-of-type{border-top:0}
.rem h4{margin:0;font-size:15.5px;font-weight:600;line-height:1.25}
.ops{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:7px}
.op{position:relative;display:flex;border:1px solid var(--p-campo);border-radius:11px;background:var(--p-cartao)}
.op.larga{grid-column:1/-1}
.op:hover{border-color:var(--p-azul)}
.op .por{flex:1;border:0;background:none;border-radius:10px;text-align:left;padding:8px 40px 9px 11px;display:flex;flex-direction:column;align-items:flex-start}
.op .r{display:block;font-size:13px;font-weight:600;line-height:1.25}.op .a{display:block;font-size:12.5px;color:var(--p-legenda);line-height:1.3}
.op .d{display:block;margin-top:auto;padding-top:3px;font-size:18px;line-height:1.2;font-weight:700;color:var(--p-azul-texto);white-space:pre-line;font-variant-numeric:tabular-nums}
.op .d.longa{font-size:15px}
.op .por>svg{position:absolute;right:11px;bottom:10px;width:19px;height:19px;color:var(--p-azul-texto)}
.op .cop{position:absolute;right:3px;top:3px;width:34px;height:32px;border:0;background:none;border-radius:8px;color:var(--p-legenda);display:grid;place-items:center}
.op .cop svg{width:17px;height:17px}.op .cop:hover{background:var(--p-azul-claro);color:var(--p-azul-texto)}
.op.nao{background:var(--p-cartao-2);border-color:transparent;padding:8px 11px;display:block}.op.nao .m{font-size:13px;color:var(--p-legenda);display:block;margin-top:2px;line-height:1.35}
.op.foi{border-color:var(--p-seguro);background:var(--p-seguro-claro)}.op.foi .d,.op.foi svg{color:var(--p-seguro)!important}
.aler{display:block;color:var(--p-perigo-texto);font-size:12.5px;font-weight:600;margin-top:3px}
.ln{display:flex;align-items:center;border-top:1px solid var(--p-borda)}.ln:first-of-type{border-top:0}
.ln .pr{flex:1;border:0;background:none;text-align:left;display:flex;align-items:center;gap:11px;min-height:48px;padding:6px 4px;font-size:15px;font-weight:500;border-radius:8px;line-height:1.3}
.ln .pr:hover{background:var(--p-cartao-2)}.ln .pr>svg:first-child{color:var(--p-azul-texto)}.ln .pr small{display:block;font-size:12.5px;font-weight:400;color:var(--p-legenda)}
.ln .pr>span{flex:1}
.ib{flex:none;width:38px;height:38px;border:0;background:none;border-radius:9px;color:var(--p-legenda);display:grid;place-items:center}.ib:hover{background:var(--p-cartao-2);color:var(--p-texto)}.ib svg{width:18px;height:18px}
.foi .pr,.foi .pr svg{color:var(--p-seguro)!important}
.pri{width:100%;min-height:44px;border:0;border-radius:10px;background:var(--p-botao);color:#fff;font-weight:600;font-size:15px;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:12px}.pri:hover{filter:brightness(1.1)}.pri:disabled{opacity:.6;cursor:default}
.it{display:flex;gap:6px;padding:10px 0;border-top:1px solid var(--p-borda)}.it:first-of-type{border-top:0}
.it div{flex:1}.it b{display:block;font-size:15px;font-weight:600;line-height:1.3}.it p{margin:3px 0 0;font-size:13px;line-height:1.45;color:var(--p-legenda);white-space:pre-wrap;overflow-wrap:anywhere}
.abas{display:flex;gap:4px;background:var(--p-cartao-2);border-radius:10px;padding:3px;margin-bottom:10px}
.abas button{flex:1;min-height:36px;border:0;background:none;border-radius:8px;font-size:13.5px;font-weight:500;color:var(--p-legenda)}.abas button[aria-selected=true]{background:var(--p-cartao);color:var(--p-azul-texto);font-weight:700;box-shadow:0 1px 3px rgba(16,24,40,.16)}
.esp{margin-top:8px}
`;

function barraDoc() { return janelaAtalhos && !janelaAtalhos.closed ? janelaAtalhos.document : null; }
function barraEsc(t) { return escaparHtml(String(t == null ? "" : t)); }
/* "4.5 mL" → "4,5 mL" só para mostrar. Milhar fica como está ("600.000 UI"). */
function barraDose(v) { return String(v || "").replace(/(\d)\.(\d{1,2})(?![\d.])/g, "$1,$2"); }

function barraDesenharBarra(feito) {
    let doc = barraDoc(); if (!doc) return;
    let b = doc.querySelector(".barra");
    if (feito) { b.innerHTML = `<button type="button" class="feito-barra" role="status">${barraIc("ok")}${barraEsc(feito)}</button>`; return; }
    let [p, i] = barraRotuloPaciente(), n = carrinhoPrescricao.length, abre = barraEstado.painel;
    let cel = (id, ic, t, extra) => `<button type="button" data-painel="${id}" aria-expanded="${abre === id}">${barraIc(ic)}${t}${extra || ""}</button>`;
    b.innerHTML = `<button type="button" class="pac${barraTemPaciente() ? "" : " falta"}" data-painel="paciente" aria-expanded="${abre === "paciente"}" title="Peso, idade e novo paciente">${barraEsc(p)}<small>${barraEsc(i)}</small></button>
<button type="button" data-exame="exame_masculino" title="Copiar o exame físico masculino">${barraIc("masc")}Masc.</button>
<button type="button" data-exame="exame_feminino" title="Copiar o exame físico feminino">${barraIc("fem")}Fem.</button>`
        + cel("alta", "casa", "Alta") + cel("dose", "pilula", "Dose") + cel("meus", "estrela", "Meus")
        + cel("receita", "receita", "Receita", n ? `<span class="nb">${n}</span>` : "")
        + (atalhosEstado.painel ? `<button type="button" class="x" data-sair="1" aria-label="Fechar os atalhos">${barraIc("x")}</button>` : "");
}

function barraHtmlPaciente() {
    let u = barraCampoApp("idadeUnidade") || "anos";
    return `<div class="pacl"><label>Peso (kg)<input class="campo" id="ab-peso" type="number" min="0" step="0.1" inputmode="decimal" value="${barraEsc(barraCampoApp("pesoInput"))}"></label>
<label>Idade<span class="ju"><input class="campo" id="ab-idade" type="number" min="0" step="0.1" inputmode="decimal" value="${barraEsc(barraCampoApp("idadeInput"))}"><select class="campo" id="ab-unidade" aria-label="Dias, meses ou anos">${["anos", "meses", "dias"].map(x => `<option${x === u ? " selected" : ""}>${x}</option>`).join("")}</select></span></label></div>`;
}
/* um botão por apresentação/doença, já com a dose: nada vem marcado, tocar põe na receita */
function barraHtmlOpcao(id, rotulo) {
    let m = buscarMed(id), v = "", nao = "";
    if (!barraTemPeso() && !m.ignoraPeso) nao = "Digite o peso";
    else try { let c = m.calc(barraPeso(), idadeComoAnos()); v = barraDose(c.v); if (textoNaoPrescreve(c.r)) nao = String(c.r || "").split("\n")[0].replace(/^ATENÇÃO:\s*/i, ""); }
    catch (e) { nao = "Erro no cálculo"; }
    let apres = m.apres || "", nr = barraNorm(rotulo), na = barraNorm(apres);
    /* a concentração sempre aparece (a dose em mL depende dela), sem repetir o que o rótulo já diz */
    let titulo = !rotulo || (na && na.startsWith(nr)) ? apres : rotulo, linha2 = titulo === rotulo && apres && !nr.includes(na) ? apres : "";
    let cab = `<span class="r">${barraEsc(titulo)}</span>${linha2 ? `<span class="a">${barraEsc(linha2)}</span>` : ""}`;
    if (nao) return `${BARRA_OP_NAO}${cab}<span class="m">${barraEsc(nao.charAt(0).toUpperCase() + nao.slice(1))}</span></div>`;
    let alergias = normalizar(barraCampoApp("alergiaInput")).split(",").map(t => t.trim()).filter(Boolean);
    let alerta = alergias.length && medPodeConflitarComAlergia(m, alergias) ? '<span class="aler">Alergia compatível: confira</span>' : "";
    let longa = v.length > 12, larga = !rotulo || v.length > 16 || rotulo.length > 24 || apres.length > 32;
    return `<div class="op${larga ? " larga" : ""}"><button type="button" class="por" data-por="${barraEsc(id)}" title="Pôr na receita">${cab}<span class="d${longa ? " longa" : ""}">${barraEsc(v)}</span>${alerta}${barraIc("mais")}</button>
<button type="button" class="cop" data-copiar="${barraEsc(id)}" title="Copiar só este" aria-label="Copiar só este">${barraIc("copiar")}</button></div>`;
}
const BARRA_MAX_REMEDIOS = 20;
const BARRA_OP_NAO = '<div class="op nao larga">'; /* não indicado para este paciente (ou falta dado): vai para o fim, sem botão */
function barraHtmlResultados() {
    let q = barraEstado.busca.trim();
    if (!q) return `<p class="dica">Digite o remédio, a doença ou o sintoma.</p><div class="sug">${["Febre", "Vômito", "Tosse", "Alergia", "Asma", "Diarreia"].map(s => `<button type="button" data-buscar="${s}">${s}</button>`).join("")}</div>`;
    let achados = barraBuscar(q);
    if (!achados.length) return `<p class="dica">Nada encontrado para "${barraEsc(q)}". Confira a grafia ou busque pela doença.</p>`;
    let n = achados.length;
    return `<p class="dica" role="status" style="font-size:12.5px">${n} ${n === 1 ? "remédio" : "remédios"}, do mais parecido para o menos parecido${n > BARRA_MAX_REMEDIOS ? ` (os ${BARRA_MAX_REMEDIOS} primeiros)` : ""}</p>`
        + achados.slice(0, BARRA_MAX_REMEDIOS).map(r => `<div class="rem"><h4>${barraEsc(r.nome)}</h4><div class="ops">${r.cards.map(([id, rot]) => barraHtmlOpcao(id, rot)).sort((a, b) => a.startsWith(BARRA_OP_NAO) - b.startsWith(BARRA_OP_NAO)).join("")}</div></div>`).join("");
}
function barraCab(titulo, extra) { return `<div class="cab"><h2>${titulo}</h2><span>${extra || ""}<button type="button" class="lig" data-fechar="1">Diminuir${barraIc("sobe")}</button></span></div>`; }

const BARRA_PAINEIS = {
    paciente: () => barraCab("Paciente") + barraHtmlPaciente() + `<button type="button" class="lig" data-novo="1" title="Limpa peso, idade, alergias e a receita">${barraIc("novo")}Novo paciente</button>`,
    dose: () => barraCab("Dose") + (barraEstado.pedirPaciente ? barraHtmlPaciente() : "")
        + `<div class="bus">${barraIc("lupa")}<input class="campo" id="ab-busca" placeholder="Remédio, doença ou sintoma" autocomplete="off" aria-label="Buscar remédio, doença ou sintoma" value="${barraEsc(barraEstado.busca)}"></div><div id="ab-res">${barraHtmlResultados()}</div>`,
    alta: () => barraCab("Orientações de alta") + ATALHOS_ORIENTACOES.filter(([id]) => buscarMed(id)).map(([id, nome]) =>
        `<div class="ln"><button type="button" class="pr" data-texto="${id}" title="Copiar">${barraIc("copiar")}<span>${barraEsc(nome)}</span></button><button type="button" class="lig" data-por="${id}" title="Pôr na receita">${barraIc("mais")}Receita</button></div>`).join(""),
    receita: () => {
        let n = carrinhoPrescricao.length;
        if (!n) return barraCab("Receita") + `<p class="dica">Vazia. Em Dose, toque no remédio para pôr aqui.</p>`;
        return barraCab(`Receita (${n})`, barraEstado.limpar ? `<button type="button" class="lig perigo" data-limpar="sim">Limpar tudo?</button>` : `<button type="button" class="lig" data-limpar="1">Limpar</button>`)
            + `<button type="button" class="pri" data-receita="1" style="margin:0 0 6px">${barraIc("copiar")}Copiar receita completa</button>`
            + carrinhoPrescricao.map((it, i) => `<div class="it"><div><b>${i + 1}. ${barraEsc(it.nome)}</b><p>${barraEsc(barraTextoItem(it))}</p></div><button type="button" class="ib" data-tirar="${i}" title="Tirar da receita" aria-label="Tirar ${barraEsc(it.nome)}">${barraIc("x")}</button></div>`).join("");
    },
    meus: () => barraEstado.novo ? barraHtmlNovoAtalho() : barraHtmlMeus()
};
/* texto do item só para mostrar na tela estreita: sem a linha da via, sem o "1)" e sem o tracejado (a receita copiada é a do app, igual) */
function barraTextoItem(it) {
    let l = String(it.texto || "").split("\n"); if (l[0].trim() === String(it.via || "").trim()) l.shift();
    return l.join("\n").trim().replace(/^1\)\s*/, "").replace(/\s*-{4,}\s*/g, " · ");
}

function barraHtmlMeus() {
    let linhas = atalhosMeus.map((a, i) => {
        if (barraEstado.apagar === i) return `<div class="ln"><span style="flex:1;padding:8px 4px;font-size:14.5px">Apagar "${barraEsc(a.nome)}"?</span><button type="button" class="lig perigo" data-apagar="${i}">Apagar</button><button type="button" class="lig" data-pedir-apagar="">Não</button></div>`;
        let m = a.tipo === "card" ? buscarMed(a.id) : null, pronto = atalhoEhTextoPronto(m);
        let ic = a.tipo === "texto" ? "texto" : a.tipo === "kit" ? "receita" : pronto ? "copiar" : "pilula";
        let sub = a.tipo === "texto" ? "Copia o seu texto" : a.tipo === "kit" ? `Copia a prescrição com ${a.ids.length} ${a.ids.length === 1 ? "item" : "itens"}` : !m ? "Este card não existe mais" : pronto ? "Copia o texto" : "Põe na receita";
        return `<div class="ln"><button type="button" class="pr" data-meu="${i}">${barraIc(ic)}<span>${barraEsc(a.nome)}<small>${sub}</small></span></button>`
            + (pronto && !/^exame_/.test(a.id) ? `<button type="button" class="lig" data-por="${barraEsc(a.id)}" title="Pôr na receita">${barraIc("mais")}Receita</button>` : "")
            + `<button type="button" class="ib" data-pedir-apagar="${i}" title="Apagar este atalho" aria-label="Apagar ${barraEsc(a.nome)}">${barraIc("lixo")}</button></div>`;
    }).join("");
    return barraCab("Meus atalhos") + (barraEstado.pedirPaciente ? barraHtmlPaciente() : "")
        + (linhas || `<p class="dica">Nenhum ainda. Guarde aqui o que você mais usa: um remédio, uma prescrição pronta ou o modelo de prontuário do hospital.</p>`)
        + `<button type="button" class="pri" data-criar="1">${barraIc("mais")}Adicionar atalho</button>`
        + `<p class="dica">${atalhosOrigem === "conta" ? "Salvos na sua conta." : "Salvos só neste aparelho."}</p>`;
}
/* busca de cards para virar atalho ou item de prescrição pronta (aqui vale o card inteiro, com nome e apresentação) */
function barraHtmlEscolha(q, acao, jaTem, textoJa, textoMais, comExame) {
    if (!q.trim()) return "";
    let ids = []; barraBuscar(q).forEach(r => r.cards.forEach(([id]) => ids.push(id)));
    if (comExame) ["exame_masculino", "exame_feminino"].forEach(id => { let m = buscarMed(id); if (m && cardCorrespondeABusca(normalizar([m.nome, m.kw].join(" ")), normalizar(q.trim()))) ids.unshift(id); });
    if (!ids.length) return `<p class="dica">Nada encontrado.</p>`;
    return ids.slice(0, 12).map(id => {
        let m = buscarMed(id);
        return `<div class="ln"><span style="flex:1;padding:8px 4px;font-size:14.5px;line-height:1.3">${barraEsc(m.nome)}<small style="display:block;color:var(--p-legenda);font-size:12.5px">${barraEsc(m.apres || "")}</small></span>`
            + (jaTem(id) ? `<span class="lig" style="color:var(--p-seguro)">${barraIc("ok")}${textoJa}</span>` : `<button type="button" class="lig" data-${acao}="${barraEsc(id)}">${barraIc("mais")}${textoMais}</button>`) + `</div>`;
    }).join("");
}
function barraHtmlNovoAtalho() {
    let n = barraEstado.novo, aba = n.aba, ehCard = id => atalhosMeus.some(a => a.tipo === "card" && a.id === id);
    let abas = [["sistema", "Do sistema"], ["kit", "Prescrição pronta"], ["texto", "Texto meu"]].map(([id, t]) => `<button type="button" role="tab" aria-selected="${aba === id}" data-aba="${id}">${t}</button>`).join("");
    let corpo = aba === "sistema" ? `<input class="campo" id="ab-sis" placeholder="Ex.: dipirona, GECA, exame" autocomplete="off" aria-label="Buscar no JR MED" value="${barraEsc(n.sis)}"><div id="ab-lista">${barraHtmlEscolha(n.sis, "guardar", ehCard, "Já é atalho", "Adicionar", true)}</div>`
        : aba === "kit" ? `<input class="campo" id="ab-kit-nome" placeholder="Nome (ex.: GECA, IVAS)" maxlength="${ATALHOS_MAX_NOME}" aria-label="Nome da prescrição" value="${barraEsc(n.kitNome)}">`
            + `<h3>Itens</h3>` + (n.ids.map((id, i) => { let m = buscarMed(id); return `<div class="ln"><span style="flex:1;padding:8px 4px;font-size:14.5px">${i + 1}. ${barraEsc(m ? m.nome : id)}</span><button type="button" class="ib" data-kit-tirar="${i}" aria-label="Tirar">${barraIc("x")}</button></div>`; }).join("") || `<p class="dica" style="margin:0 0 8px">Nenhum ainda. Busque e inclua.</p>`)
            + `<input class="campo esp" id="ab-kit-busca" placeholder="Remédio ou orientação" autocomplete="off" aria-label="Buscar item" value="${barraEsc(n.kitBusca)}"><div id="ab-lista">${barraHtmlEscolha(n.kitBusca, "incluir", id => n.ids.includes(id), "Incluído", "Incluir")}</div>`
            + `<button type="button" class="pri" data-salvar="kit">Salvar prescrição</button><p class="dica">As doses são calculadas na hora de copiar, com o peso e a idade do paciente.</p>`
            : `<p class="av"><b>Não coloque dados de pacientes</b> (nome, prontuário, CPF, data de nascimento). Use só o modelo em branco.</p><input class="campo" id="ab-txt-nome" placeholder="Nome (ex.: Evolução do hospital)" maxlength="${ATALHOS_MAX_NOME}" aria-label="Nome do atalho" value="${barraEsc(n.txtNome)}"><textarea class="campo esp" id="ab-txt" placeholder="Cole aqui o seu modelo" maxlength="${ATALHOS_MAX_TEXTO}" aria-label="Texto do atalho">${barraEsc(n.txt)}</textarea><button type="button" class="pri" data-salvar="texto">Salvar</button>`;
    return `<div class="cab"><h2>Novo atalho</h2><button type="button" class="lig" data-criar="">Voltar</button></div><div class="abas" role="tablist">${abas}</div>${corpo}`;
}

function barraDesenharPainel(foco) {
    let doc = barraDoc(); if (!doc) return;
    let c = doc.querySelector(".painel"), nome = barraEstado.painel;
    doc.body.classList.toggle("aberta", !!nome);
    c.hidden = !nome;
    c.innerHTML = nome ? (barraEstado.aviso ? `<p class="av" role="alert">${barraEsc(barraEstado.aviso)}</p>` : "") + BARRA_PAINEIS[nome]() : "";
    if (foco) { let f = doc.getElementById(foco); if (f) { f.focus(); if (f.select) f.select(); } }
}
/* Medida da janela: a barra sozinha ou a barra com o painel (do tamanho do conteúdo, até 560). Só funciona logo depois de um clique ou tecla. */
function barraAjustarJanela() {
    let doc = barraDoc(); if (!doc) return;
    let win = janelaAtalhos, c = doc.querySelector(".painel"), alt = BARRA_ALTURA;
    if (barraEstado.painel) {
        c.style.flex = "none"; let h = c.scrollHeight; c.style.flex = "";
        alt = ["dose", "meus"].includes(barraEstado.painel) ? BARRA_ALTURA_ABERTA : Math.min(BARRA_ALTURA_ABERTA, BARRA_ALTURA + h + 8);
    }
    if (atalhosEstado.painel) { /* tablet: painel dentro do app */
        atalhosEstado.painel.style.bottom = barraEstado.painel ? "0" : "auto";
        atalhosEstado.painel.style.height = barraEstado.painel ? "" : "64px";
        return;
    }
    try { win.resizeTo(BARRA_LARGURA + (win.outerWidth - win.innerWidth), alt + (win.outerHeight - win.innerHeight)); } catch (e) { /* sem clique recente: fica do tamanho que está */ }
}
function barraAbrir(nome, foco) {
    janelaAtalhos.clearTimeout(barraEstado.relogio); /* o relógio é da janelinha, não da página do app */
    barraEstado.painel = nome; barraEstado.aviso = null; barraEstado.novo = null; barraEstado.apagar = null; barraEstado.limpar = false;
    barraEstado.pedirPaciente = nome === "dose" && !barraTemPaciente();
    barraDesenharBarra();
    if (foco === undefined) foco = nome === "paciente" || barraEstado.pedirPaciente ? "ab-peso" : nome === "dose" ? "ab-busca" : "";
    barraDesenharPainel(foco); barraAjustarJanela();
}
function barraFechar(feito) {
    barraEstado.painel = ""; barraEstado.aviso = null; barraEstado.novo = null;
    barraDesenharPainel(); barraDesenharBarra(feito); barraAjustarJanela();
    janelaAtalhos.clearTimeout(barraEstado.relogio);
    if (feito) barraEstado.relogio = janelaAtalhos.setTimeout(() => barraDesenharBarra(), 1700);
}
function barraAviso(texto, foco) { barraEstado.aviso = texto; barraDesenharPainel(foco); let c = barraDoc().querySelector(".painel"); if (c && !foco) c.scrollTop = 0; }

/* Copia e volta a ser só a barra, com o aviso verde. `atencao` = copiou, mas algo ficou de fora: o painel continua aberto. */
function barraCopiar(texto, feito, atencao) {
    let win = janelaAtalhos, doc = win.document;
    let certo = () => { if (atencao) { if (!barraEstado.painel) barraAbrir("meus"); barraAviso(atencao); } else barraFechar(feito + (atalhosEstado.painel ? ". Agora cole." : ". Agora Ctrl+V.")); };
    let errado = () => { if (!barraEstado.painel) barraAbrir("paciente", ""); barraAviso("O navegador não deixou copiar. Clique de novo."); };
    let reserva = () => {
        let ta = doc.createElement("textarea"), ok = false;
        ta.value = texto; ta.style.cssText = "position:fixed;opacity:0";
        doc.body.appendChild(ta); ta.select();
        try { ok = doc.execCommand("copy"); } catch (e) { }
        ta.remove(); ok ? certo() : errado();
    };
    try { win.navigator.clipboard.writeText(texto).then(certo, reserva); } catch (e) { reserva(); }
}
function barraPorNaReceita(id, el) {
    let antes = carrinhoPrescricao.length;
    try { atalhosAdicionar(id, barraPeso(), idadeComoAnos()); } catch (e) { console.warn("Atalhos: erro no card", id, e); }
    if (carrinhoPrescricao.length === antes) { barraAviso("Não entrou na receita: falta o peso ou a idade, ou o remédio não está indicado para este paciente."); return; }
    barraDesenharBarra();
    let caixa = el && el.closest(".op, .ln"); if (!caixa) return;
    caixa.classList.add("foi");
    let ic = el.querySelector(".op .por > svg, svg"), antesIc = el.classList.contains("por") ? el.lastElementChild : ic;
    if (antesIc) antesIc.innerHTML = BARRA_ICONES.ok;
    janelaAtalhos.setTimeout(() => { caixa.classList.remove("foi"); if (antesIc) antesIc.innerHTML = el.closest(".op") || el.classList.contains("lig") ? BARRA_ICONES.mais : antesIc.innerHTML; }, 1200);
}
function barraUsarMeu(i, el) {
    let a = atalhosMeus[i]; if (!a) return;
    if (a.tipo === "texto") { barraCopiar(a.texto, "Texto copiado"); return; }
    if (a.tipo === "kit") {
        if (!barraTemPaciente()) { barraEstado.pedirPaciente = true; barraAviso(`Digite o peso e a idade: a prescrição "${a.nome}" calcula as doses com eles. Depois toque nela de novo.`, "ab-peso"); return; }
        let r; try { r = textoKitAtalho(a, barraPeso(), idadeComoAnos()); } catch (e) { barraAviso("Não foi possível calcular esta prescrição."); return; }
        if (!r.texto) { barraAviso(r.bloqueados.length ? `Nada foi copiado: nenhum item está indicado para esta idade ou peso (${r.bloqueados.join(", ")}).` : r.erros.length ? `Não foi possível calcular: ${r.erros.join(", ")}.` : "Os itens desta prescrição não existem mais no JR MED. Apague e crie de novo."); return; }
        let fora = [];
        if (r.bloqueados.length) fora.push(`não indicado para esta idade ou peso: ${r.bloqueados.join(", ")}`);
        if (r.erros.length) fora.push(`não foi possível calcular: ${r.erros.join(", ")}`);
        if (r.faltam.length) fora.push(`${r.faltam.length} item(ns) não existem mais no JR MED`);
        barraCopiar(r.texto, "Prescrição copiada", fora.length ? `Copiado, mas ficou de fora: ${fora.join("; ")}.` : "");
        return;
    }
    let m = buscarMed(a.id);
    if (!m) { barraAviso("Este card não existe mais no JR MED. Apague o atalho."); return; }
    if (atalhoEhTextoPronto(m)) { barraCopiar(m.calc().r, "Texto copiado"); return; }
    if (!barraTemPeso()) { barraEstado.pedirPaciente = true; barraAviso("Digite o peso para pôr este remédio na receita. Depois toque nele de novo.", "ab-peso"); return; }
    barraPorNaReceita(a.id, el);
}
async function barraGuardar(novo, botao) {
    if (atalhosMeus.length >= ATALHOS_MAX) { barraAviso(`Limite de ${ATALHOS_MAX} atalhos. Apague algum para adicionar outro.`); return false; }
    if (botao) botao.disabled = true;
    try { await gravarAtalhosMeus(atuais => atuais.concat([novo])); }
    catch (e) { barraAviso("Não foi possível salvar agora. Tente de novo."); return false; }
    if (typeof inicioKitsHtml === "function") inicioKitsHtml();
    return true;
}

function barraClique(ev) {
    let b = ev.target.closest("button"); if (!b) return;
    let d = b.dataset, doc = janelaAtalhos.document, n = barraEstado.novo;
    if (b.classList.contains("feito-barra")) { janelaAtalhos.clearTimeout(barraEstado.relogio); barraDesenharBarra(); return; }
    if (d.sair) { fecharPainelAtalhos(); return; }
    if (d.fechar) { barraFechar(); return; }
    if (d.painel) { barraEstado.painel === d.painel && !barraEstado.novo ? barraFechar() : barraAbrir(d.painel); return; }
    if (d.exame) { let m = buscarMed(d.exame); if (m) barraCopiar(m.calc().r, "Exame copiado"); return; }
    if (d.texto) { let m = buscarMed(d.texto); if (m) barraCopiar(m.calc().r, "Orientação copiada"); return; }
    if (d.por) { barraPorNaReceita(d.por, b); return; }
    if (d.copiar) {
        let t = ""; try { t = buscarMed(d.copiar).calc(barraPeso(), idadeComoAnos()).r; } catch (e) { }
        if (textoNaoPrescreve(t)) barraAviso(AVISO_NAO_PRESCREVE); else barraCopiar(t, "Copiado");
        return;
    }
    if (d.buscar) { barraEstado.busca = d.buscar; barraDesenharPainel("ab-busca"); return; }
    if (d.receita) { barraCopiar(textoReceitaCompleta(), "Receita copiada"); return; }
    if (d.tirar) { carrinhoPrescricao.splice(+d.tirar, 1); atualizarCarrinhoUI(); return; }
    if (d.limpar) {
        if (d.limpar === "sim") { barraEstado.limpar = false; carrinhoPrescricao = []; atualizarCarrinhoUI(); } else { barraEstado.limpar = true; barraDesenharPainel(); }
        return;
    }
    if (d.novo) { novoPaciente(); barraEstado.busca = ""; barraAbrir("paciente"); return; }
    if (d.meu) { barraUsarMeu(+d.meu, b); return; }
    if (d.pedirApagar !== undefined) { barraEstado.apagar = d.pedirApagar === "" ? null : +d.pedirApagar; barraDesenharPainel(); return; }
    if (d.apagar) {
        let fora = atalhosMeus[+d.apagar]; barraEstado.apagar = null;
        gravarAtalhosMeus(atuais => atuais.filter(a => a !== fora)).then(() => { barraDesenharPainel(); if (typeof inicioKitsHtml === "function") inicioKitsHtml(); }, () => barraAviso("Não foi possível apagar agora. Tente de novo."));
        return;
    }
    if (d.criar !== undefined) { barraEstado.aviso = null; barraEstado.novo = d.criar ? { aba: "sistema", sis: "", kitNome: "", kitBusca: "", ids: [], txtNome: "", txt: "" } : null; barraDesenharPainel(d.criar ? "ab-sis" : ""); return; }
    if (!n) return;
    if (d.aba) { barraEstado.aviso = null; n.aba = d.aba; barraDesenharPainel({ sistema: "ab-sis", kit: "ab-kit-nome", texto: "ab-txt-nome" }[d.aba]); return; }
    if (d.guardar) { let m = buscarMed(d.guardar); if (m) barraGuardar({ tipo: "card", id: d.guardar, nome: m.nome }, b).then(ok => { if (ok) barraDesenharPainel("ab-sis"); }); return; }
    if (d.incluir) { if (n.ids.length >= ATALHOS_MAX_KIT) { barraAviso(`Até ${ATALHOS_MAX_KIT} itens por prescrição.`); return; } n.ids.push(d.incluir); n.kitBusca = ""; barraDesenharPainel("ab-kit-busca"); return; }
    if (d.kitTirar) { n.ids.splice(+d.kitTirar, 1); barraDesenharPainel(); return; }
    if (d.salvar) {
        let kit = d.salvar === "kit", nome = (kit ? n.kitNome : n.txtNome).trim();
        if (!nome) { barraAviso("Dê um nome ao atalho.", kit ? "ab-kit-nome" : "ab-txt-nome"); return; }
        if (kit && !n.ids.length) { barraAviso("Inclua pelo menos um item na prescrição.", "ab-kit-busca"); return; }
        if (!kit && !n.txt.trim()) { barraAviso("Cole o texto do seu modelo.", "ab-txt"); return; }
        barraGuardar(kit ? { tipo: "kit", nome, ids: n.ids.slice() } : { tipo: "texto", nome, texto: n.txt.trim() }, b).then(ok => {
            if (!ok) return;
            barraEstado.novo = null; barraEstado.aviso = null; barraDesenharPainel();
            if (atalhosOrigem !== "conta" && window.__usuarioAtual) barraAviso("Salvo só neste aparelho: não foi possível salvar na sua conta agora.");
        });
    }
}
function barraDigitou(ev) {
    let t = ev.target, doc = janelaAtalhos.document, n = barraEstado.novo, lista = doc.getElementById("ab-lista");
    if (t.id === "ab-peso") barraEscreverNoApp("pesoInput", t.value);
    else if (t.id === "ab-idade") barraEscreverNoApp("idadeInput", t.value);
    else if (t.id === "ab-unidade") barraEscreverNoApp("idadeUnidade", t.value);
    else if (t.id === "ab-busca") { barraEstado.busca = t.value; doc.getElementById("ab-res").innerHTML = barraHtmlResultados(); doc.querySelector(".painel").scrollTop = 0; } /* resultado sempre no topo */
    else if (!n) return;
    else if (t.id === "ab-sis") { n.sis = t.value; lista.innerHTML = barraHtmlEscolha(n.sis, "guardar", id => atalhosMeus.some(a => a.tipo === "card" && a.id === id), "Já é atalho", "Adicionar", true); }
    else if (t.id === "ab-kit-busca") { n.kitBusca = t.value; lista.innerHTML = barraHtmlEscolha(n.kitBusca, "incluir", id => n.ids.includes(id), "Incluído", "Incluir"); }
    else if (t.id === "ab-kit-nome") n.kitNome = t.value;
    else if (t.id === "ab-txt-nome") n.txtNome = t.value;
    else if (t.id === "ab-txt") n.txt = t.value;
}
/* Enter: do peso para a idade e da idade para a busca da dose */
function barraTecla(ev) {
    if (ev.key !== "Enter") return;
    if (ev.target.id === "ab-peso") { ev.preventDefault(); let i = janelaAtalhos.document.getElementById("ab-idade"); i.focus(); i.select(); }
    else if (ev.target.id === "ab-idade") { ev.preventDefault(); if (barraEstado.painel === "paciente") barraAbrir("dose", "ab-busca"); else { let q = janelaAtalhos.document.getElementById("ab-busca"); if (q) q.focus(); } }
}

/* O paciente mudou (aqui ou no app): refaz o que depende do peso e da idade, sem mexer no campo que está sendo digitado */
function barraPacienteMudou() {
    let doc = barraDoc(); if (!doc || !barraEstado || !doc.querySelector(".barra")) return;
    if (!doc.querySelector(".feito-barra")) barraDesenharBarra();
    [["ab-peso", "pesoInput"], ["ab-idade", "idadeInput"], ["ab-unidade", "idadeUnidade"]].forEach(([de, para]) => { let c = doc.getElementById(de); if (c && c !== doc.activeElement && c.value !== barraCampoApp(para)) c.value = barraCampoApp(para); });
    let r = doc.getElementById("ab-res"); if (r && barraEstado.painel === "dose") r.innerHTML = barraHtmlResultados();
}
/* Chamado pelo app toda vez que a receita muda (atualizarCarrinhoUI → atalhosAtualizarReceita) */
function barraReceitaMudou() {
    let doc = barraDoc(); if (!doc || !barraEstado || !doc.querySelector(".barra")) return;
    if (!doc.querySelector(".feito-barra")) barraDesenharBarra();
    if (barraEstado.painel === "receita") barraDesenharPainel();
}

function montarBarraAtalhos(win) {
    let doc = win.document;
    barraEstado = { painel: "", busca: "", aviso: null, novo: null, apagar: null, limpar: false, pedirPaciente: false, relogio: 0 };
    doc.title = "JR MED · Atalhos";
    doc.documentElement.lang = "pt-BR";
    document.querySelectorAll('link[rel="stylesheet"][href*="fonts.googleapis"]').forEach(l => { let c = doc.createElement("link"); c.rel = "stylesheet"; c.href = l.href; doc.head.appendChild(c); }); /* a mesma fonte do app */
    let st = doc.createElement("style"); st.textContent = BARRA_CSS; doc.head.appendChild(st);
    let cores = getComputedStyle(document.documentElement);
    BARRA_CORES.forEach(v => doc.documentElement.style.setProperty(v, cores.getPropertyValue(v)));
    doc.documentElement.style.colorScheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    doc.body.innerHTML = `<div class="barra" role="toolbar" aria-label="Atalhos"></div><div class="painel" hidden></div>`;
    doc.addEventListener("click", barraClique);
    doc.addEventListener("input", barraDigitou);
    doc.addEventListener("keydown", barraTecla);
    /* o navegador reabre a janela do tamanho em que foi fechada: alta = já abre na dose, para não sobrar um vazio */
    if (!atalhosEstado.painel && win.innerHeight > 200) barraAbrir("dose"); else { barraDesenharBarra(); barraDesenharPainel(); if (atalhosEstado.painel) barraAjustarJanela(); }
    carregarAtalhosMeus().then(() => { if (barraDoc() === doc && barraEstado.painel === "meus" && !barraEstado.novo) barraDesenharPainel(); });
}
if (typeof document !== "undefined") document.addEventListener("jr-paciente", barraPacienteMudou);
