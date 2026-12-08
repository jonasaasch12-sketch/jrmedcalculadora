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

/* ---------- Prescrição do adulto ----------
   Menu próprio (categoriasAdulto) e remédios próprios (farmaciaAdulto). A idade é opcional: em branco = adulto;
   só trava o card que tem idade mínima na bula. A receita do adulto fica em carrinhoAdulto (nunca na da pediatria). */
let adultoPaciente = {};
let adultoFichasAbertas = new Set();
let adultoBusca = ""; /* texto da busca da barra de cima */
let adultoEscolhas = {}; /* id do card → id da opção escolhida (cards com "opcoes", ex.: EV ou IM) */
const ADULTO_FICHA_CAMPOS = [
    ["apresentacoes", "Apresentações"], ["indicacoes", "Indicações"], ["dose", "Dose"], ["doseMaxima", "Dose máxima"],
    ["via", "Via"], ["intervalo", "Intervalo"], ["diluicao", "Diluição"], ["infusao", "Infusão"],
    ["contraindicacoes", "Contraindicações"], ["gestacao", "Gestação e lactação"], ["idosos", "Idosos"],
    ["ajusteRenal", "Rim"], ["ajusteHepatico", "Fígado"], ["efeitosAdversos", "Efeitos adversos"],
    ["interacoes", "Interações"], ["fonteRevisao", "Fonte"]
];

function adultoCalc(id) {
    let m = farmaciaAdulto[id];
    let opcao = m.opcoes && m.opcoes.length ? (adultoEscolhas[id] || m.opcoes[0].id) : undefined;
    try { let o = m.calc(adultoPaciente, opcao) || {}; return { v: String(o.v || ""), r: String(o.r || "") }; }
    catch (err) { return { v: "Erro", r: "Erro no cálculo deste remédio." }; }
}

function adultoHtmlCard(id) {
    let m = farmaciaAdulto[id], e = escaparHtml; if (!m) return "";
    let o = adultoCalc(id), trava = textoNaoPrescreve(o.r);
    let naReceita = carrinhoAdulto.some(x => x.id === id);
    let ficha = m.ficha || {};
    let linhas = ADULTO_FICHA_CAMPOS.filter(([k]) => ficha[k]).map(([k, t]) => `<div class="ad-ficha-l"><b>${t}</b><span>${e(ficha[k])}</span></div>`).join("");
    let escolhida = m.opcoes && m.opcoes.length ? (adultoEscolhas[id] || m.opcoes[0].id) : null;
    let chips = escolhida ? `<div class="ad-opcoes" role="group" aria-label="Escolher a via">${m.opcoes.map(op =>
        `<button type="button" class="ad-opcao${op.id === escolhida ? " on" : ""}" data-ad-acao="opcao" data-ad-opcao="${e(op.id)}">${e(op.rotulo)}</button>`).join("")}</div>` : "";
    let atencao = m.detalhes && m.detalhes.atencao ? `<div class="ad-card-atencao">${e(m.detalhes.atencao)}</div>` : "";
    return `<div class="ad-card${trava ? " nao-prescreve" : ""}" data-ad-id="${e(id)}">
        <div class="ad-card-topo"><div class="ad-card-nome">${e(m.nome)}<small>${e(m.apres || "")}</small></div><div class="ad-card-v">${e(o.v)}</div></div>
        ${chips}
        ${atencao}
        <pre class="ad-card-rec">${e(o.r)}</pre>
        <div class="ad-card-botoes">
            <button type="button" class="ad-btn" data-ad-acao="copiar" ${trava ? "disabled" : ""}>Copiar</button>
            <button type="button" class="ad-btn ad-btn-forte${naReceita ? " ativo" : ""}" data-ad-acao="receita" ${trava ? "disabled" : ""}>${naReceita ? "✓ Na receita" : "+ Receita"}</button>
        </div>
        ${linhas ? `<details class="ad-ficha"${adultoFichasAbertas.has(id) ? " open" : ""}><summary>Ficha</summary>${linhas}</details>` : ""}
    </div>`;
}

function adultoHtmlCards() {
    let e = escaparHtml, cats = (typeof categoriasAdulto !== "undefined" ? categoriasAdulto : []);
    if (!cats.length) return `<div class="ad-vazio">Nenhum remédio do adulto cadastrado ainda. Os primeiros cards vão aparecer aqui.</div>`;
    let sem = t => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    let termos = sem(adultoBusca).split(/\s+/).filter(Boolean);
    let combina = (id, c, p) => { let m = farmaciaAdulto[id]; let tudo = sem([m.nome, m.apres, m.kw, c.titulo, p.nome].join(" ")); return termos.every(t => tudo.includes(t)); };
    let html = cats.map(c => {
        let secoes = (c.patologias || []).map(p => {
            let ids = (p.remedios || []).filter(id => farmaciaAdulto[id] && combina(id, c, p));
            return ids.length ? `<h3>${e(p.nome || "")}</h3><div class="ad-grade">${ids.map(adultoHtmlCard).join("")}</div>` : "";
        }).join("");
        return secoes ? `<section class="ad-cat"><h2>${e(c.titulo || "")}</h2>${secoes}</section>` : "";
    }).join("");
    return html || `<div class="ad-vazio">Nenhum remédio encontrado para "${e(adultoBusca)}".</div>`;
}

