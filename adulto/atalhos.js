// =====================================================
// ⚡ ATALHOS DO ADULTO (pedido do Dr. Jonas, 12/2026: "a regra do atalho é a mesma da pediatria, porém com conteúdos, prescrições,
// exame físico, tudo voltado para o adulto. E cor também do adulto, para não ter confusão").
// Cópia da janela de Atalhos da pediatria (js/atalhos.js: mesma janela por cima do prontuário, mesmo painel no tablet, mesmas abas),
// com os DADOS do adulto: farmaciaAdulto / categoriasAdulto, receita carrinhoAdulto, exame físico ad_exame_masculino / ad_exame_feminino.
// Verde: o CSS da janela da pediatria passa pelo adultoVerde (adulto/adulto.js), igual às telas do adulto. Nada de azul.
// A busca usa a MESMA conta da Prescrição do adulto (adultoBuscaGrupos / adultoBuscaCampos / adultoRankear): cada remédio uma vez só,
// nada marcado, sinônimos, mais parecido primeiro (regras fixas da busca, CLAUDE.md).
// "Meus atalhos" do adulto: só neste aparelho (localStorage "jrmed_atalhos_meus_adulto"), à parte dos da pediatria.
// Da pediatria só se usam peças que não guardam dado: atalhosCopiar, limparAtalhos, ehTablet, ehCelular, ATALHOS_CSS e os limites ATALHOS_MAX*.
// Carregado depois de adulto/adulto.js e de js/atalhos.js.
// =====================================================
const ATALHOS_AD_CHAVE_MEUS = "jrmed_atalhos_meus_adulto";

let janelaAtalhosAdulto = null;
let atalhosAdEstado = { minimizado: false, painel: null };
let atalhosAdMeus = [];
let atalhosAdKitNovo = [];                      /* chaves ("id" ou "id@opção") escolhidas na aba "Prescrição pronta", antes de salvar */
let atalhosAdEsc = { calc: {}, sis: {}, kit: {} }; /* escolhas dos botões em cada lista: chave do grupo → { id, op } (tudo começa sem nada marcado) */
let atalhosAdIndice = null;

function atalhosAdDisponivel() {
    return typeof adultoAtivo === "function" && adultoAtivo() && !(typeof ehCelular === "function" && ehCelular());
}

/* ----- Meus atalhos do adulto (só neste aparelho) ----- */
function atalhosAdCarregar() {
    try { atalhosAdMeus = limparAtalhos(JSON.parse(localStorage.getItem(ATALHOS_AD_CHAVE_MEUS) || "[]")); }
    catch (e) { atalhosAdMeus = []; }
}
function atalhosAdGravar(lista) {
    atalhosAdMeus = limparAtalhos(lista);
    try { localStorage.setItem(ATALHOS_AD_CHAVE_MEUS, JSON.stringify(atalhosAdMeus)); } catch (e) { }
}

/* ----- Cards ----- */
function atalhosAdMed(chave) { return farmaciaAdulto[adultoIdDaChave(chave)]; }
function atalhosAdOpcao(chave) {
    let m = atalhosAdMed(chave); if (!m || !m.opcoes || !m.opcoes.length) return undefined;
    let op = String(chave).split("@")[1];
    return m.opcoes.some(o => o.id === op) ? op : null;
}
function atalhosAdNome(chave) {
    let m = atalhosAdMed(chave); if (!m) return String(chave);
    let op = atalhosAdOpcao(chave), o = op && m.opcoes.find(x => x.id === op);
    return o ? `${m.nome} · ${o.rotulo}` : m.nome;
}
function atalhosAdCalc(chave, pac) {
    let m = atalhosAdMed(chave); if (!m) return null;
    let op = atalhosAdOpcao(chave);
    if (op === null) return { v: "—", r: "ATENÇÃO: Escolha uma das opções acima." };
    try { let o = m.calc(Object.assign({}, pac || {}), op) || {}; return { v: String(o.v || ""), r: String(o.r || "") }; }
    catch (e) { return { v: "Erro", r: "ATENÇÃO: Erro no cálculo." }; }
}
function atalhoAdEhTextoPronto(m) { return !!(m && m.cat === "ad-cat-exame-fisico"); }

