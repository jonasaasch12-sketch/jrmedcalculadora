// =====================================================
// PARTE ADULTO — as telas do adulto, abertas DIRETO pelos itens do bloco "Adulto" da tela inicial
// (pedido do Dr. Jonas, 12/2026: tocar em "Prescrição" leva direto à Prescrição do adulto, sem página intermediária).
// Cada área que já existe está em ADULTO_AREAS; as outras continuam "Em breve" na tela inicial.
// Telas no modelo das outras páginas (procModoPagina, js/procedimentos.js): tarja azul, subtítulo do app e só o "Início" para voltar.
//
// SÓ NO TESTE até o Dr. Jonas liberar: ADULTO_LIBERADO = false. No oficial o bloco continua "Em breve"
// e nada abre (a trava é aqui no código: adultoAtivo()).
//
// Dados próprios: farmaciaAdulto (adulto/medicamentos/registro.js), categoriasAdulto (adulto/menu.js)
// e carrinhoAdulto (abaixo). Nunca usar farmaciaJR, categorias, carrinhoPrescricao, GRUPOS_CARDS
// nem instanciasRenderizadas (são da pediatria).
// Carregado depois de js/inicio.js e js/procedimentos.js (usa mostrarInicio, procModoPagina, voltarDaPagina, inIcone, escaparHtml).
// =====================================================
const ADULTO_LIBERADO = false;

/* receita do adulto: separada da receita da pediatria (carrinhoPrescricao) */
let carrinhoAdulto = [];

function adultoAtivo() {
    return ADULTO_LIBERADO || (typeof MODO_TESTE !== "undefined" && MODO_TESTE);
}

let adultoEscutando = false;

/* Áreas do adulto que já têm tela (a chave é o "d" do item em INICIO_ADULTO, js/inicio.js) */
const ADULTO_AREAS = {
    prescricao: () => adultoDesenharPrescricao()
};

function adultoTemArea(area) {
    return adultoAtivo() && !!ADULTO_AREAS[area];
}

function abrirAdulto(area) {
    if (!adultoTemArea(area)) return;
    if (typeof mostrarInicio === "function") mostrarInicio();
    let tela = document.getElementById("tela-inicio");
    if (!tela || !document.querySelector("#tela-inicio main")) return;
    if (!adultoEscutando) { adultoEscutando = true; tela.addEventListener("click", adultoClique); }
    if (typeof procModoPagina === "function") procModoPagina();
    ADULTO_AREAS[area]();
    window.scrollTo(0, 0);
}

/* Prescrição do adulto: menu próprio (categoriasAdulto) e remédios próprios (farmaciaAdulto). Ainda sem nenhum remédio. */
function adultoDesenharPrescricao() {
    let main = document.querySelector("#tela-inicio main"), e = escaparHtml;
    let ic = nome => (typeof inIcone === "function" ? inIcone(nome) : "");
    let cats = (typeof categoriasAdulto !== "undefined" ? categoriasAdulto : []);
    let lista = cats.length
        ? `<div class="in-lista">${cats.map(c => `<div class="in-row"><div class="in-tx">${e(c.titulo || "")}<small>${(c.patologias || []).length} seção(ões)</small></div></div>`).join("")}</div>`
        : `<div class="ad-vazio">Nenhum remédio do adulto cadastrado ainda. Os primeiros cards vão aparecer aqui.</div>`;
    main.innerHTML = `<div class="ad-corpo">
        <div class="cond-inicio-linha"><button type="button" class="cond-btn-inicio" data-ad-acao="fechar" title="Voltar à tela inicial">${ic("casa")}Início</button></div>
        <div class="ad-area">Adulto</div>
        <h1>Prescrição</h1>
        ${lista}
        <p class="proc-aviso">Versão de teste: só os administradores veem esta tela.</p>
    </div>`;
    main.scrollTop = 0;
}

function adultoClique(ev) {
    let b = ev.target.closest("[data-ad-acao]"); if (!b) return;
    if (b.dataset.adAcao === "fechar" && typeof voltarDaPagina === "function") voltarDaPagina();
}
