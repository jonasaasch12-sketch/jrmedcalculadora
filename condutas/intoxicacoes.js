// =====================================================
// CONDUTA: INTOXICAÇÕES AGUDAS POR MEDICAMENTOS DE USO COMUM
// Base: SBP — Departamento Científico de Toxicologia. Guia Prático de Atualização nº 1:
// "Intoxicações agudas por medicamentos de uso comum em pediatria" (fev/2018): paracetamol
// (nomograma de Rumack-Matthew, NAC), ibuprofeno, descongestionantes (imidazolínicos, efedrina),
// anti-histamínicos H1, antiespasmódicos anticolinérgicos, carbamazepina, ácido valproico e β2-agonistas.
// Um bloco por medicamento (modelo: condutas/pele_bacteriana.js), com um bloco inicial comum.
// Os remédios são ids dos cards (farmaciaJR): a dose é calculada lá.
// Só no teste até o Dr. Jonas conferir: INTOXICACOES_LIBERADA (medicamentos/menu.js).
// =====================================================

/* Nomograma de Rumack-Matthew (figura do DC SBP 2018): linha de toxicidade possível = 150 µg/mL em 4 h,
   linha de toxicidade provável = 200 µg/mL em 4 h; as duas caem pela metade a cada 4 h, até 24 h. 1 µg/mL = 6,62 µmol/L */
let nomoUnidade = "ug";
function nomoNum(id) {
    let el = document.getElementById(id);
    if (!el || el.value === "") return null;
    let v = parseFloat(String(el.value).replace(",", "."));
    return isNaN(v) ? null : v;
}
function nomoLinhas(h) { let f = Math.pow(2, -(h - 4) / 4); return { possivel: 150 * f, provavel: 200 * f }; }
function nomoTrocarUnidade(u) {
    nomoUnidade = u;
    document.querySelectorAll('#nomo [data-unidade]').forEach(b => b.classList.toggle('ativa', b.dataset.unidade === u));
    atualizarNomograma();
}
function ferramentaNomogramaParacetamol() {
    setTimeout(atualizarNomograma, 0);
    let un = [["ug", "µg/mL (mg/L)"], ["umol", "µmol/L"]].map(([k, t]) =>
        `<button type="button" class="qm-faixa${nomoUnidade === k ? ' ativa' : ''}" data-unidade="${k}" onclick="nomoTrocarUnidade('${k}')">${t}</button>`).join('');
    return `<div class="ict" id="nomo">
        <div class="escore-instrucao">👆 Só para ingestão aguda única, com hora conhecida. Digite as horas desde a ingestão (4 a 24 h) e o nível sérico de paracetamol.</div>
        <div class="ict-campos">
            <label class="ict-campo"><span>Horas desde a ingestão</span><input type="number" inputmode="decimal" min="0" step="0.5" id="nomoHoras" placeholder="ex.: 6" oninput="atualizarNomograma()"></label>
            <label class="ict-campo"><span>Nível de paracetamol</span><input type="number" inputmode="decimal" min="0" step="1" id="nomoNivel" placeholder="ex.: 120" oninput="atualizarNomograma()"></label>
        </div>
        <div class="ict-rotulo">Unidade do laboratório</div>
        <div class="qm-faixas">${un}</div>
        <div class="escore-resultado" id="nomo-resultado"></div>
        <div class="escore-nota">Linhas do nomograma de Rumack-Matthew (SBP 2018): toxicidade possível = 150 µg/mL em 4 h; toxicidade provável = 200 µg/mL em 4 h; as duas caem pela metade a cada 4 h. Não vale para ingestão crônica, repetida ou de hora desconhecida.</div>
    </div>`;
}
function atualizarNomograma() {
    let res = document.getElementById('nomo-resultado');
    if (!res) return;
    let h = nomoNum('nomoHoras'), n = nomoNum('nomoNivel');
    let fmt = x => (x >= 10 ? Math.round(x) : Math.round(x * 10) / 10).toString().replace('.', ',');
    let mostrar = (cor, num, de, rotulo, texto) => {
        res.style.setProperty('--cor-escore', cor);
        res.innerHTML = `<div class="escore-total"><span class="escore-total-num">${num}</span><span class="escore-total-de">${de}</span></div><div class="escore-classe"><strong>${rotulo}</strong><span>${texto}</span></div>`;
    };
    if (h === null || n === null) return mostrar('#64748b', '…', '', 'Preencha as horas e o nível', 'O resultado aparece assim que os dois campos forem preenchidos.');
    if (h < 4) return mostrar('#d97706', '< 4 h', '', 'Cedo demais para o nomograma', 'O nível só é interpretado a partir de 4 h da ingestão. Repetir a dosagem com 4 h. Sem nível disponível a tempo, iniciar NAC o quanto antes (SBP 2018).');
    if (h > 24) return mostrar('#d97706', '> 24 h', '', 'Fora do nomograma', 'O nomograma vale até 24 h. Decidir pela clínica, transaminases e TP; na dúvida, iniciar NAC (SBP 2018).');
    let ug = nomoUnidade === 'umol' ? n / 6.62 : n;
    let L = nomoLinhas(h), un = nomoUnidade === 'umol' ? 'µmol/L' : 'µg/mL';
    let conv = x => nomoUnidade === 'umol' ? x * 6.62 : x;
    let linhas = `Com ${fmt(h)} h: linha de toxicidade possível = ${fmt(conv(L.possivel))} ${un}; provável = ${fmt(conv(L.provavel))} ${un}.`;
    if (ug >= L.provavel) return mostrar('#dc2626', fmt(n), un, 'Toxicidade hepática provável', `Iniciar N-acetilcisteína já. ${linhas}`);
    if (ug >= L.possivel) return mostrar('#d97706', fmt(n), un, 'Toxicidade hepática possível', `Considerar seriamente a N-acetilcisteína (SBP 2018). ${linhas}`);
    return mostrar('#16a34a', fmt(n), un, 'Abaixo da linha de toxicidade possível', `Ausência de toxicidade hepática esperada para ingestão aguda única. ${linhas}`);
}

