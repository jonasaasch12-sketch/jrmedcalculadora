// Conduta "Ventilação mecânica" (simulador de ventilador): liberada para todos em 11/2026 (pedido do Dr. Jonas).
// Trocar para true quando ele liberar (vale para o atalho na RSI e para a conduta em condutas/ventilacao.js).
const VENTILACAO_LIBERADA = true;
// Conduta "Reanimação neonatal" (condutas/reanimacao_neonatal.js): liberada para todos em 11/2026.
const REANIMACAO_NEONATAL_LIBERADA = true;
// Conduta "Mordeduras: raiva e tétano" (condutas/mordeduras.js): liberada para todos em 12/2026 (Dr. Jonas).
const MORDEDURAS_LIBERADA = true;
// Conduta "Intoxicações por medicamentos de uso comum" (condutas/intoxicacoes.js): só no teste até o Dr. Jonas conferir.
const INTOXICACOES_LIBERADA = false;

// =====================================================
// MENU: categorias → seções → remédios (ids dos cards), na ordem em que aparecem.
// Um mesmo remédio pode aparecer em mais de uma seção.
// =====================================================
// ÁRVORE DE CATEGORIAS ORGANIZADA POR PATOLOGIAS (DIAGNÓSTICOS)
const categorias = [
    { 
        id: "cat-exame-fisico", titulo: "Exame Físico e Orientações", dotClass: "dot-exame", cor: "tarja-exame", nome: "Exame Físico", icone: "📋 Exame Físico",
        patologias: [
            { nome: "Avaliação Geral", remedios: ["exame_masculino", "exame_feminino"] },
            { nome: "Orientações de Alta", remedios: ["orientacoes_gerais", "orientacoes_geca", "orientacoes_bva", "orientacoes_dengue", "orientacoes_tce"] }
        ]
    },
    {
        id: "cat-sinais-vitais", titulo: "Sinais Vitais: Valores Normais", dotClass: "dot-exame", cor: "tarja-exame", nome: "Sinais Vitais", icone: "🩺 Sinais Vitais",
        patologias: [
            { nome: "Frequência cardíaca e respiratória (pela idade)", remedios: ["ref_sinais_vitais"] }
        ]
    },
    {
        id: "cat-exames", titulo: "Exames: Valores Normais", dotClass: "dot-exame", cor: "tarja-exame", nome: "Exames", icone: "🧪 Exames",
        patologias: [
            { nome: "Laboratório (pela idade)", remedios: ["ref_hemograma"] }
        ]
    },
    { 
        id: "cat-sintomaticos", titulo: "Sintomáticos", dotClass: "dot-sintomaticos", cor: "tarja-sintomaticos", nome: "Sintomáticos", icone: "💊 Sintom.",
        patologias: [
            { nome: "Febre e Dor (Vias Orais)", conduta: "fssl", condutaNome: "Febre sem sinais localizatórios", remedios: ["dip_gts", "dip_xpe", "pct_gts", "pct_bebe", "ibu_gts", "ibu_50", "ceto_oral", "dip_cp", "pct_cp", "nimesulida_gts"] },
            { nome: "Cólicas e Distensão Abdominal", remedios: ["buscopan", "buscopan_composto", "simet", "colikids"] },
            { nome: "Dor Moderada a Intensa (Via Oral)", remedios: ["tramadol_gts"] },
            { nome: "Analgesia e Antitérmico Hospitalar", remedios: ["dip_inj", "buscopan_composto_ev", "tramadol_ev", "cetorolaco_ev"] }
        ]
    },
    { 
        id: "cat-vomitos", titulo: "Vômitos", dotClass: "dot-diarreia", cor: "tarja-diarreia", nome: "Vômitos", icone: "🤮 Vômitos",
        patologias: [
            { nome: "Náuseas e Vômitos (Ambulatorial)", remedios: ["ondif_cp", "ondan_vo", "broma_vo", "dramin_vo", "dramin_sol"] },
            { nome: "Náuseas e Vômitos (Hospitalar)", remedios: ["ondan_ev", "ondan_im", "broma_ev", "dramin_im"] }
        ]
    },
    { 
        id: "cat-antialergicos", titulo: "Antialérgicos", dotClass: "dot-alergias", cor: "tarja-alergias", nome: "Antialérgicos", icone: "🤧 Alerg.",
        patologias: [
            { nome: "Prurido e Rinite (Vias Orais)", remedios: ["hixizine", "dexclor", "deslo", "fexofenadina", "loratadina", "bilastina", "dexa_elixir"] },
            { nome: "Rinite: Corticoide Nasal (Spray)", remedios: ["bud_nasal_32", "bud_nasal_50", "bud_nasal_64", "bud_nasal_100", "mometasona_nasal", "flutic_furoato", "flutic_propionato"] },
            { nome: "Anafilaxia (Emergência)", conduta: "anafilaxia", condutaNome: "Anafilaxia", remedios: ["adrenalina_im", "anaf_expansao"] },
            { nome: "Urticária / Reação Alérgica (Hospitalar)", remedios: ["prometa", "difenidramina_ev"] }
        ]
    },
    { 
        id: "cat-respiratorio", titulo: "Respiratório", dotClass: "dot-respiratorio", cor: "tarja-respiratorio", nome: "Respiratório", icone: "🫁 Resp",
        patologias: [
            { nome: "Bronquiolite e Lavagem Nasal", conduta: "bronquiolite", condutaNome: "Bronquiolite", remedios: ["soro_nasal", "rinosoro_inf", "rinosoro_3", "neb_sf"] },
            { nome: "Laringite Viral Aguda (Crupe)", conduta: "crupe", condutaNome: "Crupe", remedios: ["dexa_crupe", "adrenalina_neb"] },
            { 
                nome: "Asma", conduta: "asma",
                remedios: [
                    // Ordem pedida pelo Dr. Jonas (12/2026): emergência primeiro, na sequência do atendimento
                    "salb_crise", "pred_sol", "ipra", "metil", "magnesio_ev",
                    // Depois, na ordem de antes: ambulatorial e manual HIAS
                    "clenil_hfa", "flixotide", "bud_formoterol", "predsin_cp", "salb_spray",
                    "fenoterol_spray", "fenoterol_gts"
                ] 
            },
            { 
                nome: "Pneumonia", conduta: "pneumonia",
                remedios: [
                    // Prescrição Ambulatorial
                    "amox", "amox400", "clav", "azi_oral", "claritro_pac", "eritro_pac",
                    // Prescrição Hospitalar
                    "ampicilina", "pen_cristalina_pac", "cef_resp_ev", "cef_resp_im", "cefotax_pac", "amoxclav_ev", "ampisulb_ev", "azi_ev", "levoflox_ev", "genta", "linezolida_ev"
                ] 
            },
            { nome: "Faringoamigdalite Estreptocócica", conduta: "faringoamigdalite", condutaNome: "Faringoamigdalite", remedios: ["amox_faringo", "amox_faringo400", "benza", "azitro_faringo"] },
            { nome: "Otite Média Aguda", conduta: "otite_media", condutaNome: "Otite média aguda", remedios: ["amox_oma", "clav_oma", "cef_oma"] },
            { nome: "Sinusite Bacteriana Aguda", conduta: "sinusite", condutaNome: "Sinusite", remedios: ["amox_sinusite", "clav_sinusite", "cef_sinusite"] },
            { nome: "Tosse (Antitussígenos e Expectorantes)", remedios: ["koid_d", "torante", "acetilcisteina_xpe", "acebrofilina", "antux_xpe", "antux_gts", "percoff", "notuss"] },
            { nome: "Influenza (Síndrome Gripal e SRAG)", remedios: ["oseltamivir"] },
            { nome: "Manejo Avançado e Outros Respiratórios", remedios: ["pulmicort", "hidro_ev", "terbutalina"] }
        ]
    },
    { 
        id: "cat-antibioticos", titulo: "Antibióticos", dotClass: "dot-antibioticos", cor: "tarja-antibioticos", nome: "Antibióticos", icone: "🦠 ATB",
        patologias: [
            { nome: "Infecções de Vias Aéreas e Partes Moles", remedios: ["amox", "amox400", "clav"] },
            { nome: "Doença Meningocócica (Meningococcemia e Meningite)", conduta: "meningococcemia", condutaNome: "Meningococcemia", remedios: ["cef_meningo", "rifampicina_profilaxia", "cef_profilaxia_meningo"] },
            { nome: "Meningite Bacteriana", conduta: "meningite", condutaNome: "Meningite", remedios: ["dexa_meningite", "rifampicina_hib"] },
            { nome: "Febre sem Sinais Localizatórios (Bacteremia Oculta)", conduta: "fssl", condutaNome: "Febre sem sinais localizatórios", remedios: ["cef_fssl"] },
            { nome: "Outros Antibióticos Orais", remedios: ["cefadroxila", "pen_v", "cefdinir", "smx_tmp", "metronidazol_vo", "cipro_vo"] },
            { nome: "Antibióticos Hospitalares (EV)", remedios: ["amicacina", "cefalotina", "cefepime", "ceftazidima", "cipro_ev", "clindamicina", "meropenem", "metronidazol_ev", "oxacilina", "pen_cristalina", "vancomicina", "piptazo_ev", "imipenem_ev", "cefoxitina_ev", "teicoplanina_ev", "polimixina_b_ev", "pen_procaina"] },
            { nome: "Antivirais e Antifúngicos (Hospitalar)", remedios: ["ganciclovir_ev", "anfo_convencional", "anfo_lipossomal", "micafungina_ev"] }
        ]
    },
    { 
        id: "cat-rsi", titulo: "RSI", dotClass: "dot-rsi", cor: "tarja-rsi", nome: "RSI", icone: "💉 RSI",
        ...(VENTILACAO_LIBERADA || (typeof MODO_TESTE !== 'undefined' && MODO_TESTE) ? { conduta: "ventilacao", condutaNome: "Simulador de ventilador" } : {}),
        patologias: [
            { nome: "Escolha de Material e Dispositivos", remedios: ["rsi_tubo"] },
            { nome: "Pré-medicação e Indução em Bólus", remedios: ["atropina", "rsi_lido", "rsi_fent", "rsi_ceta", "rsi_midaz", "rsi_propofol", "rsi_roc", "rsi_succi", "rsi_pancuronio", "rsi_etomidato", "rsi_cisatracurio"] },
            { nome: "Manutenção por Infusão Contínua", remedios: ["rsi_cont_morfina", "rsi_cont_cetamina", "rsi_cont_clonidina", "rsi_cont_precedex", "rsi_cont_rocuronio", "rsi_cont_pancuronio", "rsi_cont_lidocaina", "rsi_cont_propofol"] }
        ]
    },
    { 
        id: "cat-pals", titulo: "Urgência PALS", dotClass: "dot-sintomaticos", cor: "tarja-sintomaticos", nome: "PALS", icone: "🚨 PALS",
        patologias: [
            { nome: "Parada e Arritmias", remedios: ["atropina", "adenosina_pals", "amiodarona_pals", "epinefrina_pals", "flumazenil_pals", "glicose_pals", "gluconato_calcio_pals", "lidocaina_pals", "magnesio_pals", "milrinone_pals", "naloxona_pals", "procainamida_pals", "bicarbonato_pals"] },
            { nome: "Sepse e Choque Séptico", conduta: "sepse", condutaNome: "Sepse e choque séptico", remedios: ["sepse_expansao", "cef_sepse", "adrenalina_sepse", "nora_sepse", "hidrocortisona_sepse"] },
            { nome: "Sepse Neonatal: Antibióticos", conduta: "sepse", condutaNome: "Sepse e choque séptico", remedios: ["amp_neo_sepse", "genta_neo_sepse", "cefotax_neo_sepse", "aciclovir_sepse"] },
            { nome: "Reanimação Neonatal (Sala de Parto)", ...(REANIMACAO_NEONATAL_LIBERADA || (typeof MODO_TESTE !== 'undefined' && MODO_TESTE) ? { conduta: "reanimacao_neonatal", condutaNome: "Reanimação neonatal" } : {}), remedios: ["adrenalina_rn_iv", "adrenalina_rn_tot", "sf_expansao_rn"] }
        ]
    },
    { 
        id: "cat-neuro", titulo: "Neuro", dotClass: "dot-neuro", cor: "tarja-neuro", nome: "Neuro", icone: "🧠 Neuro",
        patologias: [
            { nome: "Crise Convulsiva Aguda", conduta: "crise_convulsiva", condutaNome: "Crise convulsiva", remedios: ["neuro_diaz", "neuro_midaz", "neuro_midaz_nasal", "neuro_fenitoina", "neuro_levetiracetam", "fenobarbital", "neuro_midaz_continuo"] },
            { nome: "Anticonvulsivantes de Manutenção", remedios: ["fenobarbital_gts", "valproato_xpe", "carbamazepina_susp", "oxcarbazepina_susp", "lamotrigina_vpa", "lamotrigina_sem_vpa", "topiramato_cp", "clobazam_cp", "clonazepam_gts", "etossuximida_sol", "vigabatrina_cp", "gabapentina"] },
            { nome: "Distonia", remedios: ["triexifenidil", "baclofeno"] },
            { nome: "Desmame de Sedação (Fentanil e Midazolam)", remedios: ["metadona_desmame", "lorazepam_desmame"] },
            { nome: "Sedação para Exames", remedios: ["hidrato_cloral"] }
        ]
    },
    { 
        id: "cat-urinario", titulo: "Urinário", dotClass: "dot-urinario", cor: "tarja-urinario", nome: "Urinário", icone: "🧬 Urina",
        patologias: [
            { nome: "Infecção do Trato Urinário (ITU) e Cistite", conduta: "itu", condutaNome: "ITU", remedios: ["urina_cefa", "nitrofurantoina_itu", "monuril", "cefuroxima_vo_itu", "cefaclor_itu", "urina_clav", "profilaxia_itu", "urina_ceft", "cefuroxima_ev_itu", "amp_itu", "genta_itu_neo"] },
            { nome: "Síndrome Nefrítica / Edema (GNPE)", remedios: ["urina_furo"] }
        ]
    },
    { 
        id: "cat-diarreia", titulo: "TGI", dotClass: "dot-diarreia", cor: "tarja-diarreia", nome: "TGI", icone: "💧 TGI",
        patologias: [
            { nome: "Gastroenterite e Reidratação Oral", conduta: "diarreia", condutaNome: "Diarreia aguda", remedios: ["tgi_sro", "tgi_zinco", "tgi_provance_mini", "tiorfan", "tgi_provance_gg", "tgi_flora", "tgi_culturelle", "tgi_azitro", "cipro_disenteria", "vit_a_diarreia", "florax", "floralyte", "rehidrat"] },
            { nome: "Tratamento Hospitalar: Hidratação (Plano B, Expansão e Manutenção)", remedios: ["tgi_planob", "tgi_planoc", "tgi_manut_planoc", "tgi_manutencao", "vig_4", "vig_5"] },
            { nome: "Dengue: Hidratação por grupo (A a D)", conduta: "dengue", condutaNome: "Dengue", remedios: ["dengue_hidratacao_oral", "dengue_expansao_c", "dengue_choque_d"] },
            { nome: "Disenteria: Antibiótico Hospitalar", remedios: ["cef_disenteria", "cefotax_pac"] },
            { nome: "Correção de Potássio e Sódio", remedios: ["kcl_ev", "kcl_xarope", "nacl3_hiponatremia"] },
            { nome: "Parasitoses Intestinais (Verminoses)", conduta: "parasitoses", condutaNome: "Parasitoses intestinais", remedios: ["tgi_alben", "tgi_meben", "pyverm", "secnidazol", "nitazoxanida", "metro_parasitas", "pele_iver", "smx_tmp"] },
            { nome: "Constipação, Refluxo e Mucosite", remedios: ["lactulose", "oleo_mineral", "domperidona", "omeprazol", "esomeprazol", "sucra_susp", "sucra_flaconete", "sucra_cp", "pantoprazol", "solucao_mucosite", "omeprazol_ev", "leite_magnesia", "muvinlax", "fleet"] },
            { nome: "Diarreia Crônica, Colestase e Clister", remedios: ["loperamida", "ursacol_atresia", "ursacol_fc", "ursacol_npt", "ursacol_prurido", "clister_glicerina", "clister_sf"] }
        ]
    },
    { 
        id: "cat-pele", titulo: "Pele", dotClass: "dot-pele", cor: "tarja-pele", nome: "Pele", icone: "🩺 Pele",
        patologias: [
            { nome: "Sarampo", conduta: "sarampo", condutaNome: "Sarampo", remedios: ["vit_a_sarampo"] },
            { nome: "Varicela (Catapora)", conduta: "varicela", condutaNome: "Varicela", remedios: ["aciclovir_varicela_vo", "aciclovir_varicela_ev"] },
            { nome: "Impetigo", conduta: "pele_bacteriana", condutaNome: "Infecções bacterianas de pele", remedios: ["pele_mupi", "fusidico_impetigo", "cefalexina_impetigo", "eritro_impetigo", "claritro_impetigo", "smx_impetigo", "clinda_vo_impetigo", "doxi_impetigo"] },
            { nome: "Foliculite, Furúnculo e Abscesso", conduta: "pele_bacteriana", condutaNome: "Infecções bacterianas de pele", remedios: ["pele_mupi", "fusidico_impetigo", "smx_impetigo", "clinda_vo_impetigo"] },
            { nome: "Celulite", conduta: "pele_bacteriana", condutaNome: "Infecções bacterianas de pele", remedios: ["cefalexina_celulite", "cefadroxila_celulite", "smx_celulite"] },
            { nome: "Erisipela", conduta: "pele_bacteriana", condutaNome: "Infecções bacterianas de pele", remedios: ["amox_erisipela", "clav_erisipela", "benza", "cefalexina_erisipela", "cef_erisipela", "cefazolina_erisipela", "oxa_erisipela"] },
            { nome: "Celulite Orbitária (Hospitalar)", conduta: "sinusite", condutaNome: "Sinusite (complicações orbitárias)", remedios: ["cef_orbitaria", "vanco_orbitaria", "cefotax_orbitaria", "metro_orbitaria"] },
            { nome: "Parasitoses, Infecções e Lesões Cutâneas", remedios: ["pele_larva", "pele_delta", "pele_perme_shampoo", "pele_perme", "pele_iver", "pele_escabiose_orient", "pele_nista", "pele_acicl", "valaciclovir_herpes", "pele_trokg","pele_trok", "trok_n", "quadriderm", "cetoconazol_cr", "nistatina_zinco", "penvir", "fluconazol"] }
        ]
    },
    { 
        id: "cat-cad", titulo: "CAD (Cetoacidose Diabética)", dotClass: "dot-cad", cor: "tarja-cad", nome: "CAD", icone: "🩸 CAD", conduta: "cetoacidose",
        patologias: [
            { nome: "Expansão, Hidratação e Potássio", remedios: ["cad_expansao", "cad_hidratacao", "kcl_ev"] },
            { nome: "Insulina EV e Transição para SC", remedios: ["insulina_cad", "cad_insulina_sc"] },
            { nome: "Complicações: Edema Cerebral, Acidose Grave e Hipoglicemia", remedios: ["cad_manitol", "cad_nacl3", "cad_bicarbonato", "glicose_pals"] }
        ]
    },
    { 
        id: "cat-especialidades", titulo: "Especialidades", dotClass: "dot-especialidades", cor: "tarja-especialidades", nome: "Especialidades", icone: "👁️‍🗨️ Espec.",
        patologias: [
            { nome: "Oftalmologia (Olhos)", remedios: ["espec_tobra", "espec_tobra_dexa", "cipro_dexa_colirio", "espec_lacribell", "lacrifilm", "tobracort", "compressa_morna"] },
            { nome: "Otorrino: Ouvido", remedios: ["espec_otociriax", "otosporin", "espec_cerumin"] },
            { nome: "Otorrino: Orofaringe (Dor de Garganta)", remedios: ["hexomedine", "bismujet"] },
            { nome: "Genital (Sinéquia, Fimose, Vulvovaginite)", remedios: ["premarin", "postec", "flogo_rosa"] },
            { nome: "Mordeduras: Raiva e Tétano", ...(MORDEDURAS_LIBERADA || (typeof MODO_TESTE !== 'undefined' && MODO_TESTE) ? { conduta: "mordeduras", condutaNome: "Mordeduras: raiva e tétano" } : {}), remedios: ["vacina_raiva", "vacina_raiva_reexposicao", "sar_raiva", "ighar_raiva", "sat_tetano", "ighat_tetano"] },
            { nome: "Toxicologia (Intoxicações)", ...(INTOXICACOES_LIBERADA || (typeof MODO_TESTE !== 'undefined' && MODO_TESTE) ? { conduta: "intoxicacoes", condutaNome: "Intoxicações por medicamentos" } : {}), remedios: ["carvao", "nac_ev", "nac_vo"] },
            { nome: "Doença de Kawasaki", conduta: "kawasaki", condutaNome: "Kawasaki", remedios: ["ivig_kawasaki", "aas_kawasaki_aguda", "aas_kawasaki_baixa"] },
            { nome: "Hematologia (Ferro e Hemoderivados)", remedios: ["sulfato_ferroso", "sulfato_ferroso_prof", "hemacias", "plaquetas", "plasma", "ivig_neo", "albumina_20", "filgrastim"] },
            { nome: "Hipertensão: Emergência (Hospitalar)", remedios: ["nifedipina_urg", "clonidina_vo", "hidralazina_ev", "nitroprussiato", "esmolol"] },
            { nome: "Hipertensão: Tratamento Crônico", remedios: ["anlodipina", "enalapril", "captopril", "losartana", "atenolol", "propranolol", "carvedilol", "hidroclorotiazida", "clortalidona", "espironolactona", "hidralazina_vo", "minoxidil"] },
            { nome: "Anticoagulação (Trombose)", remedios: ["enoxaparina_prof", "enoxaparina_terap", "heparina_continua", "varfarina", "rivaroxabana", "vitamina_k"] },
            { nome: "Vitaminas (B12 e D)", remedios: ["vitamina_d_trat", "vitamina_b12"] },
            { nome: "Lise Tumoral e Hipercalemia", remedios: ["alopurinol_lise", "rasburicase", "sorcal"] }
        ]
    }
];