/* ----- Busca: a mesma da Prescrição do adulto, montada direto do menu (categoriasAdulto) ----- */
function atalhosAdEntradas() {
    if (atalhosAdIndice) return atalhosAdIndice;
    let ent = [];
    (typeof categoriasAdulto !== "undefined" ? categoriasAdulto : []).forEach(c => (c.patologias || []).forEach(p => {
        let nomeSub = adultoEhHosp(p.nome) ? `🏥 ${p.nome} 🏥` : p.nome;   /* igual ao título da seção na tela */
        (p.remedios || []).forEach(ch => {
            let id = adultoIdDaChave(ch), m = farmaciaAdulto[id]; if (!m) return;
            ent.push({ id, campos: adultoBuscaCampos({ dataset: { adId: id, nome: m.nome } }, c.titulo || "", nomeSub), lugar: nomeSub });
        });
    }));
    return (atalhosAdIndice = ent);
}
/* grupos (cada remédio uma vez) do mais parecido para o menos; filtro = quais cards entram */
function atalhosAdBuscar(texto, filtro) {
    let grupos = adultoBuscaGrupos(texto); if (!grupos.length) return [];
    let ent = atalhosAdEntradas().filter(x => !filtro || filtro(farmaciaAdulto[x.id]));
    let { grupos2 } = adultoRankear(ent, grupos);
    return [...grupos2.values()].filter(x => x.membros.length);
}

/* um remédio da lista: nome, 1ª fila (via/apresentação), 2ª fila (botões do card) e, depois da escolha, a ação de cada lista */
function atalhosAdItemHtml(x, modo, pac) {
    let e = escaparHtml, est = atalhosAdEsc[modo], st = est[x.g.chave] || {};
    if (x.membros.length === 1) st = { id: x.membros[0][0], op: st.id === x.membros[0][0] ? st.op : null };
    let g = e(x.g.chave);
    let fila1 = x.membros.length > 1 ? `<div class="btns ops">${x.membros.map(([id, rot]) =>
        `<button class="b op${id === st.id ? " on" : ""}" data-modo="${modo}" data-grupo="${g}" data-membro="${e(id)}">${e(rot)}</button>`).join("")}</div>` : "";
    let m = st.id && farmaciaAdulto[st.id], temOp = !!(m && m.opcoes && m.opcoes.length);
    let fila2 = temOp ? `<div class="btns ops">${m.opcoes.map(o =>
        `<button class="b op${o.id === st.op ? " on" : ""}" data-modo="${modo}" data-grupo="${g}" data-opcao="${e(o.id)}">${e(o.rotulo)}</button>`).join("")}</div>` : "";
    let pronto = !!m && (!temOp || !!st.op), chave = pronto ? (temOp ? `${st.id}@${st.op}` : st.id) : "";
    let vis = (m && m.vista && st.op) ? (m.vista(st.op) || m) : m;
    let onde = x.onde && x.onde.length ? `<div class="onde-sec">${e(x.onde.join(" · "))}</div>` : "";
    let fim;
    if (!pronto) fim = `<div class="vazio">Escolha uma opção acima.</div>`;
    else if (modo === "calc") {
        let res = atalhosAdCalc(chave, pac) || { v: "", r: "" }, d = res.v, pode = true;
        if (textoNaoPrescreve(res.r)) { d = res.r.split("\n")[0]; pode = false; }
        fim = `<div class="d">${e(d || "—")}</div>` + (pode ? `<div class="btns"><button class="b forte" data-add="${e(chave)}">+ Receita</button><button class="b" data-receita="${e(chave)}">Copiar só este</button></div>` : "");
    } else if (modo === "sis") {
        fim = atalhosAdMeus.some(a => a.tipo === "card" && a.id === chave) ? `<span class="ja">✓ Já é atalho</span>` : `<button class="b forte" data-sis="${e(chave)}">+ Adicionar</button>`;
    } else {
        fim = atalhosAdKitNovo.includes(chave) ? `<span class="ja">✓ Incluído</span>` : `<button class="b forte" data-kit-incluir="${e(chave)}">+ Incluir</button>`;
    }
    return `<div class="item">${onde}<div class="n">${e(x.g.nome)}</div><div class="a">${e((vis && vis.apres) || "")}</div>${fila1}${fila2}${fim}</div>`;
}
function atalhosAdListaHtml(caixa, achados, modo, pac, max) {
    let n = achados.length; achados = achados.slice(0, max);
    caixa._achados = achados;
    caixa.innerHTML = `<div class="aviso-busca">${n} ${n === 1 ? "remédio" : "remédios"}, do mais parecido para o menos parecido${n > max ? ` (os ${max} primeiros)` : ""}</div>`
        + achados.map(x => atalhosAdItemHtml(x, modo, pac)).join("");
}
/* busca nova: a lista começa no topo (regra 1 da busca) e sem nada marcado (regra 4) */
function atalhosAdBuscaNova(doc, campoId, modo) {
    let q = adultoBuscaNorm(doc.getElementById(campoId).value);
    let caixa = doc.getElementById(campoId);
    if (caixa._ultima === q) return false;
    caixa._ultima = q; atalhosAdEsc[modo] = {};
    return true;
}
function atalhosAdRolarTopo(doc, campoId) {
    let win = doc.defaultView, campo = doc.getElementById(campoId), topo = doc.querySelector(".topo");
    let y = campo.getBoundingClientRect().top + win.scrollY - (topo ? topo.offsetHeight : 0) - 8;
    if (campo.getBoundingClientRect().top > win.innerHeight * 0.45 || campo.getBoundingClientRect().top < 0) win.scrollTo(0, Math.max(0, y));
}

