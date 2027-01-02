// =====================================================
// MENU (painel lateral) E SUGESTÕES DA EQUIPE
// =====================================================
// Menu "Painel organizado" (opção 1, escolhida pelo Dr. Jonas em 12/2026): conta, Preferências, Ferramentas, Ajuda,
// Equipe (só administrador) e Sair fixo embaixo. O HTML do painel fica no index.html (#menu-geral), FORA do app,
// para abrir por cima de qualquer tela (início, Prescrição, Condutas, páginas e adulto) sem trocar de tela.
//
// SUGESTÕES (pedido do Dr. Jonas, 12/2026): o profissional sugere o que está faltando ou reporta um erro; o administrador
// vê em "Sugestões recebidas", marca o que fez e quem sugeriu é avisado dentro do app (bolinha no Menu e quadro na tela inicial).
// Uma coleção só no banco: sugestoes/{id} = { uid, nome, tipo, area, texto, status, resposta, busca, visto, criadoEm, respondidoEm }.
// Precisa da regra da coleção publicada no console do Firebase. A leitura e a gravação ficam em js/firebase.js (window.JRSugestoes).

// Liberado para todos em 12/2026 (regra do banco publicada pelo Dr. Jonas). Desligado (false, só no teste): "Reportar erro" mostra o e-mail de contato.
const SUGESTOES_LIBERADO = true;
function sugestoesAtivo() { return SUGESTOES_LIBERADO || (typeof MODO_TESTE !== "undefined" && MODO_TESTE); }

const MENU_CONTATO = "jrmedprescricao@gmail.com";
const SUG_MAX_TEXTO = 600;
const SUG_TIPOS = { medicacao: "Medicação", calculadora: "Calculadora ou escore", conduta: "Conduta", procedimento: "Procedimento ou exame", outro: "Outra ideia", erro: "Erro" };
const SUG_AREAS = { pediatria: "Pediatria", adulto: "Adulto" };
const SUG_STATUS = { nova: "Recebida", analise: "Em análise", adicionada: "Adicionada", nao: "Não vai entrar agora" };
const sugStatusNome = s => s.tipo === "erro" && s.status === "adicionada" ? "Corrigido" : s.tipo === "erro" && s.status === "nao" ? "Conferido, sem mudança" : (SUG_STATUS[s.status] || SUG_STATUS.nova);

// NOVIDADES: o que mudou para quem usa, em linguagem simples, do mais novo para o mais antigo.
// Só entra o que está no oficial (ou vai junto na mesma liberação). Acrescentar aqui a cada liberação.
const NOVIDADES = [
    { quando: "Janeiro de 2027", itens: [
        "Atalhos de cara nova no computador e no tablet: uma busca só para remédio, doença ou exame, e a receita na mesma janela",
        "Nos Atalhos, a tecla Tab vai do peso para a idade e da idade para a busca"
    ] },
    { quando: "Dezembro de 2026", itens: [
        "Sugestões: conte o que está faltando ou reporte um erro, em Menu, Ajuda. A resposta chega aqui no app",
        "Menu novo, organizado por assunto, com tema automático",
        "Entrar com a conta Google no celular e no tablet",
        "Sinais vitais e hemograma: valores normais pela idade",
        "Conduta nova: Mordeduras, raiva e tétano",
        "Calculadoras e escores organizados por área",
        "Remédios novos: Notuss, Flixotide, Pyverm, sucralfato e sprays nasais de budesonida, mometasona e fluticasona"
    ] },
    { quando: "Novembro de 2026", itens: [
        "Tela inicial com tudo em um lugar só",
        "Sala vermelha: doses e material de emergência pelo peso",
        "Calendário vacinal, com o que falta e a orientação pronta",
        "Descrição de procedimentos para o prontuário",
        "Condutas novas: Ventilação mecânica e Reanimação neonatal"
    ] }
];

