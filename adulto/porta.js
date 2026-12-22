// =====================================================
// PORTA DO ADULTO — o ÚNICO arquivo do adulto que o index.html carrega na abertura (aprovado pelo Dr. Jonas, 12/2026:
// o Adulto pode crescer sem deixar a abertura do app mais lenta).
//
// Aqui ficam só: a trava (ADULTO_LIBERADO), a lista das áreas prontas (o que é clicável na tela inicial) e a lista dos arquivos.
// Os arquivos de ADULTO_ARQUIVOS entram depois que a tela inicial aparece (adultoPreparar, chamado por mostrarInicio em js/inicio.js),
// na ordem da lista. No oficial, enquanto ADULTO_LIBERADO = false, NADA do adulto é baixado.
// Sem internet: os mesmos arquivos ficam salvos pelo sw.js (ARQUIVOS_ADULTO).
//
// ARQUIVO NOVO DO ADULTO: acrescentar em ADULTO_ARQUIVOS (aqui) e em ARQUIVOS_ADULTO (sw.js), nunca no index.html.
// LIBERAR PARA TODOS: trocar ADULTO_LIBERADO aqui E no sw.js (testes/verificar-adulto.js acusa se ficarem diferentes).
// Carregado depois de js/inicio.js. Nenhuma dose aqui.
// =====================================================
const ADULTO_LIBERADO = false;

/* mesma chave de ADULTO_AREAS (adulto/adulto.js, sala-vermelha.js, atalhos.js) e do "d" de INICIO_ADULTO (js/inicio.js) */
const ADULTO_AREAS_PRONTAS = ["prescricao", "exame", "sala_vermelha", "atalhos"];

/* a ordem importa: registro → categorias → unificar → menu → adulto.js → páginas */
const ADULTO_ARQUIVOS = [
    "adulto/medicamentos/registro.js",
    "adulto/medicamentos/exame_fisico.js",
    "adulto/medicamentos/sintomaticos.js",
    "adulto/medicamentos/antiemeticos.js",
    "adulto/medicamentos/antialergicos.js",
    "adulto/medicamentos/respiratorio.js",
    "adulto/medicamentos/dermatologico.js",
    "adulto/medicamentos/urologico.js",
    "adulto/medicamentos/musculo.js",
    "adulto/medicamentos/gastro.js",
    "adulto/medicamentos/neuro.js",
    "adulto/medicamentos/gineco.js",
    "adulto/medicamentos/oftalmo_orl.js",
    "adulto/medicamentos/miscelanea.js",
    "adulto/medicamentos/cardio.js",
    "adulto/medicamentos/emergencia.js",
    "adulto/medicamentos/metabolico.js",
    "adulto/medicamentos/antibioticos_ev.js",
    "adulto/medicamentos/unificar.js",
    "adulto/menu.js",
    "adulto/adulto.js",
    "adulto/sala-vermelha.js",
    "adulto/atalhos.js"
];

function adultoAtivo() {
    return ADULTO_LIBERADO || (typeof MODO_TESTE !== "undefined" && MODO_TESTE);
}

/* aparelho (cópia própria do adulto): tablet abre os atalhos em painel; celular não tem atalhos */
function adultoEhTablet() {
    let toque = /Android|iPad/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    return toque && Math.min(screen.width, screen.height) >= 600;
}
function adultoEhCelular() { return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) && !adultoEhTablet(); }
function atalhosAdDisponivel() { return adultoAtivo() && !adultoEhCelular(); }

function adultoTemArea(area) {
    return adultoAtivo() && ADULTO_AREAS_PRONTAS.includes(area) && (area !== "atalhos" || atalhosAdDisponivel());
}

// ===== Carregar os arquivos =====
let adultoFeitos = 0;          /* quantos arquivos da lista já entraram; se a internet cair no meio, continua daqui (nunca roda o mesmo duas vezes) */
let adultoCarga = null;        /* carga em andamento */
let adultoAreaEsperando = null; /* área tocada antes de terminar de carregar */