/* ----- Janela ----- */
function htmlAtalhosAdulto() {
    return `
<div class="topo">
  <div class="logo"><span class="marca">JR MED </span><span>⚡ Atalhos · Adulto</span></div>
  <div class="esp"></div>
  <button id="at-novo-pac" title="Limpa peso, idade, busca e a receita do adulto">↺ Novo paciente</button>
  <button id="at-min" title="Diminuir / aumentar a janela">Diminuir</button>
  ${atalhosAdEstado.painel ? `<button id="at-fechar" title="Fechar os atalhos">✕</button>` : ""}
</div>
<div class="dica">Clique no botão, depois Ctrl+V no prontuário</div>
<div class="corpo">
  <div class="sec">
    <h2>PRONTUÁRIO · ADULTO</h2>
    <div class="btns">
      <button class="b forte" data-copiar-card="ad_exame_masculino">♂ Exame físico masculino</button>
      <button class="b forte" data-copiar-card="ad_exame_feminino">♀ Exame físico feminino</button>
    </div>
    <div class="sub">Meus atalhos do adulto <span id="at-onde" class="onde">(salvos só neste aparelho)</span></div>
    <div class="btns" id="at-meus"></div>
    <div class="btns" style="margin-top:6px"><button class="b" id="at-novo-btn">+ Adicionar atalho</button></div>
    <div class="novo" id="at-novo">
      <div class="abas"><button class="aba on" data-aba="sistema">Do sistema</button><button class="aba" data-aba="kit">Prescrição pronta</button><button class="aba" data-aba="texto">Texto meu</button></div>
      <div id="at-aba-sistema">
        <input id="at-sis-busca" placeholder="Buscar no adulto (ex.: dipirona, cistite, exame)">
        <div class="res" id="at-sis-res"></div>
      </div>
      <div id="at-aba-kit" hidden>
        <input id="at-kit-nome" placeholder="Nome da prescrição (ex.: Cistite, Lombalgia)" maxlength="${ATALHOS_MAX_NOME}">
        <div class="sub">Itens da prescrição</div>
        <div id="at-kit-lista"></div>
        <input id="at-kit-busca" placeholder="Buscar remédio para incluir">
        <div class="res" id="at-kit-res"></div>
        <div class="vazio">As doses são calculadas na hora, com o peso e a idade da calculadora (quando o card usa).</div>
        <div class="linha2"><button class="b forte" id="at-kit-salvar">Salvar prescrição</button></div>
      </div>
      <div id="at-aba-texto" hidden>
        <div class="aviso">⚠️ <b>Não coloque dados de pacientes</b> (nome, prontuário, CPF, data de nascimento). Use só o modelo em branco.</div>
        <input id="at-novo-nome" placeholder="Nome do botão (ex.: Evolução Hospital X)" maxlength="${ATALHOS_MAX_NOME}">
        <textarea id="at-novo-texto" placeholder="Cole aqui o seu modelo (ex.: o modelo de prontuário do hospital)" maxlength="${ATALHOS_MAX_TEXTO}"></textarea>
        <div class="linha2"><button class="b forte" id="at-novo-salvar">Salvar</button></div>
      </div>
      <div class="linha2"><button class="b" id="at-novo-cancelar">Fechar</button></div>
    </div>
  </div>
  <div class="sec">
    <h2>CALCULADORA · ADULTO</h2>
    <div class="linha2">
      <label class="campo" style="flex:1">Peso (kg)<input id="at-peso" type="number" min="0" step="0.1" inputmode="decimal" placeholder="ex.: 70"></label>
      <label class="campo" style="flex:1">Idade (anos)<input id="at-idade" type="number" min="0" step="1" inputmode="decimal" placeholder="ex.: 45"></label>
    </div>
    <label class="campo" style="margin-top:6px">Remédio ou doença<input id="at-busca" placeholder="ex.: dipirona, cistite, pressão alta"></label>
    <div class="res" id="at-res"><div class="vazio">Digite o nome do remédio ou da doença.</div></div>
  </div>
  <div class="sec" id="at-receita"></div>
</div>
<div class="rod">Doses dos cards do adulto do JR MED: confira antes de prescrever.</div>`;
}
/* o CSS da janela da pediatria, pintado de verde pelo mesmo caminho das telas do adulto, + os botões de escolha */
function atalhosAdCss() {
    let css = typeof adultoVerde === "function" ? adultoVerde(ATALHOS_CSS) : ATALHOS_CSS;
    return css + `
.res>.item{min-width:0}
.ops{margin-top:6px}
.b.op{padding:6px 10px;font-size:13.5px}
.b.op.on{background:var(--acento);border-color:var(--acento);color:#fff}
:root.escuro .b.op.on,:root.escuro .b.forte,:root.escuro .b.forte:hover,:root.escuro .aba.on{color:#06201c}
.onde-sec{font-size:11.5px;font-weight:600;color:var(--suave);margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.aviso-busca{font-size:12.5px;font-weight:700;color:var(--suave);padding:0 2px}
`;
}

