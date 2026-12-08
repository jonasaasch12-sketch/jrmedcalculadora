// =====================================================
// PARTE ADULTO — registro dos remédios do adulto (estrutura criada em 12/2026, pedido do Dr. Jonas).
// O adulto é um "app dentro do app": os cards do adulto ficam em farmaciaAdulto e NUNCA em farmaciaJR
// (pediatria). Assim um card de adulto não aparece numa tela de criança, nem o contrário.
//
// Cada categoria do adulto é um arquivo em adulto/medicamentos/<categoria>.js que chama:
//     registrarMedicamentosAdulto({ "ad_<id>": { ...card... } });
//
// Formato do card (o mesmo da pediatria, só muda o calc):
//     calc(paciente) → { v, r }
//     paciente = { peso, idade, clcr, gestante }  (todos opcionais; peso em kg e idade em anos como número,
//                clcr = clearance de creatinina em mL/min, gestante = true/false)
//     r: 1ª linha = via (USO ORAL, VIA ENDOVENOSA...). Card que não prescreve: começa com "ATENÇÃO:" e sem linha de via.
// Ids sempre com o prefixo "ad_". Nada de adulto em medicamentos/ ou condutas/ (são da pediatria).
// Este arquivo não lê nem escreve nenhuma variável da pediatria.
// =====================================================
const ADULTO_PREFIXO_ID = "ad_";
const farmaciaAdulto = {};

function registrarMedicamentosAdulto(lista) {
    Object.entries(lista || {}).forEach(([id, med]) => {
        if (!id.startsWith(ADULTO_PREFIXO_ID)) { console.warn(`Adulto: o card "${id}" não começa com "${ADULTO_PREFIXO_ID}" e não foi registrado.`); return; }
        if (farmaciaAdulto[id]) { console.warn(`Adulto: o card "${id}" já existe e não foi registrado de novo.`); return; }
        farmaciaAdulto[id] = med;
    });
}
