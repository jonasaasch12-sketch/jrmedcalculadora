// =====================================================
// 🧮 CALCULADORAS E ESCORES (pedido do Dr. Jonas, 11/2026): junta num lugar só os escores e as calculadoras
// que já existem nas condutas. Na tela inicial: Pediatria → "Calculadoras e escores".
// NADA É COPIADO: cada item aponta para o escore (id) ou para a ferramenta (função) da conduta; corrigiu lá,
// muda aqui. O escore é desenhado com htmlEscore() (condutas/condutas.js) com o id prefixado "calc_", para não
// misturar com o mesmo escore aberto na conduta. As ferramentas usam o peso/idade do topo da Prescrição
// (#pesoInput/#idadeInput): a página tem campos próprios que escrevem nesses mesmos campos.
// Página própria como a de Procedimentos (procModoPagina). Só no teste até o Dr. Jonas conferir (CALCULADORAS_LIBERADO).
// Carregado depois de js/procedimentos.js.
// =====================================================
const CALCULADORAS_LIBERADO = true;

function calculadorasAtivo() {
    return CALCULADORAS_LIBERADO || (typeof MODO_TESTE !== "undefined" && MODO_TESTE);
}

/* conduta: id da conduta; escore: id do escore dentro dela; ferramenta: função global que devolve o HTML;
   peso/idade: a ferramenta precisa do peso (e da idade) do paciente. Mostrado em ordem alfabética. */