function atalhosAdPaciente(doc) {
    let pac = {}, p = adultoNum(doc.getElementById("at-peso").value), i = adultoNum(doc.getElementById("at-idade").value);
    if (p !== undefined && p > 0) pac.peso = p;
    if (i !== undefined && i >= 0) pac.idade = i;
    return pac;
}
function atalhosAdResultados(doc) {
    let caixa = doc.getElementById("at-res"), texto = doc.getElementById("at-busca").value;
    let nova = atalhosAdBuscaNova(doc, "at-busca", "calc");
    if (!adultoBuscaNorm(texto)) { caixa.innerHTML = `<div class="vazio">Digite o nome do remédio ou da doença.</div>`; return; }
    let achados = atalhosAdBuscar(texto, m => m && !atalhoAdEhTextoPronto(m));
    if (!achados.length) { caixa.innerHTML = `<div class="vazio">Nenhum remédio encontrado. Confira a grafia ou busque pela doença ou pelo sintoma.</div>`; return; }
    atalhosAdListaHtml(caixa, achados, "calc", atalhosAdPaciente(doc), 12);
    if (nova) atalhosAdRolarTopo(doc, "at-busca");
}
function atalhosAdSistemaHtml(doc) {
    let caixa = doc.getElementById("at-sis-res"), texto = doc.getElementById("at-sis-busca").value;
    atalhosAdBuscaNova(doc, "at-sis-busca", "sis");
    if (!adultoBuscaNorm(texto)) { caixa.innerHTML = `<div class="vazio">Digite o nome do remédio, da doença ou "exame".</div>`; return; }
    let achados = atalhosAdBuscar(texto);
    if (!achados.length) { caixa.innerHTML = `<div class="vazio">Nada encontrado.</div>`; return; }
    atalhosAdListaHtml(caixa, achados, "sis", null, 10);
}
function atalhosAdKitHtml(doc) {
    doc.getElementById("at-kit-lista").innerHTML = atalhosAdKitNovo.length
        ? atalhosAdKitNovo.map((ch, i) => `<div class="item cab"><span class="n">${i + 1}. ${escaparHtml(atalhosAdNome(ch))}</span><button class="b x" data-kit-tirar="${i}" title="Tirar">✕</button></div>`).join("")
        : `<div class="vazio">Nenhum item ainda. Busque abaixo e toque em "+ Incluir".</div>`;
    let caixa = doc.getElementById("at-kit-res"), texto = doc.getElementById("at-kit-busca").value;
    atalhosAdBuscaNova(doc, "at-kit-busca", "kit");
    if (!adultoBuscaNorm(texto)) { caixa.innerHTML = ""; return; }
    let achados = atalhosAdBuscar(texto, m => m && !atalhoAdEhTextoPronto(m));
    if (!achados.length) { caixa.innerHTML = `<div class="vazio">Nada encontrado.</div>`; return; }
    atalhosAdListaHtml(caixa, achados, "kit", null, 8);
}
function atalhosAdMeusHtml(doc) {
    let e = escaparHtml;
    doc.getElementById("at-meus").innerHTML = atalhosAdMeus.length ? atalhosAdMeus.map((a, i) => {
        let pronto = a.tipo === "card" && atalhoAdEhTextoPronto(atalhosAdMed(a.id));
        let icone = a.tipo === "texto" ? "📝 " : a.tipo === "kit" ? "🧾 " : (pronto ? "📋 " : "💊 ");
        let dica = a.tipo === "texto" ? "Copia o seu texto" : a.tipo === "kit" ? "Copia a prescrição inteira" : (pronto ? "Copia o texto do card" : "Põe na receita do adulto");
        return `<span class="meu"><button class="b" data-meu="${i}" title="${dica}">${icone}${e(a.nome)}</button><button class="b x" data-apagar="${i}" title="Apagar este atalho">✕</button></span>`;
    }).join("") : `<span class="vazio">Nenhum ainda. Toque em "+ Adicionar atalho".</span>`;
}