/* Receita em construção: na lateral direita no computador (como na pediatria); no celular, acima dos cards quando tem item */
function adultoHtmlReceita() {
    let vazia = !carrinhoAdulto.length;
    return `<div class="ad-receita${vazia ? " vazia" : ""}">
        <div class="ad-receita-topo"><b>Receita em construção${vazia ? "" : ` (${carrinhoAdulto.length})`}</b></div>
        ${vazia ? `<div class="ad-receita-vazia">Toque em "+ Receita" num card para montar a receita aqui.</div>`
            : `<pre class="ad-card-rec">${escaparHtml(textoReceitaDeItens(carrinhoAdulto))}</pre>
        <div class="ad-receita-botoes"><button type="button" class="ad-btn ad-btn-forte" data-ad-acao="copiar-receita">Copiar receita completa</button>
            <button type="button" class="ad-btn" data-ad-acao="limpar-receita">Limpar receita</button></div>`}
    </div>`;
}

function adultoRedesenharConteudo() {
    /* a receita acompanha a idade e a via escolhida: refaz o texto e tira o que ficou contraindicado */
    carrinhoAdulto = carrinhoAdulto.map(x => { let t = adultoCalc(x.id).r; return { ...x, texto: t, via: t.split("\n")[0].trim() || "USO ORAL" }; })
        .filter(x => !textoNaoPrescreve(x.texto));
    let r = document.getElementById("adReceita"), c = document.getElementById("adCards");
    if (r) r.innerHTML = adultoHtmlReceita();
    if (c) c.innerHTML = adultoHtmlCards();
}

function adultoDesenharPrescricao() {
    let main = document.querySelector("#tela-inicio main");
    let ic = nome => (typeof inIcone === "function" ? inIcone(nome) : "");
    let idade = adultoPaciente.idade !== undefined ? escaparHtml(String(adultoPaciente.idade)) : "";
    main.innerHTML = `<div class="ad-corpo">
        <div class="cond-inicio-linha"><button type="button" class="cond-btn-inicio" data-ad-acao="fechar" title="Voltar à tela inicial">${ic("casa")}Início</button></div>
        <div class="ad-area">Adulto</div>
        <h1>Prescrição</h1>
        <div class="ad-barra">
            <label class="ad-idade">Idade <input id="adIdade" type="text" inputmode="decimal" autocomplete="off" placeholder="adulto" value="${idade}" title="Em branco vale a dose de adulto. A idade só trava os remédios que têm idade mínima na bula."> anos</label>
            <input id="adBusca" class="ad-busca" type="search" autocomplete="off" placeholder="Buscar remédio, sintoma..." value="${escaparHtml(adultoBusca)}">
        </div>
        <div class="ad-layout">
            <div id="adCards" class="ad-principal">${adultoHtmlCards()}</div>
            <div id="adReceita" class="ad-lado">${adultoHtmlReceita()}</div>
        </div>
        <p class="proc-aviso">Versão de teste: só os administradores veem esta tela.</p>
    </div>`;
    let campo = document.getElementById("adIdade");
    if (campo) campo.addEventListener("input", () => {
        let v = campo.value.trim();
        if (v === "") delete adultoPaciente.idade; else adultoPaciente.idade = v;
        adultoRedesenharConteudo();
    });
    let busca = document.getElementById("adBusca");
    if (busca) busca.addEventListener("input", () => {
        adultoBusca = busca.value;
        let c = document.getElementById("adCards"); if (c) c.innerHTML = adultoHtmlCards();
    });
    main.scrollTop = 0;
}

function adultoCopiar(texto, b) {
    let ok = () => { let t = b.textContent; b.textContent = "✓ Copiado"; b.classList.add("copiado"); setTimeout(() => { b.textContent = t; b.classList.remove("copiado"); }, 1500); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texto).then(ok).catch(() => procCopiarAntigo(texto, ok));
    else if (typeof procCopiarAntigo === "function") procCopiarAntigo(texto, ok);
}

function adultoClique(ev) {
    let d = ev.target.closest("details.ad-ficha");
    if (d && ev.target.closest("summary")) {
        let id = d.closest("[data-ad-id]").dataset.adId;
        setTimeout(() => { if (d.open) adultoFichasAbertas.add(id); else adultoFichasAbertas.delete(id); }, 0);
        return;
    }
    let b = ev.target.closest("[data-ad-acao]"); if (!b) return;
    let a = b.dataset.adAcao, card = b.closest("[data-ad-id]"), id = card && card.dataset.adId;
    if (a === "fechar") { if (typeof voltarDaPagina === "function") voltarDaPagina(); return; }
    if (a === "copiar" && id) {
        let r = adultoCalc(id).r;
        if (textoNaoPrescreve(r)) { alert(AVISO_NAO_PRESCREVE); return; }
        adultoCopiar(r, b);
    } else if (a === "receita" && id) {
        let i = carrinhoAdulto.findIndex(x => x.id === id);
        if (i >= 0) carrinhoAdulto.splice(i, 1);
        else {
            let r = adultoCalc(id).r;
            if (textoNaoPrescreve(r)) { alert(AVISO_NAO_PRESCREVE); return; }
            carrinhoAdulto.push({ id, texto: r, via: r.split("\n")[0].trim() || "USO ORAL" });
        }
        adultoRedesenharConteudo();
    } else if (a === "opcao" && id) {
        adultoEscolhas[id] = b.dataset.adOpcao;
        adultoRedesenharConteudo();
    } else if (a === "copiar-receita") {
        if (carrinhoAdulto.length) adultoCopiar(textoReceitaDeItens(carrinhoAdulto), b);
    } else if (a === "limpar-receita") {
        carrinhoAdulto = []; adultoRedesenharConteudo();
    }
}
