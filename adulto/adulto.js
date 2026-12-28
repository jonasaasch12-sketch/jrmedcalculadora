// =====================================================
// PARTE ADULTO — as telas do adulto, abertas DIRETO pelos itens do bloco "Adulto" da tela inicial
// (pedido do Dr. Jonas, 12/2026: tocar em "Prescrição" leva direto à Prescrição do adulto, sem página intermediária).
// Cada área que já existe está em ADULTO_AREAS; as outras continuam "Em breve" na tela inicial.
// PADRÃO ÚNICO (regra do Dr. Jonas, 12/2026): a Prescrição do adulto é uma CÓPIA da Prescrição da pediatria (mesmas peças, mesmas classes,
// mesma aparência no computador e no celular). Só os dados são outros. Ela mora num contêiner próprio (#aplicativo-adulto) e os estilos
// da pediatria ganham uma cópia para ele na hora (adultoCopiarEstilos): mudou a aparência da pediatria, muda a do adulto junto.
//
// SÓ NO TESTE até o Dr. Jonas liberar: ADULTO_LIBERADO = false (adulto/porta.js, que também carrega este arquivo). No oficial o bloco continua "Em breve"
// e nada abre (a trava é aqui no código: adultoAtivo()).
//
// Dados próprios: farmaciaAdulto (adulto/medicamentos/registro.js), categoriasAdulto (adulto/menu.js)
// e carrinhoAdulto (abaixo). Nunca usar farmaciaJR, categorias, carrinhoPrescricao, GRUPOS_CARDS
// nem instanciasRenderizadas (são da pediatria).
// Carregado depois de js/inicio.js (usa mostrarInicio, inIcone, escaparHtml, textoReceitaDeItens, textoNaoPrescreve, travarBotoesCard).
// =====================================================
/* receita do adulto: separada da receita da pediatria (carrinhoPrescricao) */
let carrinhoAdulto = [];

let adultoEscutando = false;

/* Áreas do adulto que já têm tela: pôr a chave também em ADULTO_AREAS_PRONTAS (adulto/porta.js) (a chave é o "d" do item em INICIO_ADULTO, js/inicio.js) */
const ADULTO_AREAS = {
    prescricao: () => adultoDesenharPrescricao(),
    /* tela inicial → Adulto → "Exame físico e orientações": abre a Prescrição já na categoria Exame Físico (igual à pediatria, irParaCategoria) */
    exame: () => { adultoDesenharPrescricao(); let c = adultoTela && adultoTela.querySelector("#ad-cat-exame-fisico"); if (c) adultoIrPara(c, c.querySelector(".section-header")); }
};

/* ---------- Estilo: o mesmo da pediatria ----------
   Cada regra de CSS da Prescrição da pediatria (#aplicativo-principal, #app-container, #modalCarrinho...) ganha uma cópia com os nomes do adulto.
   Feito uma vez, na 1ª abertura, lendo as folhas de estilo já carregadas: não existe CSS do adulto escrito à mão para manter. */
const ADULTO_TROCAS_CSS = [
    ["#aplicativo-principal", "#aplicativo-adulto"], ["#app-container", "#ad-app-container"], ["#modalCarrinho", "#ad-modalCarrinho"],
    ["#listaCarrinho", "#ad-listaCarrinho"], ["#idadeInput", "#ad-idadeInput"], ["#pesoInput", "#ad-pesoInput"], ["#idadeUnidade", "#ad-idadeUnidade"],
    ["#btnNovoPaciente", "#ad-btnNovoPaciente"], ["#btnAlergiaToggle", "#ad-btnAlergiaToggle"], ["#searchInput", "#ad-searchInput"],
    ["#alergiaInput", "#ad-alergiaInput"], ["#sidebar-menu", "#ad-sidebar-menu"], ["#bottom-menu", "#ad-bottom-menu"], ["#barraAbas", "#ad-barraAbas"],
    ["#btnAbrirCarrinho", "#ad-btnAbrirCarrinho"], ["#cartBadgeCount", "#ad-cartBadgeCount"], ["#avisoPesoIdade", "#ad-avisoPesoIdade"],
    ["#buscaResumo", "#ad-buscaResumo"], ["#tabInicio", "#ad-tabInicio"], ["#abasModo", "#ad-abasModo"], ["#slotAbas", "#ad-slotAbas"],
    [".receita-vazia", ".ad-receita-vazia"], [".modo-condutas", ".ad-modo-condutas"]
];
let adultoEstiloPronto = false;
function adultoTrocarSeletor(sel) {
    let partes = [], prof = 0, atual = "";
    for (let ch of sel) { if (ch === "(") prof++; if (ch === ")") prof--; if (ch === "," && !prof) { partes.push(atual); atual = ""; } else atual += ch; }
    partes.push(atual);
    let novas = partes.map(p => {
        let t = p, mudou = false;
        ADULTO_TROCAS_CSS.forEach(([de, para]) => {
            let re = new RegExp(de.replace(/[.#-]/g, "\\$&") + "(?![\\w-])", "g");
            if (re.test(t)) { mudou = true; t = t.replace(re, para); }
        });
        return mudou ? t.trim() : null;
    }).filter(Boolean);
    return novas.length ? novas.join(", ") : null;
}
/* VERDE DO ADULTO (pedido do Dr. Jonas, 12/2026): a pediatria é azul, o adulto é verde (o mesmo verde do bloco Adulto da tela inicial,
   --in-adu #30b0a0), para ninguém confundir as áreas. Na cópia dos estilos, todo azul vira verde com o MESMO brilho
   (mesmo contraste com o texto branco ou escuro). O resto (cinzas, vermelhos de alerta, cores das categorias) fica igual. */
const ADULTO_MATIZ_VERDE = 173 / 360;
function adultoLum(r, g, b) { let f = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); }
function adultoHslRgb(h, s, l) {
    let q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    let c = t => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
    return [c(h + 1 / 3), c(h), c(h - 1 / 3)].map(x => Math.round(x * 255));
}
function adultoParaVerde(r, g, b) {
    let R = r / 255, G = g / 255, B = b / 255, mx = Math.max(R, G, B), mn = Math.min(R, G, B), l = (mx + mn) / 2, d = mx - mn;
    if (d < 0.0001) return null;
    let s = d / (1 - Math.abs(2 * l - 1)), h = mx === R ? ((G - B) / d) % 6 : mx === G ? (B - R) / d + 2 : (R - G) / d + 4;
    h = ((h / 6) + 1) % 1;
    if (h < 0.53 || h > 0.70 || s < 0.35) return null;           /* só os azuis */
    let alvo = adultoLum(r, g, b), lo = 0, hi = 1, cor = [r, g, b];
    for (let i = 0; i < 22; i++) { let m = (lo + hi) / 2; cor = adultoHslRgb(ADULTO_MATIZ_VERDE, s, m); if (adultoLum(...cor) < alvo) lo = m; else hi = m; }
    return cor;
}
function adultoVerde(texto) {
    return texto
        .replace(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)\s*(?:[,/]\s*([\d.]+%?))?\s*\)/g, (t, r, g, b, a) => {
            let v = adultoParaVerde(+r, +g, +b); if (!v) return t;
            return a !== undefined ? `rgba(${v.join(", ")}, ${a})` : `rgb(${v.join(", ")})`;
        })
        .replace(/#([0-9a-f]{6}|[0-9a-f]{3})\b/gi, (t, h) => {
            if (h.length === 3) h = h.split("").map(x => x + x).join("");
            let v = adultoParaVerde(parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)); if (!v) return t;
            return "#" + v.map(x => x.toString(16).padStart(2, "0")).join("");
        });
}
/* variáveis de cor (--p-azul, --p-tarja, --p-botao...): o adulto ganha a sua versão verde, valendo só dentro de #aplicativo-adulto */
function adultoVariaveisVerdes(r) {
    let decl = [];
    for (let i = 0; i < r.style.length; i++) {
        let nome = r.style[i]; if (!nome.startsWith("--")) continue;
        let valor = r.style.getPropertyValue(nome), verde = adultoVerde(valor);
        /* variável feita de outra (--primary: var(--p-azul)) é repetida no adulto, para ler o verde de lá */
        if (verde !== valor || /var\(--/.test(valor)) decl.push(`${nome}:${verde}`);
    }
    if (!decl.length) return "";
    let partes = r.selectorText.split(",").map(p => p.trim().replace(/^:root$/, "html") + " #aplicativo-adulto");
    return partes.join(", ") + "{" + decl.join(";") + "}\n";
}
/* regra da pediatria sem id (ex.: .dose-fonte, .sidebar-link.aberto) que pinta de azul: o adulto ganha só as cores, em verde, dentro de #aplicativo-adulto */
function adultoAzuisSoltos(r) {
    let decl = [];
    for (let i = 0; i < r.style.length; i++) {
        let nome = r.style[i]; if (nome.startsWith("--")) continue;
        let valor = r.style.getPropertyValue(nome), verde = adultoVerde(valor);
        if (verde !== valor) decl.push(`${nome}:${verde}${r.style.getPropertyPriority(nome) ? " !important" : ""}`);
    }
    if (!decl.length) return "";
    let partes = r.selectorText.split(",").map(p => p.trim()).filter(p => !/#tela-inicio|#aplicativo-adulto|:root/.test(p)).map(p => {
        let m = p.match(/^((?:html|body)[^\s>+~]*)\s*(.*)$/);
        return m ? (m[2] ? `${m[1]} #aplicativo-adulto ${m[2]}` : null) : `#aplicativo-adulto ${p}`;
    }).filter(Boolean);
    return partes.length ? partes.join(", ") + "{" + decl.join(";") + "}\n" : "";
}
function adultoCopiarRegras(regras) {
    let out = "";
    for (let r of regras) {
        if (r.type === 1) {
            let s = adultoTrocarSeletor(r.selectorText);
            if (s) out += s + "{" + adultoVerde(r.style.cssText) + "}\n";
            else out += adultoVariaveisVerdes(r) + adultoAzuisSoltos(r);
        }
        else if (r.type === 4) { let d = adultoCopiarRegras(r.cssRules); if (d) out += "@media " + r.media.mediaText + "{\n" + d + "}\n"; }
        else if (r.type === 12) { let d = adultoCopiarRegras(r.cssRules); if (d) out += "@supports " + r.conditionText + "{\n" + d + "}\n"; }
    }
    return out;
}
function adultoCopiarEstilos() {
    if (adultoEstiloPronto) return;
    adultoEstiloPronto = true;
    let css = "";
    for (let folha of document.styleSheets) { let regras; try { regras = folha.cssRules; } catch (e) { continue; } if (regras) css += adultoCopiarRegras(regras); }
    let tag = document.createElement("style"); tag.id = "ad-estilo-pediatria"; tag.textContent = css;
    document.head.appendChild(tag);
}

