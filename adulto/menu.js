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
    }
];
