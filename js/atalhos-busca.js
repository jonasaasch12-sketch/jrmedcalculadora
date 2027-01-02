// =====================================================
// ATALHOS "UMA BUSCA SÓ" (ideia 1, escolhida pelo Dr. Jonas; liberada para todos em 01/2027)
// Aberta: peso, idade e busca no alto; exame físico, orientações de alta e meus atalhos no meio; receita fixa embaixo.
// Diminuída: só um campo de busca, na menor largura que o navegador aceita, para tampar o mínimo do prontuário. Copiou, diminui sozinha.
// Antes dela ele experimentou a barra de botões (ideia 3, #563) e achou que ocupava muito espaço sobre o prontuário.
// Os dados são os mesmos de js/atalhos.js (atalhosMeus, receita do app, textos dos cards): aqui só tem a tela e a busca.
// Peso e idade são os MESMOS do app (#pesoInput / #idadeInput), porque a receita também é a mesma.
// =====================================================
const ATALHOS_BUSCA_LIBERADA = true; /* liberada para todos (01/2027). false = o oficial volta para a janela antiga, em js/atalhos.js */
function atalhosEmBusca() { return ATALHOS_BUSCA_LIBERADA || (typeof MODO_TESTE !== "undefined" && MODO_TESTE); }

/* Medidas por dentro da janela. 240 × 52 é o mínimo que o Chrome aceita na janela por cima dos outros programas. */
const ATB_LARGURA = 360, ATB_ALTURA = 560, ATB_LARGURA_MINI = 240, ATB_ALTURA_MINI = 52;

let atbEstado = null; /* { aberta, vista, busca, aviso, novo, apagar, limpar, confirmarNovo, relogio } — criado ao abrir a janela */