/* Receita: a mesma da Prescrição do adulto (carrinhoAdulto). Atualiza sozinha quando muda lá ou aqui. */
function atalhosAdReceitaHtml(doc) {
    let caixa = doc.getElementById("at-receita"); if (!caixa) return;
    let n = carrinhoAdulto.length, e = escaparHtml;
    if (!n) { caixa.innerHTML = `<h2>RECEITA DO ADULTO</h2><div class="vazio">Vazia. Use "+ Receita" nos remédios acima.</div>`; return; }
    caixa.innerHTML = `<h2>RECEITA DO ADULTO (${n})</h2><div class="res">` + carrinhoAdulto.map((it, i) =>
        `<div class="item"><div class="cab"><span class="n">${i + 1}. ${e(it.nome)}</span><button class="b x" data-tirar="${i}" title="Tirar da receita">✕</button></div>
<div class="txt">${e(it.texto)}</div></div>`).join("") +
        `</div><div class="btns" style="margin-top:8px"><button class="b forte" id="at-copiar-receita">📋 Copiar receita completa</button><button class="b" id="at-limpar">Limpar</button></div>`;
}
function atalhosAdAtualizarReceita() {
    try { if (janelaAtalhosAdulto && !janelaAtalhosAdulto.closed) atalhosAdReceitaHtml(janelaAtalhosAdulto.document); } catch (e) { }
}
function atalhosAdMudouReceita() {
    if (typeof adultoAtualizarReceita === "function") adultoAtualizarReceita();
    atalhosAdAtualizarReceita();
}
function atalhosAdAdicionar(chave, pac, win) {
    let m = atalhosAdMed(chave), res = atalhosAdCalc(chave, pac); if (!m || !res) return false;
    let texto = res.r.trim();
    if (!texto || textoNaoPrescreve(texto)) { if (texto) win.alert(AVISO_NAO_PRESCREVE.replace("copiado", "posto na receita")); return false; }
    carrinhoAdulto.push({ id: adultoIdDaChave(chave), nome: m.nome, texto, via: texto.split("\n")[0].trim() || "USO ORAL" });
    atalhosAdMudouReceita();
    return true;
}
function textoKitAtalhoAdulto(a, pac) {
    let itens = [], faltam = [], bloqueados = [];
    a.ids.forEach(ch => {
        let m = atalhosAdMed(ch); if (!m) { faltam.push(ch); return; }
        let res = atalhosAdCalc(ch, pac), t = String(res.r || "").trim();
        if (!t || textoNaoPrescreve(t)) bloqueados.push(atalhosAdNome(ch));
        else itens.push({ texto: t, via: t.split("\n")[0].trim() || "USO ORAL" });
    });
    return { texto: itens.length ? textoReceitaDeItens(itens) : "", faltam, bloqueados };
}

function alternarAtalhosAdMinimizado(doc, win) {
    atalhosAdEstado.minimizado = !atalhosAdEstado.minimizado;
    doc.body.classList.toggle("min", atalhosAdEstado.minimizado);
    let b = doc.getElementById("at-min");
    if (b) b.textContent = atalhosAdEstado.minimizado ? "Aumentar" : "Diminuir";
    if (atalhosAdEstado.painel) atalhosAdEstado.painel.classList.toggle("min", atalhosAdEstado.minimizado);
    else { try { atalhosAdEstado.minimizado ? win.resizeTo(260, 90) : win.resizeTo(380, 640); } catch (e) { } }
}
function atalhosAdMarcar(b, rotulo) {
    let antes = b.textContent;
    b.classList.add("copiado"); b.textContent = rotulo;
    setTimeout(() => { b.classList.remove("copiado"); b.textContent = antes; }, 1100);
}

