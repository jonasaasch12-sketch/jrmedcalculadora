// =====================================================
// PARTE ADULTO — a página do adulto, aberta pelo bloco "Adulto" da tela inicial (estrutura criada em 12/2026,
// pedido do Dr. Jonas). Página própria, no modelo das outras (procModoPagina, js/procedimentos.js):
// tarja azul, subtítulo do app e só o "Início" para voltar.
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
function abrirAdulto() {
    if (!adultoAtivo()) return;
    if (typeof mostrarInicio === "function") mostrarInicio();
    let tela = document.getElementById("tela-inicio");
    if (!tela) return;
    if (!adultoEscutando) { adultoEscutando = true; tela.addEventListener("click", adultoClique); }
    adultoDesenhar();
}

function adultoDesenhar() {
    let main = document.querySelector("#tela-inicio main"), e = escaparHtml;
    if (!main) return;
    if (typeof procModoPagina === "function") procModoPagina();
    let ic = nome => (typeof inIcone === "function" ? inIcone(nome) : "");
    let itens = (typeof INICIO_ADULTO !== "undefined" ? INICIO_ADULTO : []).map(i =>
        `<div class="in-row ad-item">${typeof inQuad === "function" ? inQuad(i.ic, "var(--in-adu)") : ""}<div class="in-tx">${e(i.t)}<small>${e(i.s)}</small></div><span class="in-d">Em breve</span></div>`).join("");
    main.innerHTML = `<div class="ad-corpo">
        <div class="cond-inicio-linha"><button type="button" class="cond-btn-inicio" data-ad-acao="fechar" title="Voltar à tela inicial">${ic("casa")}Início</button></div>
        <h1>Adulto</h1>
        <p class="ad-dica">Clínica médica e emergência do adulto. Esta parte está em construção: por enquanto nada aqui prescreve.</p>
        <div class="in-lista">${itens}</div>
        <p class="proc-aviso">Versão de teste: só os administradores veem esta página.</p>
    </div>`;
    window.scrollTo(0, 0); main.scrollTop = 0;
}

function adultoClique(ev) {
    let b = ev.target.closest("[data-ad-acao]"); if (!b) return;
    if (b.dataset.adAcao === "fechar" && typeof voltarDaPagina === "function") voltarDaPagina();
}
