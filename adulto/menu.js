// =====================================================
// PARTE ADULTO — menu da Prescrição do adulto (próprio; não mexe em "categorias" da pediatria).
// Formato: { id: "ad-cat-<categoria>", titulo: "Nome", curto: "rótulo curto da lateral", cor: "tarja-... (a mesma da categoria da pediatria)", patologias: [ { nome: "Seção", remedios: ["ad_..."] } ] }
// Ordem de exibição = ordem daqui. Cada card aparece numa seção só (mesma regra da pediatria).
// "ad_x@opção" = o card já abre naquele botão nesta seção (cards unidos: adulto/medicamentos/unificar.js).
// Sintomáticos de casa (dor e febre, cólica, náusea, alergia) ficam só nas categorias deles: nas seções de doença entra
// "ver: [[rótulo, categoria, nº da seção]]", uma linha de atalho que leva até lá. Nas seções hospitalares os EV continuam (pedido do Dr. Jonas, 12/2026).
// =====================================================
const categoriasAdulto = [
    {
        /* 1ª categoria, como na pediatria (pedido do Dr. Jonas, 12/2026). Também abre pela tela inicial → Adulto → "Exame físico e orientações" */
        id: "ad-cat-exame-fisico", titulo: "Exame Físico", curto: "Exame", cor: "tarja-exame", icone: "cat-exame-fisico",
        patologias: [
            { nome: "Avaliação Geral", remedios: ["ad_exame_masculino", "ad_exame_feminino"] }
        ]
    },
    {
        id: "ad-cat-sintomaticos", titulo: "Sintomáticos", curto: "Sintom.", cor: "tarja-sintomaticos",
        patologias: [
            { nome: "Febre e Dor (Vias Orais)", remedios: ["ad_dipirona_vo@500", "ad_paracetamol_vo@500", "ad_ibuprofeno_600_cp", "ad_cetoprofeno_100_cp", "ad_nimesulida_100_cp"] },
            { nome: "Cólicas e Gases", remedios: ["ad_escopolamina_vo@simples", "ad_simeticona_40_cp"] },
            { nome: "Dor Moderada a Intensa (Via Oral)", remedios: ["ad_tramadol_50_cp", "ad_paracetamol_codeina", "ad_codeina_30", "ad_cetorolaco_sl@6h"] },
            { nome: "Anti-inflamatórios (Via Oral)", remedios: ["ad_diclofenaco_50_vo", "ad_nimesulida_bcd_400", "ad_meloxicam_75", "ad_piroxicam_20", "ad_celecoxibe_100"] },
            { nome: "Analgesia e Antitérmico Hospitalar", remedios: ["ad_dipirona_ev", "ad_escopolamina_inj@composto", "ad_cetoprofeno_ev", "ad_tramadol_ev"] }
        ]
    },
    {
        id: "ad-cat-antiemeticos", titulo: "Antieméticos", curto: "Antiem.", cor: "tarja-diarreia", icone: "cat-vomitos",
        patologias: [
            { nome: "Náuseas e Vômitos (Ambulatorial)", remedios: ["ad_ondansetrona_vo@cp-8", "ad_metoclopramida_10_cp", "ad_bromoprida_10_cap", "ad_dramin_vo@b6"] },
            { nome: "Náuseas e Vômitos (Hospitalar)", remedios: ["ad_ondansetrona_ev", "ad_metoclopramida_ev", "ad_bromoprida_ev", "ad_dramin_b6_dl_ev"] }
        ]
    },
    {
        id: "ad-cat-antialergicos", titulo: "Antialérgicos", curto: "Alerg.", cor: "tarja-alergias",
        patologias: [
            { nome: "Prurido e Rinite (Vias Orais)", remedios: ["ad_hidroxizina_25_cp", "ad_dexclorfeniramina_2_cp", "ad_desloratadina_5_cp", "ad_fexofenadina@180", "ad_cetirizina_10", "ad_allegra_d", "ad_celestrat", "ad_loratadina_10_cp", "ad_levocetirizina_5", "ad_bilastina_20_cp", "ad_prednisolona_vo@20x5-20"] },
            { nome: "Rinite: Corticoide Nasal (Spray)", remedios: ["ad_budesonida_nasal@64", "ad_mometasona_nasal", "ad_fluticasona_furoato_nasal", "ad_fluticasona_propionato_nasal"] },
            { nome: "Anafilaxia (Emergência)", remedios: ["ad_adrenalina_im", "ad_sf_anafilaxia"] },
            { nome: "Urticária / Reação Alérgica (Hospitalar)", remedios: ["ad_prometazina_im", "ad_difenidramina_inj", "ad_hidrocortisona_ev", "ad_metilprednisolona_ev", "ad_dexametasona_inj"] }
        ]
    },
    {
        id: "ad-cat-respiratorio", titulo: "Respiratório", curto: "Resp.", cor: "tarja-respiratorio",
        patologias: [
            { nome: "Asma e DPOC: Crise (Hospitalar)", remedios: ["ad_salbutamol@crise", "ad_ipratropio@spray", "ad_prednisona_vo@ps", "ad_prednisolona_vo@ps", "ad_hidrocortisona_ev", "ad_metilprednisolona_ev", "ad_sulfato_magnesio_asma"] },
            { nome: "Asma e DPOC: Alta para Casa", remedios: ["ad_formoterol_budesonida@400", "ad_beclometasona@250", "ad_salbutamol@casa", "ad_prednisolona_vo@40x5"] },
            { nome: "DPOC: Antibiótico na Exacerbação", remedios: ["ad_amoxicilina@500-10d", "ad_amoxclav_875@7d", "ad_levofloxacino_750@7d", "ad_azitromicina@5d"] },
            { nome: "Faringoamigdalite", remedios: ["ad_penicilina_benzatina@faringite", "ad_amoxicilina@500-10d", "ad_amoxclav_875@10d", "ad_prednisolona_vo@40x4", "ad_flurbiprofeno_pastilha"] },
            { nome: "Influenza (Alto Risco)", remedios: ["ad_oseltamivir_75"] },
            { nome: "Pneumonia Adquirida na Comunidade", remedios: ["ad_amoxicilina@500-10d", "ad_amoxclav_875@10d", "ad_levofloxacino_750@7d", "ad_moxifloxacino_400", "ad_cefuroxima@c500-7", "ad_azitromicina@7d", "ad_claritromicina_500", "ad_acetilcisteina"] },
            { nome: "Resfriado e Rinossinusite", remedios: ["ad_lavagem_nasal_sf", "ad_budesonida_nasal@50", "ad_oximetazolina_nasal", "ad_maresis", "ad_amoxicilina@875", "ad_amoxclav_875@10d", "ad_levofloxacino_750@10d"] },
            { nome: "Tosse", remedios: ["ad_cloperastina_xarope", "ad_levodropropizina", "ad_ambroxol_xarope", "ad_pastilha_difenidramina"] }
        ]
    },
    {
        id: "ad-cat-dermatologico", titulo: "Dermatológicas", curto: "Pele", cor: "tarja-pele", icone: "cat-pele",
        patologias: [
            { nome: "Celulite e Erisipela (Alta)", remedios: ["ad_cefalexina_500", "ad_smx_tmp_800", "ad_clindamicina_300", "ad_naproxeno@1x"] },
            { nome: "Celulite e Erisipela: Antibiótico EV (Hospitalar)", remedios: ["ad_oxacilina_ev", "ad_cefazolina_ev", "ad_ceftriaxona@1gev", "ad_permanganato_banho"] },
            { nome: "Furúnculo e Impetigo", remedios: ["ad_cefalexina_500", "ad_mupirocina_2"] },
            { nome: "Unha Encravada", remedios: ["ad_nebacetin", "ad_naproxeno@1x", "ad_cefalexina_500"] },
            { nome: "Herpes Simples e Zóster", remedios: ["ad_aciclovir@400", "ad_valaciclovir@simples", "ad_naproxeno@1x"], ver: [["Dor e febre", "ad-cat-sintomaticos", 0]] },
            { nome: "Sarna, Piolho, Bicho Geográfico e Bicho de Pé", remedios: ["ad_ivermectina_6", "ad_permetrina@5"], ver: [["Coceira e alergia", "ad-cat-antialergicos", 0]] },
            { nome: "Dermatite Atópica", remedios: ["ad_tacrolimo_01", "ad_hidrocortisona_creme", "ad_prednisolona_vo@40x5"], ver: [["Coceira e alergia", "ad-cat-antialergicos", 0]] },
            { nome: "Afta", remedios: ["ad_triancinolona_orabase", "ad_prednisolona_vo@20x5-20"] },
            { nome: "Queimadura Solar (Insolação)", remedios: ["ad_calamina_locao"] },
            { nome: "Intertrigo e Candidíase de Pele", remedios: ["ad_trok_n", "ad_itraconazol_100"] },
            { nome: "Micose do Pé (Tinea Pedis)", remedios: ["ad_cetoconazol_creme", "ad_terbinafina_creme"] },
            { nome: "Tinha do Corpo e do Couro Cabeludo", remedios: ["ad_terbinafina_250", "ad_terbinafina_creme", "ad_griseofulvina_500"], ver: [["Coceira e alergia", "ad-cat-antialergicos", 0]] },
            { nome: "Eczema de Contato", remedios: ["ad_betametasona_creme", "ad_prednisolona_vo@40x5"], ver: [["Coceira e alergia", "ad-cat-antialergicos", 0]] },
            { nome: "Úlcera de Perna (Venosa)", remedios: ["ad_colagenase_pomada", "ad_cefalexina_500", "ad_daflon_500"] },
            { nome: "Queimadura e Cicatriz", remedios: ["ad_sulfadiazina_prata", "ad_contractubex"], ver: [["Dor e febre", "ad-cat-sintomaticos", 0]] }
        ]
    },
    {
        id: "ad-cat-urologico", titulo: "Urológicas", curto: "Uro", cor: "tarja-urinario", icone: "cat-urinario",
        patologias: [
            { nome: "Cistite", remedios: ["ad_fosfomicina_3g", "ad_nitrofurantoina_100", "ad_cefuroxima@cistite", "ad_norfloxacino_400", "ad_fenazopiridina_200"], ver: [["Cólica e gases", "ad-cat-sintomaticos", 1]] },
            { nome: "Pielonefrite (Alta)", remedios: ["ad_amoxclav_875@10d", "ad_ciprofloxacino_500"], ver: [["Cólica e gases", "ad-cat-sintomaticos", 1]] },
            { nome: "Pielonefrite (Hospitalar)", remedios: ["ad_ceftriaxona@1gev", "ad_ciprofloxacino_ev@itu"] },
            { nome: "Cólica Renal (Hospitalar)", remedios: ["ad_tenoxicam_ev", "ad_cetoprofeno_ev", "ad_dipirona_ev", "ad_escopolamina_inj@composto", "ad_tramadol_ev", "ad_morfina_ev", "ad_metoclopramida_ev", "ad_ondansetrona_ev"] },
            { nome: "Cálculo Ureteral (Alta)", remedios: ["ad_tansulosina_04", "ad_naproxeno@1x", "ad_amoxclav_875@10d"], ver: [["Dor e febre", "ad-cat-sintomaticos", 0], ["Cólica e gases", "ad-cat-sintomaticos", 1]] },
            { nome: "Uretrite no Homem", remedios: ["ad_ceftriaxona@500im", "ad_azitromicina@1g", "ad_doxiciclina_100"] }
        ]
    },
    {
        id: "ad-cat-musculo", titulo: "Musculoesqueléticas", curto: "Ortop.", cor: "tarja-rsi", icone: "cat-sintomaticos",
        patologias: [
            { nome: "Lombalgia e Dor Muscular (Hospitalar)", remedios: ["ad_diclofenaco_im", "ad_cetoprofeno_ev", "ad_dipirona_ev", "ad_tiocolchicosideo_im", "ad_dexametasona_inj", "ad_tramadol_ev"] },
            { nome: "Lombalgia e Dor Muscular (Alta)", remedios: ["ad_naproxeno@12h-4", "ad_ciclobenzaprina_cafeina"], ver: [["Dor e febre", "ad-cat-sintomaticos", 0]] },
            { nome: "Gota (Crise)", remedios: ["ad_colchicina_05", "ad_naproxeno@12h-5", "ad_prednisolona_vo@40x5", "ad_dexametasona_inj"] },
            { nome: "Costocondrite", remedios: ["ad_naproxeno@12h-4"], ver: [["Dor e febre", "ad-cat-sintomaticos", 0]] },
            { nome: "Relaxantes Musculares (Via Oral)", remedios: ["ad_ciclobenzaprina@10", "ad_dorflex", "ad_dorilax", "ad_torsilax", "ad_alginac"], ver: [["Anti-inflamatórios", "ad-cat-sintomaticos", 3]] }
        ]
    },
    {
        id: "ad-cat-gastro", titulo: "Gastrointestinais", curto: "Gastro", cor: "tarja-diarreia", icone: "cat-diarreia",
        patologias: [
            { nome: "Constipação", remedios: ["ad_psyllium", "ad_lactulose", "ad_macrogol"] },
            { nome: "Hemorroida", remedios: ["ad_proctyl", "ad_psyllium"], ver: [["Dor e febre", "ad-cat-sintomaticos", 0]] },
            { nome: "Diarreia Aguda", remedios: ["ad_sro", "ad_racecadotrila_100", "ad_floratil_200", "ad_loperamida_2"], ver: [["Náusea e vômito", "ad-cat-antiemeticos", 0]] },
            { nome: "Diarreia Infecciosa (Disenteria)", remedios: ["ad_ciprofloxacino_500", "ad_azitromicina@5d", "ad_nitazoxanida_500", "ad_sro"] },
            { nome: "Cirrose e Ascite", remedios: ["ad_espironolactona_50", "ad_furosemida_ev@20", "ad_lactulose", "ad_albumina_20@5"] },
            { nome: "Verminoses e Protozoários", remedios: ["ad_albendazol_400@1", "ad_secnidazol_1g@unica", "ad_nitazoxanida_500", "ad_ivermectina_6"] },
            { nome: "Diverticulite (Alta)", remedios: ["ad_amoxclav_875@10d", "ad_ciprofloxacino_500@10", "ad_smx_tmp_800@10", "ad_metronidazol@400"], ver: [["Cólica e gases", "ad-cat-sintomaticos", 1]] },
            { nome: "Refluxo e Dispepsia", remedios: ["ad_omeprazol_20@40x8s", "ad_pantoprazol_40", "ad_domperidona_10", "ad_mylanta_plus"], ver: [["Cólica e gases", "ad-cat-sintomaticos", 1]] },
            { nome: "Cólica Abdominal", remedios: ["ad_buscoduo"], ver: [["Cólica e gases", "ad-cat-sintomaticos", 1]] },
            { nome: "Hemorragia Digestiva Alta (Hospitalar)", remedios: ["ad_omeprazol_ev@hda", "ad_ondansetrona_ev"] }
        ]
    },
    {
        id: "ad-cat-neuro", titulo: "Neurológicas e Psiquiátricas", curto: "Neuro", cor: "tarja-neuro", icone: "cat-neuro",
        patologias: [
            { nome: "Agitação Psicomotora (Hospitalar)", remedios: ["ad_haloperidol_im", "ad_midazolam_5", "ad_diazepam_ev", "ad_prometazina_im", "ad_clorpromazina_im", "ad_olanzapina_im@10"] },
            { nome: "Crise Convulsiva e Estado de Mal (Hospitalar)", remedios: ["ad_diazepam_ev", "ad_midazolam_5", "ad_fenitoina_ev@ataque", "ad_fenobarbital_ev@mal", "ad_glicose_50"] },
            { nome: "Hemorragia Subaracnóidea (Hospitalar)", remedios: ["ad_nimodipino_30", "ad_fenitoina_ev@ataque", "ad_nitroprussiato", "ad_protamina"] },
            { nome: "Cefaleia e Enxaqueca (Hospitalar)", remedios: ["ad_dipirona_ev", "ad_cetoprofeno_ev", "ad_dexametasona_inj", "ad_metoclopramida_ev", "ad_ondansetrona_ev"] },
            { nome: "Cefaleia e Enxaqueca (Alta)", remedios: ["ad_sumatriptano_50", "ad_cefalium", "ad_naproxeno@12h-4"], ver: [["Dor e febre", "ad-cat-sintomaticos", 0]] },
            { nome: "Crise de Ansiedade", remedios: ["ad_diazepam_vo", "ad_clonazepam_vo", "ad_alprazolam_05", "ad_passiflora"] },
            { nome: "Paralisia de Bell", remedios: ["ad_prednisona_vo@bell", "ad_valaciclovir@zoster", "ad_hialuronato_colirio", "ad_retinol_pomada_oftalmica"] },
            { nome: "Vertigem", remedios: ["ad_flunarizina_10", "ad_cinarizina_25", "ad_dramin_vo@b6"] },
            { nome: "Depressão e Ansiedade (Início até a Consulta)", remedios: ["ad_fluoxetina_20", "ad_citalopram_20", "ad_amitriptilina_25"] },
            { nome: "Abstinência Alcoólica (Alta)", remedios: ["ad_carbamazepina_200", "ad_diazepam_vo"] }
        ]
    },
    {
        id: "ad-cat-gineco", titulo: "Ginecológicas e IST", curto: "Gineco", cor: "tarja-cad", icone: "cat-especialidades",
        patologias: [
            { nome: "Candidíase Vaginal", remedios: ["ad_fluconazol_150", "ad_miconazol_vaginal"] },
            { nome: "Vaginose Bacteriana", remedios: ["ad_metronidazol@250-7"] },
            { nome: "Tricomoníase", remedios: ["ad_metronidazol@2g"] },
            { nome: "Doença Inflamatória Pélvica (Alta)", remedios: ["ad_ceftriaxona@500im", "ad_doxiciclina_100", "ad_metronidazol@250-14"] },
            { nome: "Herpes Genital", remedios: ["ad_aciclovir@200-10d", "ad_valaciclovir@simples"] },
            { nome: "Sífilis", remedios: ["ad_penicilina_benzatina@sifilis", "ad_doxiciclina_100"] },
            { nome: "Contracepção de Emergência", remedios: ["ad_levonorgestrel"] },
            { nome: "Sangramento Uterino Anormal", remedios: ["ad_tranexamico_vo@sua", "ad_meloxicam_75", "ad_piroxicam_20"] }
        ]
    },
    {
        id: "ad-cat-oftalmo-orl", titulo: "Olhos e Ouvido", curto: "Olho/Ouv.", cor: "tarja-especialidades", icone: "cat-especialidades",
        patologias: [
            { nome: "Conjuntivite", remedios: ["ad_moxifloxacino_colirio", "ad_tobramicina_colirio", "ad_tobradex_colirio", "ad_carmelose_colirio"], ver: [["Coceira e alergia", "ad-cat-antialergicos", 0]] },
            { nome: "Terçol e Calázio", remedios: ["ad_maxiflox_d_pomada"] },
            { nome: "Cerume Impactado", remedios: ["ad_cerumin"] },
            { nome: "Otite Externa", remedios: ["ad_otociriax", "ad_otosporin", "ad_cetoprofeno_150_lp"] },
            { nome: "Otite Média", remedios: ["ad_amoxicilina@500-10d", "ad_amoxclav_875@7d", "ad_cefuroxima@c500-10", "ad_azitromicina@5d", "ad_cetoprofeno_150_lp", "ad_lavagem_nasal_sf"] },
            { nome: "Abscesso Dentário", remedios: ["ad_amoxclav_875@7d", "ad_naproxeno@12h-4"], ver: [["Dor e febre", "ad-cat-sintomaticos", 0]] }
        ]
    },
    {
        id: "ad-cat-cardio", titulo: "Cardiovasculares", curto: "Cardio", cor: "tarja-sintomaticos", icone: "cat-pals",
        patologias: [
            { nome: "Urgência Hipertensiva", remedios: ["ad_captopril_25", "ad_anlodipino_5", "ad_furosemida_40_vo"] },
            { nome: "Emergência Hipertensiva (Hospitalar)", remedios: ["ad_nitroprussiato", "ad_nitroglicerina_ev@has", "ad_metoprolol_ev"] },
            { nome: "Síndrome Coronariana Aguda (Hospitalar)", remedios: ["ad_aas_100@ataque", "ad_clopidogrel_75@300", "ad_isordil_sl@crise", "ad_nitroglicerina_ev@angina", "ad_morfina_ev", "ad_enoxaparina@pleno", "ad_heparina_ev@sca", "ad_atorvastatina_80", "ad_metoprolol_vo", "ad_ondansetrona_ev"] },
            { nome: "Edema Agudo de Pulmão (Hospitalar)", remedios: ["ad_furosemida_ev@1", "ad_nitroglicerina_ev@icc", "ad_nitroprussiato", "ad_isordil_sl@icca", "ad_morfina_ev"] },
            { nome: "Taquiarritmias (Hospitalar)", remedios: ["ad_adenosina", "ad_amiodarona_ev@vent", "ad_metoprolol_ev", "ad_diltiazem_ev@1", "ad_verapamil_ev"] },
            { nome: "Anticoagulação (Hospitalar)", remedios: ["ad_enoxaparina@pleno", "ad_heparina_ev@anticoag", "ad_protamina", "ad_tranexamico_ev@local"] },
            { nome: "Trombólise (Hospitalar)", remedios: ["ad_tenecteplase", "ad_alteplase@iam", "ad_aas_100@ataque", "ad_clopidogrel_75@300", "ad_heparina_ev@iamcsst", "ad_tranexamico_ev@trombolitico"] },
            { nome: "AVC Isquêmico (Hospitalar)", remedios: ["ad_alteplase@avc", "ad_aas_100@ataque", "ad_atorvastatina_80"] },
            { nome: "Tromboembolismo Pulmonar (Hospitalar)", remedios: ["ad_enoxaparina@pleno", "ad_heparina_ev@tep", "ad_alteplase@tep"] }
        ]
    },
    {
        id: "ad-cat-emergencia", titulo: "Emergência (IOT e Choque)", curto: "Emerg.", cor: "tarja-rsi", icone: "cat-rsi",
        patologias: [
            { nome: "Intubação em Sequência Rápida (Hospitalar)", remedios: ["ad_fentanil_ev@iot", "ad_etomidato", "ad_cetamina@racemica", "ad_propofol", "ad_midazolam_5@iot", "ad_succinilcolina", "ad_rocuronio"] },
            { nome: "Parada Cardiorrespiratória (Hospitalar)", remedios: ["ad_adrenalina_pcr", "ad_amiodarona_ev@pcr", "ad_lidocaina_pcr"] },
            { nome: "Sedoanalgesia Contínua em Ventilação Mecânica (Hospitalar)", remedios: ["ad_fentanil_ev@bic", "ad_morfina_ev@bic", "ad_propofol@bic", "ad_dexmedetomidina", "ad_midazolam_5@bic", "ad_cetamina@bic"] },
            { nome: "Sedação para Procedimentos (Hospitalar)", remedios: ["ad_fentanil_ev@sed", "ad_propofol@sed", "ad_cetamina@sed", "ad_cetofol", "ad_etomidato@sed", "ad_midazolam_5@sed", "ad_naloxona", "ad_flumazenil"] },
            { nome: "Bradicardia Instável (Hospitalar)", remedios: ["ad_atropina", "ad_dopamina@bradi", "ad_adrenalina_bic@bradi", "ad_fentanil_ev@analg"] },
            { nome: "Choque Séptico (Hospitalar)", remedios: ["ad_noradrenalina", "ad_vasopressina", "ad_dobutamina", "ad_dopamina@choque"] },
            { nome: "Choque Anafilático Refratário (Hospitalar)", remedios: ["ad_adrenalina_im", "ad_adrenalina_bic@choque", "ad_noradrenalina", "ad_hidrocortisona_ev", "ad_difenidramina_inj", "ad_prometazina_im"] }
        ]
    },
    {
        id: "ad-cat-metabolico", titulo: "Metabólicas e Eletrólitos", curto: "Metab.", cor: "tarja-urinario", icone: "cat-urinario",
        patologias: [
            { nome: "Hiperglicemia (Diabetes Descompensado)", remedios: ["ad_insulina_regular@escala", "ad_glicose_50"] },
            { nome: "Hipoglicemia", remedios: ["ad_glicose_50", "ad_glucagon"] },
            { nome: "Hipocalemia", remedios: ["ad_kcl_ev@perif", "ad_slow_k", "ad_magnesio_reposicao@leve"] },
            { nome: "Hipercalemia (Hospitalar)", remedios: ["ad_gluconato_calcio@hiperk", "ad_insulina_regular@hiperk", "ad_salbutamol@neb", "ad_bicarbonato_ev", "ad_furosemida_ev@1"] },
            { nome: "Hipocalcemia e Hipomagnesemia (Hospitalar)", remedios: ["ad_gluconato_calcio@hipoca", "ad_magnesio_reposicao@grave"] }
        ]
    },
    {
        id: "ad-cat-infeccao", titulo: "Infecções Graves (Antibióticos EV)", curto: "ATB EV", cor: "tarja-antibioticos", icone: "cat-antibioticos",
        patologias: [
            { nome: "Pneumonia Comunitária Grave (Internação)", remedios: ["ad_ceftriaxona@1gev", "ad_claritromicina_ev", "ad_clindamicina_ev"] },
            { nome: "Pneumonia Hospitalar ou Risco de Pseudomonas", remedios: ["ad_cefepima_ev", "ad_ceftazidima_ev", "ad_piperacilina_tazobactam", "ad_meropenem_ev", "ad_ciprofloxacino_ev@grave", "ad_vancomicina_ev"] },
            { nome: "Sepse: Antibiótico por Foco (Hospitalar)", remedios: ["ad_ceftriaxona@1gev", "ad_claritromicina_ev", "ad_piperacilina_tazobactam", "ad_cefepima_ev", "ad_metronidazol_ev", "ad_oxacilina_ev", "ad_clindamicina_ev", "ad_vancomicina_ev"] },
            { nome: "Pele e Partes Moles Graves (Hospitalar)", remedios: ["ad_oxacilina_ev", "ad_clindamicina_ev", "ad_cefazolina_ev", "ad_vancomicina_ev"] }
        ]
    },
    {
        id: "ad-cat-miscelanea", titulo: "Miscelânea", curto: "Outros", cor: "tarja-exame", icone: "cat-equipe",
        patologias: [
            { nome: "Dengue (Sem Sinal de Alarme)", remedios: ["ad_sro", "ad_dipirona_vo@1g", "ad_paracetamol_vo@750"], ver: [["Coceira e alergia", "ad-cat-antialergicos", 0]] },
            { nome: "Mordedura de Animal", remedios: ["ad_amoxclav_875@10d"] },
            { nome: "Monkeypox (Sintomáticos)", remedios: [], ver: [["Dor e febre", "ad-cat-sintomaticos", 0], ["Coceira e alergia", "ad-cat-antialergicos", 0]] },
            { nome: "Hemotransfusão (Hospitalar)", remedios: ["ad_hemacias", "ad_plasma", "ad_crioprecipitado", "ad_plaquetas"] }
        ]
    }
];