const CALCULADORAS = [
    { id: "anafilaxia", nome: "Critérios da WAO: diagnóstico de anafilaxia", conduta: "anafilaxia", escore: "anafilaxia_wao" },
    { id: "balanco", nome: "Balanço hídrico e débito urinário", ferramenta: "calcBalancoHidrico", tipo: "calc" },
    { id: "wdf", nome: "Wood-Downes-Ferrés (WDF): gravidade da bronquiolite", conduta: "bronquiolite", escore: "wdf" },
    { id: "cad_gravidade", nome: "Gravidade da CAD: critérios de UTI", conduta: "cetoacidose", escore: "gravidade_cad" },
    { id: "cad_edema", nome: "Edema cerebral na CAD: sinais de alerta", conduta: "cetoacidose", escore: "edema_cad" },
    { id: "cad_hidratacao", nome: "Hidratação de 48 h na CAD: soro com potássio", conduta: "cetoacidose", ferramenta: "ferramentaCadPasso4", peso: true, tipo: "calc" },
    { id: "cad_glicose", nome: "Glicose no soro na CAD: quando e quanto", conduta: "cetoacidose", ferramenta: "ferramentaCadGlicose", peso: true, tipo: "calc" },
    { id: "cad_transicao", nome: "Transição para insulina SC na CAD", conduta: "cetoacidose", ferramenta: "ferramentaCadTransicao", peso: true, tipo: "calc" },
    { id: "controle_asma", nome: "Controle da asma: avaliação em ≤ 5 anos", conduta: "asma", escore: "controle_asma" },
    { id: "pram", nome: "PRAM: gravidade da crise de asma", conduta: "asma", escore: "pram" },
    { id: "crise", nome: "Cronômetro da crise convulsiva", conduta: "crise_convulsiva", ferramenta: "ferramentaCronometroCrise", tipo: "calc" },
    { id: "crupe", nome: "Escore clínico do crupe: gravidade", conduta: "crupe", escore: "crupe_sbp" },
    { id: "dengue", nome: "Classificação de risco da dengue: grupos A a D", conduta: "dengue", escore: "dengue_grupo" },
    { id: "desidratacao", nome: "Planos A, B e C: avaliação da hidratação na diarreia", conduta: "diarreia", escore: "hidratacao_dai" },
    { id: "rochester", nome: "Critérios de Rochester: febre sem sinais localizatórios", conduta: "fssl", escore: "rochester_fssl" },
    { id: "glasgow", nome: "Escala de coma de Glasgow pediátrica", conduta: "tce", escore: "glasgow_ped" },
    { id: "ictericia", nome: "Indicação de fototerapia: icterícia neonatal", conduta: "ictericia", ferramenta: "ferramentaIctericia", tipo: "calc" },
    { id: "kawasaki", nome: "Critérios clássicos de Kawasaki", conduta: "kawasaki", escore: "kawasaki_criterios" },
    { id: "kawasaki_inc", nome: "Algoritmo do Kawasaki incompleto", conduta: "kawasaki", escore: "kawasaki_incompleto" },
    { id: "mcisaac", nome: "Escore de McIsaac: faringoamigdalite estreptocócica", conduta: "faringoamigdalite", escore: "mcisaac" },
    { id: "bms", nome: "Bacterial Meningitis Score (BMS): meningite bacteriana", conduta: "meningite", escore: "bms" },
    { id: "oma", nome: "Antibiótico ou observação: otite média aguda", conduta: "otite_media", escore: "oma_decisao" },
    { id: "pecarn_menor", nome: "PECARN < 2 anos: TC de crânio no TCE", conduta: "tce", escore: "pecarn_menor2" },
    { id: "pecarn_maior", nome: "PECARN ≥ 2 anos: TC de crânio no TCE", conduta: "tce", escore: "pecarn_maior2" },
    { id: "paracetamol", nome: "Nomograma de Rumack-Matthew: intoxicação por paracetamol", conduta: "intoxicacoes", ferramenta: "ferramentaNomogramaParacetamol", tipo: "calc" },
    { id: "pa", nome: "Pressão arterial por percentil (AAP 2017)", ferramenta: "calcPressaoArterial", tipo: "calc" },
    { id: "phoenix", nome: "Escore de Phoenix: sepse", conduta: "sepse", escore: "phoenix" },
    { id: "queimados", nome: "Lund-Browder: superfície queimada e hidratação", conduta: "queimados", ferramenta: "ferramentaQueimados", peso: true, idade: true, tipo: "calc" },
    { id: "raiva", nome: "Profilaxia da raiva pós-exposição: mordeduras", conduta: "mordeduras", escore: "raiva_pep" },
    { id: "sinusite", nome: "Antibiótico ou observação: sinusite", conduta: "sinusite", escore: "sinusite_decisao" },
    { id: "tetano", nome: "Profilaxia do tétano conforme o ferimento", conduta: "mordeduras", escore: "tetano_ferimento" }
];

const CALC_ICONES = {
    escore: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    calc: '<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M8 6.5h8M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h.01M15.5 18h3"/>'
};
function calcIcone(x) {
    if (typeof inQuad !== "function" || typeof INICIO_ICONES === "undefined") return "";
    let k = "calc_" + (x.tipo || "escore");
    if (!INICIO_ICONES[k]) INICIO_ICONES[k] = CALC_ICONES[x.tipo || "escore"];
    return inQuad(k, x.tipo === "calc" ? "#0a84ff" : "#ff2d55");
}

/* procura o escore pelo id dentro da conduta (seções, grupos, blocos...) */
function calcAcharEscore(cid, eid) {
    let achado = null;
    (function andar(o) {
        if (achado || !o || typeof o !== "object") return;
        if (o.escore && o.escore.id === eid) { achado = o; return; }
        for (let k in o) if (k !== "escore") andar(o[k]);
    })(typeof condutasJR !== "undefined" ? condutasJR[cid] : null);
    return achado;
}
function calcDisponivel(x) {
    if (x.escore) return !!calcAcharEscore(x.conduta, x.escore);
    return typeof window[x.ferramenta] === "function";
}

// ----- tela -----
let calcAtual = null, calcEscutando = false;