// ===== O mesmo remédio em vários cards (apresentação, via ou doença) aparece UMA vez, com um botão para cada um =====
// (regra fixa da busca, CLAUDE.md). Card novo de um remédio que já está aqui: acrescentar na linha dele.
const ATB_MESMO = [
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
const ATB_GRUPO_DO_CARD = {};
ATB_MESMO.forEach(([nome, cards]) => cards.forEach(([id]) => { ATB_GRUPO_DO_CARD[id] = nome; }));

// ===== Sinônimos: leigo, sigla e termo técnico → palavras do NOME DA SEÇÃO do menu (medicamentos/menu.js) =====
// 3º campo (opcional) = seção que vem primeiro quando empata. Seção nova no menu: acrescentar a linha dela aqui.
const ATB_SINONIMOS = [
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
const ATB_PALAVRAS_VAZIAS = new Set(["de", "da", "do", "das", "dos", "e", "a", "o", "as", "os", "em", "no", "na", "para", "com", "por", "um", "uma", "ao"]);
/* palavras do nome da seção que não dizem a doença */
const ATB_PALAVRAS_GERAIS = new Set([...ATB_PALAVRAS_VAZIAS, "hospitalar", "ambulatorial", "via", "vias", "oral", "orais", "aguda", "agudo", "ev", "emergencia", "tratamento", "outros"]);

function atbNorm(t) { return normalizar(String(t || "").replace(/<[^>]+>/g, " ")).replace(/[^a-z0-9]+/g, " ").trim(); }
function atbPalavras(t) { return [...new Set(atbNorm(t).split(" ").filter(Boolean))]; }
const ATB_FINS = ["ivos", "ivas", "icos", "icas", "oes", "ivo", "iva", "ico", "ica", "ao", "os", "as", "es", "a", "o", "e", "s"];
function atbRaiz(p) { for (let f of ATB_FINS) if (p.length - f.length >= 6 && p.endsWith(f)) return p.slice(0, -f.length); return p; }
/* 1 = palavra inteira, 0,9 = começo, 0,7 = mesma raiz, 0 = não casa ("asma" não acha "plasma") */
function atbCasa(t, p, tipo) {
    if (p === t) return 1;
    if ((t.length >= 5 || (tipo === "nome" && t.length >= 2) || (tipo === "secao" && t.length >= 4)) && p.startsWith(t)) return 0.9;
    if (t.length >= 7 && p.length >= 7) { let r = atbRaiz(t); if (r.length >= 6 && r === atbRaiz(p)) return 0.7; }
    return 0;
}
function atbCasaComErro(t, p) {
    if (t.length < 5) return 0;
    let max = t.length >= 8 ? 2 : 1;
    if (Math.abs(t.length - p.length) <= max && distanciaLevenshtein(t, p) <= max) return 0.6;
    if (t.length >= 6 && p.length > t.length && distanciaLevenshtein(t, p.slice(0, t.length)) <= max) return 0.5; /* ainda digitando */
    return 0;
}

// ===== Índice da busca: cada card em cada seção do menu é uma entrada =====
let atbIndice = null, atbIndiceTotal = -1;
function atbMontarIndice() {
    let ids = Object.keys(farmaciaJR).concat(Object.keys(typeof medsCustomizados !== "undefined" ? medsCustomizados : {}));
    if (atbIndice && atbIndiceTotal === ids.length) return atbIndice;
    let secoes = {}, ord = 0;
    (typeof categorias !== "undefined" ? categorias : []).forEach(c => (c.patologias || []).forEach(s => (s.remedios || []).forEach(id => {
        (secoes[id] = secoes[id] || []).push({ sec: s.nome, cat: c.nome, ord: ord++ });
    })));
    atbIndice = [];
    ids.forEach(id => {
        let m = buscarMed(id);
        if (!m || m.referencia || /^exame_/.test(id)) return; /* o exame físico tem botão próprio */
        let d = m.detalhes || {}, f = m.ficha || {}, rot = "", g = ATB_GRUPO_DO_CARD[id];
        if (g) rot = ATB_MESMO.find(x => x[0] === g)[1].find(x => x[0] === id)[1];
        let fixos = [
            { peso: 4, tipo: "nome", p: atbPalavras(`${m.nome || ""} ${g || ""} ${rot}`) },
            { peso: 3, tipo: "kw", p: atbPalavras(m.kw) },
            { peso: 2, tipo: "indicacao", p: atbPalavras(`${d.indicacao || ""} ${f.indicacoes || ""}`) }, /* nunca a contraindicação nem o "atenção" */
            { peso: 1, tipo: "apres", p: atbPalavras(m.apres) }
        ];
        (secoes[id] || [{ sec: m.sub || "", cat: "", ord: 9999 }]).forEach(s => atbIndice.push({
            id, ord: s.ord, campos: [{ peso: 5, tipo: "secao", p: atbPalavras(s.sec) }, { peso: 2, tipo: "cat", p: atbPalavras(s.cat) }, ...fixos]
        }));
    });
    atbIndiceTotal = ids.length;
    return atbIndice;
}

/* o que foi digitado → grupos; cada grupo tem alternativas (o digitado e os sinônimos), e toda palavra da alternativa precisa casar */
function atbGruposBusca(q) {
    let txt = " " + atbNorm(q) + " ", grupos = [], limpo = t => t.split(" ").filter(w => w && !ATB_PALAVRAS_VAZIAS.has(w));
    let todos = [];
    ATB_SINONIMOS.forEach(([jeitos, para, primeiro]) => jeitos.split("|").forEach(de => todos.push([de, para, primeiro])));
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
function atbNota(campos, grupos) {
    let total = 0, erro = false, secao = campos.find(c => c.tipo === "secao").p.filter(p => !ATB_PALAVRAS_GERAIS.has(p));
    for (let g of grupos) {
        let melhor = 0, melhorErro = 0;
        g.forEach((alt, k) => {
            if (!alt.length) return;
            let soma = 0, somaErro = 0, ok = true, okErro = true, fator = k === 0 ? 1 : 0.9; /* o digitado vale um pouco mais que o sinônimo */
            alt.forEach(t => {
                let m = 0, me = 0, extra = 0;
                campos.forEach(c => {
                    let mc = 0;
                    c.p.forEach(p => { let v = atbCasa(t, p, c.tipo) * c.peso; if (v > mc) mc = v; });
                    if (!mc && k === 0) c.p.forEach(p => { let v = atbCasaComErro(t, p) * c.peso; if (v > me) me = v; });
                    extra += mc; if (mc > m) m = mc;
                });
                if (m) m += 0.05 * (extra - m); /* desempate: casou em mais de uma parte */
                if (!m) ok = false;
                if (!m && !me) okErro = false;
                soma += m; somaErro += m || me;
            });
            if (ok) {
                let cobre = secao.length ? secao.filter(p => alt.some(t => atbCasa(t, p, "secao"))).length / secao.length : 0; /* seção cujo nome casa mais inteiro sobe */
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
function atbBuscar(q) {
    let grupos = atbGruposBusca(q); if (!grupos.length) return [];
    let notas = new Map(), certo = false;
    atbMontarIndice().forEach(({ id, campos, ord }) => {
        let r = atbNota(campos, grupos); if (!r.n) return;
        if (!r.erro) certo = true;
        let ja = notas.get(id);
        if (!ja || r.n > ja.n) notas.set(id, { n: r.n, erro: r.erro, ord }); /* ord = lugar no menu: desempata */
    });
    if (certo) notas.forEach((r, id) => { if (r.erro) notas.delete(id); }); /* erro de digitação só quando nada casa certo */
    /* nome do remédio que casa mais inteiro sobe ("amox" → Amoxicilina antes de Amoxicilina + Clavulanato) */
    let digitado = grupos.map(g => g[0]).flat(), nomeCasa = nome => {
        let p = atbPalavras(nome).filter(w => !ATB_PALAVRAS_VAZIAS.has(w));
        return p.filter(w => digitado.some(t => atbCasa(t, w, "nome") || (!certo && atbCasaComErro(t, w)))).length / (p.length || 1);
    };
    let remedios = new Map();
    [...notas.entries()].map(([id, r]) => {
        let nome = ATB_GRUPO_DO_CARD[id] || buscarMed(id).nome;
        return [id, r, nome, Math.round((r.n + nomeCasa(nome)) * 2) / 2]; /* notas quase iguais empatam: vale a ordem do menu */
    }).sort((a, b) => (b[3] - a[3]) || (a[1].ord - b[1].ord)).forEach(([id, r, nome]) => {
        let chave = ATB_GRUPO_DO_CARD[id] || id;
        if (!remedios.has(chave)) remedios.set(chave, { nome, topo: r.n, cards: [] });
        let x = remedios.get(chave);
        x.topo = Math.max(x.topo, r.n);
        /* buscou pela doença: só os botões daquela doença (os que casaram bem menos ficam de fora) */
        if (r.n >= x.topo * 0.75) x.cards.push(id);
    });
    return [...remedios.entries()].map(([chave, x]) => {
        let g = ATB_MESMO.find(l => l[0] === chave);
        return { nome: x.nome, cards: g ? g[1].filter(([id]) => x.cards.includes(id)) : x.cards.map(id => [id, ""]) };
    });
}

// ===== Paciente: o mesmo do app =====
function atbCampoApp(id) { return (document.getElementById(id) || {}).value || ""; }
function atbPeso() { return parseFloat(atbCampoApp("pesoInput")); }
function atbTemPeso() { let p = atbPeso(); return !isNaN(p) && p > 0; }
function atbTemPaciente() { return atbTemPeso() && idadeComoAnos() !== ""; }
function atbEscreverNoApp(id, valor) {
    let c = document.getElementById(id); if (!c) return;
    c.value = valor;
    c.dispatchEvent(new Event(c.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
    calcularTudo(); /* recalcula o app e avisa todas as telas (jr-paciente) */
}

// ===== Desenho =====
const ATB_ICONES = {
    masc: '<circle cx="10" cy="14" r="5.5"/><path d="M14 10l6-6M15 4h5v5"/>',
    fem: '<circle cx="12" cy="9" r="5.5"/><path d="M12 14.5V22M8.5 18.5h7"/>',
    pilula: '<path d="M10.5 20.5l10-10a4.95 4.95 0 0 0-7-7l-10 10a4.95 4.95 0 0 0 7 7zM8.5 8.5l7 7"/>',
    receita: '<path d="M5 3h14v18l-3.5-2-3.5 2-3.5-2L5 21zM9 8.5h6M9 12.5h6"/>',
    lupa: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    copiar: '<rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.5"/><path d="M15.5 8.5V6A2.5 2.5 0 0 0 13 3.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5"/>',
    mais: '<path d="M12 5v14M5 12h14"/>', menos: '<path d="M5 12h14"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', ok: '<path d="m4.5 12.5 5 5 10-11"/>',
    novo: '<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4.5h4.5"/>',
    texto: '<path d="M6 3h8l4.5 4.5V21H6zM9 12h6M9 16h6"/>', lixo: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'
};
function atbIc(n) { return `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ATB_ICONES[n]}</svg>`; }

/* As cores vêm do padrão do app (--p-*, css/padrao.css): claro e escuro saem de lá. As --p-at-* são desta janela: "azul forte", escolha
   do Dr. Jonas (01/2027), porque o cinza-claro sumia no monitor do hospital. Botão aqui é sempre cheio ou com contorno, nunca só cinza-claro. */
const ATB_CORES = ["--p-at-azul", "--p-at-botao", "--p-at-campo", "--p-at-divisa", "--p-at-foco", "--p-at-hover", "--p-at-legenda", "--p-at-letra", "--p-at-linha", "--p-at-nao", "--p-at-suave", "--p-at-suave-2", "--p-at-topo", "--p-atencao-claro", "--p-atencao-texto", "--p-cartao", "--p-logo", "--p-perigo-claro", "--p-perigo-texto", "--p-seguro", "--p-seguro-claro", "--p-sombra-hover", "--p-texto"];
const ATB_CSS = `
*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}
html,body{height:100%;margin:0}
body{font:15px/1.4 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--p-cartao);color:var(--p-texto);overflow:hidden}
button,input,select,textarea{font:inherit;color:inherit}button{cursor:pointer}
:focus-visible{outline:2px solid var(--p-at-linha);outline-offset:-2px}
svg.i{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.mini{height:100%;max-height:64px;background:var(--p-at-topo);display:flex;align-items:center;gap:7px;padding:6px 8px}
.mini .abre{flex:1;height:100%;min-height:40px;border:0;border-radius:10px;background:var(--p-at-campo);color:var(--p-at-legenda);display:flex;align-items:center;gap:9px;padding:0 12px;text-align:left;white-space:nowrap}
.mini .abre:hover{background:var(--p-at-suave);color:var(--p-at-azul)}
.ct{min-width:30px;height:30px;border:0;border-radius:15px;background:var(--p-at-campo);color:var(--p-at-azul);font-weight:700;font-size:14px;padding:0 8px;flex:none}
.mini .feito{flex:1;height:100%;min-height:40px;border:0;border-radius:11px;background:#0f7a3d;color:#fff;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.tudo{height:100%;display:flex;flex-direction:column}
.topo{flex:none;display:flex;align-items:center;gap:6px;padding:10px 8px 8px 12px;background:var(--p-at-topo)}
.jr{width:30px;height:30px;border-radius:8px;background:var(--p-logo);color:#fff;font-weight:800;font-size:12.5px;display:grid;place-items:center;flex:none}
.pil{height:38px;display:flex;align-items:center;border:1px solid transparent;border-radius:9px;background:var(--p-at-campo);padding:0 9px 0 11px;gap:4px;font-size:13px;color:var(--p-at-legenda)}
.pil:focus-within{box-shadow:0 0 0 2px var(--p-at-foco)}
.pil.falta{background:var(--p-atencao-claro);color:var(--p-atencao-texto)}.pil.falta input::placeholder,.pil.falta select{color:var(--p-atencao-texto)}
.pil input{width:44px;border:0;background:none;outline:0;padding:0;font-size:16px;font-weight:700;color:var(--p-texto);font-variant-numeric:tabular-nums}
.pil input::placeholder{font-size:14px;font-weight:500;color:var(--p-at-legenda);opacity:1}
@supports(field-sizing:content){.pil input{width:auto;field-sizing:content;min-width:22px;max-width:54px}}
.pil select{border:0;background:none;outline:0;font-size:13px;color:var(--p-at-legenda);padding:0;width:66px;height:34px}.pil option{color:var(--p-texto);background:var(--p-cartao)}
input[type=number]{appearance:textfield;-moz-appearance:textfield}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{appearance:none;-webkit-appearance:none;margin:0}
.esp{flex:1}
.ib{flex:none;width:36px;height:36px;border:0;background:none;border-radius:9px;color:var(--p-at-legenda);display:grid;place-items:center}.ib:hover{background:var(--p-at-suave-2);color:var(--p-texto)}
.topo .ib,.mini .ib{color:#fff}.topo .ib:hover,.mini .ib:hover{background:rgba(255,255,255,.2);color:#fff}.topo :focus-visible,.mini :focus-visible{outline-color:var(--p-at-foco)}
.bus{flex:none;position:relative;padding:0 12px 12px;background:var(--p-at-topo)}
.bus svg{position:absolute;left:24px;top:13px;color:var(--p-at-legenda);pointer-events:none}
.bus input{width:100%;height:46px;border:1px solid transparent;border-radius:10px;background:var(--p-at-campo);padding:0 40px;font-size:16px;outline:0}
.bus input::placeholder,.campo::placeholder{color:var(--p-at-legenda);opacity:1}
.bus input:focus{box-shadow:0 0 0 3px var(--p-at-foco)}
.bus .ib{position:absolute;right:16px;top:5px}.bus .ib svg{position:static;width:18px;height:18px}
.rol{flex:1;overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--p-at-linha) transparent;scrollbar-gutter:stable;overscroll-behavior:contain;padding:4px 4px 14px 12px}
h3{display:flex;align-items:center;justify-content:space-between;margin:12px 2px 7px;font-size:13.5px;font-weight:600;color:var(--p-texto);min-height:20px}
.ex{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.ex button{border:0;border-radius:12px;background:var(--p-at-botao);color:#fff;padding:11px 12px;text-align:left;font-weight:600;font-size:15px;min-height:76px;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start}
.ex button:hover{background:var(--p-at-hover)}
.ch{display:flex;flex-wrap:wrap;gap:6px}
.ch>span,.ch .novo{display:inline-flex;border-radius:99px;background:var(--p-at-suave);box-shadow:inset 0 0 0 1.5px var(--p-at-linha);color:var(--p-at-letra);height:38px}
.ch button{border:0;background:none;border-radius:99px;height:38px;padding:0 12px;font-size:14px;font-weight:600;display:inline-flex;align-items:center;gap:7px;max-width:300px}
.ch button span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ch .po{padding:0 9px 0 7px;background:var(--p-at-botao);color:#fff;border-radius:0 99px 99px 0}.ch .po:hover{background:var(--p-at-hover)}.ch .no{padding-right:8px;border-radius:99px 0 0 99px}
.ch svg{width:16px;height:16px;stroke-width:2.2;color:var(--p-at-azul)}.ch .novo svg,.ch .po svg{color:inherit}
.dica{font-size:13px;color:var(--p-at-legenda);margin:8px 2px 0}.num{font-size:12.5px}
.av{background:var(--p-atencao-claro);color:var(--p-atencao-texto);border-radius:10px;padding:9px 12px;font-size:14px;line-height:1.4;margin:6px 0 8px}
.lig{border:0;background:none;color:var(--p-at-azul);font-weight:600;font-size:14px;display:inline-flex;align-items:center;gap:5px;min-height:34px;padding:0 6px;border-radius:8px;flex:none}
.lig:hover{background:var(--p-at-suave)}.lig svg{width:17px;height:17px}h3 .lig{font-size:13px;min-height:26px;margin:-3px 0}
.lig.perigo{color:var(--p-perigo-texto)}.lig.perigo:hover{background:var(--p-perigo-claro)}
.rem{padding:11px 0;border-top:1px solid var(--p-at-divisa)}
.num+.rem{border-top:0}
.rem h4{margin:0 2px;font-size:15.5px;font-weight:600;line-height:1.25}
.ops{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:7px}
.op{position:relative;display:flex;border:1.5px solid var(--p-at-linha);border-radius:11px;background:var(--p-cartao)}
.op.larga{grid-column:1/-1}
.op:hover{border-color:var(--p-at-linha)}
.op .por{flex:1;border:0;background:none;border-radius:10px;text-align:left;padding:8px 40px 9px 11px;min-height:70px;display:flex;flex-direction:column;align-items:flex-start}
.op .r{display:block;font-size:13px;font-weight:600;line-height:1.25}.op .a{display:block;font-size:12.5px;color:var(--p-at-legenda);line-height:1.3}
.op .d{display:block;margin-top:auto;padding-top:3px;font-size:18px;line-height:1.2;font-weight:700;color:var(--p-at-azul);white-space:pre-line;font-variant-numeric:tabular-nums}
.op .d.longa{font-size:15px}
.op .por>svg{position:absolute;right:8px;bottom:8px;width:24px;height:24px;padding:4px;border-radius:50%;background:var(--p-at-botao);color:#fff;stroke-width:2.6}
.op .cop{position:absolute;right:3px;top:3px;width:34px;height:32px;border:0;background:none;border-radius:8px;color:var(--p-at-legenda);display:grid;place-items:center}
.op .por:hover>svg{background:var(--p-at-hover)}.op .cop{color:var(--p-at-azul)}.op .cop svg{width:17px;height:17px}.op .cop:hover{background:var(--p-at-suave);color:var(--p-at-azul)}
.op.nao{background:var(--p-at-nao);border-color:transparent;padding:8px 11px;display:block}.op.nao .m{font-size:13px;color:var(--p-at-legenda);display:block;margin-top:2px;line-height:1.35}
.op.foi{border-color:var(--p-seguro);background:var(--p-seguro-claro)}.op.foi .d,.ln.foi svg,.foi .lig{color:var(--p-seguro)!important}.op.foi .por>svg,.ch .foi .po{background:#0f7a3d}
.aler{display:block;color:var(--p-perigo-texto);font-size:12.5px;font-weight:600;margin-top:3px}
.ln{display:flex;align-items:center;border-top:1px solid var(--p-at-divisa)}.ln:first-child,h3+.ln,.num+.ln{border-top:0}
.ln .pr{flex:1;border:0;background:none;text-align:left;display:flex;align-items:center;gap:11px;min-height:46px;padding:6px 4px;font-size:15px;font-weight:500;border-radius:8px;line-height:1.3}
.ln .pr:hover{background:var(--p-at-suave-2)}.ln .pr>svg{color:var(--p-at-azul)}.ln small{display:block;font-size:12.5px;font-weight:400;color:var(--p-at-legenda)}
.ln .tx{flex:1;padding:8px 4px;font-size:14.5px;line-height:1.3}
.it{display:flex;gap:6px;padding:10px 0;border-top:1px solid var(--p-at-divisa)}h3+.it{border-top:0}
.it div{flex:1}.it b{display:block;font-size:15px;font-weight:600;line-height:1.3}.it p{margin:3px 0 0;font-size:13px;line-height:1.45;color:var(--p-at-legenda);white-space:pre-wrap;overflow-wrap:anywhere}
.pri{min-height:44px;border:0;border-radius:10px;background:var(--p-at-botao);color:#fff;font-weight:600;font-size:15px;display:flex;align-items:center;justify-content:center;gap:8px;padding:0 16px}.pri:hover{background:var(--p-at-hover)}.pri:disabled{background:var(--p-at-nao);box-shadow:inset 0 0 0 1.5px var(--p-at-divisa);color:var(--p-at-legenda);cursor:default;filter:none}
.rol .pri{width:100%;margin-top:12px}
.pe{flex:none;display:flex;align-items:center;gap:10px;padding:9px 12px;background:var(--p-at-suave-2);border-top:1.5px solid var(--p-at-linha)}
.pe .ver{flex:1;border:0;background:none;text-align:left;border-radius:8px;min-height:44px;padding:0 4px;font-weight:600;line-height:1.25}.pe .ver:hover{background:var(--p-at-suave)}.pe small{display:block;font-weight:400;font-size:13px;color:var(--p-at-legenda)}
.campo{height:44px;border:1px solid var(--p-at-linha);border-radius:10px;background:var(--p-cartao);padding:0 12px;font-size:16px;width:100%;outline:0}
.campo:focus{border-color:var(--p-at-linha);box-shadow:0 0 0 2px var(--p-at-suave)}
textarea.campo{height:130px;padding:10px 12px;font-size:14px;line-height:1.45;resize:vertical}.cima{margin-top:8px}
.abas{display:flex;gap:4px;background:var(--p-at-suave-2);border-radius:10px;padding:3px;margin-bottom:10px}
.abas button{flex:1;min-height:36px;border:0;background:none;border-radius:8px;font-size:13.5px;font-weight:500;line-height:1.2;color:var(--p-at-legenda)}.abas button[aria-selected=true]{background:var(--p-at-botao);color:#fff;font-weight:700}
/* movimento ao passar o mouse, como na página pública (pedido do Dr. Jonas, 01/2027): o botão sobe e o ícone mexe. Só com mouse: no tablet, não. */
svg.i{transition:transform .22s cubic-bezier(.22,1,.36,1)}
.ex button,.ch>span,.ch .novo,.op,.pri{transition:transform .2s cubic-bezier(.22,1,.36,1),box-shadow .2s,background .2s}
@media(hover:hover){
.ex button:hover,.ch>span:hover,.ch .novo:hover,.op:not(.nao):hover,.pri:not(:disabled):hover{transform:translateY(-2px)}
.ex button:hover,.op:not(.nao):hover,.pri:not(:disabled):hover{box-shadow:var(--p-sombra-hover)}
.ch>span:hover,.ch .novo:hover{background:var(--p-at-suave-2);box-shadow:inset 0 0 0 2px var(--p-at-botao),var(--p-sombra-hover)}
.ex button:hover svg{transform:scale(1.3) rotate(-8deg)}
.ch button:hover svg,.op .por:hover>svg,.op .cop:hover svg,.pri:not(:disabled):hover svg,.lig:hover svg,.ln .pr:hover>svg,.mini .abre:hover svg{transform:scale(1.25)}
.ch>span:hover .po svg{transform:scale(1.15)}.ch .po:hover svg,.ch .novo:hover svg{transform:rotate(90deg) scale(1.25)!important}
.ib:hover svg{transform:scale(1.18)}.ib[data-novo]:hover svg{transform:rotate(-70deg) scale(1.1)}.ib[data-fechar]:hover svg{transform:translateY(3px)}
.ex button:active,.ch>span:active,.ch .novo:active,.op:not(.nao):active,.pri:not(:disabled):active{transform:translateY(0) scale(.98)}
}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01ms!important}}
`;

function atbDoc() { return janelaAtalhos && !janelaAtalhos.closed ? janelaAtalhos.document : null; }
function atbEl(id) { let d = atbDoc(); return d ? d.getElementById(id) : null; }
function atbEsc(t) { return escaparHtml(String(t == null ? "" : t)); }
/* "4.5 mL" → "4,5 mL" só para mostrar. Milhar fica como está ("600.000 UI"). */
function atbDose(v) { return String(v || "").replace(/(\d)\.(\d{1,2})(?![\d.])/g, "$1,$2"); }
function atbItens(n) { return `${n} ${n === 1 ? "item" : "itens"}`; }

/* um botão por apresentação/doença, já com a dose: nada vem marcado, tocar põe na receita */
const ATB_OP_NAO = '<div class="op nao larga">'; /* não indicado para este paciente (ou falta dado): vai para o fim, sem botão */
function atbHtmlOpcao(id, rotulo) {
    let m = buscarMed(id), v = "", nao = "";
    if (!atbTemPeso() && !m.ignoraPeso) nao = "Digite o peso";
    else try { let c = m.calc(atbPeso(), idadeComoAnos()); v = atbDose(c.v); if (textoNaoPrescreve(c.r)) nao = String(c.r || "").split("\n")[0].replace(/^ATENÇÃO:\s*/i, ""); }
    catch (e) { nao = "Erro no cálculo"; }
    let apres = m.apres || "", nr = atbNorm(rotulo), na = atbNorm(apres);
    /* a concentração sempre aparece (a dose em mL depende dela), sem repetir o que o rótulo já diz */
    let titulo = !rotulo || (na && na.startsWith(nr)) ? apres : rotulo, linha2 = titulo === rotulo && apres && !nr.includes(na) ? apres : "";
    let cab = `<span class="r">${atbEsc(titulo)}</span>${linha2 ? `<span class="a">${atbEsc(linha2)}</span>` : ""}`;
    if (nao) return `${ATB_OP_NAO}${cab}<span class="m">${atbEsc(nao.charAt(0).toUpperCase() + nao.slice(1))}</span></div>`;
    let alergias = normalizar(atbCampoApp("alergiaInput")).split(",").map(t => t.trim()).filter(Boolean);
    let alerta = alergias.length && medPodeConflitarComAlergia(m, alergias) ? '<span class="aler">Alergia compatível: confira</span>' : "";
    let longa = v.length > 12, larga = !rotulo || v.length > 16 || rotulo.length > 24 || apres.length > 32;
    return `<div class="op${larga ? " larga" : ""}"><button type="button" class="por" data-por="${atbEsc(id)}" title="Pôr na receita">${cab}<span class="d${longa ? " longa" : ""}">${atbEsc(v)}</span>${alerta}${atbIc("mais")}</button>
<button type="button" class="cop" data-copiar="${atbEsc(id)}" title="Copiar só este" aria-label="Copiar só este">${atbIc("copiar")}</button></div>`;
}

// ===== As telas da janela aberta: início, resultado da busca, receita, editar atalhos e novo atalho =====
const ATB_EXAMES = [["exame_masculino", "Masculino", "masc"], ["exame_feminino", "Feminino", "fem"]];
function atbOrientacoes() { return ATALHOS_ORIENTACOES.filter(([id]) => buscarMed(id)).map(([id, nome]) => { let n = nome.replace(/^Alarme\s+/i, ""); return [id, n.charAt(0).toUpperCase() + n.slice(1)]; }); }
function atbTipoMeu(a) {
    let m = a.tipo === "card" ? buscarMed(a.id) : null, pronto = atalhoEhTextoPronto(m);
    return {
        pronto, ic: a.tipo === "texto" ? "texto" : a.tipo === "kit" ? "receita" : pronto ? "copiar" : "pilula",
        sub: a.tipo === "texto" ? "Copia o seu texto" : a.tipo === "kit" ? `Copia a prescrição com ${atbItens(a.ids.length)}` : !m ? "Este card não existe mais" : pronto ? "Copia o texto" : "Põe na receita"
    };
}
function atbHtmlInicio() {
    return `<h3>Exame físico</h3><div class="ex">${ATB_EXAMES.filter(([id]) => buscarMed(id)).map(([id, n, ic]) => `<button type="button" data-texto="${id}" title="Copiar o exame físico">${atbIc(ic)}${n}</button>`).join("")}</div>
<h3>Orientações de alta</h3><div class="ch">${atbOrientacoes().map(([id, n]) => `<span><button type="button" class="no" data-texto="${id}" title="Copiar">${atbEsc(n)}</button><button type="button" class="po" data-por="${id}" title="Pôr na receita" aria-label="Pôr ${atbEsc(n)} na receita">${atbIc("mais")}</button></span>`).join("")}</div>
<h3>Meus atalhos${atalhosMeus.length ? '<button type="button" class="lig" data-vista="meus">Editar</button>' : ""}</h3><div class="ch">${atalhosMeus.map((a, i) => `<span><button type="button" data-meu="${i}" title="${atbTipoMeu(a).sub}">${atbIc(atbTipoMeu(a).ic)}<span>${atbEsc(a.nome)}</span></button></span>`).join("")}<button type="button" class="novo" data-vista="novo" title="Adicionar atalho" aria-label="Adicionar atalho">${atbIc("mais")}${atalhosMeus.length ? "" : "Adicionar"}</button></div>
<p class="dica">Toque no nome para copiar. O + põe na receita.</p>`;
}
const ATB_MAX_REMEDIOS = 20;
function atbLinhaTexto(id, titulo) {
    return `<div class="ln"><button type="button" class="pr" data-texto="${atbEsc(id)}" title="Copiar">${atbIc("copiar")}<span>${atbEsc(titulo)}</span></button>${/^exame_/.test(id) ? "" : `<button type="button" class="lig" data-por="${atbEsc(id)}" title="Pôr na receita">${atbIc("mais")}Receita</button>`}</div>`;
}
function atbHtmlResultados() {
    let q = atbEstado.busca.trim(), palavras = atbNorm(q).split(" ").filter(w => w && !ATB_PALAVRAS_VAZIAS.has(w));
    let casa = t => palavras.length && palavras.every(w => atbPalavras(t).some(p => atbCasa(w, p, "nome")));
    /* primeiro os textos e atalhos cujo NOME foi digitado ("exame", "geca"); depois os remédios, do mais parecido para o menos */
    let textos = ATB_EXAMES.map(([id, n]) => [id, "Exame físico " + n.toLowerCase(), "prontuario"]).concat(atbOrientacoes().map(([id, n]) => [id, "Orientações de alta: " + n, "alarme"])).filter(([id, t, mais]) => buscarMed(id) && casa(t + " " + mais));
    let meus = atalhosMeus.map((a, i) => casa(a.nome) ? `<div class="ln"><button type="button" class="pr" data-meu="${i}">${atbIc(atbTipoMeu(a).ic)}<span>${atbEsc(a.nome)}<small>${atbTipoMeu(a).sub}</small></span></button></div>` : "").join("");
    let achados = atbBuscar(q), ehOri = r => r.cards.every(([id]) => /^orientacoes/.test(id)), remedios = achados.filter(r => !ehOri(r));
    let outras = achados.filter(ehOri).map(r => r.cards[0][0]).filter(id => !textos.some(t => t[0] === id)), nomes = Object.fromEntries(atbOrientacoes());
    let cima = textos.map(([id, t]) => atbLinhaTexto(id, t)).join("") + meus, n = remedios.length;
    if (!n && !cima && !outras.length) return `<p class="dica">Nada encontrado para "${atbEsc(q)}". Confira a grafia ou busque pela doença.</p>`;
    return cima + (n ? `<p class="dica num" role="status">${n} ${n === 1 ? "remédio" : "remédios"}, do mais parecido para o menos parecido${n > ATB_MAX_REMEDIOS ? ` (os ${ATB_MAX_REMEDIOS} primeiros)` : ""}</p>` : "")
        + remedios.slice(0, ATB_MAX_REMEDIOS).map(r => `<div class="rem"><h4>${atbEsc(r.nome)}</h4><div class="ops">${r.cards.map(([id, rot]) => atbHtmlOpcao(id, rot)).sort((a, b) => a.startsWith(ATB_OP_NAO) - b.startsWith(ATB_OP_NAO)).join("")}</div></div>`).join("")
        + outras.map(id => atbLinhaTexto(id, nomes[id] ? "Orientações de alta: " + nomes[id] : buscarMed(id).nome)).join("");
}
/* texto do item só para mostrar na tela estreita: sem a linha da via, sem o "1)" e sem o tracejado (a receita copiada é a do app, igual) */
function atbTextoItem(it) {
    let l = String(it.texto || "").split("\n"); if (l[0].trim() === String(it.via || "").trim()) l.shift();
    return l.join("\n").trim().replace(/^1\)\s*/, "").replace(/\s*-{4,}\s*/g, " · ");
}
function atbHtmlReceita() {
    let n = carrinhoPrescricao.length;
    if (!n) return `<h3>Receita</h3><p class="dica">Vazia. Busque um remédio e toque na dose para pôr aqui.</p>`;
    return `<h3>Receita${atbEstado.limpar ? '<button type="button" class="lig perigo" data-limpar="sim">Limpar tudo?</button>' : '<button type="button" class="lig" data-limpar="1">Limpar</button>'}</h3>`
        + carrinhoPrescricao.map((it, i) => `<div class="it"><div><b>${i + 1}. ${atbEsc(it.nome)}</b><p>${atbEsc(atbTextoItem(it))}</p></div><button type="button" class="ib" data-tirar="${i}" title="Tirar da receita" aria-label="Tirar ${atbEsc(it.nome)}">${atbIc("x")}</button></div>`).join("");
}
function atbHtmlMeus() {
    return `<h3>Meus atalhos<button type="button" class="lig" data-vista="inicio">Voltar</button></h3>` + (atalhosMeus.map((a, i) => atbEstado.apagar === i
        ? `<div class="ln"><span class="tx">Apagar "${atbEsc(a.nome)}"?</span><button type="button" class="lig perigo" data-apagar="${i}">Apagar</button><button type="button" class="lig" data-pedir-apagar="">Não</button></div>`
        : `<div class="ln"><button type="button" class="pr" data-meu="${i}">${atbIc(atbTipoMeu(a).ic)}<span>${atbEsc(a.nome)}<small>${atbTipoMeu(a).sub}</small></span></button>${atbTipoMeu(a).pronto && !/^exame_/.test(a.id) ? `<button type="button" class="lig" data-por="${atbEsc(a.id)}" title="Pôr na receita">${atbIc("mais")}Receita</button>` : ""}<button type="button" class="ib" data-pedir-apagar="${i}" title="Apagar este atalho" aria-label="Apagar ${atbEsc(a.nome)}">${atbIc("lixo")}</button></div>`).join("") || `<p class="dica">Nenhum atalho.</p>`)
        + `<button type="button" class="pri" data-vista="novo">${atbIc("mais")}Adicionar atalho</button><p class="dica">${atalhosOrigem === "conta" ? "Salvos na sua conta." : "Salvos só neste aparelho."}</p>`;
}
/* busca de cards para virar atalho ou item de prescrição pronta (aqui vale o card inteiro, com nome e apresentação) */
function atbHtmlEscolha(q, acao, jaTem, textoJa, textoMais, comExame) {
    if (!q.trim()) return "";
    let ids = []; atbBuscar(q).forEach(r => r.cards.forEach(([id]) => ids.push(id)));
    if (comExame) ATB_EXAMES.forEach(([id]) => { let m = buscarMed(id); if (m && cardCorrespondeABusca(normalizar([m.nome, m.kw].join(" ")), normalizar(q.trim()))) ids.unshift(id); });
    if (!ids.length) return `<p class="dica">Nada encontrado.</p>`;
    return ids.slice(0, 12).map(id => {
        let m = buscarMed(id);
        return `<div class="ln"><span class="tx">${atbEsc(m.nome)}<small>${atbEsc(m.apres || "")}</small></span>`
            + (jaTem(id) ? `<span class="lig" style="color:var(--p-seguro)">${atbIc("ok")}${textoJa}</span>` : `<button type="button" class="lig" data-${acao}="${atbEsc(id)}">${atbIc("mais")}${textoMais}</button>`) + `</div>`;
    }).join("");
}
function atbListaSistema() { return atbHtmlEscolha(atbEstado.novo.sis, "guardar", id => atalhosMeus.some(a => a.tipo === "card" && a.id === id), "Já é atalho", "Adicionar", true); }
function atbListaKit() { let n = atbEstado.novo; return atbHtmlEscolha(n.kitBusca, "incluir", id => n.ids.includes(id), "Incluído", "Incluir"); }
function atbHtmlNovo() {
    let n = atbEstado.novo, aba = n.aba;
    let abas = [["sistema", "Do sistema"], ["kit", "Prescrição pronta"], ["texto", "Texto meu"]].map(([id, t]) => `<button type="button" role="tab" aria-selected="${aba === id}" data-aba="${id}">${t}</button>`).join("");
    let corpo = aba === "sistema" ? `<input class="campo" id="ab-sis" placeholder="Ex.: dipirona, GECA, exame" autocomplete="off" aria-label="Buscar no JR MED" value="${atbEsc(n.sis)}"><div id="ab-lista">${atbListaSistema()}</div>`
        : aba === "kit" ? `<input class="campo" id="ab-kit-nome" placeholder="Nome (ex.: GECA, IVAS)" maxlength="${ATALHOS_MAX_NOME}" aria-label="Nome da prescrição" value="${atbEsc(n.kitNome)}"><h3>Itens</h3>`
            + (n.ids.map((id, i) => { let m = buscarMed(id); return `<div class="ln"><span class="tx">${i + 1}. ${atbEsc(m ? m.nome : id)}</span><button type="button" class="ib" data-kit-tirar="${i}" aria-label="Tirar">${atbIc("x")}</button></div>`; }).join("") || `<p class="dica" style="margin:0 2px 8px">Nenhum ainda. Busque e inclua.</p>`)
            + `<input class="campo cima" id="ab-kit-busca" placeholder="Remédio ou orientação" autocomplete="off" aria-label="Buscar item" value="${atbEsc(n.kitBusca)}"><div id="ab-lista">${atbListaKit()}</div>`
            + `<button type="button" class="pri" data-salvar="kit">Salvar prescrição</button><p class="dica">As doses são calculadas na hora de copiar, com o peso e a idade do paciente.</p>`
            : `<p class="av"><b>Não coloque dados de pacientes</b> (nome, prontuário, CPF, data de nascimento). Use só o modelo em branco.</p><input class="campo" id="ab-txt-nome" placeholder="Nome (ex.: Evolução do hospital)" maxlength="${ATALHOS_MAX_NOME}" aria-label="Nome do atalho" value="${atbEsc(n.txtNome)}"><textarea class="campo cima" id="ab-txt" placeholder="Cole aqui o seu modelo" maxlength="${ATALHOS_MAX_TEXTO}" aria-label="Texto do atalho">${atbEsc(n.txt)}</textarea><button type="button" class="pri" data-salvar="texto">Salvar</button>`;
    return `<h3>Novo atalho<button type="button" class="lig" data-vista="inicio">Voltar</button></h3><div class="abas" role="tablist">${abas}</div>${corpo}`;
}
const ATB_VISTAS = { inicio: () => atbEstado.busca.trim() ? atbHtmlResultados() : atbHtmlInicio(), receita: atbHtmlReceita, meus: atbHtmlMeus, novo: atbHtmlNovo };

// ===== Montagem e tamanho da janela =====
function atbDesenharMini(feito) {
    let m = atbEl("ab-mini"); if (!m) return;
    let n = carrinhoPrescricao.length, sair = atalhosEstado.painel ? `<button type="button" class="ib" data-sair="1" aria-label="Fechar os atalhos">${atbIc("x")}</button>` : "";
    m.innerHTML = (feito ? `<button type="button" class="feito" role="status" data-abrir="1">${atbIc("ok")}${atbEsc(feito)}</button>`
        : `<button type="button" class="abre" data-abrir="1" title="Abrir os atalhos">${atbIc("lupa")}Remédio ou exame</button>${n ? `<button type="button" class="ct" data-abrir="receita" title="Receita: ${atbItens(n)}" aria-label="Abrir a receita, ${atbItens(n)}">${n}</button>` : ""}`) + sair;
}
function atbDesenharPe() {
    let p = atbEl("ab-pe"), n = carrinhoPrescricao.length, vendo = atbEstado.vista === "receita"; if (!p) return;
    p.innerHTML = `<button type="button" class="ver" data-vista="${vendo ? "inicio" : "receita"}">${n ? `Receita: ${atbItens(n)}` : "Receita vazia"}<small>${vendo ? "Voltar" : n ? "Ver ou tirar itens" : "Toque numa dose para pôr aqui"}</small></button><button type="button" class="pri" data-receita="1" ${n ? "" : "disabled"}>${atbIc("copiar")}Copiar</button>`;
}
function atbDesenhar(foco) {
    let doc = atbDoc(); if (!doc || !atbEstado) return;
    atbEl("ab-mini").hidden = atbEstado.aberta; atbEl("ab-tudo").hidden = !atbEstado.aberta;
    if (!atbEstado.aberta) { atbDesenharMini(); return; }
    let r = atbEl("ab-rol");
    r.innerHTML = (atbEstado.aviso ? `<p class="av" role="alert">${atbEsc(atbEstado.aviso)}</p>` : "")
        + (atbEstado.confirmarNovo ? `<div class="av">Limpar o paciente e a receita (${atbItens(carrinhoPrescricao.length)})?<br><button type="button" class="lig perigo" data-novo="sim">Limpar</button><button type="button" class="lig" data-novo="nao">Não</button></div>` : "")
        + ATB_VISTAS[atbEstado.vista]();
    let x = atbEl("ab-apagar-busca"); x.hidden = !atbEl("ab-busca").value;
    atbMarcarFalta(); atbDesenharPe();
    if (foco) { let f = atbEl(foco); if (f) { f.focus(); if (f.select) f.select(); } }
}
function atbRedesenhar(foco) { let r = atbEl("ab-rol"); atbDesenhar(foco); if (r) r.scrollTop = 0; } /* tela ou busca nova: sempre do começo */
/* peso e idade em destaque enquanto faltam */
function atbMarcarFalta() {
    let p = atbEl("ab-pil-peso"), i = atbEl("ab-pil-idade"); if (!p) return;
    p.classList.toggle("falta", !atbTemPeso()); i.classList.toggle("falta", idadeComoAnos() === "");
}
/* Só funciona logo depois de um clique ou tecla; sem isso, fica do tamanho que está */
function atbAjustarJanela() {
    let larg = atbEstado.aberta ? ATB_LARGURA : ATB_LARGURA_MINI, alt = atbEstado.aberta ? ATB_ALTURA : ATB_ALTURA_MINI, win = janelaAtalhos;
    let p = atalhosEstado.painel;
    if (p) { p.style.bottom = atbEstado.aberta ? "0" : "auto"; p.style.height = atbEstado.aberta ? "" : "60px"; p.style.width = atbEstado.aberta ? "min(400px,100vw)" : "280px"; return; } /* tablet */
    try { win.resizeTo(larg + (win.outerWidth - win.innerWidth), alt + (win.outerHeight - win.innerHeight)); } catch (e) { }
}
function atbAbrir(vista, foco) {
    janelaAtalhos.clearTimeout(atbEstado.relogio); /* o relógio é da janelinha, não da página do app */
    atbEstado.aberta = true; atbEstado.vista = vista || "inicio"; atbLimparAvisos();
    atbDesenhar(foco); atbAjustarJanela();
}
function atbLimparAvisos() { atbEstado.aviso = null; atbEstado.apagar = null; atbEstado.limpar = false; atbEstado.confirmarNovo = false; }
/* Diminuir. Com `feito` (copiou algo): mostra o aviso verde e a próxima abertura começa do início, sem a busca anterior */
function atbFechar(feito) {
    atbEstado.aberta = false; atbEstado.vista = "inicio"; atbLimparAvisos();
    if (feito) { atbEstado.busca = ""; atbEl("ab-busca").value = ""; }
    atbDesenhar(); atbAjustarJanela();
    janelaAtalhos.clearTimeout(atbEstado.relogio);
    if (feito) { atbDesenharMini(feito); atbEstado.relogio = janelaAtalhos.setTimeout(() => atbDesenharMini(), 1700); }
}
function atbAviso(texto, foco) { atbEstado.aviso = texto; atbRedesenhar(foco); }

/* Copia e diminui, para o prontuário ficar livre na hora de colar. `atencao` = copiou, mas algo ficou de fora: continua aberta com o aviso. */
function atbCopiar(texto, feito, atencao) {
    let win = janelaAtalhos, doc = win.document;
    let certo = () => { atencao ? atbAviso(atencao) : atbFechar(feito + (atalhosEstado.painel ? "" : ". Ctrl+V")); };
    let reserva = () => {
        let ta = doc.createElement("textarea"), ok = false;
        ta.value = texto; ta.style.cssText = "position:fixed;opacity:0";
        doc.body.appendChild(ta); ta.select();
        try { ok = doc.execCommand("copy"); } catch (e) { }
        ta.remove(); ok ? certo() : atbAviso("O navegador não deixou copiar. Clique de novo.");
    };
    try { win.navigator.clipboard.writeText(texto).then(certo, reserva); } catch (e) { reserva(); }
}
function atbPorNaReceita(id, el) {
    let antes = carrinhoPrescricao.length;
    try { atalhosAdicionar(id, atbPeso(), idadeComoAnos()); } catch (e) { console.warn("Atalhos: erro no card", id, e); }
    if (carrinhoPrescricao.length === antes) { atbAviso("Não entrou na receita: falta o peso ou a idade, ou o remédio não está indicado para este paciente."); return; }
    let caixa = el && el.closest(".op, .ln, .ch > span"), ic = el && el.querySelector(":scope > svg"); if (!caixa || !ic) return;
    let era = ic.innerHTML;
    caixa.classList.add("foi"); ic.innerHTML = ATB_ICONES.ok;
    janelaAtalhos.setTimeout(() => { caixa.classList.remove("foi"); ic.innerHTML = era; }, 1200);
}
function atbUsarMeu(i, el) {
    let a = atalhosMeus[i]; if (!a) return;
    if (a.tipo === "texto") { atbCopiar(a.texto, "Texto copiado"); return; }
    if (a.tipo === "kit") {
        if (!atbTemPaciente()) { atbAviso(`Digite o peso e a idade lá em cima: a prescrição "${a.nome}" calcula as doses com eles. Depois toque nela de novo.`, atbTemPeso() ? "ab-idade" : "ab-peso"); return; }
        let r; try { r = textoKitAtalho(a, atbPeso(), idadeComoAnos()); } catch (e) { atbAviso("Não foi possível calcular esta prescrição."); return; }
        if (!r.texto) { atbAviso(r.bloqueados.length ? `Nada foi copiado: nenhum item está indicado para esta idade ou peso (${r.bloqueados.join(", ")}).` : r.erros.length ? `Não foi possível calcular: ${r.erros.join(", ")}.` : "Os itens desta prescrição não existem mais no JR MED. Apague e crie de novo."); return; }
        let fora = [];
        if (r.bloqueados.length) fora.push(`não indicado para esta idade ou peso: ${r.bloqueados.join(", ")}`);
        if (r.erros.length) fora.push(`não foi possível calcular: ${r.erros.join(", ")}`);
        if (r.faltam.length) fora.push(`${r.faltam.length} item(ns) não existem mais no JR MED`);
        atbCopiar(r.texto, "Copiado", fora.length ? `Copiado, mas ficou de fora: ${fora.join("; ")}.` : "");
        return;
    }
    let m = buscarMed(a.id);
    if (!m) { atbAviso("Este card não existe mais no JR MED. Apague o atalho em Editar."); return; }
    if (atalhoEhTextoPronto(m)) { atbCopiar(m.calc().r, "Texto copiado"); return; }
    if (!atbTemPeso()) { atbAviso("Digite o peso lá em cima para pôr este remédio na receita. Depois toque nele de novo.", "ab-peso"); return; }
    atbPorNaReceita(a.id, el);
}
async function atbGuardar(novo, botao) {
    if (atalhosMeus.length >= ATALHOS_MAX) { atbAviso(`Limite de ${ATALHOS_MAX} atalhos. Apague algum para adicionar outro.`); return false; }
    if (botao) botao.disabled = true;
    try { await gravarAtalhosMeus(atuais => atuais.concat([novo])); }
    catch (e) { atbAviso("Não foi possível salvar agora. Tente de novo."); return false; }
    if (typeof inicioKitsHtml === "function") inicioKitsHtml();
    return true;
}

function atbClique(ev) {
    let b = ev.target.closest("button"); if (!b) return;
    let d = b.dataset, n = atbEstado.novo;
    if (d.sair) { fecharPainelAtalhos(); return; }
    if (d.abrir) { d.abrir === "receita" ? atbAbrir("receita") : atbAbrir("inicio", "ab-busca"); return; }
    if (d.fechar) { atbFechar(); return; }
    if (d.vista) {
        atbLimparAvisos(); atbEstado.vista = d.vista;
        atbEstado.novo = d.vista === "novo" ? { aba: "sistema", sis: "", kitNome: "", kitBusca: "", ids: [], txtNome: "", txt: "" } : null;
        atbRedesenhar(d.vista === "novo" ? "ab-sis" : ""); return;
    }
    if (d.apagarBusca) { atbEstado.busca = ""; atbEl("ab-busca").value = ""; atbLimparAvisos(); atbEstado.vista = "inicio"; atbRedesenhar("ab-busca"); return; }
    if (d.texto) { let m = buscarMed(d.texto); if (m) atbCopiar(m.calc().r, /^exame_/.test(d.texto) ? "Exame copiado" : "Copiado"); return; }
    if (d.por) { atbPorNaReceita(d.por, b); return; }
    if (d.copiar) {
        let t = ""; try { t = buscarMed(d.copiar).calc(atbPeso(), idadeComoAnos()).r; } catch (e) { }
        if (textoNaoPrescreve(t)) atbAviso(AVISO_NAO_PRESCREVE); else atbCopiar(t, "Copiado");
        return;
    }
    if (d.receita) { atbCopiar(textoReceitaCompleta(), "Receita copiada"); return; }
    if (d.tirar) { carrinhoPrescricao.splice(+d.tirar, 1); atualizarCarrinhoUI(); return; }
    if (d.limpar) {
        if (d.limpar === "sim") { atbEstado.limpar = false; carrinhoPrescricao = []; atualizarCarrinhoUI(); } else { atbEstado.limpar = true; atbDesenhar(); }
        return;
    }
    if (d.novo) { /* com itens na receita, confirma: o botão é só um ícone e apaga tudo */
        if (d.novo === "nao") { atbEstado.confirmarNovo = false; atbDesenhar(); return; }
        if (d.novo !== "sim" && carrinhoPrescricao.length) { atbLimparAvisos(); atbEstado.confirmarNovo = true; atbRedesenhar(); return; }
        novoPaciente(); atbEstado.busca = ""; atbEl("ab-busca").value = ""; atbEstado.vista = "inicio"; atbLimparAvisos(); atbRedesenhar("ab-peso"); return;
    }
    if (d.meu) { atbUsarMeu(+d.meu, b); return; }
    if (d.pedirApagar !== undefined) { atbEstado.apagar = d.pedirApagar === "" ? null : +d.pedirApagar; atbDesenhar(); return; }
    if (d.apagar) {
        let fora = atalhosMeus[+d.apagar]; atbEstado.apagar = null;
        gravarAtalhosMeus(atuais => atuais.filter(a => a !== fora)).then(() => { atbDesenhar(); if (typeof inicioKitsHtml === "function") inicioKitsHtml(); }, () => atbAviso("Não foi possível apagar agora. Tente de novo."));
        return;
    }
    if (!n) return;
    if (d.aba) { atbEstado.aviso = null; n.aba = d.aba; atbRedesenhar({ sistema: "ab-sis", kit: "ab-kit-nome", texto: "ab-txt-nome" }[d.aba]); return; }
    if (d.guardar) { let m = buscarMed(d.guardar); if (m) atbGuardar({ tipo: "card", id: d.guardar, nome: m.nome }, b).then(ok => { if (ok) atbDesenhar("ab-sis"); }); return; }
    if (d.incluir) { if (n.ids.length >= ATALHOS_MAX_KIT) { atbAviso(`Até ${ATALHOS_MAX_KIT} itens por prescrição.`); return; } atbEstado.aviso = null; n.ids.push(d.incluir); n.kitBusca = ""; atbDesenhar("ab-kit-busca"); return; }
    if (d.kitTirar) { n.ids.splice(+d.kitTirar, 1); atbDesenhar(); return; }
    if (d.salvar) {
        let kit = d.salvar === "kit", nome = (kit ? n.kitNome : n.txtNome).trim();
        if (!nome) { atbAviso("Dê um nome ao atalho.", kit ? "ab-kit-nome" : "ab-txt-nome"); return; }
        if (kit && !n.ids.length) { atbAviso("Inclua pelo menos um item na prescrição.", "ab-kit-busca"); return; }
        if (!kit && !n.txt.trim()) { atbAviso("Cole o texto do seu modelo.", "ab-txt"); return; }
        atbGuardar(kit ? { tipo: "kit", nome, ids: n.ids.slice() } : { tipo: "texto", nome, texto: n.txt.trim() }, b).then(ok => {
            if (!ok) return;
            atbEstado.novo = null; atbEstado.vista = "inicio"; atbLimparAvisos(); atbRedesenhar();
            if (atalhosOrigem !== "conta" && window.__usuarioAtual) atbAviso("Salvo só neste aparelho: não foi possível salvar na sua conta agora.");
        });
    }
}
function atbDigitou(ev) {
    let t = ev.target, n = atbEstado.novo;
    if (t.id === "ab-peso") atbEscreverNoApp("pesoInput", t.value);
    else if (t.id === "ab-idade") atbEscreverNoApp("idadeInput", t.value);
    else if (t.id === "ab-unidade") atbEscreverNoApp("idadeUnidade", t.value);
    else if (t.id === "ab-busca") { atbEstado.busca = t.value; atbEstado.vista = "inicio"; atbEstado.novo = null; atbLimparAvisos(); atbRedesenhar(); }
    else if (!n) return;
    else if (t.id === "ab-sis") { n.sis = t.value; atbEl("ab-lista").innerHTML = atbListaSistema(); }
    else if (t.id === "ab-kit-busca") { n.kitBusca = t.value; atbEl("ab-lista").innerHTML = atbListaKit(); }
    else if (t.id === "ab-kit-nome") n.kitNome = t.value;
    else if (t.id === "ab-txt-nome") n.txtNome = t.value;
    else if (t.id === "ab-txt") n.txt = t.value;
}
/* Enter: do peso para a idade e da idade para a busca. Esc: apaga a busca.
   Tab: peso → idade → busca, sem parar em dias/meses/anos (igual à Prescrição, js/app.js; pedido do Dr. Jonas, 01/2027); Shift+Tab na busca volta para a idade */
function atbTecla(ev) {
    let tab = ev.key !== "Tab" ? "" : !ev.shiftKey && ["ab-idade", "ab-unidade"].includes(ev.target.id) ? "ab-busca" : ev.shiftKey && ev.target.id === "ab-busca" ? "ab-idade" : "";
    if (tab) { ev.preventDefault(); let c = atbEl(tab); c.focus(); c.select(); return; }
    let ir = { "ab-peso": "ab-idade", "ab-idade": "ab-busca" }[ev.target.id];
    if (ev.key === "Enter" && ir) { ev.preventDefault(); let c = atbEl(ir); c.focus(); c.select(); }
    else if (ev.key === "Escape" && ev.target.id === "ab-busca" && ev.target.value) { ev.target.value = ""; atbDigitou(ev); }
}

/* O paciente mudou (aqui ou no app): refaz o que depende do peso e da idade, sem mexer no campo que está sendo digitado */
function atbPacienteMudou() {
    let doc = atbDoc(); if (!doc || !atbEstado || !atbEl("ab-peso")) return;
    [["ab-peso", "pesoInput"], ["ab-idade", "idadeInput"], ["ab-unidade", "idadeUnidade"]].forEach(([de, para]) => { let c = atbEl(de), v = atbCampoApp(para) || (para === "idadeUnidade" ? "anos" : ""); if (c !== doc.activeElement && c.value !== v) c.value = v; });
    atbMarcarFalta();
    if (atbEstado.aberta && atbEstado.vista === "inicio" && atbEstado.busca.trim()) atbDesenhar();
}
/* Chamado pelo app toda vez que a receita muda (atualizarCarrinhoUI → atalhosAtualizarReceita) */
function atbReceitaMudou() {
    if (!atbDoc() || !atbEstado || !atbEl("ab-pe")) return;
    if (!atbEstado.aberta) { if (!atbEl("ab-mini").querySelector(".feito")) atbDesenharMini(); return; }
    atbDesenharPe();
    if (atbEstado.vista === "receita") atbDesenhar();
}

function montarAtalhosBusca(win) {
    let doc = win.document;
    atbEstado = { aberta: true, vista: "inicio", busca: "", aviso: null, novo: null, apagar: null, limpar: false, confirmarNovo: false, relogio: 0 };
    doc.title = "JR MED · Atalhos";
    doc.documentElement.lang = "pt-BR";
    document.querySelectorAll('link[rel="stylesheet"][href*="fonts.googleapis"]').forEach(l => { let c = doc.createElement("link"); c.rel = "stylesheet"; c.href = l.href; doc.head.appendChild(c); }); /* a mesma fonte do app */
    let st = doc.createElement("style"); st.textContent = ATB_CSS; doc.head.appendChild(st);
    let cores = getComputedStyle(document.documentElement);
    ATB_CORES.forEach(v => doc.documentElement.style.setProperty(v, cores.getPropertyValue(v)));
    doc.documentElement.style.colorScheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    let campo = (id, v, dica) => `<input id="${id}" type="number" min="0" step="0.1" inputmode="decimal" placeholder="${dica}" aria-label="${dica}" value="${atbEsc(v)}">`, u = atbCampoApp("idadeUnidade") || "anos";
    doc.body.innerHTML = `<div class="mini" id="ab-mini" hidden></div><div class="tudo" id="ab-tudo">
<div class="topo"><span class="jr" aria-hidden="true">JR</span><label class="pil" id="ab-pil-peso">${campo("ab-peso", atbCampoApp("pesoInput"), "Peso")}kg</label>
<div class="pil" id="ab-pil-idade">${campo("ab-idade", atbCampoApp("idadeInput"), "Idade")}<select id="ab-unidade" aria-label="Dias, meses ou anos">${["anos", "meses", "dias"].map(x => `<option${x === u ? " selected" : ""}>${x}</option>`).join("")}</select></div><span class="esp"></span>
<button type="button" class="ib" data-novo="1" title="Novo paciente: limpa peso, idade, alergias e a receita" aria-label="Novo paciente">${atbIc("novo")}</button><button type="button" class="ib" data-fechar="1" title="Diminuir" aria-label="Diminuir">${atbIc("menos")}</button>${atalhosEstado.painel ? `<button type="button" class="ib" data-sair="1" title="Fechar" aria-label="Fechar os atalhos">${atbIc("x")}</button>` : ""}</div>
<div class="bus">${atbIc("lupa")}<input id="ab-busca" placeholder="Remédio, doença ou exame" autocomplete="off" aria-label="Buscar remédio, doença ou exame"><button type="button" class="ib" id="ab-apagar-busca" data-apagar-busca="1" title="Apagar a busca" aria-label="Apagar a busca" hidden>${atbIc("x")}</button></div>
<div class="rol" id="ab-rol"></div><div class="pe" id="ab-pe"></div></div>`;
    doc.addEventListener("click", atbClique);
    doc.addEventListener("input", atbDigitou);
    doc.addEventListener("keydown", atbTecla);
    /* o navegador reabre a janela do tamanho em que foi fechada: pequena = já começa diminuída */
    if (!atalhosEstado.painel && win.innerHeight < 200) atbEstado.aberta = false;
    atbDesenhar(atbEstado.aberta ? (atbTemPaciente() ? "ab-busca" : "ab-peso") : "");
    carregarAtalhosMeus().then(() => { if (atbDoc() === doc && atbEstado.aberta && ["inicio", "meus"].includes(atbEstado.vista)) atbDesenhar(); });
}
if (typeof document !== "undefined") document.addEventListener("jr-paciente", atbPacienteMudou);