function montarAtalhosAdulto(win) {
    let doc = win.document;
    doc.title = "JR MED · Atalhos do adulto";
    let st = doc.createElement("style"); st.textContent = atalhosAdCss(); doc.head.appendChild(st);
    doc.documentElement.classList.toggle("escuro", document.documentElement.getAttribute("data-theme") === "dark");
    doc.body.innerHTML = htmlAtalhosAdulto();
    doc.body.classList.toggle("painel", !!atalhosAdEstado.painel);
    let $ = (id) => doc.getElementById(id);
    /* peso e idade da Prescrição do adulto, se ela estiver aberta */
    let tela = typeof adultoTela !== "undefined" && adultoTela;
    if (tela) {
        let p = tela.querySelector("#ad-pesoInput"), i = tela.querySelector("#ad-idadeInput");
        if (p && p.value) $("at-peso").value = p.value;
        if (i && i.value) $("at-idade").value = i.value;
    }
    atalhosAdCarregar();
    atalhosAdMeusHtml(doc);
    atalhosAdReceitaHtml(doc);
    let redesenhar = { calc: () => atalhosAdResultados(doc), sis: () => atalhosAdSistemaHtml(doc), kit: () => atalhosAdKitHtml(doc) };

    doc.addEventListener("click", (ev) => {
        if (atalhosAdEstado.minimizado && !(ev.target.closest && ev.target.closest("#at-fechar"))) { alternarAtalhosAdMinimizado(doc, win); return; }
        let b = ev.target.closest("button"); if (!b) return;
        let pac = atalhosAdPaciente(doc);
        if (b.dataset.modo) {
            /* botões de escolha (1ª fila = via/apresentação; 2ª fila = os do card); tocar de novo desmarca */
            let est = atalhosAdEsc[b.dataset.modo], g = b.dataset.grupo, s = est[g] || {};
            let x = ((b.closest(".res") || {})._achados || []).find(y => y.g.chave === g);
            if (x && x.membros.length === 1) s = { id: x.membros[0][0], op: s.op };
            if (b.dataset.membro) est[g] = s.id === b.dataset.membro ? {} : { id: b.dataset.membro, op: null };
            else est[g] = { id: s.id, op: s.op === b.dataset.opcao ? null : b.dataset.opcao };
            redesenhar[b.dataset.modo]();
        } else if (b.dataset.copiarCard) {
            let m = farmaciaAdulto[b.dataset.copiarCard]; if (m) atalhosCopiar(doc, m.calc({}).r, b);
        } else if (b.dataset.receita) {
            let res = atalhosAdCalc(b.dataset.receita, pac);
            if (!res || textoNaoPrescreve(res.r)) { win.alert(AVISO_NAO_PRESCREVE); return; }
            atalhosCopiar(doc, res.r, b);
        } else if (b.dataset.add) {
            if (atalhosAdAdicionar(b.dataset.add, pac, win)) atalhosAdMarcar(b, "✓ Na receita");
        } else if (b.dataset.tirar) {
            carrinhoAdulto.splice(+b.dataset.tirar, 1); atalhosAdMudouReceita();
        } else if (b.id === "at-copiar-receita") {
            atalhosCopiar(doc, textoReceitaDeItens(carrinhoAdulto), b);
        } else if (b.id === "at-limpar") {
            if (win.confirm("Limpar a receita do adulto?")) { carrinhoAdulto = []; atalhosAdMudouReceita(); }
        } else if (b.dataset.meu) {
            let a = atalhosAdMeus[+b.dataset.meu]; if (!a) return;
            if (a.tipo === "texto") { atalhosCopiar(doc, a.texto, b); return; }
            if (a.tipo === "kit") {
                let r = textoKitAtalhoAdulto(a, pac);
                if (!r.texto) {
                    win.alert(r.bloqueados.length ? "Nada foi copiado: nenhum item desta prescrição pode ser prescrito com os dados da calculadora (" + r.bloqueados.join(", ") + "). Confira o peso e a idade."
                        : "Os itens desta prescrição não existem mais no JR MED. Apague e crie de novo.");
                    return;
                }
                atalhosCopiar(doc, r.texto, b);
                let avisos = [];
                if (r.faltam.length) avisos.push(`${r.faltam.length} item(ns) não existem mais no JR MED`);
                if (r.bloqueados.length) avisos.push(`NÃO entrou na receita (falta peso/idade ou não indicado): ${r.bloqueados.join(", ")}`);
                if (avisos.length) win.alert("Copiado, mas atenção: " + avisos.join("; ") + ".");
                return;
            }
            let m = atalhosAdMed(a.id);
            if (!m) { win.alert("Este card não existe mais no JR MED. Apague o atalho (✕)."); return; }
            if (atalhoAdEhTextoPronto(m)) { atalhosCopiar(doc, atalhosAdCalc(a.id, pac).r, b); return; }
            if (atalhosAdAdicionar(a.id, pac, win)) atalhosAdMarcar(b, "✓ Na receita");
        } else if (b.dataset.apagar) {
            let a = atalhosAdMeus[+b.dataset.apagar];
            if (a && win.confirm(`Apagar o atalho "${a.nome}"?`)) {
                let lista = atalhosAdMeus.slice(); lista.splice(+b.dataset.apagar, 1);
                atalhosAdGravar(lista); atalhosAdMeusHtml(doc); atalhosAdSistemaHtml(doc);
            }
        } else if (b.id === "at-novo-btn") {
            $("at-novo").classList.add("on"); atalhosAdSistemaHtml(doc); $("at-sis-busca").focus();
        } else if (b.dataset.aba) {
            doc.querySelectorAll(".aba").forEach(x => x.classList.toggle("on", x === b));
            $("at-aba-sistema").hidden = b.dataset.aba !== "sistema";
            $("at-aba-texto").hidden = b.dataset.aba !== "texto";
            $("at-aba-kit").hidden = b.dataset.aba !== "kit";
            if (b.dataset.aba === "kit") atalhosAdKitHtml(doc);
            ({ texto: $("at-novo-nome"), kit: $("at-kit-nome"), sistema: $("at-sis-busca") })[b.dataset.aba].focus();
        } else if (b.dataset.kitIncluir) {
            if (atalhosAdKitNovo.length >= ATALHOS_MAX_KIT) { win.alert(`Até ${ATALHOS_MAX_KIT} itens por prescrição.`); return; }
            atalhosAdKitNovo.push(b.dataset.kitIncluir); atalhosAdKitHtml(doc);
        } else if (b.dataset.kitTirar) {
            atalhosAdKitNovo.splice(+b.dataset.kitTirar, 1); atalhosAdKitHtml(doc);
        } else if (b.id === "at-kit-salvar") {
            let nome = $("at-kit-nome").value.trim();
            if (!nome) { $("at-kit-nome").focus(); win.alert("Dê um nome à prescrição (ex.: Cistite, Lombalgia) no primeiro campo."); return; }
            if (!atalhosAdKitNovo.length) { $("at-kit-busca").focus(); win.alert("Inclua pelo menos um item na prescrição."); return; }
            if (atalhosAdMeus.length >= ATALHOS_MAX) { win.alert(`Limite de ${ATALHOS_MAX} atalhos. Apague algum para adicionar outro.`); return; }
            atalhosAdGravar(atalhosAdMeus.concat([{ tipo: "kit", nome, ids: atalhosAdKitNovo.slice() }]));
            atalhosAdKitNovo = []; $("at-kit-nome").value = ""; $("at-kit-busca").value = "";
            atalhosAdKitHtml(doc); $("at-novo").classList.remove("on"); atalhosAdMeusHtml(doc);
        } else if (b.dataset.sis) {
            if (atalhosAdMeus.length >= ATALHOS_MAX) { win.alert(`Limite de ${ATALHOS_MAX} atalhos. Apague algum para adicionar outro.`); return; }
            if (!atalhosAdMed(b.dataset.sis)) return;
            atalhosAdGravar(atalhosAdMeus.concat([{ tipo: "card", id: b.dataset.sis, nome: atalhosAdNome(b.dataset.sis) }]));
            atalhosAdMeusHtml(doc); atalhosAdSistemaHtml(doc);
        } else if (b.id === "at-novo-cancelar") {
            $("at-novo").classList.remove("on");
        } else if (b.id === "at-novo-salvar") {
            let nome = $("at-novo-nome").value.trim(), texto = $("at-novo-texto").value.trim();
            if (!nome || !texto) { (nome ? $("at-novo-texto") : $("at-novo-nome")).focus(); return; }
            if (atalhosAdMeus.length >= ATALHOS_MAX) { win.alert(`Limite de ${ATALHOS_MAX} atalhos. Apague algum para adicionar outro.`); return; }
            atalhosAdGravar(atalhosAdMeus.concat([{ tipo: "texto", nome, texto }]));
            $("at-novo-nome").value = ""; $("at-novo-texto").value = ""; $("at-novo").classList.remove("on");
            atalhosAdMeusHtml(doc);
        } else if (b.id === "at-novo-pac") {
            /* mesmo "Novo paciente" da Prescrição do adulto (limpa peso, idade, alergias e receita) + os campos da janela */
            let tela = typeof adultoTela !== "undefined" && adultoTela, bt = tela && tela.querySelector("#ad-btnNovoPaciente");
            if (bt) bt.click(); else { carrinhoAdulto = []; atalhosAdMudouReceita(); }
            ["at-peso", "at-idade", "at-busca"].forEach(id => { $(id).value = ""; });
            atalhosAdResultados(doc); atalhosAdReceitaHtml(doc);
            b.textContent = "✓ Limpo"; setTimeout(() => { b.textContent = "↺ Novo paciente"; }, 1000);
            $("at-peso").focus();
        } else if (b.id === "at-min") {
            alternarAtalhosAdMinimizado(doc, win);
        } else if (b.id === "at-fechar") {
            fecharPainelAtalhosAdulto();
        }
    });
    $("at-peso").addEventListener("input", () => atalhosAdResultados(doc));
    $("at-idade").addEventListener("input", () => atalhosAdResultados(doc));
    $("at-busca").addEventListener("input", () => atalhosAdResultados(doc));
    $("at-sis-busca").addEventListener("input", () => atalhosAdSistemaHtml(doc));
    $("at-kit-busca").addEventListener("input", () => atalhosAdKitHtml(doc));
    atalhosAdResultados(doc);
}