function abrirCalculadoras() {
    if (typeof mostrarInicio === "function") mostrarInicio();
    let tela = document.getElementById("tela-inicio"); if (!tela) return;
    if (!calcEscutando) { calcEscutando = true; tela.addEventListener("click", calcClique); tela.addEventListener("input", calcDigitou); }
    /* conduta aberta escondida tem os mesmos ids das ferramentas: volta a área de condutas para a lista */
    if (typeof condutaAberta !== "undefined" && condutaAberta && typeof renderizarListaCondutas === "function") renderizarListaCondutas();
    calcAtual = null;
    paginaAtual = "calc";
    calcDesenhar();
}
PAGINAS.calc = d => { calcAtual = d || null; calcDesenhar(); };

function calcDesenhar() {
    let main = document.querySelector("#tela-inicio main"), e = escaparHtml;
    if (!main) return;
    if (typeof procModoPagina === "function") procModoPagina();
    let x = CALCULADORAS.find(c => c.id === calcAtual);
    let inicio = `<div class="cond-inicio-linha"><button type="button" class="cond-btn-inicio" data-calc-acao="fechar" title="Voltar à tela inicial">${typeof inIcone === "function" ? inIcone("casa") : ""}Início</button></div>`;
    let topo = inicio + (x ? `<button type="button" class="proc-voltar" data-calc-acao="lista">‹ Calculadoras e escores</button>` : "") + `<h1>${x ? calcNomeHtml(x.nome) : "Calculadoras e escores"}</h1>`;
    if (!x) {
        main.innerHTML = `<div class="proc-corpo calc-corpo">${topo}
            <input type="search" class="calc-busca" id="calcBusca" placeholder="Buscar (Glasgow, PRAM, PECARN...)" autocomplete="off">
            <div class="in-lista proc-lista" id="calcLista"></div>
            <p class="proc-aviso">Os mesmos escores e calculadoras das condutas, num lugar só. Confira sempre com o quadro clínico.</p></div>`;
        calcListar("");
    } else {
        let corpo = "";
        if (x.escore) {
            let s = calcAcharEscore(x.conduta, x.escore);
            corpo = s ? htmlEscore(Object.assign({}, s.escore, { id: "calc_" + s.escore.id })) : "";
        } else if (typeof window[x.ferramenta] === "function") corpo = window[x.ferramenta]();
        let campos = x.peso ? `<div class="calc-paciente">
            <label>Peso (kg)<input type="number" inputmode="decimal" min="0" step="0.1" id="calcPeso" value="${e(calcLer("pesoInput"))}" placeholder="—"></label>
            ${x.idade ? `<label>Idade (anos)<input type="number" inputmode="decimal" min="0" step="any" id="calcIdade" value="${e(calcLerIdadeAnos())}" placeholder="—"></label>` : ""}
            </div>` : "";
        let cond = x.conduta && typeof condutasJR !== "undefined" && condutasJR[x.conduta];
        main.innerHTML = `<div class="proc-corpo calc-corpo">${topo}${campos}<div class="calc-ferramenta">${corpo}</div>
            ${cond ? `<button type="button" class="calc-conduta" data-calc-acao="conduta">📖 Abrir a conduta: ${e(cond.nome)}</button>` : ""}
            <p class="proc-aviso">Apoio à decisão: confira sempre com o quadro clínico. Nada é salvo.</p></div>`;
    }
    window.scrollTo(0, 0);
}

/* Nome da calculadora: o nome do escore (antes dos dois-pontos) em MAIÚSCULAS e negrito; a finalidade, depois, em letra normal (pedido do Dr. Jonas, 12/2026) */
/* Título da calculadora aberta (a lista em ícones usa calcTile) */
function calcNomeHtml(nome) {
    let k = String(nome).indexOf(": ");
    let cab = k < 0 ? nome : nome.slice(0, k), resto = k < 0 ? "" : nome.slice(k + 2);
    let forte = `<strong class="calc-nome-escore">${escaparHtml(cab.toLocaleUpperCase("pt-BR"))}</strong>`;
    return resto ? `${forte}: ${escaparHtml(resto)}` : forte;
}