function adultoPronto() { return adultoFeitos >= ADULTO_ARQUIVOS.length; }

function adultoCarregar() {
    if (adultoPronto()) return Promise.resolve();
    if (adultoCarga) return adultoCarga;
    /* baixa todos ao mesmo tempo, mas roda um por um, na ordem */
    ADULTO_ARQUIVOS.slice(adultoFeitos).forEach(arq => {
        let l = document.createElement("link");
        l.rel = "preload"; l.as = "script"; l.href = arq;
        l.onload = l.onerror = () => l.remove();
        document.head.appendChild(l);
    });
    let proximo = () => adultoPronto() ? Promise.resolve() : new Promise((ok, falhou) => {
        let s = document.createElement("script");
        s.src = ADULTO_ARQUIVOS[adultoFeitos];
        s.onload = () => { adultoFeitos++; ok(); };
        s.onerror = () => { s.remove(); falhou(new Error("não carregou: " + ADULTO_ARQUIVOS[adultoFeitos])); };
        document.body.appendChild(s);
    }).then(proximo);
    adultoCarga = proximo().finally(() => { adultoCarga = null; });
    return adultoCarga;
}

/* tela inicial apareceu: deixa ela desenhar primeiro e carrega o adulto por trás. Sem internet, tenta de novo na próxima vez */
function adultoPreparar() {
    if (!adultoAtivo() || adultoPronto()) return;
    setTimeout(() => { adultoCarregar().catch(e => console.warn("[JR MED] Adulto:", e.message)); }, 300);
}

// ===== Abrir uma área (tela inicial → Adulto) =====
function abrirAdulto(area) {
    if (!adultoTemArea(area)) return;
    if (adultoPronto()) { adultoAviso(null); adultoAbrirArea(area); return; }
    adultoAreaEsperando = area;
    adultoAviso("carregando");
    adultoCarregar().then(() => {
        let a = adultoAreaEsperando; adultoAreaEsperando = null;
        if (!a) return;
        adultoAviso(null);
        if (!adultoNaTelaInicial()) return;   /* a pessoa já foi para outra tela: não puxa de volta */
        /* a janela de Atalhos do computador só abre com um toque recente: se demorou, pede outro toque */
        if (a === "atalhos" && !adultoEhTablet() && navigator.userActivation && !navigator.userActivation.isActive) { adultoAviso("pronto"); return; }
        adultoAbrirArea(a);
    }).catch(e => {
        console.warn("[JR MED] Adulto:", e.message);
        if (adultoAreaEsperando) adultoAviso(adultoNaTelaInicial() ? "falhou" : null);
    });
}
function adultoNaTelaInicial() {
    let t = document.getElementById("tela-inicio");
    return !!t && t.style.display === "flex" && !!t.querySelector('[data-ir^="adulto-"]');
}

/* aviso pequeno no pé da tela inicial (não cobre a tela nem entra no caminho do botão voltar) */
function adultoAviso(tipo) {
    let velho = document.getElementById("adulto-aviso");
    if (velho) velho.remove();
    if (!tipo) return;
    let texto = {
        carregando: "Carregando a parte Adulto...",
        pronto: "Pronto. Toque em Atalhos de novo.",
        falhou: "Não foi possível carregar a parte Adulto. Confira a internet."
    }[tipo];
    let d = document.createElement("div");
    d.id = "adulto-aviso"; d.setAttribute("role", "status");
    d.innerHTML = `<span>${texto}</span>` + (tipo === "falhou" ? '<button type="button" data-ad-tentar>Tentar de novo</button>' : "")
        + '<button type="button" data-ad-fechar aria-label="Fechar aviso">✕</button>';
    d.addEventListener("click", ev => {
        if (ev.target.closest("[data-ad-tentar]")) { abrirAdulto(adultoAreaEsperando); return; }
        if (ev.target.closest("[data-ad-fechar]")) { adultoAreaEsperando = null; adultoAviso(null); }
    });
    (document.getElementById("tela-inicio") || document.body).appendChild(d);
}