if (INTOXICACOES_LIBERADA || (typeof MODO_TESTE !== 'undefined' && MODO_TESTE)) registrarConduta({
    id: "intoxicacoes",
    nome: "Intoxicações por medicamentos",
    categoria: "Trauma e Emergência",
    cor: "#7c3aed",
    kw: "intoxicacao envenenamento ingestao acidental superdosagem overdose paracetamol acetaminofeno n acetilcisteina nac nomograma rumack matthew ibuprofeno nafazolina sorine imidazolinico oximetazolina descongestionante efedrina pseudoefedrina anti-histaminico antialergico difenidramina prometazina hioscina buscopan anticolinergico carbamazepina oxcarbazepina acido valproico valproato depakene salbutamol aerolin broncodilatador carvao ativado",
    resumo: "Abordagem inicial, carvão ativado, tempo de observação e um bloco por medicamento: paracetamol (nomograma clicável e NAC), ibuprofeno, nafazolina, anti-histamínicos, hioscina, anticonvulsivantes e salbutamol.",
    legenda: "Conduta conforme o Guia Prático de Atualização do Departamento Científico de Toxicologia da SBP: Intoxicações agudas por medicamentos de uso comum em pediatria (2018).",
    padraoTexto: true,

    blocos: [
        {
            titulo: "Abordagem inicial (qualquer medicamento)",
            icone: "🧪",
            cor: "#7c3aed",
            secoes: [
                {
                    titulo: "Avaliação inicial",
                    icone: "🩺",
                    resumo: "ABC primeiro; depois o que, quanto, quando e qual apresentação.",
                    itens: [
                        "<strong>Suporte:</strong> vias aéreas, respiração e circulação são sempre prioritárias (SBP 2018).",
                        { texto: "<strong>História:</strong>", sub: [
                            "qual medicamento e qual apresentação (gotas, xarope, comprimido de liberação prolongada);",
                            "quantidade máxima possível ingerida, em mg/kg;",
                            "hora da ingestão; ingestão única ou repetida;",
                            "outros medicamentos disponíveis em casa."
                        ] },
                        "<strong>Exame:</strong> nível de consciência (Glasgow ou AVPU), pupilas, frequência cardíaca e respiratória, pressão arterial, temperatura, pele e mucosas, glicemia capilar.",
                        "<strong>ECG:</strong> em todo sintomático por anti-histamínico, anticonvulsivante, descongestionante ou broncodilatador (arritmia, QRS largo, QT longo)."
                    ]
                },
                {
                    titulo: "Descontaminação: carvão ativado",
                    icone: "⚫",
                    resumo: "1 g/kg (até 50 g), em geral na 1ª hora (até 2 h em alguns agentes). Nunca induzir vômito.",
                    itens: [
                        "<strong>Quando:</strong> dose potencialmente tóxica, ingestão recente (1ª hora; até 2 h no ibuprofeno, paracetamol e anticolinérgicos) e paciente consciente, com via aérea protegida (SBP 2018).",
                        "<strong>Rebaixamento de consciência:</strong> carvão por sonda só depois de proteger a via aérea (intubação), pelo risco de aspiração. Agitação intensa também aumenta o risco.",
                        "<strong>Não indicado:</strong> imidazolínicos (nafazolina), pela absorção muito rápida; broncodilatadores, só em situações excepcionais.",
                        "<strong>Lavagem gástrica:</strong> só até 1 hora, em ingestão grave; não é necessária após ingestões pequenas a moderadas se o carvão for dado logo.",
                        { alerta: "êmese não deve ser usada como descontaminação: alto risco de broncoaspiração na criança (SBP 2018)." }
                    ],
                    remedios: ["carvao"]
                },
                {
                    titulo: "🏥 Critérios de internação e tempo de observação",
                    icone: "🏥",
                    resumo: "Assintomático também observa: o tempo depende do medicamento. Não atrasa o suporte.",
                    tabela: {
                        titulo: "Observação mínima do assintomático (SBP 2018)",
                        colunas: ["Medicamento", "Observar"],
                        linhas: [
                            ["Nafazolina e outros imidazolínicos", "6 h"],
                            ["Anti-histamínicos H1", "6 h"],
                            ["Ibuprofeno", "4 a 6 h"],
                            ["Broncodilatadores (salbutamol)", "4 h, com sinais vitais"],
                            ["Carbamazepina", "6 h (12 h se liberação prolongada)"],
                            ["Ácido valproico", "6 a 12 h"],
                            ["Paracetamol", "até o resultado do nível de 4 h"]
                        ]
                    },
                    escore: {
                        id: "internacao_intoxicacoes",
                        unidade: " ",
                        checklist: true,
                        instrucao: "Toque em tudo o que o paciente apresenta. Vale o critério mais grave. Sem nenhum, toque em \"Nenhum\".",
                        itens: [
                            { nome: "🔴 UTI pediátrica", opcoes: [[2, "Coma, depressão respiratória ou necessidade de via aérea", "🔴"]] },
                            { nome: "", opcoes: [[2, "Convulsão, arritmia, QRS largo ou hipotensão que não responde a volume", "🔴"]] },
                            { nome: "", opcoes: [[2, "Insuficiência hepática (encefalopatia, acidose, hipoglicemia, TP subindo)", "🔴"]] },
                            { nome: "🟠 Internar (enfermaria)", opcoes: [[1, "Sintomático (sonolência, agitação, taquicardia, vômitos persistentes)", "🟠"]] },
                            { nome: "", opcoes: [[1, "Paracetamol com indicação de N-acetilcisteína", "🟠"]] },
                            { nome: "", opcoes: [[1, "Comprimido de liberação prolongada ou nível sérico subindo", "🟠"]] },
                            { nome: "", opcoes: [[1, "Ingestão intencional (avaliação da saúde mental) ou suspeita de maus-tratos", "🟠"]] },
                            { nome: "🟢 Nenhum dos acima", opcoes: [[0, "Assintomático após o tempo de observação", "🟢"]] }
                        ],
                        classificar: (v) => {
                            let g = Math.max(...v);
                            if (g === 2) return { num: "UTI", rotulo: "UTI pediátrica", cor: "#dc2626", texto: "Suporte (ABC), monitor e ECG. Carvão por sonda só com via aérea protegida. Tratamento específico no bloco do medicamento." };
                            if (g === 1) return { num: "🏥", rotulo: "Internar", cor: "#d97706", texto: "Monitorar sinais vitais, consciência e ECG; exames do bloco do medicamento; antídoto quando houver." };
                            return { num: "🏠", rotulo: "Alta com orientação", cor: "#16a34a", texto: "Depois do tempo mínimo de observação (tabela acima), assintomático. Orientar retorno e guardar medicamentos fora do alcance." };
                        },
                        nota: "O guia da SBP não traz uma lista formal de internação. Os critérios reúnem os sinais de gravidade e os tempos de observação descritos para cada medicamento no guia (SBP 2018)."
                    }
                },
                {
                    titulo: "Antídotos e medicações de suporte",
                    icone: "💉",
                    resumo: "NAC no paracetamol; atropina, benzodiazepínico, bicarbonato e naloxona conforme o quadro.",
                    itens: [
                        "<strong>Paracetamol:</strong> N-acetilcisteína EV ou VO (bloco Paracetamol).",
                        "<strong>Bradicardia com instabilidade (imidazolínicos):</strong> atropina 0,02 mg/kg EV, repetir se necessário (SBP 2018).",
                        "<strong>Convulsão ou agitação:</strong> benzodiazepínico (diazepam ou midazolam).",
                        "<strong>QRS largo (anti-histamínico):</strong> bicarbonato de sódio 1 a 2 mEq/kg EV em bolus.",
                        "<strong>Coma pelo ácido valproico:</strong> naloxona parece útil.",
                        "<strong>Vômitos no paracetamol:</strong> ondansetrona, para não atrasar o antídoto oral ou o carvão.",
                        "Os cards abaixo seguem a dose do app; quando a do guia é diferente, está escrita no bloco do medicamento."
                    ],
                    remedios: ["nac_ev", "nac_vo", "atropina", "neuro_diaz", "neuro_midaz", "bicarbonato_pals", "naloxona_pals", "ondan_ev"]
                }
            ]
        },
        {
            titulo: "Paracetamol",
            icone: "💊",
            cor: "#dc2626",
            secoes: [
                {
                    titulo: "Apresentação clínica e sinais e sintomas",
                    icone: "🔎",
                    resumo: "Primeiras 24 h quase sem sintomas; lesão hepática aparece em 24 a 48 h e piora em 3 a 5 dias.",
                    itens: [
                        "<strong>30 min a 24 h:</strong> anorexia, vômitos, mal-estar. Exames tipicamente normais, exceto o nível sérico. Raramente alteração de consciência e acidose metabólica (pior prognóstico) (SBP 2018).",
                        "<strong>24 a 48 h:</strong> dor no hipocôndrio direito, elevação das transaminases (AST &gt; ALT) e alteração do tempo de protrombina.",
                        "<strong>3 a 5 dias:</strong> pico das transaminases, insuficiência hepática e de outros sistemas, morte ou início da recuperação.",
                        "<strong>4 dias a 2 semanas:</strong> resolução da função hepática."
                    ]
                },
                {
                    titulo: "Critérios diagnósticos",
                    icone: "🧾",
                    resumo: "Dose tóxica na criança: 150 a 200 mg/kg. Nível sérico a partir de 4 h, no nomograma.",
                    itens: [
                        "<strong>Dose tóxica:</strong> crianças 150 a 200 mg/kg; adolescentes 6 a 10 g. Margem menor em desnutridos e em uso de isoniazida (SBP 2018).",
                        "<strong>Nível sérico:</strong> colher a partir de 4 h da ingestão e lançar no nomograma de Rumack-Matthew (abaixo).",
                        "<strong>Exames:</strong> transaminases, função renal, coagulação (TP); úteis: eletrólitos (ânion gap), glicose e bilirrubinas.",
                        { texto: "<strong>Ingestão crônica: NAC indicada se</strong>", sub: [
                            "mais de 200 mg/kg em 24 h, 150 mg/kg em 48 h ou 100 mg/kg em 72 h ou mais;",
                            "enzimas hepáticas elevadas;",
                            "paracetamol detectável no soro;",
                            "paciente de alto risco."
                        ] }
                    ]
                },
                {
                    titulo: "Nomograma de Rumack-Matthew (clicável)",
                    icone: "📈",
                    resumo: "Horas desde a ingestão + nível sérico → toxicidade possível, provável ou ausente.",
                    ferramenta: "ferramentaNomogramaParacetamol"
                },
                {
                    titulo: "Tratamento hospitalar",
                    icone: "🏥",
                    resumo: "Carvão até 1 a 2 h; NAC o quanto antes, idealmente até 8 a 10 h; sem nível, não esperar.",
                    itens: [
                        "<strong>Carvão ativado:</strong> se o risco de intoxicação justifica; pode ser dado até 60 a 120 min da ingestão (SBP 2018).",
                        "<strong>N-acetilcisteína:</strong> a eficácia depende de começar antes do acúmulo do metabólito tóxico. Sem nível sérico disponível, iniciar o quanto antes. Ideal até 8 a 10 h; o benefício diminui, mas continua, após 12 a 16 h.",
                        "<strong>Nível entre toxicidade possível e provável:</strong> considerar seriamente a NAC.",
                        "<strong>Duração:</strong> casos simples, NAC EV ou VO por 20 h e acompanhar transaminases e TP; com lesão hepática, manter até a melhora dos exames. O protocolo norte-americano usa 17 doses orais em 72 h.",
                        "<strong>Vômito:</strong> ondansetrona.",
                        { alerta: "encefalopatia, acidose metabólica, hipoglicemia ou TP subindo indicam lesão hepática grave: discutir transplante hepático de urgência (SBP 2018)." }
                    ],
                    remedios: ["nac_ev", "nac_vo", "carvao", "ondan_ev"]
                }
            ]
        },
        {
            titulo: "Ibuprofeno",
            icone: "💊",
            cor: "#ea580c",
            secoes: [
                {
                    titulo: "Apresentação clínica e sinais e sintomas",
                    icone: "🔎",
                    resumo: "Sintomas em 4 a 6 h, somem em 24 h. Acima de 400 mg/kg: sensório alterado e acidose.",
                    itens: [
                        "<strong>Comum:</strong> náuseas, vômitos e dor abdominal, em 4 a 6 h, desaparecendo em 24 h (SBP 2018).",
                        "<strong>Ingestão maciça (&gt; 400 mg/kg):</strong> alteração do sensório, acidose metabólica, insuficiência renal e, mais raramente, depressão respiratória."
                    ]
                },
                {
                    titulo: "Critérios diagnósticos",
                    icone: "🧾",
                    resumo: "&lt; 200 mg/kg raramente é tóxico; &gt; 400 mg/kg pode ser grave.",
                    itens: [
                        "<strong>Dose tóxica:</strong> abaixo de 200 mg/kg raramente causa toxicidade; acima de 400 mg/kg pode causar efeitos sérios (SBP 2018).",
                        "<strong>Exames:</strong> função renal, gasometria, hemograma com plaquetas e coagulação. Nível sérico não está disponível e não guia a conduta."
                    ]
                },
                {
                    titulo: "Tratamento hospitalar",
                    icone: "🏥",
                    resumo: "Suporte; carvão até 2 h. Não há antídoto.",
                    itens: [
                        "<strong>Suporte</strong> conforme a evolução. Carvão ativado no máximo até 2 h da ingestão. Não há antídoto específico (SBP 2018).",
                        "<strong>Alta:</strong> assintomático após 4 a 6 h da ingestão."
                    ],
                    remedios: ["carvao"]
                }
            ]
        },
        {
            titulo: "Descongestionantes: nafazolina e efedrina",
            icone: "👃",
            cor: "#0891b2",
            secoes: [
                {
                    titulo: "Apresentação clínica e sinais e sintomas",
                    icone: "🔎",
                    resumo: "Nafazolina: sonolência, hipotermia, palidez e bradicardia em até 1 h. Efedrina: síndrome simpatomimética.",
                    itens: [
                        { texto: "<strong>Imidazolínicos (nafazolina, oximetazolina), em menores de 6 anos:</strong> início em até 1 hora (SBP 2018).", sub: [
                            "hipotermia, taquicardia, palidez, sudorese, sonolência e outros sinais de depressão neurológica;",
                            "casos graves: hipertensão no início, depois hipotensão e bradicardia, depressão respiratória, hipotonia, hiporreflexia, coma superficial e apneia."
                        ] },
                        { texto: "<strong>Efedrina e pseudoefedrina:</strong>", sub: [
                            "estimulação do SNC, midríase, hipertensão, taquicardia ou bradicardia reflexa;",
                            "casos graves (incomuns): convulsões, alucinações e arritmias."
                        ] }
                    ]
                },
                {
                    titulo: "Critérios diagnósticos",
                    icone: "🧾",
                    resumo: "Clínico. 1 a 2 mL de solução nasal ou ocular já dão sintomas no menor de 6 anos.",
                    itens: [
                        "<strong>Dose tóxica dos imidazolínicos:</strong> não bem estabelecida; 1 a 2 mL de solução nasal ou ocular podem causar sintomas sistêmicos em menores de 6 anos (SBP 2018).",
                        "<strong>Efedrina:</strong> sintomas a partir do dobro da dose terapêutica.",
                        "<strong>Exames:</strong> diagnóstico clínico; laboratório em geral normal. ECG (bradicardia, arritmias). Triagem toxicológica não deve ser pedida de rotina. Déficit focal após efedrina: tomografia de crânio."
                    ]
                },
                {
                    titulo: "Tratamento hospitalar",
                    icone: "🏥",
                    resumo: "Nafazolina: sem carvão, aquecer, monitorar; atropina só se bradicardia instável. Observar 6 h.",
                    itens: [
                        "<strong>Imidazolínicos:</strong> esvaziamento gástrico e carvão não indicados (absorção muito rápida). Aquecer o paciente, monitorar, oxigênio se necessário (SBP 2018).",
                        "<strong>Bradicardia:</strong> estimulação cutânea leve costuma melhorar; manter a família ao lado. Com instabilidade hemodinâmica: atropina 0,02 mg/kg EV, repetir se necessário.",
                        "<strong>Hipotensão:</strong> SF 0,9% 10 a 20 mL/kg EV. A hipertensão é passageira e melhora sozinha. Não há antídoto.",
                        "<strong>Observação:</strong> mesmo assintomático, 6 horas; melhora progressiva em cerca de 12 h.",
                        "<strong>Efedrina e pseudoefedrina:</strong> esvaziamento gástrico e carvão em dose única se ingestão na 1ª hora. Agitação ou convulsão: benzodiazepínico. Evitar betabloqueador. Hipertermia: resfriamento físico."
                    ],
                    remedios: ["atropina", "neuro_diaz", "neuro_midaz"]
                }
            ]
        },
        {
            titulo: "Anti-histamínicos H1",
            icone: "🤧",
            cor: "#db2777",
            secoes: [
                {
                    titulo: "Apresentação clínica e sinais e sintomas",
                    icone: "🔎",
                    resumo: "1ª geração: sonolência e síndrome anticolinérgica; convulsão e QRS largo nos graves.",
                    itens: [
                        "<strong>1ª geração</strong> (difenidramina, clorfeniramina, prometazina, hidroxizina): depressão do SNC, midríase, agitação, pele e boca secas, rubor facial, hipertermia, retenção urinária, redução do trânsito intestinal; nistagmo, ataxia, hipo ou hipertensão; raramente convulsões. Graves: agitação intensa, psicose, rabdomiólise, coma prolongado, íleo (SBP 2018).",
                        "<strong>2ª geração</strong> (loratadina, cetirizina, desloratadina, fexofenadina): quadros mais leves (sonolência ou agitação, cefaleia, sintomas gastrintestinais); raros relatos de QT longo e arritmias.",
                        "Sintomas em 1 a 4 h na maioria; a duração varia com a meia-vida do fármaco."
                    ]
                },
                {
                    titulo: "Critérios diagnósticos",
                    icone: "🧾",
                    resumo: "Toxicidade com 3 a 5 vezes a dose terapêutica. Diagnóstico pela história; ECG em todos.",
                    itens: [
                        "<strong>Dose tóxica:</strong> em geral 3 a 5 vezes a dose terapêutica para a idade; crianças são mais sensíveis. A 1ª geração é mais grave com doses menores (SBP 2018).",
                        "<strong>Exames:</strong> diagnóstico pela história. Nível sérico não ajuda. Graves: gasometria, glicemia, eletrólitos e CPK. Monitor, ECG e oximetria, mesmo no assintomático."
                    ]
                },
                {
                    titulo: "Tratamento hospitalar",
                    icone: "🏥",
                    resumo: "Carvão na 1ª hora; benzodiazepínico se convulsão; bicarbonato se QRS largo. Observar 6 h.",
                    itens: [
                        "<strong>Carvão ativado</strong> 1 g/kg VO na 1ª hora após dose potencialmente tóxica; em coma, só por sonda depois de intubar (SBP 2018).",
                        "<strong>Vigiar:</strong> Glasgow ou AVPU e frequência respiratória a intervalos regulares. Assintomático após 6 h: alta com orientação.",
                        "<strong>Hipotensão:</strong> cristaloide com monitor cardíaco.",
                        "<strong>Convulsão:</strong> diazepam 0,1 a 0,3 mg/kg EV (máximo 10 mg) ou midazolam 0,2 mg/kg IM (máximo 6 mg), repetir em 10 a 15 min se necessário.",
                        "<strong>Agitação e delírio:</strong> ambiente calmo e abordagem tranquilizadora; benzodiazepínico se necessário. Haloperidol e outros neurolépticos são contraindicados.",
                        "<strong>QRS largo ou depressão miocárdica:</strong> bicarbonato de sódio 1 a 2 mEq/kg EV em bolus.",
                        "<strong>Hipertermia:</strong> meios físicos. CPK elevada: manter bom fluxo urinário com cristaloide.",
                        "Hemodiálise e hemoperfusão não são indicadas."
                    ],
                    remedios: ["carvao", "neuro_diaz", "neuro_midaz", "bicarbonato_pals"]
                }
            ]
        },
        {
            titulo: "Antiespasmódicos: hioscina (anticolinérgicos)",
            icone: "🌡️",
            cor: "#65a30d",
            secoes: [
                {
                    titulo: "Apresentação clínica e sinais e sintomas",
                    icone: "🔎",
                    resumo: "Pele quente e vermelha, boca seca, midríase, febre, retenção urinária; delírio e convulsão.",
                    itens: [
                        "<strong>Periféricos:</strong> pele quente e ruborizada, boca e língua secas, pupilas dilatadas, visão borrada, febre, menor motilidade intestinal, retenção urinária; bradicardia seguida de taquicardia e hipertensão (SBP 2018).",
                        "<strong>Centrais:</strong> ataxia, delírio, agitação, alucinações, dificuldade de fala, convulsões, mioclonias e hipertonia.",
                        "A intoxicação pela hioscina (Buscopan®) raramente é grave."
                    ]
                },
                {
                    titulo: "Critérios diagnósticos",
                    icone: "🧾",
                    resumo: "Dose tóxica descrita: 10 mg/kg. Não há dosagem de rotina.",
                    itens: [
                        "<strong>Dose tóxica:</strong> 10 mg/kg, por via oral ou parenteral (SBP 2018).",
                        "<strong>Exames:</strong> sem dosagem de rotina. Agitação prolongada, convulsão ou coma: função renal e CPK (rabdomiólise)."
                    ]
                },
                {
                    titulo: "Tratamento hospitalar",
                    icone: "🏥",
                    resumo: "Suporte; carvão até 2 h se consciente; benzodiazepínico para agitação e convulsão.",
                    itens: [
                        "<strong>Suporte:</strong> ABCD; ressuscitação prolongada se necessário. Não há antídoto no Brasil (SBP 2018).",
                        "<strong>Carvão ativado:</strong> 0,5 a 1 g/kg (até 50 g) nas primeiras 2 h, se consciente e com via aérea pérvia; o esvaziamento gástrico lento pode dar benefício mais tarde.",
                        "<strong>Agitação ou delírio:</strong> midazolam 0,05 a 0,15 mg/kg EV (máximo 10 mg); repetir se necessário.",
                        "<strong>Convulsão:</strong> diazepam 0,1 a 0,3 mg/kg (até 10 mg) ou midazolam.",
                        "<strong>Hipertermia:</strong> medidas físicas; acima de 39 °C, gelo e sedação com benzodiazepínico; acima de 41 °C, considerar intubação com bloqueio neuromuscular.",
                        "<strong>Rabdomiólise:</strong> função renal, CPK, hidratação e controle da diurese."
                    ],
                    remedios: ["carvao", "neuro_diaz", "neuro_midaz"]
                }
            ]
        },
        {
            titulo: "Anticonvulsivantes: carbamazepina e ácido valproico",
            icone: "🧠",
            cor: "#4f46e5",
            secoes: [
                {
                    titulo: "Apresentação clínica e sinais e sintomas",
                    icone: "🔎",
                    resumo: "Carbamazepina: ataxia, nistagmo, taquicardia, QRS largo. Valproato: depressão do SNC, miose, hiperamonemia.",
                    itens: [
                        "<strong>Carbamazepina:</strong> ataxia, nistagmo, oftalmoplegia, discinesia, distonia, midríase e taquicardia sinusal; graves: mioclonia, convulsões, hipertermia, coma, parada respiratória, QRS e QT prolongados e depressão miocárdica. Os sintomas podem atrasar horas (absorção errática) (SBP 2018).",
                        "<strong>Oxcarbazepina:</strong> vômitos, bradicardia, hipotensão, tontura, diplopia, sonolência; hiponatremia mais frequente, com coma e convulsões.",
                        "<strong>Ácido valproico:</strong> desconforto gastrintestinal, depressão variável do SNC até coma com insuficiência respiratória, miose (parece intoxicação por opioide), hipotensão com taquicardia e QT longo. Hiperamonemia com encefalopatia, acidose metabólica, hipocalcemia, hipernatremia; tardias: edema cerebral, pancreatite, mielossupressão."
                    ]
                },
                {
                    titulo: "Critérios diagnósticos",
                    icone: "🧾",
                    resumo: "Nível sérico seriado (absorção tardia). Valproato: amônia, enzimas, lipase.",
                    itens: [
                        "<strong>Carbamazepina:</strong> nível &lt; 30 mcg/mL = sintomas moderados; &gt; 40 mcg/mL = convulsões, coma e hipotensão. Menor dose fatal relatada: 1.600 mg em lactente. Dosar e repetir a cada 4 a 6 h. Também: hemograma, sódio, glicose, gasometria e ECG (SBP 2018).",
                        "<strong>Ácido valproico:</strong> nível &gt; 450 mg/L = intoxicação moderada a grave; &gt; 850 mg/L = acidose e coma. Menor dose fatal: 750 mg/kg. Dosar de forma seriada (pico até 18 h no divalproato). Também: eletrólitos, glicose, ureia, creatinina, cálcio, amônia (tubo de tampa cinza), transaminases, bilirrubina, TP, lipase, amilase, gasometria, ECG e hemograma.",
                        "A carbamazepina pode dar falso-positivo para tricíclicos na triagem; o valproato, falso-positivo de cetonas na urina."
                    ]
                },
                {
                    titulo: "Tratamento hospitalar",
                    icone: "🏥",
                    resumo: "Suporte, convulsão com benzodiazepínico; carvão em doses múltiplas e hemodiálise nos graves.",
                    itens: [
                        "<strong>Carbamazepina:</strong> suporte (hipertermia, arritmias, hiponatremia, distonia, choque, coma). Observar o assintomático por 6 h (12 h se liberação prolongada). Lavagem só até 1 a 2 h. Carvão em doses múltiplas na intoxicação grave. Hemodiálise com ou sem hemoperfusão nos graves. Convulsão: benzodiazepínico ou barbitúrico (SBP 2018).",
                        "<strong>Oxcarbazepina:</strong> corrigir a hiponatremia.",
                        "<strong>Ácido valproico:</strong> suporte, tratar convulsões, hipotensão, acidose, hipocalcemia e hipernatremia; monitorar por 6 a 12 h. Naloxona parece útil no coma. L-carnitina tem sido usada na hiperamonemia e na hepatotoxicidade. Hemodiálise nos casos graves com nível alto."
                    ],
                    remedios: ["neuro_diaz", "neuro_midaz", "naloxona_pals"]
                }
            ]
        },
        {
            titulo: "Broncodilatadores: salbutamol (β2-agonistas)",
            icone: "🫁",
            cor: "#0d9488",
            secoes: [
                {
                    titulo: "Apresentação clínica e sinais e sintomas",
                    icone: "🔎",
                    resumo: "Taquicardia, tremor e agitação; hiperglicemia e hipocalemia.",
                    itens: [
                        "<strong>Comum:</strong> taquicardia sinusal, tremores, agitação, hipertensão, taquipneia, náuseas e vômitos; hiperglicemia e hipocalemia (SBP 2018).",
                        "<strong>Graves:</strong> hipotensão, taquicardia supraventricular, fibrilação atrial, oligúria, rebaixamento da consciência, convulsões; acidose, hipomagnesemia e hipofosfatemia."
                    ]
                },
                {
                    titulo: "Critérios diagnósticos",
                    icone: "🧾",
                    resumo: "Salbutamol 0,7 mg/kg; terbutalina 1 mg/kg; formoterol 1,5 mcg/kg.",
                    tabela: {
                        titulo: "Doses tóxicas (Tabela 2 do guia da SBP)",
                        colunas: ["Droga", "Dose tóxica"],
                        linhas: [
                            ["Salbutamol", "0,7 mg/kg"],
                            ["Terbutalina", "1 mg/kg"],
                            ["Formoterol", "1,5 mcg/kg"],
                            ["Clenbuterol", "Qualquer quantidade em crianças"]
                        ]
                    },
                    itens: [
                        "<strong>Exames:</strong> ECG em todo sintomático, repetido a cada 4 a 6 h; potássio seriado, fósforo e magnésio; glicemia; gasometria nos graves. ECG de isquemia: troponina, CK-MB (SBP 2018)."
                    ]
                },
                {
                    titulo: "Tratamento hospitalar",
                    icone: "🏥",
                    resumo: "Observar 4 h; carvão só em casos excepcionais; volume e noradrenalina na hipotensão.",
                    itens: [
                        "<strong>Assintomático:</strong> observação hospitalar com sinais vitais por pelo menos 4 h (SBP 2018).",
                        "<strong>Descontaminação:</strong> lavagem e carvão não são de rotina; só se dose capaz de intoxicação grave, menos de 1 h e consciência preservada.",
                        "<strong>Hipotensão:</strong> SF 0,9% ou Ringer 20 mL/kg em bolus; persistindo, noradrenalina (preferível a dobutamina ou adrenalina).",
                        "<strong>Taquiarritmia com repercussão ou hipotensão refratária:</strong> considerar betabloqueador (propranolol VO 1 a 2 mg de 8/8 h na criança; esmolol EV 500 mcg/kg em bolus e 50 mcg/kg/min). Evitar em asmáticos.",
                        "<strong>Agitação ou convulsão:</strong> benzodiazepínico.",
                        "<strong>Hipocalemia:</strong> em geral reverte sozinha; repor com cautela só se alteração no ECG (risco de hipercalemia de rebote). Hiperglicemia é transitória."
                    ],
                    remedios: ["neuro_diaz", "neuro_midaz"]
                }
            ]
        }
    ],

    citacoes: { "SBP 2018": 0 },
    fontes: [
        "Sociedade Brasileira de Pediatria. Departamento Científico de Toxicologia. Guia Prático de Atualização nº 1: Intoxicações agudas por medicamentos de uso comum em pediatria. Fevereiro de 2018. Nomograma de Rumack-Matthew extraído de Olson KR, Manual de Toxicologia Clínica, 6ª ed., 2014."
    ],
    revisao: "12/2026"
});