// ===== Conta (topo do painel) e abertura =====
function menuIniciais(nome) {
    let p = String(nome || "").trim().split(/\s+/).filter(Boolean);
    return ((p[0] || "?").charAt(0) + (p.length > 1 ? p[p.length - 1].charAt(0) : "")).toUpperCase();
}
function menuNoAdulto() {
    let ini = document.getElementById("tela-inicio");
    return !!document.getElementById("aplicativo-adulto") || !!(ini && ini.style.display !== "none" && ini.classList.contains("tela-adulto"));
}
// Chamado por abrirConfig() (js/formularios.js)
function atualizarMenu() {
    let u = window.__usuarioAtual || {}, p = window.__perfilAtual || {}, nome = p.nome || u.nome || "";
    let por = (id, txt) => { let el = document.getElementById(id); if (el) { el.textContent = txt; el.style.display = txt ? "" : "none"; } };
    por("configAvatar", menuIniciais(nome || u.email));
    por("menuNome", nome || "Minha conta");
    por("menuRegistro", typeof resumoPerfil === "function" ? resumoPerfil(p) : "");
    por("menuEmail", u.email || "");
    /* adulto = verde, também no menu e nas janelas dele */
    let verde = menuNoAdulto();
    ["menu-geral", "painelConfig"].forEach(id => document.getElementById(id)?.classList.toggle("cor-adulto", verde));
    document.getElementById("btnSugerir").style.display = sugestoesAtivo() ? "" : "none";
    let adm = document.getElementById("btnSugestoesAdm");
    if (adm) adm.style.display = sugestoesAtivo() && window.usuarioVeSugestoes ? "" : "none";
    menuVersao();
}
// Versão do app = número do modo offline (CACHE_NOME, sw.js): um número só para manter
async function menuVersao() {
    let el = document.getElementById("menuVersao"); if (!el || !window.caches) return;
    try {
        let inicio = typeof MODO_TESTE !== "undefined" && MODO_TESTE ? "jrmed-teste-cache-v" : "jrmed-cache-v";
        let n = (await caches.keys()).filter(k => k.startsWith(inicio)).map(k => +k.slice(inicio.length)).filter(Boolean).sort((a, b) => b - a)[0];
        el.textContent = n ? " · Versão " + n : "";
    } catch (e) { }
}

// ===== Janela única das telas do menu =====
function menuJanela(titulo, corpo) {
    if (typeof fecharConfig === "function") fecharConfig();
    document.getElementById("modalMenuTitulo").textContent = titulo;
    document.getElementById("modalMenuCorpo").innerHTML = corpo;
    let caixa = document.querySelector("#modalMenu .modal-box"); if (caixa) caixa.scrollTop = 0;
    abrirModal("modalMenu");
}
function menuFontes() {
    let lista = [...new Set(Object.values(REF))].sort((a, b) => a.localeCompare(b, "pt-BR"));
    menuJanela("Fontes das doses", `<p class="mn-txt">Cada remédio mostra a fonte da dose abaixo do nome, e cada conduta traz as referências no final. As principais da pediatria são:</p>
        <ul class="mn-lista">${lista.map(f => `<li>${escaparHtml(f)}</li>`).join("")}</ul>`);
}
function menuNovidades() {
    menuJanela("Novidades", NOVIDADES.map(n => `<h4 class="mn-sub">${escaparHtml(n.quando)}</h4><ul class="mn-lista">${n.itens.map(i => `<li>${escaparHtml(i)}</li>`).join("")}</ul>`).join(""));
}
function menuContato() {
    menuJanela("Fale conosco", `<p class="mn-txt">Dúvida, problema no acesso ou erro em algum conteúdo: escreva para nós. Não envie dados de pacientes.</p>
        <p class="mn-email">${MENU_CONTATO}</p>
        <div class="mn-botoes"><a class="mn-btn" href="mailto:${MENU_CONTATO}?subject=JR%20MED">Escrever e-mail</a><button type="button" class="mn-btn mn-btn-2" data-mn="copiar-email">Copiar endereço</button></div>`);
}
let menuInstalarPedido = null;   /* Android/Chrome: o navegador oferece instalar com 1 toque */
window.addEventListener("beforeinstallprompt", e => { menuInstalarPedido = e; });
function menuInstalar() {
    menuJanela("Instalar no celular", `<p class="mn-txt">O JR MED vira um ícone na tela do celular e abre em tela cheia, como um aplicativo.</p>
        ${menuInstalarPedido ? '<div class="mn-botoes"><button type="button" class="mn-btn" data-mn="instalar-agora">Instalar agora</button></div>' : ""}
        <h4 class="mn-sub">iPhone e iPad (Safari)</h4><ol class="mn-lista"><li>Abra jrmedprescricao.com.br no Safari.</li><li>Toque em Compartilhar (o quadrado com a seta para cima).</li><li>Toque em "Adicionar à Tela de Início".</li></ol>
        <h4 class="mn-sub">Android (Chrome)</h4><ol class="mn-lista"><li>Abra jrmedprescricao.com.br no Chrome.</li><li>Toque nos três pontinhos, no canto de cima.</li><li>Toque em "Adicionar à tela inicial" ou "Instalar app".</li></ol>`);
}
function menuSenha() {
    let u = window.__usuarioAtual || {};
    menuJanela("Trocar senha", `<p class="mn-txt">Enviamos para <strong>${escaparHtml(u.email || "")}</strong> um link para você criar a senha nova. Se você entra com o Google, o link cria a sua senha do JR MED.</p>
        <div class="mn-botoes"><button type="button" class="mn-btn" data-mn="enviar-senha">Enviar o link</button></div><p class="mn-msg" id="mnMsg" role="status"></p>`);
}
function menuMsg(txt, tipo) { let m = document.getElementById("mnMsg"); if (m) { m.textContent = txt; m.className = "mn-msg" + (tipo ? " " + tipo : ""); } }

