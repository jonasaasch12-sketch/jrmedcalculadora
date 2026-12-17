// =====================================================
// SINAIS VITAIS: VALORES NORMAIS POR IDADE — cat: "cat-sinais-vitais" (pedido do Dr. Jonas, 12/2026: categoria separada de Exames)
// Quadro para conferir (referencia: true, como o hemograma em medicamentos/exames.js): sem Copiar, + Receita nem ficha.
// =====================================================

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
        cat: "cat-sinais-vitais", sub: "Pela idade", referencia: true, ignoraPeso: true,
        kw: "sinais vitais frequencia cardiaca fc frequencia respiratoria fr taquicardia bradicardia taquipneia bradipneia valores normais",
        nome: "Sinais vitais", apres: "FC e FR normais pela idade da faixa do paciente",
        info: "<strong>Descrição:</strong> Frequência cardíaca e respiratória normais em repouso para a idade.", badge: "", recLabel: "Valores normais:",
        calc: (p, i) => refSinaisVitais(p, i)
    }
});