/* Lista em ÍCONES por área (pedido do Dr. Jonas, 12/2026): [id, título, cor, ícone, ids]. Calculadora nova: pôr o id numa área. */
const CALC_TEMAS = [
    ["resp", "Respiratório", "#0a84ff", '<path d="M12 4v8M12 12c-1 1-3 1.5-4 1M12 12c1 1 3 1.5 4 1"/><path d="M8.5 6.5C6 7 4 10 4 14.5c0 2.5 1 4.5 3 4.5s3-1.5 3-4V8.5"/><path d="M15.5 6.5C18 7 20 10 20 14.5c0 2.5-1 4.5-3 4.5s-3-1.5-3-4V8.5"/>', ["wdf", "pram", "controle_asma", "crupe"]],
    ["neuro", "Neurologia e trauma", "#5856d6", '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3V4z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4z"/>', ["glasgow", "pecarn_menor", "pecarn_maior", "crise", "bms"]],
    ["infec", "Infecção e febre", "#ff9f0a", '<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z"/><path d="M9 12l2 2 4-4"/>', ["rochester", "phoenix", "mcisaac", "oma", "sinusite", "dengue", "kawasaki", "kawasaki_inc", "raiva", "tetano"]],
    ["hidra", "Hidratação e metabólico", "#34c759", '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>', ["desidratacao", "balanco", "cad_gravidade", "cad_edema", "cad_hidratacao", "cad_glicose", "cad_transicao"]],
    ["emerg", "Emergência e intoxicação", "#ff3b30", '<path d="M12 3 21 19H3z"/><path d="M12 9v5M12 17h.01"/>', ["anafilaxia", "queimados", "paracetamol"]],
    ["cardio", "Cardiovascular", "#ff2d55", '<path d="M3 12h4l2-4 3 8 2-4h7"/>', ["pa"]],
    ["neo", "Neonatologia", "#30b0c7", '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', ["ictericia"]]
];
function calcTile(x) {
    let t = CALC_TEMAS.find(m => m[4].includes(x.id)) || CALC_TEMAS[0];
    let k = String(x.nome).indexOf(": ");
    let cab = k < 0 ? x.nome : x.nome.slice(0, k), resto = k < 0 ? "" : x.nome.slice(k + 2);
    return `<button type="button" class="sva-icone calc-tile" data-calc="${x.id}"><span class="in-q grande" style="background:${t[2]}"><svg class="in-i" viewBox="0 0 24 24" aria-hidden="true">${t[3]}</svg></span><b>${escaparHtml(cab.toLocaleUpperCase("pt-BR"))}</b>${resto ? `<small>${escaparHtml(resto)}</small>` : ""}</button>`;
}
function calcListar(termo) {
    let lista = document.getElementById("calcLista"); if (!lista) return;
    let n = s => (typeof normalizar === "function" ? normalizar(s) : String(s).toLowerCase());
    let t = n(termo || "");
    let todos = CALCULADORAS.filter(calcDisponivel);
    lista.classList.add("calc-em-icones");
    if (t) {
        let itens = todos.filter(x => n(x.nome + " " + (x.conduta || "")).includes(t)).sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
        lista.innerHTML = itens.length ? `<div class="sva-grade">${itens.map(calcTile).join("")}</div>` : `<div class="calc-vazio">Nada encontrado.</div>`;
        return;
    }
    lista.innerHTML = CALC_TEMAS.map(m => {
        let itens = todos.filter(x => m[4].includes(x.id)).sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
        return itens.length ? `<h3 class="calc-grupo">${m[1]}</h3><div class="sva-grade">${itens.map(calcTile).join("")}</div>` : "";
    }).join("");
    /* segurança: calculadora sem área não some da tela */
    let soltas = todos.filter(x => !CALC_TEMAS.some(m => m[4].includes(x.id)));
    if (soltas.length) lista.innerHTML += `<h3 class="calc-grupo">Outras</h3><div class="sva-grade">${soltas.map(calcTile).join("")}</div>`;
}

