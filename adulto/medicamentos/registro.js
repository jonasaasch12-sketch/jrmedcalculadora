// =====================================================
// PARTE ADULTO — registro dos remédios do adulto (estrutura criada em 12/2026, pedido do Dr. Jonas).
// O adulto é um "app dentro do app": os cards do adulto ficam em farmaciaAdulto e NUNCA em farmaciaJR
// (pediatria). Assim um card de adulto não aparece numa tela de criança, nem o contrário.
//
// Cada categoria do adulto é um arquivo em adulto/medicamentos/<categoria>.js que chama:
//     registrarMedicamentosAdulto({ "ad_<id>": { ...card... } });
//
// Formato do card (o mesmo da pediatria, só muda o calc):
//     calc(paciente, opcao) → { v, r }
//     opcoes (opcional): [{ id, rotulo }] = botões de escolha no card (ex.: EV ou IM). O calc recebe o id
//                escolhido; sem escolha, recebe o 1º. Card sem opcoes ignora o 2º argumento.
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

/* Idade do paciente adulto (anos, número) ou null quando não foi informada. */
function adultoIdade(paciente) {
    let i = paciente && paciente.idade;
    if (i === undefined || i === null || i === "") return null;
    let n = parseFloat(String(i).replace(",", "."));
    return isNaN(n) ? null : n;
}
/* Card que só vale a partir de uma idade (da bula): devolve o aviso que trava o card, ou null quando pode prescrever.
   Idade não informada = adulto (é a parte adulto do app); só trava quando a idade digitada está abaixo do mínimo. */
function adultoAvisoIdade(paciente, minimo, nome) {
    let i = adultoIdade(paciente);
    if (i !== null && i < minimo) return { v: "Contraind.", r: `ATENÇÃO: ${nome} só a partir de ${minimo} anos (bula). Para menores, usar a Prescrição da pediatria.` };
    return null;
}

/* Guia da UPA 2026 (Médicos do Futuro), enviado pelo Dr. Jonas em 12/2026: 2ª referência de conferência do PS (como o manual Medroute).
   Dose do guia só entra quando cabe na bula; o que passou da bula fica na bula e vai para a lista de conferência. */
const AD_UPA = "Guia da UPA 2026 (Médicos do Futuro), enviado pelo Dr. Jonas em 12/2026";
const AD_UPA_FONTE = (bula, pags) => `Dose e duração: ${AD_UPA}${pags ? ", p. " + pags : ""}, conferidas com a bula. Ficha: bula ${bula}, via Consulta Remédios, consultada em 12/2026.`;

/* Cards hospitalares por peso (grupo B do Guia da UPA, 12/2026): sem peso, o card não prescreve. */
function adultoPeso(paciente) {
    const p = paciente && Number(paciente.peso);
    return p > 0 ? p : null;
}
const adultoPedePeso = nome => ({ v: "Peso?", r: `ATENÇÃO: Insira o peso do paciente para calcular ${nome}.` });
/* número com vírgula, sem zeros sobrando (ex.: 6,3) */
const adultoNumBR = (x, casas = 1) => (Math.round(x * 10 ** casas) / 10 ** casas).toLocaleString("pt-BR", { maximumFractionDigits: casas });