// ===== Sugestões: quem sugere =====
let sugMinhas = [], sugTodas = [], sugErro = "", sugErroAdm = "", sugFiltro = "abertas";
const sugNovasParaMim = () => sugMinhas.filter(s => s.visto === false && s.status !== "nova");
const sugAbertas = () => sugTodas.filter(s => s.status === "nova");
const sugMs = d => d && d.toMillis ? d.toMillis() : Date.now();
const sugData = d => d && d.toDate ? d.toDate().toLocaleDateString("pt-BR") : "agora";
const sugErroTexto = e => String((e && (e.code || e.message)) || e).includes("permission")
    ? (window.usuarioEhAdmin ? "Falta publicar no Firebase a regra da coleção \"sugestoes\"." : "Não foi possível agora. Tente de novo mais tarde.")
    : "Não foi possível agora. Confira a internet e tente de novo.";

function sugOpcoes(nome, opcoes, marcado) {
    return `<div class="mn-opcoes" role="radiogroup">${Object.entries(opcoes).map(([id, t]) => `<label><input type="radio" name="${nome}" value="${id}"${id === marcado ? " checked" : ""}><span>${t}</span></label>`).join("")}</div>`;
}
function sugAbrir(erro) {
    if (!sugestoesAtivo()) { menuContato(); return; }
    let { erro: _fora, ...tipos } = SUG_TIPOS;
    menuJanela(erro ? "Reportar erro em uma dose" : "Sugerir algo para o JR MED", `
        <p class="mn-txt">${erro ? "Conte qual remédio e o que está diferente. Se puder, diga a fonte (bula, diretriz). Avisamos você aqui no app quando conferirmos."
            : "Sentiu falta de algo? Conte para nós. Quando entrar no JR MED, você recebe um aviso aqui no app."}</p>
        <form id="sugForm" data-erro="${erro ? 1 : ""}">
            ${erro ? "" : `<div class="mn-rotulo">O que está faltando?</div>${sugOpcoes("sugTipo", tipos, "")}`}
            <div class="mn-rotulo">Para qual área?</div>${sugOpcoes("sugArea", SUG_AREAS, "pediatria")}
            <label class="mn-rotulo" for="sugTexto">${erro ? "O que está errado?" : "Qual é a sua sugestão?"}</label>
            <textarea id="sugTexto" class="form-textarea" rows="4" maxlength="${SUG_MAX_TEXTO}" placeholder="${erro ? "Ex.: remédio, apresentação, peso usado e a dose que você esperava" : "Ex.: nome da medicação e para que você usa"}"></textarea>
            <p class="mn-dica">Não coloque dados de pacientes.</p>
            <div class="mn-botoes"><button type="submit" class="mn-btn">Enviar</button></div><p class="mn-msg" id="mnMsg" role="status"></p>
        </form>
        <div id="sugMinhasLista"></div>`);
    sugDesenharMinhas();
}
function sugItem(s, extra) {
    return `<div class="sug-item${s.visto === false && s.status !== "nova" ? " sug-nova" : ""}">
        <div class="sug-topo"><span class="sug-status sug-${SUG_STATUS[s.status] ? s.status : "nova"}">${sugStatusNome(s)}</span><span>${SUG_TIPOS[s.tipo] || "Sugestão"} · ${SUG_AREAS[s.area] || ""} · ${sugData(s.criadoEm)}</span></div>
        <div class="sug-texto">${escaparHtml(s.texto || "")}</div>
        ${s.resposta ? `<div class="sug-resposta"><strong>Resposta:</strong> ${escaparHtml(s.resposta)}</div>` : ""}${extra || ""}</div>`;
}
function sugDesenharMinhas() {
    let caixa = document.getElementById("sugMinhasLista"); if (!caixa) return;
    caixa.innerHTML = sugMinhas.length ? `<h4 class="mn-sub">O que você já enviou</h4>` + sugMinhas.map(s => sugItem(s, `<div class="mn-botoes">
        ${s.busca && s.status === "adicionada" ? `<button type="button" class="mn-btn mn-btn-2" data-mn="ver" data-id="${escaparHtml(s.id)}">Ver no app</button>` : ""}<button type="button" class="mn-btn mn-btn-3" data-mn="apagar" data-id="${escaparHtml(s.id)}">Apagar</button></div>`)).join("")
        : sugErro ? `<p class="mn-msg ruim">${escaparHtml(sugErro)}</p>` : "";
    /* a pessoa está vendo a lista: o aviso já foi lido */
    if (document.getElementById("modalMenu").classList.contains("aberto")) sugNovasParaMim().forEach(s => { s.visto = true; window.JRSugestoes?.marcarVista(s.id).catch(() => { }); });
    sugAvisos();
}
async function sugEnviar(form) {
    let erro = !!form.dataset.erro, tipo = erro ? "erro" : form.querySelector('[name="sugTipo"]:checked')?.value;
    let texto = form.querySelector("#sugTexto").value.trim(), botao = form.querySelector('[type="submit"]');
    if (!tipo) { menuMsg("Escolha o que está faltando.", "ruim"); return; }
    if (texto.length < 5) { menuMsg("Escreva um pouco mais, para a gente entender.", "ruim"); form.querySelector("#sugTexto").focus(); return; }
    botao.disabled = true; menuMsg("Enviando...");
    try {
        await window.JRSugestoes.enviar({ tipo, area: form.querySelector('[name="sugArea"]:checked').value, texto });
        form.reset();
        menuMsg(erro ? "Recebido. Obrigado por avisar." : "Recebida. Obrigado! Avisamos você aqui quando houver resposta.", "bom");
    } catch (e) { menuMsg(sugErroTexto(e), "ruim"); }
    botao.disabled = false;
}
// "Ver no app": tela inicial com a busca já preenchida (acha remédio, conduta, calculadora)
function sugVerNoApp(s) {
    fecharModal("modalMenu");
    if (typeof mostrarInicio !== "function") return;
    mostrarInicio();
    let campo = document.getElementById("inicioBusca"); if (!campo) return;
    /* depois do clique terminar: o clique fora da caixa fecha a lista de resultados (js/busca.js) */
    setTimeout(() => { campo.value = s.busca; campo.focus(); campo.dispatchEvent(new Event("input", { bubbles: true })); }, 60);
}