function calcLer(id) { let c = document.getElementById(id); return c ? c.value : ""; }
/* idade do topo em anos, já convertida de dias/meses (campo "Idade (anos)" das calculadoras) */
function calcLerIdadeAnos() { return typeof idadeAnosCurta === "function" ? idadeAnosCurta() : ""; }
/* escreve no campo do topo da Prescrição e avisa quem escuta (cálculos e ferramentas das condutas) */
function calcEscrever(id, valor) {
    let c = document.getElementById(id); if (!c) return;
    c.value = valor;
    c.dispatchEvent(new Event("input", { bubbles: true }));
}

function calcDigitou(ev) {
    let t = ev.target;
    if (t.id === "calcBusca") calcListar(t.value);
    else if (t.id === "calcPeso" || t.id === "calcIdade") {
        if (t.id === "calcPeso") calcEscrever("pesoInput", t.value);
        else { let u = document.getElementById("idadeUnidade"); if (u) u.value = "anos"; calcEscrever("idadeInput", t.value); }
        /* as ferramentas da CAD leem o peso ao desenhar: redesenha só a ferramenta (o foco fica no campo) */
        let x = CALCULADORAS.find(c => c.id === calcAtual), caixa = document.querySelector("#tela-inicio .calc-ferramenta");
        if (x && x.ferramenta && x.ferramenta !== "ferramentaQueimados" && caixa) caixa.innerHTML = window[x.ferramenta]();
    }
    else if (t.closest && t.closest(".calc-balanco")) calcAtualizarBalanco();
}

function calcClique(ev) {
    let b = ev.target.closest("[data-calc],[data-calc-acao]"); if (!b) return;
    if (b.dataset.calc) { calcAtual = b.dataset.calc; paginaPasso("calc", calcAtual); calcDesenhar(); window.scrollTo(0, 0); return; }
    let a = b.dataset.calcAcao;
    if (a === "fechar") { calcAtual = null; if (typeof voltarDaPagina === "function") voltarDaPagina(); }
    else if (a === "lista") { if (!paginaVoltarUm()) { calcAtual = null; calcDesenhar(); } }
    else if (a === "conduta") {
        let x = CALCULADORAS.find(c => c.id === calcAtual);
        let main = document.querySelector("#tela-inicio main"); if (main) main.innerHTML = "";  /* evita ids repetidos com a conduta */
        calcAtual = null;
        if (typeof mostrarAppDoInicio === "function") mostrarAppDoInicio();
        if (x && typeof irParaConduta === "function") irParaConduta(x.conduta);
    }
    else if (a === "copiar-balanco") calcCopiarBalanco(b);
}

