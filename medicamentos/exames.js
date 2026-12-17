// =====================================================
// EXAMES: VALORES NORMAIS POR IDADE — cat: "cat-exames" (pedido do Dr. Jonas, 12/2026)
// Não é remédio nem receita: é um QUADRO PARA CONFERIR (referencia: true), sem Copiar, sem + Receita e sem ficha.
// Usa a idade já digitada na faixa do paciente da Prescrição; calc(p, i) devolve { v: faixa etária, r: texto, html: tabela }.
// A tabela (html) é montada aqui, só com números desta lista (nada digitado pelo usuário entra no HTML).
// Fonte: tabela do PNCQ (pncq.org.br), enviada pelo Dr. Jonas (12/2026), de Wintrobe – Hematologia Clínica, 9ª ed. (Manole), e Manual de exames Fleury.
// =====================================================

/* Faixas: a tabela da fonte dá idades pontuais (1 semana, 2 semanas, 1 mês, 2 meses); aqui cada uma vale até a seguinte. Limites em dias.
   Idade exata de virada (2, 6, 13 anos...) já entra na faixa seguinte: "bateu a idade, muda" (regra do Dr. Jonas, 12/2026). */
const REF_HEMO_FONTE = "PNCQ (Programa Nacional de Controle de Qualidade), tabela \"Valores normais do hemograma\" (pncq.org.br), com base em Wintrobe – Hematologia Clínica, 9ª ed. (Manole) e Manual de exames Fleury (enviada pelo Dr. Jonas, 12/2026).";

/* Série vermelha: [até (dias, exclusivo), rótulo, Hb, Ht, Hemácias, VCM, HCM, CHCM]; cada valor = [média, mínimo, máximo] (± 2 DP).
   12 a 18 anos: { f: [...], m: [...] } (feminino / masculino). */
const REF_SERIE_VERMELHA = [
    [1, "Nascimento (sangue de cordão)", [16.5, 13.5, 19.5], [51, 42, 60], [4.7, 3.9, 5.5], [108, 98, 118], [34, 31, 37], [33, 30, 36]],
    [4, "1 a 3 dias", [18.5, 14.5, 22.5], [56, 45, 67], [5.3, 4.0, 6.6], [108, 95, 121], [34, 31, 37], [33, 29, 37]],
    [11, "1 semana", [17.5, 13.5, 21.5], [54, 42, 66], [5.1, 3.9, 6.3], [107, 88, 126], [34, 28, 40], [33, 28, 38]],
    [22, "2 semanas", [16.5, 12.5, 20.5], [51, 39, 63], [4.9, 3.6, 6.2], [105, 86, 124], [34, 28, 40], [33, 28, 38]],
    [46, "1 mês", [14.0, 10.0, 18.0], [43, 31, 55], [4.2, 3.0, 5.4], [104, 85, 123], [34, 28, 40], [33, 29, 37]],
    [91, "2 meses", [11.5, 9.0, 14.0], [35, 28, 42], [3.8, 2.7, 4.9], [96, 77, 105], [30, 26, 34], [33, 29, 37]],
    [182.625, "3 a 6 meses", [11.5, 9.5, 13.5], [35, 29, 42], [3.8, 3.1, 4.5], [91, 74, 108], [30, 25, 35], [33, 30, 36]],
    [730.5, "6 meses a 2 anos", [12.0, 10.5, 13.5], [36, 33, 39], [4.5, 3.7, 5.3], [78, 70, 86], [27, 23, 31], [33, 30, 36]],
    [2191.5, "2 a 6 anos", [12.5, 11.5, 13.5], [37, 34, 40], [4.6, 3.9, 5.3], [81, 75, 87], [27, 24, 30], [34, 31, 37]],
    [4383, "6 a 12 anos", [13.5, 11.5, 15.5], [40, 35, 45], [4.6, 4.0, 5.2], [86, 77, 95], [29, 25, 33], [34, 31, 37]],
    [Infinity, "12 a 18 anos",
        { f: [14.0, 12.0, 16.0], m: [14.5, 13.0, 16.0] }, { f: [41, 36, 46], m: [43, 37, 49] }, { f: [4.6, 4.1, 5.1], m: [4.9, 4.5, 5.3] },
        { f: [90, 78, 102], m: [88, 78, 98] }, { f: [30, 25, 35], m: [30, 25, 35] }, { f: [34, 31, 37], m: [34, 31, 37] }]
];
const REF_SV_NOMES = [["Hemoglobina", "g/dL"], ["Hematócrito", "%"], ["Hemácias", "milhões/mm³"], ["VCM (VGM)", "fL"], ["HCM (HGM)", "pg"], ["CHCM", "g/dL"]];