/* Tablet: painel à direita dentro do JR MED (igual à pediatria, abrirPainelAtalhos) */
function abrirPainelAtalhosAdulto() {
    let painel = document.createElement("div");
    painel.id = "painelAtalhosAdulto";
    painel.style.cssText = "position:fixed;top:0;right:0;bottom:0;width:min(400px,100vw);z-index:9999;box-shadow:-8px 0 30px rgba(0,0,0,.35);background:#eef2f6;transition:height .15s";
    let ifr = document.createElement("iframe");
    ifr.title = "JR MED · Atalhos do adulto";
    ifr.style.cssText = "border:0;width:100%;height:100%;display:block";
    painel.appendChild(ifr);
    document.body.appendChild(painel);
    if (!document.getElementById("estiloPainelAtalhosAdulto")) {
        let st = document.createElement("style"); st.id = "estiloPainelAtalhosAdulto";
        st.textContent = "#painelAtalhosAdulto.min{bottom:auto;height:52px}";
        document.head.appendChild(st);
    }
    atalhosAdEstado.painel = painel;
    janelaAtalhosAdulto = ifr.contentWindow;
    let meta = ifr.contentDocument.createElement("meta");
    meta.name = "viewport"; meta.content = "width=device-width, initial-scale=1";
    ifr.contentDocument.head.appendChild(meta);
    montarAtalhosAdulto(ifr.contentWindow);
}
function fecharPainelAtalhosAdulto() {
    if (atalhosAdEstado.painel) atalhosAdEstado.painel.remove();
    atalhosAdEstado.painel = null; janelaAtalhosAdulto = null; atalhosAdEstado.minimizado = false;
}
/* fecha a janela/painel de atalhos do adulto (para não ficar com as duas abertas) */
function fecharAtalhosAdulto() {
    if (atalhosAdEstado.painel) { fecharPainelAtalhosAdulto(); return; }
    try { if (janelaAtalhosAdulto && !janelaAtalhosAdulto.closed) janelaAtalhosAdulto.close(); } catch (e) { }
    janelaAtalhosAdulto = null;
}
/* fecha a da pediatria antes de abrir a do adulto */
function fecharAtalhosPediatria() {
    if (typeof atalhosEstado === "undefined") return;
    if (atalhosEstado.painel) { if (typeof fecharPainelAtalhos === "function") fecharPainelAtalhos(); return; }
    try { if (janelaAtalhos && !janelaAtalhos.closed) janelaAtalhos.close(); } catch (e) { }
    janelaAtalhos = null;
}