// ----- Balanço hídrico (veio dos Procedimentos, pedido do Dr. Jonas, 11/2026) -----
function calcBalancoHidrico() {
    let campo = (id, rot, un, ph) => `<label class="calc-campo"><span>${rot}</span><span class="calc-campo-linha"><input type="text" inputmode="decimal" id="${id}" placeholder="${ph}" autocomplete="off"><em>${un}</em></span></label>`;
    return `<div class="calc-balanco">
        <div class="escore-instrucao">👆 Digite os totais do período. O balanço e o débito urinário saem sozinhos.</div>
        <div class="calc-campos">
            ${campo("bhHoras", "Período", "h", "24")}
            ${campo("bhEntradas", "Entradas", "mL", "ex.: 1.250")}
            ${campo("bhSaidas", "Saídas", "mL", "ex.: 900")}
            ${campo("bhDiurese", "Diurese", "mL", "ex.: 480")}
            ${campo("bhPeso", "Peso", "kg", "ex.: 10")}
        </div>
        <div class="calc-resultados">
            <div class="calc-res"><span>Balanço hídrico</span><strong id="bhBalanco">—</strong></div>
            <div class="calc-res"><span>Débito urinário</span><strong id="bhDebito">—</strong></div>
        </div>
        <button type="button" class="proc-copiar calc-copiar" data-calc-acao="copiar-balanco">Copiar texto</button>
    </div>`;
}
/* "1.250" = mil duzentos e cinquenta; vírgula = decimal */
function calcNumero(id) {
    let t = calcLer(id).trim();
    if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, "");
    return parseFloat(t.replace(",", "."));
}
function calcContasBalanco() {
    let h = calcNumero("bhHoras"), e = calcNumero("bhEntradas"), s = calcNumero("bhSaidas"), d = calcNumero("bhDiurese"), p = calcNumero("bhPeso");
    let r = {};
    if (!isNaN(e) && !isNaN(s)) { let b = Math.round(e - s); r.balanco = (b > 0 ? "+" : "") + b; }
    if (!isNaN(d) && p > 0 && h > 0) r.debito = (d / p / h).toFixed(1).replace(".", ",");
    return r;
}
function calcAtualizarBalanco() {
    let r = calcContasBalanco();
    let b = document.getElementById("bhBalanco"), d = document.getElementById("bhDebito");
    if (b) b.textContent = r.balanco ? r.balanco + " mL" : "—";
    if (d) d.textContent = r.debito ? r.debito + " mL/kg/h" : "—";
}
function calcCopiarBalanco(botao) {
    let r = calcContasBalanco();
    if (!r.balanco) { let f = document.getElementById(isNaN(calcNumero("bhEntradas")) ? "bhEntradas" : "bhSaidas"); if (f) f.focus(); return; }
    let v = id => calcLer(id).trim();
    let linhas = ["BALANÇO HÍDRICO", ""];
    if (v("bhHoras")) linhas.push(`- Período: ${v("bhHoras")} h`);
    linhas.push(`- Entradas: ${v("bhEntradas")} mL`, `- Saídas: ${v("bhSaidas")} mL`);
    if (v("bhDiurese")) linhas.push(`- Diurese: ${v("bhDiurese")} mL`);
    if (v("bhPeso")) linhas.push(`- Peso: ${v("bhPeso")} kg`);
    linhas.push("", `Balanço hídrico: ${r.balanco} mL.` + (r.debito ? ` Débito urinário: ${r.debito} mL/kg/h.` : ""));
    let t = linhas.join("\n");
    let ok = () => { botao.textContent = "✓ Copiado"; setTimeout(() => { botao.textContent = "Copiar texto"; }, 1500); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok).catch(() => { if (typeof procCopiarAntigo === "function") procCopiarAntigo(t, ok); });
    else if (typeof procCopiarAntigo === "function") procCopiarAntigo(t, ok);
}

// Item na tela inicial (Pediatria), logo depois de "Descrição de procedimentos" (ou de "Condutas").
if (calculadorasAtivo() && typeof INICIO_PEDIATRIA !== "undefined" && !INICIO_PEDIATRIA.some(i => i.d === "calculadoras")) {
    INICIO_ICONES.calculadora = CALC_ICONES.calc;
    let ref = INICIO_PEDIATRIA.findIndex(i => i.d === "procedimentos");
    if (ref < 0) ref = INICIO_PEDIATRIA.findIndex(i => i.d === "condutas");
    INICIO_PEDIATRIA.splice(ref + 1, 0, { d: "calculadoras", ic: "calculadora", cor: "#0a84ff", t: "Calculadoras e escores", s: "Glasgow, PRAM, PECARN, balanço hídrico..." });
    if (typeof irDoInicio === "function") {
        let original = window.irDoInicio;
        window.irDoInicio = function (destino) {
            if (destino === "calculadoras") { abrirCalculadoras(); return; }
            return original.apply(this, arguments);
        };
    }
}