// ===== Avisos: bolinha no Menu e quadro na tela inicial =====
function sugAvisos() {
    let minhas = sugestoesAtivo() ? sugNovasParaMim() : [], adm = sugestoesAtivo() && window.usuarioVeSugestoes ? sugAbertas().length : 0;
    document.body.classList.toggle("menu-com-aviso", minhas.length + adm > 0);
    let selo = (id, n) => { let el = document.getElementById(id); if (el) { el.textContent = n || ""; el.style.display = n ? "" : "none"; } };
    selo("seloSugerir", minhas.length); selo("seloSugestoesAdm", adm);
    let quadro = document.getElementById("inicioAviso"); if (!quadro) return;
    if (!minhas.length) { quadro.innerHTML = ""; return; }
    let s = minhas.find(x => x.status === "adicionada") || minhas[0], curto = s.texto.length > 90 ? s.texto.slice(0, 90).trim() + "..." : s.texto;
    let titulo = s.status === "adicionada" ? (s.tipo === "erro" ? "O erro que você reportou foi corrigido" : "Sua sugestão entrou no JR MED") : s.tipo === "erro" ? "Temos uma resposta sobre o erro que você reportou" : "Temos uma resposta sobre a sua sugestão";
    quadro.innerHTML = `<div class="in-aviso" role="status">${inIcone("sino")}<div><strong>${titulo}</strong><span>${escaparHtml(curto)}</span>${s.status === "adicionada" ? "<span>Obrigado por ajudar a melhorar o JR MED.</span>" : ""}</div>
        <button type="button" class="mn-btn" data-mn="abrir-minhas">Ver${minhas.length > 1 ? ` (${minhas.length})` : ""}</button></div>`;
}
// Chamados pelo js/firebase.js a cada mudança no banco
window.aoReceberMinhasSugestoes = (lista, erro) => { sugErro = erro ? sugErroTexto(erro) : ""; sugMinhas = lista.sort((a, b) => sugMs(b.criadoEm) - sugMs(a.criadoEm)); sugDesenharMinhas(); sugAvisos(); };
window.aoReceberTodasSugestoes = (lista, erro) => { sugErroAdm = erro ? sugErroTexto(erro) : ""; sugTodas = lista; sugDesenharAdm(); sugAvisos(); };