/* ---------- Abrir e fechar ---------- */
let adultoPaciente = {};
let adultoEscolhas = {};      /* id do card → opção escolhida (cards com "opcoes", ex.: EV ou IM) */
let adultoFichasAbertas = new Set();
let adultoTela = null;        /* #aplicativo-adulto: só existe no documento enquanto está aberto */
let adultoGuardaConfig = null; /* o Menu (configurações) da pediatria vem emprestado enquanto o adulto está aberto */

/* chamado por abrirAdulto (adulto/porta.js), com todos os arquivos já carregados */
function adultoAbrirArea(area) {
    if (!adultoTemArea(area) || !ADULTO_AREAS[area]) return;
    if (typeof mostrarInicio === "function") mostrarInicio();
    adultoCopiarEstilos();
    ADULTO_AREAS[area]();
}

function adultoMostrarTela(html) {
    adultoFecharTela();
    let ped = document.getElementById("aplicativo-principal"), inicio = document.getElementById("tela-inicio");
    adultoTela = document.createElement("div");
    adultoTela.id = "aplicativo-adulto"; adultoTela.setAttribute("data-nosnippet", "");
    adultoTela.innerHTML = html;
    /* antes da pediatria no documento: as medidas da pediatria (altura do topo) leem a tarja visível, que é esta */
    if (ped && ped.parentNode) ped.parentNode.insertBefore(adultoTela, ped); else document.body.appendChild(adultoTela);
    let faixa = ped && ped.querySelector(".faixa-teste");
    if (faixa) adultoTela.insertBefore(faixa.cloneNode(true), adultoTela.firstChild);
    let painel = document.getElementById("painelConfig"), fundo = document.getElementById("configOverlay");
    if (painel && fundo) { adultoGuardaConfig = { painel, fundo, pai: painel.parentNode, depois: painel.nextSibling }; adultoTela.appendChild(fundo); adultoTela.appendChild(painel); }
    if (inicio) inicio.style.display = "none";
    if (ped) ped.style.display = "none";
    document.body.classList.remove("na-tela-inicio");
    adultoTela.addEventListener("click", adultoClique);
    adultoTela.addEventListener("input", adultoDigitou);
    try { history.pushState({ modo: "adulto" }, "", location.href); } catch (e) { }
    adultoAtualizarTopo();
    window.scrollTo(0, 0);
}

function adultoFecharTela() {
    if (!adultoTela) return;
    if (adultoGuardaConfig) {
        let g = adultoGuardaConfig; adultoGuardaConfig = null;
        if (typeof fecharConfig === "function") fecharConfig();
        g.pai.insertBefore(g.fundo, g.depois); g.pai.insertBefore(g.painel, g.depois);
    }
    adultoTela.remove(); adultoTela = null;
    document.body.classList.remove("ad-receita-vazia");
}

/* a tela inicial voltou (Início, logotipo, botão voltar do celular): o adulto sai */
function adultoVoltarInicio() {
    try { if (history.state && history.state.modo === "adulto") { history.back(); return; } } catch (e) { }
    if (typeof mostrarInicio === "function") mostrarInicio();
}
/* a tela inicial ou a pediatria apareceu (Início, logotipo, voltar do celular, item do menu): o adulto sai */
(function () {
    if (!window.MutationObserver) return;
    let olhar = () => {
        if (!adultoTela) return;
        let visivel = id => { let el = document.getElementById(id); return el && el.style.display && el.style.display !== "none"; };
        if (visivel("tela-inicio") || visivel("aplicativo-principal")) adultoFecharTela();
    };
    let obs = new MutationObserver(olhar);
    ["tela-inicio", "aplicativo-principal"].forEach(id => { let el = document.getElementById(id); if (el) obs.observe(el, { attributes: true, attributeFilter: ["style"] }); });
})();
window.addEventListener("popstate", ev => { if (adultoTela && !(ev.state && ev.state.modo === "adulto") && typeof mostrarInicio === "function") mostrarInicio(true); });
window.addEventListener("resize", () => { if (adultoTela) adultoAtualizarTopo(); });

/* mesma medida da pediatria (atualizarAlturaTopo): altura da tarja + faixa do paciente, usada pela lateral e pela rolagem */
function adultoAtualizarTopo() {
    if (!adultoTela) return;
    let h = adultoTela.querySelector(".header-banner"), p = adultoTela.querySelector(".control-panel");
    if (!h || !p) return;
    let hh = h.getBoundingClientRect().height, hp = p.getBoundingClientRect().height;
    document.documentElement.style.setProperty("--altura-header", hh + "px");
    document.documentElement.style.setProperty("--altura-topo", (hh + hp) + "px");
}