async function abrirAtalhosAdulto() {
    if (!atalhosAdDisponivel()) return;
    if (typeof fecharConfig === "function") fecharConfig();
    if (atalhosAdEstado.painel) { /* tablet: o botão abre e fecha o painel */
        if (atalhosAdEstado.minimizado) alternarAtalhosAdMinimizado(janelaAtalhosAdulto.document, janelaAtalhosAdulto);
        else fecharPainelAtalhosAdulto();
        return;
    }
    if (janelaAtalhosAdulto && !janelaAtalhosAdulto.closed) { try { janelaAtalhosAdulto.focus(); } catch (e) { } return; }
    fecharAtalhosPediatria();
    atalhosAdEstado.minimizado = false;
    if (typeof ehTablet === "function" && ehTablet()) { abrirPainelAtalhosAdulto(); return; }
    let win = null;
    if ("documentPictureInPicture" in window) {
        try { win = await documentPictureInPicture.requestWindow({ width: 380, height: 640 }); } catch (e) { win = null; }
    }
    if (!win) {
        win = window.open("", "jrmed_atalhos_adulto", "popup,width=380,height=640");
        if (!win) { alert("O navegador bloqueou a janela. Permita pop-ups para este site e tente de novo."); return; }
        if (!("documentPictureInPicture" in window)) {
            setTimeout(() => alert("Neste navegador a janela de atalhos não fica por cima dos outros programas. Para isso, use o Google Chrome ou o Microsoft Edge no computador."), 300);
        }
    }
    janelaAtalhosAdulto = win;
    montarAtalhosAdulto(win);
}

/* Tela inicial → Adulto → "Atalhos" (ADULTO_AREAS.atalhos; no celular não existe, igual à pediatria) */
if (typeof ADULTO_AREAS !== "undefined" && atalhosAdDisponivel()) ADULTO_AREAS.atalhos = () => abrirAtalhosAdulto();

/* Botão "voltar" do tablet fecha o painel do adulto, igual ao da pediatria (regra do app inteiro, js/voltar.js). O painel do adulto
   entra na lista de janelas por cima daqui mesmo, sem mexer no arquivo da pediatria. */
if (typeof jrCamadasAbertas === "function") {
    const jrCamadasSemAdulto = jrCamadasAbertas;
    jrCamadasAbertas = function () {
        let lista = jrCamadasSemAdulto(), p = document.getElementById("painelAtalhosAdulto");
        if (p) lista.push({ el: p, chave: "atalhos-adulto", fechar: fecharPainelAtalhosAdulto });
        return lista;
    };
}

/* Os botões de Atalhos da pediatria (Menu, cabeçalho, tela inicial): com a tela do adulto aberta, o do Menu abre os do ADULTO;
   abrindo os da pediatria, os do adulto fecham (para não ficar com as duas janelas e confundir). */
if (typeof document !== "undefined") {
    document.addEventListener("click", (ev) => {
        let alvo = ev.target.closest && ev.target.closest('#btnAtalhosCfg, #btnAtalhosTopo, [data-ir="atalhos"]'); if (!alvo) return;
        let telaAdulto = typeof adultoTela !== "undefined" && adultoTela && adultoTela.isConnected;
        if (alvo.id === "btnAtalhosCfg" && telaAdulto && atalhosAdDisponivel()) { ev.stopImmediatePropagation(); ev.preventDefault(); abrirAtalhosAdulto(); return; }
        fecharAtalhosAdulto();
    }, true);
}