// ===== Sugestões recebidas: a equipe lê, só o administrador responde =====
function sugAbrirAdm() { menuJanela("Sugestões recebidas", `<div id="sugAdmLista"></div>`); sugDesenharAdm(); }
const SUG_FILTROS = { abertas: ["Novas", s => s.status === "nova"], analise: ["Em análise", s => s.status === "analise"], feitas: ["Respondidas", s => s.status === "adicionada" || s.status === "nao"] };
function sugDesenharAdm() {
    let caixa = document.getElementById("sugAdmLista"); if (!caixa) return;
    /* não perde o que estava sendo escrito quando chega outra sugestão */
    let rascunho = {}; caixa.querySelectorAll("[data-campo]").forEach(c => { if (c.value) rascunho[c.dataset.campo] = c.value; });
    let abertos = new Set([...caixa.querySelectorAll("details[open]")].map(d => d.dataset.id));
    let lista = sugTodas.filter(SUG_FILTROS[sugFiltro][1]);
    caixa.innerHTML = (sugErroAdm ? `<p class="mn-msg ruim">${escaparHtml(sugErroAdm)}</p>` : "") +
        `<div class="usu-filtros">${Object.entries(SUG_FILTROS).map(([id, [t, f]]) => `<button type="button" class="usu-filtro" aria-pressed="${id === sugFiltro}" data-mn="filtro" data-id="${id}">${t} (${sugTodas.filter(f).length})</button>`).join("")}</div>` +
        (lista.length ? lista.map(s => { let id = escaparHtml(s.id), erro = s.tipo === "erro"; return sugItem({ ...s, visto: true }, `<div class="sug-quem">${escaparHtml(s.nome || "Sem nome")}</div>${window.usuarioEhAdmin ? `
            <details data-id="${id}"${abertos.has(s.id) ? " open" : ""}><summary>Responder</summary>
                <label class="mn-rotulo">Resposta (opcional)<textarea class="form-textarea" rows="2" maxlength="${SUG_MAX_TEXTO}" data-campo="resposta:${id}"></textarea></label>
                <label class="mn-rotulo">Nome para achar na busca do app (opcional)<input class="form-input" maxlength="80" data-campo="busca:${id}" placeholder="Ex.: amoxicilina"></label>
                <div class="mn-botoes">${[["adicionada", erro ? "Corrigi" : "Adicionei"], ["analise", "Em análise"], ["nao", erro ? "Está certo" : "Não vai entrar"]].map(([st, t], i) => `<button type="button" class="mn-btn${i ? " mn-btn-2" : ""}" data-mn="responder" data-id="${id}" data-st="${st}">${t}</button>`).join("")}</div>
                <p class="mn-dica">Ao tocar, quem enviou é avisado dentro do app.</p></details>` : ""}`); }).join("") : `<p class="mn-txt">Nada aqui por enquanto.</p>`);
    caixa.querySelectorAll("[data-campo]").forEach(c => { let [campo, id] = c.dataset.campo.split(":"); c.value = rascunho[c.dataset.campo] ?? (sugTodas.find(s => s.id === id)?.[campo] || ""); });
}