/* Leucograma (/mm³): colunas por idade; [mín, máx] ou um número só (a fonte dá um valor único, provavelmente a média). */
const REF_LEUCO_IDADES = [[2, "até 1 dia"], [8, "2 a 7 dias"], [15, "8 a 14 dias"], [31, "15 a 30 dias"], [91, "31 a 90 dias"], [181, "91 a 180 dias"],
    [730.5, "6 meses a 2 anos"], [1095.75, "2 a 3 anos"], [2191.5, "3 a 6 anos"], [4748.25, "6 a 13 anos"], [Infinity, "mais de 13 anos"]];
const REF_LEUCOGRAMA = [
    ["Leucócitos", [[9000, 30000], [5000, 21000], [5000, 20000], [5000, 19500], [6000, 17500], [6000, 17500], [6000, 17000], [5500, 15500], [5000, 14500], [5000, 13000], [5000, 10000]]],
    ["Neutrófilos", [[6000, 26000], [1500, 10000], [1000, 9500], [1000, 9000], [1000, 9000], [1000, 8500], [1500, 8500], [1500, 8500], [1500, 8000], [1800, 8000], [1800, 10000]]],
    ["Metamielócitos", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
    ["Bastões", [1600, 800, 600, 500, 500, 500, 300, 300, 300, 200, [0, 1000]]],
    ["Segmentados", [9400, 4700, 3900, 3300, 3300, 3300, 3200, 3500, 4000, 4200, [1800, 7000]]],
    ["Eosinófilos", [[20, 850], [70, 1100], [70, 1000], [70, 900], [70, 800], [70, 750], [40, 650], [20, 650], [20, 650], [0, 600], [0, 600]]],
    ["Basófilos", [[0, 640], [0, 250], [0, 230], [0, 200], [0, 200], [0, 200], [0, 200], [0, 200], [0, 200], [0, 200], [0, 200]]],
    ["Linfócitos", [[2000, 11000], [2000, 17000], [2000, 17000], [2500, 16500], [3500, 14500], [4000, 13500], [3000, 9500], [2000, 8000], [1500, 7000], [1200, 6000], [1000, 5000]]],
    ["Monócitos", [[400, 3100], [300, 2700], [200, 2400], [200, 2400], [150, 1500], [150, 1500], [150, 1300], [150, 1300], [150, 1300], [150, 1300], [80, 1200]]]
];

/* Plaquetas (/mm³): [até (dias, exclusivo), rótulo, mín, máx]; null = a fonte não traz essa faixa.
   2 a 13 anos: a 1ª tabela do PNCQ pula essa faixa; vem da 2ª tabela do PNCQ ("Valores hematológicos de referência – série branca",
   enviada pelo Dr. Jonas, 12/2026): 2–6 anos 200–450 mil; 6–12 anos 180–400 mil, usado até os 13 anos (onde começa o "> 13 anos" da 1ª tabela). */
const REF_PLAQUETAS = [[2, "recém-nascido", 300000, 600000], [8, "2 a 7 dias", 250000, 550000], [15, "8 a 14 dias", 250000, 500000],
    [91, "15 a 90 dias", 250000, 500000], [730.5, "91 dias a 2 anos", 200000, 500000], [2191.5, "2 a 6 anos", 200000, 450000], [4748.25, "6 a 13 anos", 180000, 400000], [Infinity, "mais de 13 anos", 140000, 400000]];

function refNum(n) { return Number(n).toLocaleString("pt-BR", { maximumFractionDigits: 1 }); }
function refFaixa(x) { return Array.isArray(x) ? `${refNum(x[0])} a ${refNum(x[1])}` : x === 0 ? "0" : `${refNum(x)} (média)`; }
function refSv(x) { return `${refNum(x[1])} a ${refNum(x[2])}`; }

function refHemograma(p, i) {
    if (i === "" || isNaN(parseFloat(i))) return { v: "Digite a idade", r: "Digite a idade na faixa do paciente para ver os valores normais.", html: `<p class="ref-vazio">Digite a <strong>idade</strong> na faixa do paciente para ver os valores normais.</p>` };
    let d = parseFloat(i) * 365.25;
    let sv = REF_SERIE_VERMELHA.find(x => d < x[0]);
    let col = REF_LEUCO_IDADES.findIndex(x => d < x[0]);
    let pl = REF_PLAQUETAS.find(x => d < x[0]);
    let sexo = !Array.isArray(sv[2]);
    let linhasSv = REF_SV_NOMES.map(([nome, un], k) => {
        let x = sv[k + 2];
        return sexo
            ? `<tr><th>${nome} <small>${un}</small></th><td>${refSv(x.f)}</td><td>${refSv(x.m)}</td></tr>`
            : `<tr><th>${nome} <small>${un}</small></th><td>${refSv(x)}</td></tr>`;
    }).join("");
    let txtSv = REF_SV_NOMES.map(([nome, un], k) => { let x = sv[k + 2]; return ` ${nome} (${un}): ${sexo ? `F ${refSv(x.f)} · M ${refSv(x.m)}` : refSv(x)}`; }).join("\n");
    let linhasLeuco = REF_LEUCOGRAMA.map(([nome, v]) => `<tr><th>${nome}</th><td>${refFaixa(v[col])}</td></tr>`).join("");
    let txtLeuco = REF_LEUCOGRAMA.map(([nome, v]) => ` ${nome}: ${refFaixa(v[col])}`).join("\n");
    let plaq = pl[2] === null ? "sem valor de referência na fonte para esta idade" : `${refNum(pl[2])} a ${refNum(pl[3])}`;
    let html = `<div class="ref-bloco"><h4>Série vermelha <span>${sv[1]}</span></h4>
        <table class="ref-tabela">${sexo ? `<tr class="ref-cab"><th></th><td>Feminino</td><td>Masculino</td></tr>` : ""}${linhasSv}</table></div>
        <div class="ref-bloco"><h4>Leucograma <span>${REF_LEUCO_IDADES[col][1]} · por mm³</span></h4><table class="ref-tabela">${linhasLeuco}</table></div>
        <div class="ref-bloco"><h4>Plaquetas <span>${pl[1]} · por mm³</span></h4><table class="ref-tabela"><tr><th>Plaquetas</th><td${pl[2] === null ? ' class="ref-longo"' : ""}>${plaq}</td></tr></table></div>
        <p class="ref-nota">Série vermelha: média ± 2 desvios-padrão. "Média": a fonte traz um valor único, sem faixa.</p>
        <p class="ref-fonte">Fonte: ${REF_HEMO_FONTE}</p>`;
    let r = `VALORES NORMAIS DO HEMOGRAMA\n\nSÉRIE VERMELHA (${sv[1]})\n${txtSv}\n\nLEUCOGRAMA (${REF_LEUCO_IDADES[col][1]}, /mm³)\n${txtLeuco}\n\nPLAQUETAS (${pl[1]}, /mm³): ${plaq}`;
    return { v: sv[1], r, html };
}

/* SINAIS VITAIS EM REPOUSO pela idade (pedido do Dr. Jonas, 12/2026). Faixas em anos [até (exclusivo), rótulo, mín, máx];
   idade exata de virada já entra na faixa seguinte ("bateu a idade, muda").
   FR: SBP, Departamento Científico de Terapia Intensiva, documento "Insuficiência Respiratória Aguda" nº 2, 2017, tabela 3.
   FC: tabela enviada pelo Dr. Jonas (Morsch Telemedicina, texto de divulgação), 12/2026. */
const REF_FR_FONTE = "SBP, Departamento Científico de Terapia Intensiva: Insuficiência Respiratória Aguda (documento nº 2, 2017), tabela 3.";
const REF_FC_FONTE = "Tabela enviada pelo Dr. Jonas (Morsch Telemedicina, 12/2026).";
const REF_FC = [[28 / 365.25, "recém-nascido", 100, 160], [0.5, "até 5 meses", 90, 150], [1, "6 a 12 meses", 80, 140], [3, "1 a 3 anos", 80, 130],
    [6, "3 a 5 anos", 80, 120], [11, "6 a 10 anos", 70, 110], [15, "11 a 14 anos", 60, 105], [Infinity, "15 anos ou mais", 50, 100]];
const REF_FR = [[1, "menor de 1 ano", 30, 60], [4, "1 a 3 anos", 24, 40], [6, "4 a 5 anos", 22, 34], [13, "6 a 12 anos", 18, 30], [Infinity, "13 a 18 anos", 12, 16]];

function refSinaisVitais(p, i) {
    if (i === "" || isNaN(parseFloat(i))) return { v: "Digite a idade", r: "Digite a idade na faixa do paciente para ver os valores normais.", html: `<p class="ref-vazio">Digite a <strong>idade</strong> na faixa do paciente para ver os valores normais.</p>` };
    let a = parseFloat(i), fc = REF_FC.find(x => a < x[0]), fr = REF_FR.find(x => a < x[0]);
    let html = `<div class="ref-bloco"><h4>Frequência cardíaca <span>${fc[1]} · em repouso</span></h4>
        <table class="ref-tabela"><tr><th>FC</th><td>${fc[2]} a ${fc[3]} bpm</td></tr></table></div>
        <div class="ref-bloco"><h4>Frequência respiratória <span>${fr[1]} · em repouso</span></h4>
        <table class="ref-tabela"><tr><th>FR</th><td>${fr[2]} a ${fr[3]} irpm</td></tr></table></div>
        <p class="ref-nota">Pressão arterial: em Calculadoras e escores → "Pressão arterial por percentil (AAP 2017)".</p>
        <p class="ref-fonte">Fontes: FR: ${REF_FR_FONTE} FC: ${REF_FC_FONTE}</p>`;
    let r = `SINAIS VITAIS NORMAIS (EM REPOUSO)\n FC (${fc[1]}): ${fc[2]} a ${fc[3]} bpm\n FR (${fr[1]}): ${fr[2]} a ${fr[3]} irpm`;
    let anos = Math.floor(a), meses = Math.floor(a * 12 + 1e-9);
    let v = a < 28 / 365.25 ? "Recém-nascido" : a < 1 ? `${meses} ${meses === 1 ? "mês" : "meses"}` : `${anos} ${anos === 1 ? "ano" : "anos"}`;
    return { v, r, html };
}

registrarMedicamentos({
    "ref_sinais_vitais": {
        cat: "cat-exames", sub: "Sinais vitais (pela idade)", referencia: true, ignoraPeso: true,
        kw: "sinais vitais frequencia cardiaca fc frequencia respiratoria fr taquicardia bradicardia taquipneia bradipneia valores normais",
        nome: "Sinais vitais", apres: "FC e FR normais pela idade da faixa do paciente",
        info: "<strong>Descrição:</strong> Frequência cardíaca e respiratória normais em repouso para a idade.", badge: "", recLabel: "Valores normais:",
        calc: (p, i) => refSinaisVitais(p, i)
    },
    "ref_hemograma": {
        cat: "cat-exames", sub: "Laboratório (pela idade)", referencia: true, ignoraPeso: true,
        kw: "hemograma valores normais referencia normalidade hemoglobina hematocrito vcm hcm leucocitos leucograma neutrofilos linfocitos eosinofilos plaquetas",
        nome: "Hemograma", apres: "Valores normais pela idade da faixa do paciente",
        info: "<strong>Descrição:</strong> Valores normais do hemograma para a idade (série vermelha, leucograma e plaquetas).", badge: "", recLabel: "Valores normais:",
        calc: (p, i) => refHemograma(p, i)
    }
});
