// =====================================================
// PARTE ADULTO — menu da Prescrição do adulto (próprio; não mexe em "categorias" da pediatria).
// Formato: { id: "ad-cat-<categoria>", titulo: "Nome", curto: "rótulo curto da lateral", cor: "tarja-... (a mesma da categoria da pediatria)", patologias: [ { nome: "Seção", remedios: ["ad_..."] } ] }
// Ordem de exibição = ordem daqui. Cada card aparece numa seção só (mesma regra da pediatria).
// =====================================================
const categoriasAdulto = [
    {
        id: "ad-cat-sintomaticos", titulo: "Sintomáticos", curto: "Sintom.", cor: "tarja-sintomaticos",
        patologias: [
            { nome: "Febre e Dor (Vias Orais)", remedios: ["ad_dipirona_500_cp", "ad_dipirona_1g_cp", "ad_dipirona_gts", "ad_paracetamol_500_cp", "ad_paracetamol_750_cp", "ad_paracetamol_gts", "ad_ibuprofeno_600_cp", "ad_cetoprofeno_100_cp", "ad_nimesulida_100_cp"] },
            { nome: "Cólicas e Gases", remedios: ["ad_escopolamina_10_cp", "ad_escopolamina_dipirona_cp", "ad_simeticona_40_cp"] },
            { nome: "Dor Moderada a Intensa (Via Oral)", remedios: ["ad_tramadol_50_cp"] },
            { nome: "Analgesia e Antitérmico Hospitalar", remedios: ["ad_dipirona_ev", "ad_escopolamina_dipirona_ev", "ad_escopolamina_ev", "ad_cetoprofeno_ev", "ad_tramadol_ev"] }
        ]
    },
    {
        id: "ad-cat-antiemeticos", titulo: "Antieméticos", curto: "Antiem.", cor: "tarja-diarreia", icone: "cat-vomitos",
        patologias: [
            { nome: "Náuseas e Vômitos (Ambulatorial)", remedios: ["ad_ondansetrona_8_cp", "ad_ondansetrona_8_odt", "ad_metoclopramida_10_cp", "ad_bromoprida_10_cap", "ad_dramin_b6_cp", "ad_dramin_50_cap"] },
            { nome: "Náuseas e Vômitos (Hospitalar)", remedios: ["ad_ondansetrona_ev", "ad_metoclopramida_ev", "ad_bromoprida_ev", "ad_dramin_b6_dl_ev"] }
        ]
    },
    {
        id: "ad-cat-antialergicos", titulo: "Antialérgicos", curto: "Alerg.", cor: "tarja-alergias",
        patologias: [
            { nome: "Prurido e Rinite (Vias Orais)", remedios: ["ad_hidroxizina_25_cp", "ad_dexclorfeniramina_2_cp", "ad_desloratadina_5_cp", "ad_fexofenadina_180_cp", "ad_loratadina_10_cp", "ad_bilastina_20_cp", "ad_prednisolona_20_cp"] },
            { nome: "Rinite: Corticoide Nasal (Spray)", remedios: ["ad_budesonida_nasal_64", "ad_mometasona_nasal", "ad_fluticasona_furoato_nasal", "ad_fluticasona_propionato_nasal"] },
            { nome: "Anafilaxia (Emergência)", remedios: ["ad_adrenalina_im", "ad_sf_anafilaxia"] },
            { nome: "Urticária / Reação Alérgica (Hospitalar)", remedios: ["ad_prometazina_im", "ad_difenidramina_inj", "ad_hidrocortisona_ev", "ad_metilprednisolona_ev", "ad_dexametasona_inj"] }
        ]
    },
    {
        id: "ad-cat-respiratorio", titulo: "Respiratório", curto: "Resp.", cor: "tarja-respiratorio",
        patologias: [
            { nome: "Asma e DPOC: Crise (Hospitalar)", remedios: ["ad_salbutamol_spray_crise", "ad_salbutamol_neb", "ad_ipratropio_spray_crise", "ad_ipratropio_neb", "ad_prednisona_40_ps", "ad_prednisolona_40_ps", "ad_hidrocortisona_ev", "ad_metilprednisolona_ev", "ad_sulfato_magnesio_asma"] },
            { nome: "Asma e DPOC: Alta para Casa", remedios: ["ad_formoterol_budesonida_12_400", "ad_beclometasona_250", "ad_salbutamol_spray_casa", "ad_prednisolona_40_5d"] },
            { nome: "DPOC: Antibiótico na Exacerbação", remedios: ["ad_amoxclav_875_dpoc", "ad_levofloxacino_750_7d", "ad_azitromicina_500_5d"] },
            { nome: "Faringoamigdalite", remedios: ["ad_penicilina_benzatina_faringo", "ad_amoxclav_875_10d", "ad_prednisolona_40_4d", "ad_flurbiprofeno_pastilha"] },
            { nome: "Influenza (Alto Risco)", remedios: ["ad_oseltamivir_75"] },
            { nome: "Pneumonia Adquirida na Comunidade", remedios: ["ad_amoxclav_875_10d", "ad_levofloxacino_750_7d", "ad_cefuroxima_500", "ad_azitromicina_500_7d", "ad_claritromicina_500", "ad_acetilcisteina"] },
            { nome: "Resfriado e Rinossinusite", remedios: ["ad_lavagem_nasal_sf", "ad_budesonida_nasal_50", "ad_oximetazolina_nasal", "ad_amoxicilina_875", "ad_amoxclav_875_10d", "ad_levofloxacino_750_10d"] },
            { nome: "Tosse", remedios: ["ad_cloperastina_xarope", "ad_pastilha_difenidramina"] }
        ]
    },
    {
        id: "ad-cat-dermatologico", titulo: "Dermatológicas", curto: "Pele", cor: "tarja-pele", icone: "cat-pele",
        patologias: [
            { nome: "Celulite e Erisipela (Alta)", remedios: ["ad_cefalexina_500", "ad_smx_tmp_800", "ad_naproxeno_500"] },
            { nome: "Celulite e Erisipela: Antibiótico EV (Hospitalar)", remedios: ["ad_oxacilina_ev", "ad_cefazolina_ev", "ad_ceftriaxona_ev", "ad_permanganato_banho"] },
            { nome: "Furúnculo e Impetigo", remedios: ["ad_cefalexina_500", "ad_mupirocina_2"] },
            { nome: "Unha Encravada", remedios: ["ad_nebacetin", "ad_naproxeno_500", "ad_cefalexina_500"] },
            { nome: "Herpes Simples e Zóster", remedios: ["ad_aciclovir_400", "ad_valaciclovir_simples", "ad_valaciclovir_zoster", "ad_naproxeno_500", "ad_tramadol_50_cp"] },
            { nome: "Sarna, Piolho, Bicho Geográfico e Bicho de Pé", remedios: ["ad_ivermectina_6", "ad_permetrina_5", "ad_permetrina_1", "ad_hidroxizina_25_cp"] },
            { nome: "Dermatite Atópica", remedios: ["ad_tacrolimo_01", "ad_hidrocortisona_creme", "ad_levocetirizina_5", "ad_loratadina_10_cp", "ad_fexofenadina_180_cp", "ad_prednisolona_40_5d"] },
            { nome: "Afta", remedios: ["ad_triancinolona_orabase", "ad_prednisolona_20_cp"] },
            { nome: "Queimadura Solar (Insolação)", remedios: ["ad_calamina_locao"] },
            { nome: "Micose do Pé (Tinea Pedis)", remedios: ["ad_cetoconazol_creme"] }
        ]
    },
    {
        id: "ad-cat-urologico", titulo: "Urológicas", curto: "Uro", cor: "tarja-urinario", icone: "cat-urinario",
        patologias: [
            { nome: "Cistite", remedios: ["ad_fosfomicina_3g", "ad_nitrofurantoina_100", "ad_cefuroxima_250_itu", "ad_fenazopiridina_200", "ad_escopolamina_dipirona_cp"] },
            { nome: "Pielonefrite (Alta)", remedios: ["ad_amoxclav_875_10d", "ad_ciprofloxacino_500", "ad_escopolamina_dipirona_cp"] },
            { nome: "Cólica Renal (Hospitalar)", remedios: ["ad_tenoxicam_ev", "ad_cetoprofeno_ev", "ad_dipirona_ev", "ad_escopolamina_dipirona_ev", "ad_tramadol_ev", "ad_morfina_ev", "ad_metoclopramida_ev", "ad_ondansetrona_ev"] },
            { nome: "Cálculo Ureteral (Alta)", remedios: ["ad_tansulosina_04", "ad_naproxeno_500", "ad_tramadol_50_cp", "ad_escopolamina_dipirona_cp", "ad_amoxclav_875_10d"] },
            { nome: "Uretrite no Homem", remedios: ["ad_ceftriaxona_500_im", "ad_azitromicina_1g", "ad_doxiciclina_100"] }
        ]
    },
    {
        id: "ad-cat-musculo", titulo: "Musculoesqueléticas", curto: "Ortop.", cor: "tarja-rsi", icone: "cat-sintomaticos",
        patologias: [
            { nome: "Lombalgia e Dor Muscular (Hospitalar)", remedios: ["ad_diclofenaco_im", "ad_cetoprofeno_ev", "ad_dipirona_ev", "ad_tiocolchicosideo_im", "ad_dexametasona_inj", "ad_tramadol_ev"] },
            { nome: "Lombalgia e Dor Muscular (Alta)", remedios: ["ad_naproxeno_500_12h", "ad_ciclobenzaprina_cafeina", "ad_dipirona_1g_cp", "ad_tramadol_50_cp"] },
            { nome: "Gota (Crise)", remedios: ["ad_colchicina_05", "ad_naproxeno_500_12h", "ad_prednisolona_40_5d", "ad_dexametasona_inj"] },
            { nome: "Costocondrite", remedios: ["ad_naproxeno_500_12h", "ad_dipirona_1g_cp"] }
        ]
    },
    {
        id: "ad-cat-gastro", titulo: "Gastrointestinais", curto: "Gastro", cor: "tarja-diarreia", icone: "cat-diarreia",
        patologias: [
            { nome: "Constipação", remedios: ["ad_psyllium", "ad_lactulose", "ad_macrogol"] },
            { nome: "Hemorroida", remedios: ["ad_proctyl", "ad_psyllium", "ad_dipirona_1g_cp"] },
            { nome: "Diarreia Aguda", remedios: ["ad_sro", "ad_racecadotrila_100", "ad_floratil_200", "ad_ondansetrona_ev", "ad_dramin_b6_cp"] },
            { nome: "Diarreia Infecciosa (Disenteria)", remedios: ["ad_ciprofloxacino_500", "ad_azitromicina_500_5d", "ad_nitazoxanida_500", "ad_sro"] },
            { nome: "Diverticulite (Alta)", remedios: ["ad_amoxclav_875_10d", "ad_ciprofloxacino_500", "ad_smx_tmp_800", "ad_metronidazol_400_8h", "ad_escopolamina_dipirona_cp"] },
            { nome: "Refluxo e Dispepsia", remedios: ["ad_pantoprazol_40", "ad_domperidona_10", "ad_mylanta_plus", "ad_simeticona_40_cp"] },
            { nome: "Cólica Abdominal", remedios: ["ad_buscoduo", "ad_escopolamina_dipirona_cp", "ad_escopolamina_dipirona_ev", "ad_simeticona_40_cp"] }
        ]
    },
    {
        id: "ad-cat-neuro", titulo: "Neurológicas e Psiquiátricas", curto: "Neuro", cor: "tarja-neuro", icone: "cat-neuro",
        patologias: [
            { nome: "Agitação Psicomotora (Hospitalar)", remedios: ["ad_haloperidol_im", "ad_midazolam_5", "ad_diazepam_ev", "ad_prometazina_im"] },
            { nome: "Cefaleia e Enxaqueca (Hospitalar)", remedios: ["ad_dipirona_ev", "ad_cetoprofeno_ev", "ad_dexametasona_inj", "ad_metoclopramida_ev", "ad_ondansetrona_ev"] },
            { nome: "Cefaleia e Enxaqueca (Alta)", remedios: ["ad_sumatriptano_50", "ad_naproxeno_500_12h", "ad_dipirona_1g_cp"] },
            { nome: "Crise de Ansiedade", remedios: ["ad_diazepam_vo", "ad_clonazepam_vo", "ad_alprazolam_05", "ad_passiflora"] },
            { nome: "Paralisia de Bell", remedios: ["ad_prednisona_bell", "ad_valaciclovir_zoster", "ad_hialuronato_colirio", "ad_retinol_pomada_oftalmica"] },
            { nome: "Vertigem", remedios: ["ad_flunarizina_10", "ad_dramin_b6_cp"] }
        ]
    },
    {
        id: "ad-cat-gineco", titulo: "Ginecológicas e IST", curto: "Gineco", cor: "tarja-cad", icone: "cat-especialidades",
        patologias: [
            { nome: "Candidíase Vaginal", remedios: ["ad_fluconazol_150", "ad_miconazol_vaginal"] },
            { nome: "Vaginose Bacteriana", remedios: ["ad_metronidazol_250_12h", "ad_metronidazol_gel"] },
            { nome: "Tricomoníase", remedios: ["ad_metronidazol_2g", "ad_metronidazol_250_12h"] },
            { nome: "Doença Inflamatória Pélvica (Alta)", remedios: ["ad_ceftriaxona_500_im", "ad_doxiciclina_100", "ad_metronidazol_250_12h"] },
            { nome: "Herpes Genital", remedios: ["ad_aciclovir_400", "ad_valaciclovir_simples"] },
            { nome: "Sífilis", remedios: ["ad_penicilina_benzatina_sifilis", "ad_doxiciclina_100"] },
            { nome: "Contracepção de Emergência", remedios: ["ad_levonorgestrel"] }
        ]
    },
    {
        id: "ad-cat-oftalmo-orl", titulo: "Olhos e Ouvido", curto: "Olho/Ouv.", cor: "tarja-especialidades", icone: "cat-especialidades",
        patologias: [
            { nome: "Conjuntivite", remedios: ["ad_moxifloxacino_colirio", "ad_carmelose_colirio", "ad_loratadina_10_cp"] },
            { nome: "Terçol e Calázio", remedios: ["ad_maxiflox_d_pomada"] },
            { nome: "Cerume Impactado", remedios: ["ad_cerumin"] },
            { nome: "Otite Externa", remedios: ["ad_otociriax", "ad_cetoprofeno_150_lp"] },
            { nome: "Otite Média", remedios: ["ad_amoxclav_875_dpoc", "ad_cefuroxima_500", "ad_azitromicina_500_5d", "ad_cetoprofeno_150_lp", "ad_lavagem_nasal_sf"] },
            { nome: "Abscesso Dentário", remedios: ["ad_amoxclav_875_dpoc", "ad_naproxeno_500_12h", "ad_dipirona_1g_cp"] }
        ]
    },
    {
        id: "ad-cat-miscelanea", titulo: "Miscelânea", curto: "Outros", cor: "tarja-exame", icone: "cat-equipe",
        patologias: [
            { nome: "Dengue (Sem Sinal de Alarme)", remedios: ["ad_sro", "ad_dipirona_1g_cp", "ad_paracetamol_750_cp", "ad_loratadina_10_cp", "ad_dexclorfeniramina_2_cp"] },
            { nome: "Mordedura de Animal", remedios: ["ad_amoxclav_875_10d"] },
            { nome: "Monkeypox (Sintomáticos)", remedios: ["ad_dipirona_1g_cp", "ad_loratadina_10_cp", "ad_hidroxizina_25_cp"] },
            { nome: "Hemotransfusão (Hospitalar)", remedios: ["ad_hemacias", "ad_plasma", "ad_crioprecipitado", "ad_plaquetas"] }
        ]
    }
];
