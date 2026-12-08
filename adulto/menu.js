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
    }
];