/* ---------- Prescrição do adulto (cópia da Prescrição da pediatria) ---------- */
const ADULTO_FICHA_CAMPOS = [
    ["apresentacoes", "Apresentações/Concentrações"], ["indicacoes", "Indicações"], ["dose", "Dose"], ["doseMaxima", "Dose máxima"],
    ["via", "Via"], ["intervalo", "Intervalo"], ["reconstituicao", "Reconstituição"], ["diluicao", "Diluição"], ["infusao", "Infusão"],
    ["gestacao", "Gestação e lactação"], ["idosos", "Idosos"], ["contraindicacoes", "Contraindicações"],
    ["efeitosAdversos", "Efeitos adversos importantes"], ["interacoes", "Interações importantes"],
    ["ajusteRenal", "Ajuste na insuficiência renal"], ["ajusteHepatico", "Ajuste na insuficiência hepática"],
    ["conservacao", "Conservação"], ["fonteRevisao", "Fonte / Data de revisão"]
];
const AD_SVG = d => `<svg class="p-ic" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;

function adultoNum(v) { let n = parseFloat(String(v || "").replace(",", ".")); return isNaN(n) ? undefined : n; }

/* Chave do card na tela = "id" ou "id@opção" (menu: o card abre já naquele botão; adulto/medicamentos/unificar.js).
   A escolha do botão vale para aquele lugar da tela (adultoEscolhas[chave]). */
function adultoIdDaChave(chave) { return String(chave || "").split("@")[0]; }
function adultoOpcao(chave) {
    let m = farmaciaAdulto[adultoIdDaChave(chave)];
    if (!m || !m.opcoes || !m.opcoes.length) return undefined;
    let padrao = String(chave).split("@")[1], ids = m.opcoes.map(o => o.id);
    /* "@?" = card da lista da busca: começa sem nada marcado (pedido do Dr. Jonas, 12/2026); null = nenhum botão escolhido */
    if (padrao === "?") return null;
    if (padrao && padrao[0] === "!") return ids.includes(padrao.slice(1)) ? padrao.slice(1) : null;  /* "@!opção" = escolhido na busca (não mistura com o menu) */
    return adultoEscolhas[chave] || (ids.includes(padrao) ? padrao : ids[0]);
}
function adultoCalc(chave) {
    let m = farmaciaAdulto[adultoIdDaChave(chave)];
    if (String(chave).startsWith("busca:")) return { v: "—", r: "ATENÇÃO: Escolha uma das opções acima." };
    let opcao = adultoOpcao(chave);
    if (opcao === null) return { v: "—", r: "ATENÇÃO: Escolha uma das opções acima." };
    try { let o = m.calc(Object.assign({}, adultoPaciente), opcao) || {}; return { v: String(o.v || ""), r: String(o.r || "") }; }
    catch (err) { return { v: "Erro", r: "Erro de cálculo." }; }
}
function adultoHtmlTexto(t) { return escaparHtml(t).replace(/\n/g, "<br>"); }
function adultoCor(c) { return c.corHex || (typeof CORES_CATEGORIA !== "undefined" && CORES_CATEGORIA[c.cor]) || "#0284c7"; }
function adultoIcone(c) { return typeof iconeCategoria === "function" ? iconeCategoria(c.icone || c.id.replace(/^ad-/, "")) : ""; }
function adultoEhHosp(nome) { return /hospitalar/i.test(nome || ""); }

function adultoHtmlCard(chave, busca) {
    let id = adultoIdDaChave(chave), m = farmaciaAdulto[id], e = escaparHtml; if (!m) return "";
    let o = adultoCalc(chave);
    let inj = /^VIA (ENDOVENOSA|INTRAMUSCULAR|SUBCUT)/i.test(o.r.trim()) && typeof ICONE_SERINGA !== "undefined" ? ICONE_SERINGA : "";
    let escolhida = adultoOpcao(chave) || null, temOpcoes = !!(m.opcoes && m.opcoes.length);
    /* card unido: indicação, ficha e apresentação mudam com o botão escolhido (em branco: só o nome e os botões) */
    let vis = (m.vista && escolhida) ? (m.vista(escolhida) || m) : m;
    let emBranco = temOpcoes && !escolhida;  /* card da busca sem botão escolhido: indicação, dose e ficha aparecem depois do toque */
    let d = emBranco ? {} : (vis.detalhes || {}), ficha = emBranco ? {} : (vis.ficha || {});
    /* Botões de via (EV | IM): os mesmos do card agrupado da pediatria (.med-card-grupo .grupo-vias), logo abaixo do nome. */
    let chips = temOpcoes ? `<div class="grupo-vias" role="group" aria-label="Via">${m.opcoes.map(op =>
        `<button type="button" class="grupo-via${op.id === escolhida ? " on" : ""}" data-ad-acao="opcao" data-ad-opcao="${e(op.id)}">${e(op.rotulo)}</button>`).join("")}</div>` : "";
    let quadro = d.dose ? `<div class="dose-fonte">📚 <b>Dose preconizada:</b> ${e(d.dose)}${ficha.fonteRevisao ? `<div class="dose-fonte-ref"><b>Fonte:</b> ${e(ficha.fonteRevisao)}</div>` : ""}</div>` : "";
    let info = (d.indicacao || d.atencao) ? `<dl class="med-detalhes">${d.indicacao ? `<dt>Indicação</dt><dd>${e(d.indicacao)}</dd>` : ""}${d.atencao ? `<dt class="det-atencao">⚠️ Atenção</dt><dd class="det-atencao">${e(d.atencao)}</dd>` : ""}</dl>` : "";
    let linhas = ADULTO_FICHA_CAMPOS.filter(([k]) => ficha[k]).map(([k, t]) => `<div class="ficha-campo"><strong>${t}:</strong> ${e(ficha[k])}</div>`).join("");
    let aberta = adultoFichasAbertas.has(chave);
    let blocoFicha = linhas ? `<div class="ficha-completa-area"><button type="button" class="btn-toggle-ficha" data-ad-acao="ficha">Ficha completa <span>${aberta ? "▴" : "▾"}</span></button>
        <div class="ficha-conteudo" style="display:${aberta ? "block" : "none"};">${linhas}</div></div>` : "";
    return `<div id="ad-card-${e(String(chave).replace("@", "--"))}" class="med-card${temOpcoes || busca ? " med-card-grupo" : ""}"${busca ? ` data-ad-busca="${e(busca.chave)}"` : ""} data-ad-id="${e(id)}" data-ad-chave="${e(chave)}" data-keywords="${e(m.kw || "")}" data-nome="${e(m.nome)}">
        <div class="med-header"><div><span class="med-name">${inj}${e(m.nome)}</span><span class="med-presentation">${e(vis.apres || m.apres || "")}</span></div>
            <div class="result-box">${e(o.v || "—")}</div></div>
        ${busca ? busca.fila : ""}${chips}${info}${quadro}
        <div style="display:none;" class="tarja-alergia">⚠️ Paciente referiu alergia compatível — confira antes de prescrever</div>
        <div class="prescription-header-row"><div class="prescription-label">Texto para selecionar e copiar:</div>
            <div class="card-actions-row"><button type="button" class="btn-add-carrinho" data-ad-acao="receita">+ Receita</button>
                <button type="button" class="btn-copiar" data-ad-acao="copiar">Copiar</button></div></div>
        <div class="prescription-text-box">${adultoHtmlTexto(o.r)}</div>
        ${blocoFicha}
    </div>`;
}

/* Linha de atalho da seção: sintomáticos de casa moram só na categoria deles ("ver" no adulto/menu.js). */
function adultoHtmlAtalhos(p, cats) {
    if (!p.ver || !p.ver.length) return "";
    let e = escaparHtml;
    return `<div class="atalhos-secao">${p.ver.map(([rotulo, cat, i]) => {
        let c = cats.find(x => x.id === cat); if (!c) return "";
        return `<button type="button" class="atalho-secao" data-ad-acao="secao" data-cat="${e(cat)}" data-i="${e(String(i || 0))}">${e(rotulo)}: ver em ${e(c.titulo)} ›</button>`;
    }).join("")}</div>`;
}

function adultoHtmlPrescricao() {
    let e = escaparHtml, ic = n => (typeof inIcone === "function" ? inIcone(n) : "");
    let cats = (typeof categoriasAdulto !== "undefined" ? categoriasAdulto : []);
    let teste = typeof MODO_TESTE !== "undefined" && MODO_TESTE ? ' <span class="selo-teste">TESTE</span>' : "";
    let lateral = `<button type="button" class="sidebar-link sidebar-inicio" data-ad-acao="inicio" title="Voltar à tela inicial"><span class="dot"></span><span class="rail-ico" aria-hidden="true">${AD_SVG('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>')}</span><span class="rail-txt">Início</span><span class="rail-nome">Início</span></button>
        <div class="nav-category-title">NAVEGAÇÃO</div>`;
    let chips = "", cards = "";
    cats.forEach(c => {
        let cor = e(adultoCor(c)), titulo = c.titulo || "";
        lateral += `<button type="button" class="sidebar-link" data-cat="${e(c.id)}" data-ad-acao="categoria" title="${e(titulo)}"><span class="dot" style="--cor-cat:${cor};"></span><span class="rail-ico" aria-hidden="true">${adultoIcone(c)}</span><span class="rail-txt">${e(c.curto || titulo)}</span><span class="rail-nome">${e(titulo)}</span></button>
            <div class="sidebar-sub" data-cat="${e(c.id)}" style="--cor-cat:${cor}">${(c.patologias || []).map((p, i) =>
                `<button type="button" class="sidebar-sublink" data-ad-acao="secao" data-cat="${e(c.id)}" data-i="${i}">${adultoEhHosp(p.nome) && typeof ICONE_HOSPITAL !== "undefined" ? ICONE_HOSPITAL : ""}${e(p.nome)}</button>`).join("")}</div>`;
        chips += `<button type="button" class="nav-btn ${e(c.cor || "")}" style="--cor-cat:${cor};" data-ad-acao="categoria" data-cat="${e(c.id)}">${e(titulo)}</button>`;
        cards += `<div id="${e(c.id)}" class="category-group"><div class="section-header ${e(c.cor || "")}" style="--cor-cat:${cor};"><span>${e(titulo)}</span></div>`;
        (c.patologias || []).forEach((p, i) => {
            let hosp = adultoEhHosp(p.nome);
            cards += `<div class="subtype-group" id="${e(c.id)}-s${i}"><div class="sub-type-title${hosp ? " sub-type-hosp" : ""}"${hosp ? ` style="--cor-cat:${cor}"` : ""}><span>${hosp ? `🏥 ${e(p.nome)} 🏥` : e(p.nome)}</span></div>`
                + adultoHtmlAtalhos(p, cats)
                + (p.remedios || []).filter(ch => farmaciaAdulto[adultoIdDaChave(ch)]).map(ch => adultoHtmlCard(ch)).join("") + `</div>`;
        });
        cards += `</div>`;
    });
    let aba = (acao, icone, txt, extra) => `<button type="button" class="tab-b${extra || ""}" data-ad-acao="${acao}">${icone}${txt}</button>`;
    return `<header class="header-banner">
            <div class="header-left"><div class="logo-futurista logo-header" aria-hidden="true">JR</div><div><h1 class="brand-title">JR MED${teste}</h1><p class="brand-subtitle">Prescrição e condutas médicas · Adulto</p></div></div>
            <div id="ad-slotAbas" class="slot-abas"><div id="ad-abasModo" class="abas-modo"><button type="button" class="aba-modo ativa" data-ad-acao="topo">Prescrição</button><button type="button" class="aba-modo" data-ad-acao="condutas">Condutas</button></div></div>
            <button type="button" class="btn-config" data-ad-acao="menu" title="Menu e configurações"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16"/></svg><span class="btn-config-texto">Menu</span></button>
        </header>
        <div class="control-panel">
            <div class="panel-inner"><span class="pac-rotulo">Paciente</span></div>
            <div class="linha-secundaria">
                <div class="search-container"><input type="text" id="ad-searchInput" class="search-input" placeholder="Buscar medicamento, indicação, sintoma..." autocomplete="off"></div>
                <button type="button" id="ad-btnAlergiaToggle" data-ad-acao="alergia" title="Alergias do paciente" aria-label="Alergias do paciente" aria-expanded="false">${AD_SVG('<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/>')}</button>
                <input type="text" id="ad-alergiaInput" class="allergy-input" placeholder="Alergias do paciente (ex.: dipirona, AINE)" autocomplete="off">
                <div class="inputs-inline">
                    <div class="input-group"><span class="input-label">Peso</span><input type="number" id="ad-pesoInput" class="weight-input numeric-input" min="0" step="0.1" placeholder="—" inputmode="decimal"><span class="input-unidade">kg</span></div>
                    <div class="input-group"><span class="input-label">Idade</span><input type="number" id="ad-idadeInput" class="age-input" min="0" step="any" placeholder="—" inputmode="decimal"><span class="input-unidade">anos</span></div>
                </div>
                <button type="button" id="ad-btnNovoPaciente" class="btn-novo-paciente" data-ad-acao="novo" title="Limpar peso, idade, alergias e a receita" aria-label="Novo paciente">${AD_SVG('<path d="M4 4v6h6"/><path d="M4.5 15a8 8 0 1 0 1.9-8.3L4 10"/>')}<span class="btn-novo-texto">Novo paciente</span></button>
            </div>
            <div id="ad-avisoPesoIdade" class="aviso-peso-idade"></div>
        </div>
        <div class="bottom-nav" id="ad-bottom-menu">${chips}</div>
        <div class="app-layout">
            <nav class="sidebar-nav" id="ad-sidebar-menu">${lateral}</nav>
            <main class="main-content">
                <div class="clinical-disclaimer">${AD_SVG('<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/>')}<span><strong>Ferramenta de apoio à decisão.</strong> As doses devem ser sempre conferidas pelo profissional prescritor antes do uso, considerando o quadro clínico completo, alergias, contraindicações e protocolos vigentes na instituição.</span></div>
                <div id="ad-app-container"><div id="ad-buscaResumo" class="busca-resumo" aria-live="polite"></div><div id="ad-buscaLista" class="subtype-group" style="display:none;"></div>${cards || `<p class="busca-resumo">Nenhum remédio do adulto cadastrado ainda.</p>`}</div>
                <div class="copyright-card"><strong>© 2026 JR MED</strong> Todos os direitos reservados. Aplicativo de uso exclusivo para consulta rápida por profissionais de saúde.</div>
            </main>
        </div>
        <nav class="barra-abas" id="ad-barraAbas" aria-label="Navegação principal">
            ${aba("inicio", ic("casa"), "Início", "")}
            ${aba("topo", '<svg class="in-i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-45 12 12)"/><path d="m8.5 8.5 7 7"/></svg>', "Prescrição", " ativa")}
            ${aba("condutas", '<svg class="in-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/></svg>', "Condutas", " tab-condutas")}
            ${aba("ver-receita", '<svg class="in-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.5h9l3.5 3.5v15.5H6z"/><path d="M9 9h6M9 13h6M9 17h4"/></svg>', "Receita", "")}
            ${aba("menu", '<svg class="in-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>', "Menu", "")}
        </nav>
        <button type="button" id="ad-btnAbrirCarrinho" class="cart-fab" data-ad-acao="ver-receita">Receita · <span id="ad-cartBadgeCount" class="badge-count">0</span> <span class="cart-fab-itens">itens →</span></button>
        <div id="ad-modalCarrinho" class="modal-overlay"><div class="modal-box">
            <div class="modal-header-row"><h3 class="modal-title">Receita em construção</h3><button type="button" class="btn-fechar-modal" data-ad-acao="fechar-receita">✕</button></div>
            <div id="ad-listaCarrinho"></div>
        </div></div>`;
}

function adultoDesenharPrescricao() {
    adultoMostrarTela(adultoHtmlPrescricao());
    adultoAtualizarReceita();
    adultoFiltrar();
}

/* recalcula todos os cards (idade/peso mudaram) */
function adultoRecalcular() {
    if (!adultoTela) return;
    adultoPaciente = {};
    let peso = adultoNum(adultoTela.querySelector("#ad-pesoInput").value), idade = adultoNum(adultoTela.querySelector("#ad-idadeInput").value);
    if (peso !== undefined) adultoPaciente.peso = peso;
    if (idade !== undefined) adultoPaciente.idade = idade;
    adultoTela.querySelectorAll(".med-card[data-ad-id]").forEach(card => {
        let o = adultoCalc(card.dataset.adChave || card.dataset.adId);
        card.querySelector(".result-box").textContent = o.v || "—";
        card.querySelector(".prescription-text-box").innerHTML = adultoHtmlTexto(o.r);
        if (typeof travarBotoesCard === "function") travarBotoesCard(card, o.r);
    });
    adultoAlergias();
}

function adultoAlergias() {
    let campo = adultoTela && adultoTela.querySelector("#ad-alergiaInput"); if (!campo) return;
    let sem = t => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    let termos = sem(campo.value).split(/[,;]+|\s+/).map(t => t.trim()).filter(t => t.length >= 3);
    adultoTela.querySelectorAll(".med-card[data-ad-id]").forEach(card => {
        let m = farmaciaAdulto[card.dataset.adId], alvo = sem(`${m.nome} ${m.kw || ""}`);
        let risco = termos.some(t => alvo.includes(t));
        card.querySelector(".tarja-alergia").style.display = risco ? "" : "none";
        card.classList.toggle("alerta-alergia", risco);
    });
    let b = adultoTela.querySelector("#ad-btnAlergiaToggle"); if (b) b.classList.toggle("tem-alergia", termos.length > 0);
}

/* =====================================================
   BUSCA DA PRESCRIÇÃO DO ADULTO (refeita a pedido do Dr. Jonas, 12/2026: "não está buscando com assertividade" e
   "se eu coloco asma, tem que trazer as medicações indicadas para asma").
   - Procura no nome, nas palavras-chave, no nome da categoria e da seção do menu (a doença) e na INDICAÇÃO do card
     (detalhes.indicacao e ficha.indicacoes, de cada botão do card unido). Contraindicação e "atenção" ficam de fora
     (senão "asma" traria o que é proibido na asma).
   - Palavra inteira ou começo de palavra (antes "asma" achava "plasma" e "gota" achava "gotas"); palavra curta (até 4 letras)
     só inteira, menos no nome do remédio (digitar "amox" já mostra a amoxicilina).
   - Aceita erro de digitação (1 letra em palavra de 5 a 7 letras, 2 letras de 8 em diante) e variação do fim da palavra
     (hipertensão ↔ hipertensiva, convulsão ↔ convulsiva).
   - Sinônimos e siglas do dia a dia do PS (ADULTO_SINONIMOS): pressão alta = hipertensão, dor de cabeça = cefaleia...
   - Ordena por relevância: a seção da doença e o nome do remédio valem mais que a indicação; o que casa melhor sobe.
   ===================================================== */
/* SINÔNIMOS (pedido do Dr. Jonas, 12/2026: "imagina um médico recém-formado que não lembra o remédio: ele pesquisa a doença,
   então tem que ter vários sinônimos"). Cada linha: [jeitos de falar separados por "|", o que procurar ("a|b" = um OU outro)].
   O "o que procurar" usa as palavras dos NOMES DAS SEÇÕES do menu (adulto/menu.js), que pesam mais na busca: assim "vômito",
   "enjoo" ou "GECA" levam direto à seção certa. Seção nova no menu: acrescentar aqui os jeitos comuns de falar dela.
   Sem acento e em minúsculas (a busca tira os acentos do que foi digitado). */
const ADULTO_SINONIMOS_GRUPOS = [
    /* exame físico (categoria própria, ad-cat-exame-fisico) */
    ["exame fisico|exame|modelo de exame|exame normal|exame do prontuario|prontuario|evolucao", "avaliacao geral|exame fisico"],
    /* sintomáticos */
    ["febre|febril|antitermico|hipertermia", "febre|antitermico"],
    ["analgesico|analgesia|dor leve", "dor|analgesia"],
    ["dor forte|dor intensa|dor moderada|opioide|opiaceo", "dor moderada intensa|tramadol|morfina"],
    ["anti inflamatorio|antiinflamatorio|aine|aines", "anti inflamatorios"],
    ["gases|gas|flatulencia|barriga inchada|estufamento|distensao abdominal|meteorismo", "gases"],
    ["colica|colicas|dor de barriga|dor abdominal|abdome agudo", "colicas|colica abdominal"],
    ["colica menstrual|dismenorreia", "colicas|anti inflamatorios"],
    /* náusea e vômito */
    ["vomito|vomitos|vomitando|vomitar|emese|enjoo|enjoado|enjoada|nausea|nauseas|nauseado|ansia de vomito|antiemetico|hiperemese|regurgitacao", "nauseas vomitos|antiemeticos"],
    ["cinetose|enjoo de viagem|enjoo de movimento", "nauseas vomitos|vertigem"],
    /* alergia */
    ["alergia|alergico|alergica|reacao alergica|antialergico|anti histaminico|antihistaminico|histamina", "reacao alergica|urticaria|prurido|antialergicos"],
    ["coceira|comichao|prurido|pruriginoso|cocando", "prurido"],
    ["urticaria|vergao|vergoes|placas vermelhas|empolado|empolou", "urticaria"],
    ["rinite|coriza|nariz escorrendo|espirro|espirros|alergia respiratoria|corticoide nasal", "rinite"],
    ["anafilaxia|anafilatico|choque anafilatico|edema de glote|angioedema|edema de face|inchaco na boca|fechou a garganta", "anafilaxia|anafilatico"],
    /* respiratório */
    ["falta de ar|dispneia|cansaco para respirar|chiado|chiadeira|sibilancia|sibilos|broncoespasmo|bronquite|bombinha|crise de asma|asmatico|asma", "asma|dpoc"],
    ["dpoc|enfisema|bronquite cronica|doenca pulmonar obstrutiva", "dpoc"],
    ["dor de garganta|garganta|amigdalite|faringite|amigdala|placa na garganta|pus na garganta|faringoamigdalite|angina estreptococica", "faringoamigdalite"],
    ["gripe|influenza|h1n1|h3n2|sindrome gripal|virose respiratoria", "influenza|resfriado"],
    ["resfriado|resfriamento|nariz entupido|congestao nasal|sinusite|rinossinusite|seios da face|ivas", "resfriado|rinossinusite"],
    ["tosse|tossindo|tosse seca|tosse com catarro|catarro|secrecao|expectorante|mucolitico|xarope|antitussigeno", "tosse"],
    ["pneumonia|pac|infeccao pulmonar|infeccao no pulmao|broncopneumonia|pneumopatia", "pneumonia"],
    /* pele */
    ["erisipela|celulite|infeccao de pele|perna vermelha|pele vermelha e quente|linfangite", "celulite erisipela|pele partes moles"],
    ["furunculo|furunculose|tumor de pele|abscesso|abscesso de pele|carbunculo|foliculite|espinha inflamada", "furunculo|impetigo"],
    ["impetigo|ferida com crosta|crosta melicerica|piodermite", "impetigo"],
    ["unha encravada|unheiro|paroniquia|onicocriptose", "unha encravada"],
    ["herpes|cobreiro|zoster|herpes zoster|herpes labial|bolhas", "herpes"],
    ["sarna|escabiose|piolho|pediculose|lendea|bicho geografico|larva migrans|bicho de pe|tunga|tungiase", "sarna|piolho|bicho"],
    ["dermatite|eczema|atopia|dermatite atopica|pele seca|xerose", "dermatite|eczema"],
    ["alergia de contato|dermatite de contato|eczema de contato", "eczema contato"],
    ["afta|aftas|estomatite|ferida na boca|ulcera oral|lesao na boca", "afta"],
    ["queimadura|queimou|queimado|insolacao|queimadura de sol|queimadura solar", "queimadura|insolacao"],
    ["assadura|intertrigo|candidiase de pele|virilha", "intertrigo"],
    ["frieira|pe de atleta|micose|micose de pele|tinea|tinha|impinge|pano branco|pitiriase|fungo|fungica|antifungico|onicomicose|micose de unha", "micose|tinha|tinea|intertrigo"],
    ["ulcera varicosa|ulcera venosa|ferida na perna|ferida cronica|escara|lesao por pressao|desbridamento", "ulcera perna"],
    ["cicatriz|queloide|cicatrizacao", "cicatriz"],
    /* urológico */
    ["itu|infeccao urinaria|infeccao de urina|infeccao do trato urinario|ardencia para urinar|ardor ao urinar|disuria|cistite|polaciuria|urina com sangue", "cistite|pielonefrite"],
    ["pielonefrite|pielo|infeccao no rim|infeccao renal", "pielonefrite"],
    ["pedra no rim|calculo|calculo renal|litiase|nefrolitiase|ureterolitiase|colica renal|colica nefretica", "colica renal|calculo ureteral"],
    ["uretrite|gonorreia|gonococo|clamidia|corrimento no homem|secrecao uretral|corrimento uretral|pingadeira", "uretrite"],
    /* músculo e ossos */
    ["dor nas costas|lombalgia|lumbago|dor lombar|ciatica|ciatalgia|dor ciatica|hernia de disco|lombociatalgia", "lombalgia"],
    ["dor muscular|mialgia|contratura|torcicolo|cervicalgia|dor no pescoco|espasmo muscular|entorse|torcao|contusao|pancada|trauma|distensao", "dor muscular|relaxantes musculares"],
    ["relaxante muscular|relaxante", "relaxantes musculares"],
    ["gota|acido urico|crise de gota|podagra|artrite gotosa|hiperuricemia", "gota"],
    ["costocondrite|dor no peito ao apertar|tietze|dor costal", "costocondrite"],
    ["artrite|artralgia|dor nas juntas|dor articular|tendinite|bursite", "anti inflamatorios|dor muscular"],
    /* gastro */
    ["constipacao|prisao de ventre|intestino preso|obstipacao|laxante|nao evacua", "constipacao"],
    ["hemorroida|hemorroidas|doenca hemorroidaria|fissura anal|dor anal", "hemorroida"],
    ["diarreia|geca|gastroenterite|gastroenterocolite|gastroenterocolite aguda|caganeira|piriri|soltura|desarranjo|intestino solto|evacuacoes liquidas|fezes liquidas", "diarreia"],
    ["disenteria|diarreia com sangue|fezes com sangue|diarreia infecciosa|diarreia bacteriana|diarreia do viajante", "disenteria|diarreia infecciosa"],
    ["cirrose|ascite|barriga d agua|hepatopata|encefalopatia hepatica|paracentese|hepatopatia", "cirrose|ascite"],
    ["verme|vermes|verminose|lombriga|ascaris|giardia|giardiase|ameba|amebiase|oxiurus|parasita|parasitose|protozoario|teniase|vermifugo", "verminoses|protozoarios"],
    ["diverticulite|diverticulo|diverticular", "diverticulite"],
    ["azia|queimacao|refluxo|drge|dispepsia|gastrite|ulcera peptica|ulcera gastrica|ma digestao|epigastralgia|dor no estomago|dor epigastrica|estomago", "refluxo dispepsia"],
    ["hda|hemorragia digestiva|sangramento digestivo|hematemese|vomito com sangue|melena|fezes pretas|varizes de esofago|varizes esofagicas", "hemorragia digestiva"],
    /* neuro e psiquiatria */
    ["agitacao|agitado|agitada|agressivo|agressividade|surto|surto psicotico|psicose|esquizofrenia|mania|delirium|delirio|confusao mental|contencao quimica|heteroagressivo", "agitacao psicomotora"],
    ["convulsao|convulsionando|crise convulsiva|epilepsia|epileptico|estado de mal|status epilepticus|ataque epileptico|anticonvulsivante", "crise convulsiva|estado mal"],
    ["hsa|hemorragia subaracnoidea|aneurisma|pior dor de cabeca da vida", "hemorragia subaracnoidea"],
    ["dor de cabeca|cefaleia|enxaqueca|migranea|dor na cabeca|cefaleia tensional", "cefaleia|enxaqueca"],
    ["ansiedade|ansioso|ansiosa|crise de ansiedade|panico|crise de panico|nervoso|nervosismo|crise nervosa|ataque de panico|calmante", "ansiedade"],
    ["paralisia facial|paralisia de bell|bell|boca torta|face torta", "paralisia bell"],
    ["tontura|labirintite|vertigem|vppb|tonteira|labirinto", "vertigem"],
    ["depressao|depressivo|deprimido|tristeza|antidepressivo", "depressao"],
    ["insonia|nao dorme|dificuldade para dormir|sono", "ansiedade|depressao"],
    ["abstinencia|alcool|alcoolismo|etilismo|etilista|abstinencia alcoolica|delirium tremens|tremor alcoolico", "abstinencia alcoolica"],
    /* gineco e IST */
    ["candidiase|candidiase vaginal|candida|monilia|monilíase|corrimento branco|coceira vaginal", "candidiase vaginal"],
    ["vaginose|vaginose bacteriana|gardnerella|corrimento com cheiro|odor vaginal", "vaginose"],
    ["tricomoniase|tricomonas|trichomonas", "tricomoniase"],
    ["corrimento|corrimento vaginal|leucorreia|vulvovaginite", "candidiase vaginal|vaginose|tricomoniase"],
    ["dip|doenca inflamatoria pelvica|dor pelvica|anexite|salpingite", "inflamatoria pelvica"],
    ["herpes genital|ferida genital|lesao genital", "herpes genital"],
    ["sifilis|cancro duro|vdrl|treponema", "sifilis"],
    ["ist|dst|doenca sexualmente transmissivel|infeccao sexualmente transmissivel", "uretrite|vaginose|tricomoniase|sifilis|herpes genital|inflamatoria pelvica"],
    ["pilula do dia seguinte|anticoncepcao de emergencia|contracepcao de emergencia|anticoncepcional de emergencia|relacao desprotegida", "contracepcao emergencia"],
    ["sangramento vaginal|sangramento uterino|menorragia|hemorragia uterina|sua|metrorragia|hipermenorreia", "sangramento uterino"],
    /* olho, ouvido e boca */
    ["conjuntivite|olho vermelho|olho com secrecao|olho grudado|olho irritado|colirio", "conjuntivite"],
    ["tercol|hordeolo|calazio|bolinha no olho", "tercol|calazio"],
    ["olho seco|lubrificante ocular|ressecamento ocular", "conjuntivite"],
    ["cera|cerume|rolha de cera|ouvido entupido|ouvido tampado", "cerume"],
    ["otite|dor de ouvido|ouvido|otalgia|otite media", "otite"],
    ["otite externa|ouvido de nadador|ouvido de piscina", "otite externa"],
    ["dente|dor de dente|odontalgia|abscesso dentario|infeccao dentaria|dente inflamado", "abscesso dentario"],
    /* cardiovascular */
    /* 3º campo = seção que vem PRIMEIRO quando empata (pedido do Dr. Jonas: na pressão alta, captopril antes do nitroprussiato) */
    ["pressao alta|has|hipertensao|hipertenso|crise hipertensiva|pico hipertensivo|pico pressorico|urgencia hipertensiva|anti hipertensivo", "hipertensiva", "urgencia hipertensiva"],
    ["emergencia hipertensiva|encefalopatia hipertensiva|disseccao de aorta", "emergencia hipertensiva"],
    ["infarto|iam|sca|angina|dor no peito|dor toracica|coronariana|coronaria|iamcsst|iamssst|infarto agudo", "coronariana"],
    ["eap|edema agudo|edema agudo de pulmao|congestao pulmonar|icc|ic|insuficiencia cardiaca|ic descompensada|agua no pulmao", "edema agudo pulmao"],
    ["arritmia|taquicardia|taquiarritmia|fa|fibrilacao atrial|flutter|tsv|taquicardia supraventricular|palpitacao|coracao acelerado|tv|taquicardia ventricular", "taquiarritmias"],
    ["anticoagulacao|anticoagular|anticoagulante|tvp|trombose|trombose venosa|heparinizar", "anticoagulacao|tromboembolismo"],
    ["trombolise|trombolitico|fibrinolise|fibrinolitico", "trombolise"],
    ["avc|derrame|acidente vascular|avci|avc isquemico|isquemia cerebral", "avc isquemico"],
    ["tep|embolia pulmonar|tromboembolismo pulmonar|embolia", "tromboembolismo pulmonar"],
    /* emergência */
    ["iot|intubacao|intubar|sri|sequencia rapida|isr|via aerea", "intubacao sequencia rapida"],
    ["pcr|parada|parada cardiaca|parada cardiorrespiratoria|rcp|reanimacao|ressuscitacao|fv|assistolia|aesp", "parada cardiorrespiratoria"],
    ["sedacao continua|sedoanalgesia|ventilacao mecanica|paciente intubado|bomba de sedacao|sedacao em bomba", "sedoanalgesia continua"],
    ["sedacao|sedar|procedimento|cardioversao|reducao de luxacao|sedacao para procedimento", "sedacao procedimentos"],
    ["bradicardia|bradiarritmia|bloqueio av|bav|bavt|frequencia baixa|coracao lento", "bradicardia"],
    ["choque|choque septico|hipotensao|pressao baixa|droga vasoativa|dva|vasopressor|amina|aminas", "choque"],
    /* metabólico */
    ["diabetes|dm|diabetico|glicemia alta|hiperglicemia|acucar alto|cetoacidose|cad|estado hiperosmolar|insulina", "hiperglicemia"],
    ["hipoglicemia|glicemia baixa|acucar baixo|hipoglicemico", "hipoglicemia"],
    ["potassio baixo|hipocalemia|hipopotassemia|k baixo", "hipocalemia"],
    ["potassio alto|hipercalemia|hiperpotassemia|k alto", "hipercalemia"],
    ["calcio baixo|hipocalcemia|magnesio baixo|hipomagnesemia|tetania", "hipocalcemia|hipomagnesemia"],
    ["eletrolito|eletrolitos|disturbio hidroeletrolitico|reposicao", "hipocalemia|hipercalemia|hipocalcemia|hipomagnesemia"],
    /* infecções graves */
    ["antibiotico|antibioticos|atb|antimicrobiano", "antibioticos|antibiotico"],
    ["sepse|septico|infeccao grave|septicemia|bacteremia|foco infeccioso", "sepse|choque septico"],
    ["pneumonia hospitalar|pseudomonas|pneumonia grave|pneumonia nosocomial", "pneumonia hospitalar|pneumonia comunitaria grave"],
    ["fasceite|partes moles|infeccao grave de pele|pe diabetico", "pele partes moles"],
    /* miscelânea */
    ["dengue|chikungunya|zika|arbovirose", "dengue"],
    ["mordida|mordedura|mordida de cachorro|mordida de gato|mordida de animal|raiva|antirrabica|tetano", "mordedura"],
    ["monkeypox|mpox|variola dos macacos|variola", "monkeypox"],
    ["transfusao|hemotransfusao|sangue|transfundir|anemia|hemoderivado", "hemotransfusao"]
];
const ADULTO_SINONIMOS = [];
ADULTO_SINONIMOS_GRUPOS.forEach(([jeitos, para, primeiro]) => jeitos.split("|").forEach(de => ADULTO_SINONIMOS.push([adultoBuscaNorm(de), para, primeiro])));
const ADULTO_PALAVRAS_VAZIAS = new Set(["de", "da", "do", "das", "dos", "e", "a", "o", "as", "os", "em", "no", "na", "para", "com", "por", "um", "uma"]);
/* palavras do nome da seção que não dizem a doença (não contam para ver qual seção casa melhor) */
const ADULTO_PALAVRAS_GERAIS = new Set([...ADULTO_PALAVRAS_VAZIAS, "hospitalar", "alta", "ambulatorial", "via", "vias", "oral", "orais", "casa", "crise", "aguda", "agudo", "emergencia", "urgencia", "internacao"]);
let adultoBuscaCache = new WeakMap();

function adultoBuscaNorm(t) {
    return String(t || "").replace(/<[^>]+>/g, " ").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
/* expressões que não podem virar palavras soltas ("depressão respiratória" não é depressão) */
const ADULTO_FRASES_FIXAS = [["depressao respiratoria", "zdeprespiratoria"], ["depressao do snc", "zdepsnc"], ["depressao do sistema nervoso", "zdepsnc"], ["depressao causada", "zdepcausada"], ["depressao por opioide", "zdepcausada"]];
function adultoPalavras(t) {
    let n = " " + adultoBuscaNorm(t) + " ";
    ADULTO_FRASES_FIXAS.forEach(([a, b]) => { n = n.split(" " + a + " ").join(" " + b + " "); });
    return n.split(" ").filter(Boolean);
}

/* distância de edição com troca de letras vizinhas (Damerau), com corte: passou do limite, para */
function adultoDistancia(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let d = [];
    for (let i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (let j = 0; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
        let menor = Infinity;
        for (let j = 1; j <= b.length; j++) {
            let c = a[i - 1] === b[j - 1] ? 0 : 1;
            d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
            menor = Math.min(menor, d[i][j]);
        }
        if (menor > max) return max + 1;
    }
    return d[a.length][b.length];
}

/* raiz da palavra: tira o fim (hipertensão/hipertensiva → "hipertens"; convulsão/convulsiva → "convuls") */
const ADULTO_FINS = ["ivos", "ivas", "icos", "icas", "oes", "ivo", "iva", "ico", "ica", "ao", "os", "as", "es", "a", "o", "e", "s"];
function adultoRaiz(p) {
    for (let f of ADULTO_FINS) if (p.length - f.length >= 6 && p.endsWith(f)) return p.slice(0, -f.length);
    return p;
}
/* quanto um termo da busca casa com uma palavra do card: 1 = inteira, 0,9 = começo, 0,7 = mesma raiz; 0 = não casa.
   Erro de digitação fica à parte (adultoCasaComErro), para só valer quando nada casa certo. */
function adultoCasaPalavra(t, p, ehNome, ehSecao) {
    if (p === t) return 1;
    /* começo de palavra: no nome do remédio desde 2 letras ("amox"), no nome da seção desde 4 ("diar" → diarreia), no resto desde 5 */
    if ((t.length >= 5 || (ehNome && t.length >= 2) || (ehSecao && t.length >= 4)) && p.startsWith(t)) return 0.9;
    if (t.length >= 7 && p.length >= 7) { let r = adultoRaiz(t); if (r.length >= 6 && r === adultoRaiz(p)) return 0.7; }
    return 0;
}
function adultoCasaComErro(t, p) {
    if (t.length < 5) return 0;
    let max = t.length >= 8 ? 2 : 1;
    if (adultoDistancia(t, p, max) <= max) return 0.6;
    /* digitando: erro no começo de uma palavra mais comprida ("amoxil" ↔ "amoxic...") */
    if (t.length >= 6 && p.length > t.length && adultoDistancia(t, p.slice(0, t.length), max) <= max) return 0.5;
    return 0;
}

/* palavras de cada parte do card (montadas uma vez por card) */
function adultoBuscaCampos(card, nomeCat, nomeSub) {
    let ja = adultoBuscaCache.get(card); if (ja) return ja;
    let m = farmaciaAdulto[card.dataset.adId] || {}, ind = [];
    let juntar = x => { if (!x) return; let d = x.detalhes || {}, f = x.ficha || {}; ind.push(d.indicacao || "", f.indicacoes || ""); };
    juntar(m);
    if (m.opcoes && m.vista) m.opcoes.forEach(op => { try { juntar(m.vista(op.id)); } catch (e) { } });
    let campos = [
        { peso: 5, p: adultoPalavras(nomeSub), secao: true },
        { peso: 4, p: adultoPalavras(`${m.nome || ""} ${card.dataset.nome || ""}`), nome: true },
        { peso: 3, p: adultoPalavras(m.kw) },
        { peso: 2, p: adultoPalavras(nomeCat) },
        { peso: 2, p: adultoPalavras(ind.join(" ")) },
        { peso: 1, p: adultoPalavras(m.apres) }
    ];
    campos.forEach(c => { c.p = [...new Set(c.p)]; });
    adultoBuscaCache.set(card, campos);
    return campos;
}

/* busca → lista de grupos; cada grupo = alternativas (cada alternativa = palavras que precisam casar todas) */
function adultoBuscaGrupos(q) {
    let txt = " " + adultoBuscaNorm(q) + " ", grupos = [];
    /* sinônimos de mais de uma palavra primeiro ("dor de cabeca" antes de "dor") */
    [...ADULTO_SINONIMOS].sort((a, b) => b[0].length - a[0].length).forEach(([de, para, primeiro]) => {
        if (txt.includes(" " + de + " ")) {
            txt = txt.replace(" " + de + " ", " ");
            /* o que foi digitado vale como está, e cada sinônimo ("a|b|c") é outra alternativa */
            let g = [de.split(" ").filter(w => !ADULTO_PALAVRAS_VAZIAS.has(w)), ...para.split("|").map(x => x.split(" ").filter(w => !ADULTO_PALAVRAS_VAZIAS.has(w)))];
            if (primeiro) g.primeiro = primeiro.split(" ");
            grupos.push(g);
        }
    });
    txt.trim().split(/\s+/).filter(w => w && !ADULTO_PALAVRAS_VAZIAS.has(w)).forEach(w => grupos.push([[w]]));
    return grupos;
}

/* nota do card para a busca: { n: 0 = não aparece, erro: true = só apareceu por erro de digitação } */
function adultoNotaBusca(campos, grupos) {
    let total = 0, erro = false;
    for (let g of grupos) {
        let melhor = 0, melhorErro = 0;
        for (let [k, alt] of g.entries()) {
            let soma = 0, somaE = 0, ok = true, okE = true, fator = k === 0 ? 1 : 0.9;  /* o que foi digitado vale um pouco mais que o sinônimo */
            for (let t of alt) {
                let m = 0, me = 0, extra = 0;
                for (let c of campos) {
                    let mc = 0;
                    for (let p of c.p) {
                        let v = adultoCasaPalavra(t, p, c.nome, c.secao) * c.peso; if (v > mc) mc = v;
                        if (!m && !mc) { let ve = adultoCasaComErro(t, p) * c.peso; if (ve > me) me = ve; }
                    }
                    extra += mc; if (mc > m) m = mc;
                }
                /* desempate: casou também em outras partes do card (ex.: seção E indicação "diarreia") sobe um pouco */
                if (m) m += 0.05 * (extra - m);
                if (!m) ok = false;
                if (!m && !me) { okE = false; break; }
                soma += m; somaE += m || me;
            }
            /* seção mais "certa" sobe: "Diarreia Aguda" (1 de 2 palavras) vem antes de "Diarreia Infecciosa (Disenteria)" (1 de 3) */
            if (ok) {
                let sec = campos.find(c => c.secao), pal = sec ? sec.p.filter(p => !ADULTO_PALAVRAS_GERAIS.has(p)) : [];
                let cobre = pal.length ? pal.filter(p => alt.some(t => adultoCasaPalavra(t, p, false, true))).length / pal.length : 0;
                melhor = Math.max(melhor, (soma / alt.length + cobre) * fator);
            }
            else if (okE) melhorErro = Math.max(melhorErro, somaE / alt.length * fator);
        }
        /* seção preferida do sinônimo (3º campo): sobe na frente das outras que empataram */
        if (melhor && g.primeiro) { let sec = campos.find(c => c.secao); if (sec && g.primeiro.every(w => sec.p.includes(w))) melhor += 1; }
        if (melhor) total += melhor;
        else if (melhorErro) { total += melhorErro; erro = true; }
        else return { n: 0, erro: false };
    }
    return { n: total, erro };
}

/* MESMO REMÉDIO EM CARDS DIFERENTES (via ou apresentação: oral × injetável, creme × comprimido...): na BUSCA viram um card só
   (pedido do Dr. Jonas, 12/2026: "não aparecer a mesma medicação várias vezes só porque tem várias vias ou concentrações").
   1ª fila de botões = qual card (via/apresentação); 2ª fila = os botões do próprio card (dose, duração...). Tudo começa sem nada marcado.
   No MENU nada muda (cada seção continua com o seu card). Remédio novo em outra via: acrescentar aqui. Associação (ex.: dipirona + orfenadrina)
   é outro remédio e não entra. */
const ADULTO_BUSCA_MESMO = [
    ["Ácido Tranexâmico (Transamin)", [["ad_tranexamico_vo", "Via oral"], ["ad_tranexamico_ev", "Injetável"]]],
    ["Adrenalina", [["ad_adrenalina_im", "IM (anafilaxia)"], ["ad_adrenalina_pcr", "EV 1 mg (PCR)"], ["ad_adrenalina_bic", "Bomba (infusão contínua)"]]],
    ["Bromoprida", [["ad_bromoprida_10_cap", "Via oral"], ["ad_bromoprida_ev", "Injetável"]]],
    ["Cetoprofeno", [["ad_cetoprofeno_100_cp", "Comprimido 100 mg"], ["ad_cetoprofeno_150_lp", "LP 150 mg"], ["ad_cetoprofeno_ev", "EV 100 mg"]]],
    ["Ciprofloxacino", [["ad_ciprofloxacino_500", "Via oral"], ["ad_ciprofloxacino_ev", "EV"]]],
    ["Claritromicina", [["ad_claritromicina_500", "Via oral"], ["ad_claritromicina_ev", "EV"]]],
    ["Clindamicina", [["ad_clindamicina_300", "Via oral"], ["ad_clindamicina_ev", "EV"]]],
    ["Cloreto de Potássio", [["ad_slow_k", "Via oral (Slow-K)"], ["ad_kcl_ev", "EV 19,1%"]]],
    ["Diazepam", [["ad_diazepam_vo", "Via oral"], ["ad_diazepam_ev", "EV"]]],
    ["Diclofenaco", [["ad_diclofenaco_50_vo", "Via oral"], ["ad_diclofenaco_im", "IM 75 mg"]]],
    ["Dimenidrinato (Dramin)", [["ad_dramin_vo", "Via oral"], ["ad_dramin_b6_dl_ev", "Injetável"]]],
    ["Dipirona", [["ad_dipirona_vo", "Via oral"], ["ad_dipirona_ev", "Injetável"]]],
    ["Escopolamina (Buscopan)", [["ad_escopolamina_vo", "Via oral"], ["ad_escopolamina_inj", "Injetável"]]],
    ["Fluticasona Spray Nasal", [["ad_fluticasona_furoato_nasal", "Furoato (Avamys)"], ["ad_fluticasona_propionato_nasal", "Propionato (Flixonase)"]]],
    ["Furosemida", [["ad_furosemida_40_vo", "Via oral"], ["ad_furosemida_ev", "Injetável"]]],
    ["Hidrocortisona", [["ad_hidrocortisona_creme", "Creme 1%"], ["ad_hidrocortisona_ev", "Injetável"]]],
    ["Metoclopramida", [["ad_metoclopramida_10_cp", "Via oral"], ["ad_metoclopramida_ev", "Injetável"]]],
    ["Metoprolol", [["ad_metoprolol_vo", "Via oral"], ["ad_metoprolol_ev", "Injetável"]]],
    ["Metronidazol", [["ad_metronidazol", "Via oral ou gel vaginal"], ["ad_metronidazol_ev", "EV"]]],
    ["Moxifloxacino", [["ad_moxifloxacino_400", "Via oral"], ["ad_moxifloxacino_colirio", "Colírio 0,5%"]]],
    ["Nimesulida", [["ad_nimesulida_100_cp", "Comprimido 100 mg"], ["ad_nimesulida_bcd_400", "Betaciclodextrina 400 mg"]]],
    ["Ondansetrona", [["ad_ondansetrona_vo", "Via oral"], ["ad_ondansetrona_ev", "Injetável"]]],
    ["Sulfato de Magnésio", [["ad_sulfato_magnesio_asma", "Asma grave"], ["ad_magnesio_reposicao", "Reposição"]]],
    ["Terbinafina", [["ad_terbinafina_250", "Via oral"], ["ad_terbinafina_creme", "Creme 1%"]]],
    ["Tramadol", [["ad_tramadol_50_cp", "Via oral"], ["ad_tramadol_ev", "Injetável"]]]
];
let adultoBuscaEsc = {};   /* chave do card da busca → { id: card escolhido na 1ª fila, op: botão escolhido na 2ª fila } */
function adultoGrupoDoCard(id) {
    for (let [nome, membros] of ADULTO_BUSCA_MESMO) if (membros.some(([x]) => x === id)) return { chave: "g:" + nome, nome, membros };
    return { chave: id, nome: (farmaciaAdulto[id] || {}).nome || id, membros: [[id, ""]] };
}
/* card da lista da busca. membros = [[id, rótulo]] que casaram com a busca (só eles viram botão) */
function adultoHtmlCardBusca(g, membros) {
    let e = escaparHtml, st = adultoBuscaEsc[g.chave] || {};
    if (membros.length === 1) st = { id: membros[0][0], op: st.id === membros[0][0] ? st.op : null };
    let fila = membros.length > 1 ? `<div class="grupo-vias" role="group" aria-label="Via ou apresentação">${membros.map(([id, rot]) =>
        `<button type="button" class="grupo-via${id === st.id ? " on" : ""}" data-ad-acao="membro" data-ad-membro="${e(id)}">${e(rot)}</button>`).join("")}</div>` : "";
    let busca = { chave: g.chave, fila };
    if (!st.id) {
        /* nada escolhido ainda: só o nome, os botões e o aviso */
        return `<div class="med-card med-card-grupo" data-ad-busca="${e(g.chave)}" data-ad-id="${e(membros[0][0])}" data-ad-chave="busca:${e(g.chave)}" data-nome="${e(g.nome)}">
        <div class="med-header"><div><span class="med-name">${e(g.nome)}</span><span class="med-presentation"></span></div><div class="result-box">—</div></div>
        ${fila}
        <div style="display:none;" class="tarja-alergia">⚠️ Paciente referiu alergia compatível — confira antes de prescrever</div>
        <div class="prescription-header-row"><div class="prescription-label">Texto para selecionar e copiar:</div>
            <div class="card-actions-row"><button type="button" class="btn-add-carrinho" data-ad-acao="receita">+ Receita</button>
                <button type="button" class="btn-copiar" data-ad-acao="copiar">Copiar</button></div></div>
        <div class="prescription-text-box">ATENÇÃO: Escolha uma das opções acima.</div></div>`;
    }
    let m = farmaciaAdulto[st.id], temOp = m && m.opcoes && m.opcoes.length;
    return adultoHtmlCard(temOp ? `${st.id}@${st.op ? "!" + st.op : "?"}` : st.id, busca);
}
/* redesenha um card da lista da busca depois de um toque (mantém a linha "em que seções está") */
function adultoRedesenharCardBusca(card) {
    let lista = adultoTela.querySelector("#ad-buscaLista"), g = (lista && lista._grupos || {})[card.dataset.adBusca]; if (!g) return;
    let novo = document.createElement("div"); novo.innerHTML = adultoHtmlCardBusca(g.g, g.membros);
    let n = novo.firstElementChild; if (card.dataset.onde) n.dataset.onde = card.dataset.onde;
    card.replaceWith(n); adultoRecalcular();
}

/* Ordena a busca (regras fixas da busca, CLAUDE.md): entradas = [{ id, campos, lugar }] (um card numa seção do menu).
   Devolve ids (do mais parecido para o menos) e grupos2 (cada remédio uma vez só, juntando ADULTO_BUSCA_MESMO).
   Usada pela Prescrição do adulto (adultoFiltrar) e pela janela de Atalhos do adulto (adulto/atalhos.js). */
function adultoRankear(entradas, grupos) {
    /* nota de cada remédio (melhor seção); se algum casou certo, os que só casaram por erro de digitação saem ("itu" não traz urticária) */
    let melhor = new Map(), algumCerto = false, onde = new Map();
    entradas.forEach(({ id, campos, lugar: nomeSub }) => {
        let r = adultoNotaBusca(campos, grupos); if (!r.n) return;
        if (!r.erro) algumCerto = true;
        let ja = melhor.get(id);
        let lugar = String(nomeSub).replace(/🏥/g, "").trim(); if (!onde.has(id)) onde.set(id, []); if (!onde.get(id).includes(lugar)) onde.get(id).push(lugar);
        if (!ja || r.n > ja.n || (ja.erro && !r.erro)) melhor.set(id, { n: r.n, erro: r.erro && (!ja || ja.erro), ord: ja ? ja.ord : melhor.size });
    });
    let ids = [...melhor.entries()].filter(([, r]) => !(algumCerto && r.erro)).sort((a, b) => (b[1].n - a[1].n) || (a[1].ord - b[1].ord)).map(([id]) => id);
    /* junta o mesmo remédio de cards diferentes (ADULTO_BUSCA_MESMO): fica no lugar do que casou melhor; só os que casaram viram botão */
    let grupos2 = new Map();
    ids.forEach(id => {
        let g = adultoGrupoDoCard(id);
        if (!grupos2.has(g.chave)) grupos2.set(g.chave, { g, membros: [], onde: [] });
        let x = grupos2.get(g.chave);
        x.onde.push(...(onde.get(id) || []).filter(o => !x.onde.includes(o)));
    });
    grupos2.forEach(x => { x.membros = x.g.membros.filter(([id]) => melhor.has(id) && ids.includes(id)); });
    return { ids, grupos2 };
}

/* Buscando: o menu some e aparece UMA lista, cada remédio uma vez só (o card que está em 3 seções aparecia 3 vezes),
   do mais certeiro para o menos, e o card com botões começa SEM nada marcado ("@?"): o médico toca no que quer
   (pedido do Dr. Jonas, 12/2026). A nota de cada remédio é a melhor entre as seções em que ele está no menu. */
function adultoFiltrar() {
    if (!adultoTela) return;
    let campo = adultoTela.querySelector("#ad-searchInput"), cont = adultoTela.querySelector("#ad-app-container"); if (!campo || !cont) return;
    let lista = cont.querySelector("#ad-buscaLista"), q = adultoBuscaNorm(campo.value), grupos = q ? adultoBuscaGrupos(campo.value) : [];
    if (q && !grupos.length) q = "";
    let cats = [...cont.querySelectorAll(":scope > .category-group")];
    cats.forEach(cat => { cat.style.display = q ? "none" : ""; });
    cont.classList.toggle("buscando", !!q);
    let aviso = adultoTela.querySelector("#ad-buscaResumo");
    if (!q) {
        adultoFiltrar._ultima = "";
        if (lista) { lista.style.display = "none"; lista.innerHTML = ""; lista.dataset.chaves = ""; }
        adultoBuscaEsc = {};  /* busca nova começa em branco */
        if (aviso) aviso.textContent = ""; return;
    }
    /* cada card de cada seção do menu vira uma "entrada" da busca (a mesma conta serve à janela de Atalhos do adulto) */
    let entradas = [];
    cats.forEach(cat => {
        let nomeCat = cat.querySelector(".section-header").textContent;
        cat.querySelectorAll(".subtype-group").forEach(sub => {
            let nomeSub = sub.querySelector(".sub-type-title").textContent;
            sub.querySelectorAll(".med-card[data-ad-id]").forEach(card => {
                entradas.push({ id: card.dataset.adId, campos: adultoBuscaCampos(card, nomeCat, nomeSub), lugar: nomeSub });
            });
        });
    });
    let { ids, grupos2 } = adultoRankear(entradas, grupos);
    if (lista) {
        /* só redesenha se a lista mudou (não perde o botão já tocado nem a ficha aberta) */
        let assinatura = [...grupos2.values()].map(x => x.g.chave + ":" + x.membros.map(m => m[0]).join("+")).join(",");
        if (lista.dataset.chaves !== assinatura) {
            lista._grupos = {}; grupos2.forEach((x, k) => { lista._grupos[k] = x; });
            lista.innerHTML = [...grupos2.values()].map(x => adultoHtmlCardBusca(x.g, x.membros)).join("");
            /* linha pequena em cima do card: em que seções do menu ele está (mesma linha da busca da pediatria, data-onde) */
            lista.querySelectorAll(".med-card[data-ad-busca]").forEach(c => { let x = grupos2.get(c.dataset.adBusca); if (x) c.dataset.onde = x.onde.join(" · "); });
            lista.dataset.chaves = assinatura;
            adultoRecalcular();
        }
        lista.style.display = ids.length ? "" : "none";
    }
    ids = [...grupos2.keys()];
    if (aviso) aviso.textContent = ids.length ? `${ids.length} ${ids.length === 1 ? "remédio" : "remédios"}, do mais parecido para o menos parecido` : "Nenhum remédio encontrado. Confira a grafia ou busque pela doença ou pelo sintoma.";
    /* volta para o TOPO dos resultados a cada busca nova (pedido do Dr. Jonas, 12/2026: a tela ficava rolada onde estava e mostrava
       o fim da lista; a pediatria já fazia isso em filtrarMedicas, js/app.js) */
    if (adultoFiltrar._ultima !== q) {
        let topo = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--altura-topo")) || 0;
        let chips = adultoTela.querySelector("#ad-bottom-menu");  /* celular: a fileira de categorias fica presa no topo */
        if (chips && chips.offsetHeight && getComputedStyle(chips).position === "sticky") topo += chips.offsetHeight;
        let y = cont.getBoundingClientRect().top + window.scrollY - topo - 12;
        if (Math.abs(window.scrollY - y) > 4) window.scrollTo(0, Math.max(0, y));
    }
    adultoFiltrar._ultima = q;
}

/* Receita em construção: mesma peça da pediatria (painel à direita no computador; janela pela aba Receita no celular) */
function adultoAtualizarReceita() {
    if (typeof atalhosAdAtualizarReceita === "function") atalhosAdAtualizarReceita();  /* janela de Atalhos do adulto (adulto/atalhos.js) */
    if (!adultoTela) return;
    let n = carrinhoAdulto.length, e = escaparHtml;
    adultoTela.querySelector("#ad-cartBadgeCount").textContent = n;
    adultoTela.querySelector("#ad-btnAbrirCarrinho").classList.toggle("visivel", n > 0);
    document.body.classList.toggle("ad-receita-vazia", n === 0);
    let lista = adultoTela.querySelector("#ad-listaCarrinho");
    if (!n) { lista.innerHTML = ""; adultoTela.querySelector("#ad-modalCarrinho").classList.remove("aberto"); return; }
    lista.innerHTML = `<div class="cart-itens">${carrinhoAdulto.map((it, i) => `<div class="cart-item">
            <div class="cart-item-header"><span class="cart-item-nome">${i + 1}. ${e(it.nome)}</span><button type="button" class="btn-remover-item" data-ad-acao="remover" data-i="${i}">Remover</button></div>
            <div class="cart-item-texto">${adultoHtmlTexto(it.texto)}</div></div>`).join("")}</div>
        <div class="cart-acoes"><button type="button" class="btn-copiar-receita-completa" data-ad-acao="copiar-receita">Copiar receita completa (${n} ${n === 1 ? "item" : "itens"})</button>
        <button type="button" class="btn-limpar-carrinho" data-ad-acao="limpar-receita">${AD_SVG('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>')} Limpar receita</button></div>`;
}

function adultoCopiar(texto, b, rotuloOk) {
    let original = b.innerHTML;
    let ok = () => { b.innerHTML = rotuloOk || "✓ Copiado"; b.classList.add("copiado"); setTimeout(() => { b.innerHTML = original; b.classList.remove("copiado"); }, 1500); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texto).then(ok).catch(() => { if (typeof procCopiarAntigo === "function") procCopiarAntigo(texto, ok); });
    else if (typeof procCopiarAntigo === "function") procCopiarAntigo(texto, ok);
}

function adultoIrPara(el, destaque) {
    if (!el) return;
    el.scrollIntoView({ behavior: "instant", block: "start" });
    if (destaque && typeof piscarElemento === "function") piscarElemento(destaque);
}

function adultoDigitou(ev) {
    let id = ev.target.id;
    if (id === "ad-pesoInput" || id === "ad-idadeInput") adultoRecalcular();
    else if (id === "ad-searchInput") adultoFiltrar();
    else if (id === "ad-alergiaInput") adultoAlergias();
}

function adultoClique(ev) {
    let b = ev.target.closest("[data-ad-acao]");
    if (!b) { if (ev.target.id === "ad-modalCarrinho") ev.target.classList.remove("aberto"); return; }
    let a = b.dataset.adAcao, card = b.closest("[data-ad-id]"), id = card && card.dataset.adId, chave = card && (card.dataset.adChave || id);
    let tela = adultoTela;
    if (a === "inicio") adultoVoltarInicio();
    else if (a === "topo") window.scrollTo(0, 0);
    else if (a === "condutas") alert("As condutas do adulto ainda não foram criadas.");
    else if (a === "menu") { if (typeof abrirConfig === "function") abrirConfig(); }
    else if (a === "ver-receita") { if (carrinhoAdulto.length) tela.querySelector("#ad-modalCarrinho").classList.add("aberto"); else alert("A receita está vazia. Toque em \"+ Receita\" num card."); }
    else if (a === "fechar-receita") tela.querySelector("#ad-modalCarrinho").classList.remove("aberto");
    else if (a === "alergia") {
        let painel = tela.querySelector(".control-panel"), campo = tela.querySelector("#ad-alergiaInput");
        let abrir = !painel.classList.contains("alergia-aberta") || campo.value.trim() !== "";
        painel.classList.toggle("alergia-aberta", abrir); b.setAttribute("aria-expanded", abrir ? "true" : "false");
        if (abrir) campo.focus();
    }
    else if (a === "novo") {
        ["#ad-pesoInput", "#ad-idadeInput", "#ad-alergiaInput", "#ad-searchInput"].forEach(s => { tela.querySelector(s).value = ""; });
        carrinhoAdulto = []; adultoEscolhas = {};
        adultoDesenharPrescricao();
    }
    else if (a === "categoria") {
        let cat = b.dataset.cat, sub = tela.querySelector(`.sidebar-sub[data-cat="${cat}"]`);
        if (b.classList.contains("sidebar-link") && sub && sub.classList.contains("aberto")) { tela.querySelectorAll(`.sidebar-sub[data-cat="${cat}"], .sidebar-link[data-cat="${cat}"]`).forEach(x => x.classList.remove("aberto")); return; }
        let alvo = tela.querySelector("#" + CSS.escape(cat));
        adultoIrPara(alvo, alvo && alvo.querySelector(".section-header"));
        tela.querySelectorAll(".sidebar-sub, .sidebar-link").forEach(x => x.classList.toggle("aberto", x.dataset.cat === cat));
    }
    else if (a === "secao") {
        let sec = tela.querySelector("#" + CSS.escape(b.dataset.cat + "-s" + b.dataset.i));
        adultoIrPara(sec, sec && sec.querySelector(".sub-type-title"));
        tela.querySelectorAll(".sidebar-sublink").forEach(x => x.classList.toggle("ativo", x === b));
    }
    else if (a === "ficha" && id) {
        let c = card.querySelector(".ficha-conteudo"), aberta = c.style.display !== "none";
        c.style.display = aberta ? "none" : "block"; b.querySelector("span").textContent = aberta ? "▾" : "▴";
        if (aberta) adultoFichasAbertas.delete(chave); else adultoFichasAbertas.add(chave);
    }
    else if (a === "membro" && card && card.dataset.adBusca) {
        /* busca: 1ª fila (via/apresentação); tocar de novo desmarca */
        let st = adultoBuscaEsc[card.dataset.adBusca] || {}, novoId = b.dataset.adMembro;
        adultoBuscaEsc[card.dataset.adBusca] = st.id === novoId ? {} : { id: novoId, op: null };
        adultoRedesenharCardBusca(card);
    }
    else if (a === "opcao" && id && card.dataset.adBusca) {
        /* busca: 2ª fila (botões do próprio card), guardada à parte do menu */
        let st = adultoBuscaEsc[card.dataset.adBusca] || {};
        adultoBuscaEsc[card.dataset.adBusca] = { id, op: st.op === b.dataset.adOpcao && st.id === id ? null : b.dataset.adOpcao };
        adultoRedesenharCardBusca(card);
    }
    else if (a === "opcao" && id) {
        adultoEscolhas[chave] = b.dataset.adOpcao;
        let novo = document.createElement("div"); novo.innerHTML = adultoHtmlCard(chave);
        card.replaceWith(novo.firstElementChild);
        adultoRecalcular();
    }
    else if (a === "copiar" && id) {
        let r = adultoCalc(chave).r;
        if (textoNaoPrescreve(r)) { alert(AVISO_NAO_PRESCREVE); return; }
        adultoCopiar(r, b, "✓ Copiar");
    }
    else if (a === "receita" && id) {
        let r = adultoCalc(chave).r;
        if (textoNaoPrescreve(r)) { alert(AVISO_NAO_PRESCREVE.replace("copiado", "posto na receita")); return; }
        carrinhoAdulto.push({ id, nome: farmaciaAdulto[id].nome, texto: r, via: r.split("\n")[0].trim() || "USO ORAL" });
        let original = b.innerHTML; b.innerHTML = "✓ Na receita"; b.classList.add("adicionado");
        setTimeout(() => { b.innerHTML = original; b.classList.remove("adicionado"); }, 1200);
        adultoAtualizarReceita();
    }
    else if (a === "remover") { carrinhoAdulto.splice(+b.dataset.i, 1); adultoAtualizarReceita(); }
    else if (a === "limpar-receita") { carrinhoAdulto = []; adultoAtualizarReceita(); }
    else if (a === "copiar-receita") { if (carrinhoAdulto.length) adultoCopiar(textoReceitaDeItens(carrinhoAdulto), b, "✓ Copiado!"); }
}