// ===== Cliques =====
document.addEventListener("click", async ev => {
    let b = ev.target.closest && ev.target.closest("[data-mn]"); if (!b) return;
    let a = b.dataset.mn, id = b.dataset.id;
    if (a === "sugerir") sugAbrir(false);
    else if (a === "abrir-minhas") { sugAbrir(false); document.getElementById("sugMinhasLista")?.scrollIntoView({ block: "start" }); }
    else if (a === "erro") sugAbrir(true);
    else if (a === "sugestoes-adm") sugAbrirAdm();
    else if (a === "fontes") menuFontes();
    else if (a === "novidades") menuNovidades();
    else if (a === "contato") menuContato();
    else if (a === "instalar") menuInstalar();
    else if (a === "senha") menuSenha();
    else if (a === "copiar-email") navigator.clipboard.writeText(MENU_CONTATO).then(() => { b.textContent = "Copiado"; setTimeout(() => b.textContent = "Copiar endereço", 1500); }).catch(() => { });
    else if (a === "instalar-agora") { if (menuInstalarPedido) { menuInstalarPedido.prompt(); menuInstalarPedido = null; b.remove(); } }
    else if (a === "enviar-senha") {
        b.disabled = true; menuMsg("Enviando...");
        try { await window.JRConta.trocarSenha(); menuMsg("Link enviado. Confira a caixa de entrada e o spam.", "bom"); }
        catch (e) { menuMsg("Não foi possível enviar agora. Confira a internet e tente de novo.", "ruim"); b.disabled = false; }
    }
    else if (a === "ver") { let s = sugMinhas.find(x => x.id === id); if (s) sugVerNoApp(s); }
    else if (a === "apagar") { if (confirm("Apagar esta sugestão?")) window.JRSugestoes.apagar(id).catch(e => menuMsg(sugErroTexto(e), "ruim")); }
    else if (a === "filtro") { sugFiltro = id; sugDesenharAdm(); }
    else if (a === "responder") {
        let campo = c => document.querySelector(`[data-campo="${c}:${CSS.escape(id)}"]`)?.value.trim() || "";
        b.disabled = true;
        try { await window.JRSugestoes.responder(id, { status: b.dataset.st, resposta: campo("resposta"), busca: campo("busca") }); }
        catch (e) { b.disabled = false; alert(sugErroTexto(e)); }
    }
});
document.addEventListener("submit", ev => { if (ev.target.id === "sugForm") { ev.preventDefault(); sugEnviar(ev.target); } });

document.addEventListener("input", ev => { if (ev.target.closest && ev.target.closest("#sugForm")) menuMsg(""); });

// Saiu da conta: nada da conta anterior fica na tela
function limparMenuDaConta() {
    sugMinhas = []; sugTodas = []; sugErro = sugErroAdm = "";
    if (typeof fecharConfig === "function") fecharConfig();
    document.querySelectorAll("#menu-geral .modal-overlay.aberto").forEach(m => fecharModal(m.id));
    document.getElementById("modalMenuCorpo").innerHTML = "";
    sugAvisos();
}
