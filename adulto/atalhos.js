// =====================================================
// ⚡ ATALHOS DO ADULTO (pedido do Dr. Jonas, 12/2026: "a regra do atalho é a mesma da pediatria, porém com conteúdos, prescrições,
// exame físico, tudo voltado para o adulto. E cor também do adulto, para não ter confusão").
// Cópia da janela de Atalhos da pediatria (js/atalhos.js: mesma janela por cima do prontuário, mesmo painel no tablet, mesmas abas),
// com os DADOS do adulto: farmaciaAdulto / categoriasAdulto, receita carrinhoAdulto, exame físico ad_exame_masculino / ad_exame_feminino.
// Verde: o CSS da janela da pediatria passa pelo adultoVerde (adulto/adulto.js), igual às telas do adulto. Nada de azul.
// A busca usa a MESMA conta da Prescrição do adulto (adultoBuscaGrupos / adultoBuscaCampos / adultoRankear): cada remédio uma vez só,
// nada marcado, sinônimos, mais parecido primeiro (regras fixas da busca, CLAUDE.md).
// "Meus atalhos" do adulto: só neste aparelho (localStorage "jrmed_atalhos_meus_adulto"), à parte dos da pediatria.
// SEPARADO DA PEDIATRIA (regra do Dr. Jonas, 12/2026: "não pode mexer nada da pediatria"): nada aqui chama, troca ou fecha peça da janela da
// pediatria (js/atalhos.js). A ideia veio de lá, mas o estilo, a cópia para a área de transferência, a limpeza da lista e a detecção de
// tablet/celular são cópias próprias do adulto. Só as funções de texto comuns ao site (escaparHtml, textoNaoPrescreve, textoReceitaDeItens) são usadas.
// Carregado depois de adulto/adulto.js.
// =====================================================
const ATALHOS_AD_CHAVE_MEUS = "jrmed_atalhos_meus_adulto";
const ATALHOS_AD_MAX = 30, ATALHOS_AD_MAX_TEXTO = 5000, ATALHOS_AD_MAX_NOME = 40, ATALHOS_AD_MAX_KIT = 15;

/* aparelho (cópia própria do adulto): tablet abre em painel; celular não tem atalhos */
function adultoEhTablet() {
    let toque = /Android|iPad/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    return toque && Math.min(screen.width, screen.height) >= 600;
}
function adultoEhCelular() { return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) && !adultoEhTablet(); }

/* só aceita os três formatos, com limite de tamanho */
function atalhosAdLimpar(lista) {
    if (!Array.isArray(lista)) return [];
    return lista.map(a => {
        if (!a || typeof a.nome !== "string" || !a.nome.trim()) return null;
        let nome = a.nome.trim().slice(0, ATALHOS_AD_MAX_NOME);
        if (a.tipo === "card" && typeof a.id === "string") return { tipo: "card", id: a.id.slice(0, 80), nome };
        if (a.tipo === "kit" && Array.isArray(a.ids)) {
            let ids = a.ids.filter(x => typeof x === "string").map(x => x.slice(0, 80)).slice(0, ATALHOS_AD_MAX_KIT);
            return ids.length ? { tipo: "kit", nome, ids } : null;
        }
        if (typeof a.texto === "string" && a.texto.trim()) return { tipo: "texto", nome, texto: a.texto.slice(0, ATALHOS_AD_MAX_TEXTO) };
        return null;
    }).filter(Boolean).slice(0, ATALHOS_AD_MAX);
}

/* copia pela própria janela (o foco está nela quando o médico clica) */
function atalhosAdCopiar(doc, texto, botao) {
    let win = doc.defaultView;
    let ok = () => {
        if (!botao) return;
        let antes = botao.textContent;
        botao.classList.add("copiado"); botao.textContent = "✓ Copiado";
        setTimeout(() => { botao.classList.remove("copiado"); botao.textContent = antes; }, 1100);
    };
    let reserva = () => {
        let ta = doc.createElement("textarea");
        ta.value = texto; ta.style.position = "fixed"; ta.style.opacity = "0";
        doc.body.appendChild(ta); ta.select();
        try { doc.execCommand("copy"); ok(); } catch (e) { }
        ta.remove();
    };
    try { win.navigator.clipboard.writeText(texto).then(ok, reserva); } catch (e) { reserva(); }
}

/* estilo da janela (mesmo desenho da janela da pediatria; o azul vira verde no adultoVerde, atalhosAdCss) */
const ATALHOS_AD_CSS = `
*{box-sizing:border-box}
body{margin:0;font:15px/1.4 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--fundo);color:var(--texto)}
:root{--fundo:#eef2f6;--card:#fff;--texto:#0b1220;--suave:#2f3b4a;--borda:#9aa7b5;--azul:#0b3d6b;--acento:#0d47a1;--ok:#1b5e20}
:root.escuro{--fundo:#0b0f14;--card:#161c24;--texto:#ffffff;--suave:#d5dde6;--borda:#56616e;--azul:#0d2a47;--acento:#8cc4ff;--ok:#81c784}
:root.escuro .b.forte{color:#0b1220}
.topo{display:flex;align-items:center;gap:8px;background:var(--azul);color:#fff;padding:8px 10px;position:sticky;top:0;z-index:2}
.logo{font-weight:800;letter-spacing:.3px;white-space:nowrap}
.logo span{opacity:.9;font-weight:700}
.esp{flex:1}
.dica{background:#fff8d6;color:#3d2e00;font-size:13px;font-weight:700;text-align:center;padding:5px 10px;border-bottom:1px solid #e3cf7a}
:root.escuro .dica{background:#3a3110;color:#ffe9a0;border-color:#5c4d17}
.topo #at-novo-pac{background:#fff;color:var(--azul);font-weight:800;white-space:nowrap}
.topo #at-novo-pac:hover{background:#e3f0ff}
body.min .topo #at-novo-pac{display:none}
.topo button{background:rgba(255,255,255,.18);color:#fff;border:0;border-radius:6px;padding:6px 10px;font:inherit;font-size:13px;font-weight:700;cursor:pointer}
.topo button:hover{background:rgba(255,255,255,.28)}
.corpo{padding:10px;display:grid;gap:10px}
.sec{background:var(--card);border:1px solid var(--borda);border-radius:10px;padding:10px}
.sec h2{margin:0 0 8px;font-size:12.5px;font-weight:800;letter-spacing:1px;color:var(--texto);display:flex;align-items:center;justify-content:space-between}
.btns{display:flex;flex-wrap:wrap;gap:6px}
.b{border:1px solid var(--borda);background:var(--fundo);color:var(--texto);border-radius:8px;padding:8px 11px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;text-align:left}
.b:hover{border-color:var(--acento);color:var(--acento)}
.b.forte{background:var(--acento);border-color:var(--acento);color:#fff;font-weight:600}
.b.forte:hover{filter:brightness(1.08);color:#fff}
.b.copiado,.b.forte.copiado{background:var(--ok);border-color:var(--ok);color:#fff}
input{width:100%;border:1px solid var(--borda);background:var(--card);color:var(--texto);border-radius:7px;padding:7px 9px;font:inherit;font-size:15px;font-weight:600;border-width:1.5px}
input::placeholder,textarea::placeholder{color:#55606e;font-weight:500;opacity:1}
:root.escuro input::placeholder,:root.escuro textarea::placeholder{color:#aab4bf}
label.campo{display:block;font-size:12.5px;font-weight:700;color:var(--texto)}
label.campo input{margin-top:3px}
input:focus{outline:2px solid var(--acento);outline-offset:-1px}
.sub{font-size:12.5px;font-weight:700;color:var(--suave);margin:8px 0 4px}
.meu{display:inline-flex}
.meu .x{border-left:0;border-radius:0 8px 8px 0;padding:7px 7px;color:var(--suave)}
.meu .b:first-child{border-radius:8px 0 0 8px}
.meu .mais{color:var(--acento);font-weight:800;padding:7px 9px;font-size:13px}
.meu .mais.copiado{color:#fff}
.novo{display:none;gap:6px;flex-direction:column;margin-top:6px}
.novo.on{display:flex}
textarea{width:100%;min-height:130px;border:1px solid var(--borda);background:var(--card);color:var(--texto);border-radius:7px;padding:6px 8px;font:inherit;font-size:12.5px;resize:vertical}
.linha2{display:flex;gap:6px}
.linha2 .peso{width:90px;flex:none}
.res{display:grid;gap:6px;margin-top:8px}
.item{border:1px solid var(--borda);border-radius:8px;padding:7px 9px;background:var(--fundo)}
.item .n{font-weight:700;font-size:14.5px}
.item .a{font-size:13px;color:var(--suave);font-weight:500}
.item .d{margin:4px 0 6px;font-size:16px;color:var(--acento);font-weight:600;white-space:pre-line}
.vazio{font-size:13.5px;color:var(--suave);padding:6px 2px}
.cab{display:flex;justify-content:space-between;align-items:center;gap:6px}
.cab .x{padding:2px 7px;font-size:12px;color:var(--suave)}
.txt{font:600 13px/1.45 ui-monospace,Consolas,monospace;white-space:pre-wrap;margin-top:4px;color:var(--texto)}
.forte.b{flex:1;text-align:center}
body.min .corpo{display:none}
body.min .rod{display:none}
body.painel .topo{gap:6px;padding:8px}
body.painel .logo .marca{display:none}
body.painel .topo button{padding:6px 8px}
body.min .dica{display:none}
body.min{cursor:pointer}
body.min #at-min{display:none}
body.min .topo .esp{text-align:right}
body.min .topo .esp::after{content:"▲";font-size:14px;opacity:.9}
body.min .topo{padding:8px 10px;gap:6px;min-height:100vh}
body.min{background:var(--azul)}
.abas{display:flex;gap:6px}
.aba{flex:1;line-height:1.15;border:1.5px solid var(--borda);background:var(--card);color:var(--texto);border-radius:8px;padding:7px;font:inherit;font-size:14px;font-weight:700;cursor:pointer}
.aba.on{background:var(--acento);border-color:var(--acento);color:#fff}
:root.escuro .aba.on{color:#0b1220}
.aviso{background:#fff3cd;color:#3d2e00;border:1px solid #e0b84a;border-radius:8px;padding:7px 9px;font-size:13px;font-weight:600}
:root.escuro .aviso{background:#3a3110;color:#ffe9a0;border-color:#5c4d17}
.onde{font-weight:600;color:var(--suave)}
.sis{display:flex;justify-content:space-between;align-items:center;gap:8px}
.sis .n{font-size:14px}
.ja{font-size:12.5px;font-weight:700;color:var(--ok)}
.rod{font-size:12px;font-weight:600;color:var(--suave);text-align:center;padding:0 10px 10px}
`;

let janelaAtalhosAdulto = null;
let atalhosAdEstado = { minimizado: false, painel: null };
let atalhosAdMeus = [];
let atalhosAdKitNovo = [];                      /* chaves ("id" ou "id@opção") escolhidas na aba "Prescrição pronta", antes de salvar */
let atalhosAdEsc = { calc: {}, sis: {}, kit: {} }; /* escolhas dos botões em cada lista: chave do grupo → { id, op } (tudo começa sem nada marcado) */
let atalhosAdIndice = null;

function atalhosAdDisponivel() {
    return typeof adultoAtivo === "function" && adultoAtivo() && !adultoEhCelular();
}

/* ----- Meus atalhos do adulto (só neste aparelho) ----- */
function atalhosAdCarregar() {
    try { atalhosAdMeus = atalhosAdLimpar(JSON.parse(localStorage.getItem(ATALHOS_AD_CHAVE_MEUS) || "[]")); }
    catch (e) { atalhosAdMeus = []; }
}
function atalhosAdGravar(lista) {
    atalhosAdMeus = atalhosAdLimpar(lista);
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
  <div class="logo"><span class="marca">JR MED</span></div>
  <button id="at-novo-pac" title="Limpa peso, idade, busca e a receita do adulto">↺ Novo paciente</button>
  <button id="at-min" title="Diminuir / aumentar a janela">Diminuir</button>
  <div class="esp"></div>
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
        <input id="at-kit-nome" placeholder="Nome da prescrição (ex.: Cistite, Lombalgia)" maxlength="${ATALHOS_AD_MAX_NOME}">
        <div class="sub">Itens da prescrição</div>
        <div id="at-kit-lista"></div>
        <input id="at-kit-busca" placeholder="Buscar remédio para incluir">
        <div class="res" id="at-kit-res"></div>
        <div class="vazio">As doses são calculadas na hora, com o peso e a idade da calculadora (quando o card usa).</div>
        <div class="linha2"><button class="b forte" id="at-kit-salvar">Salvar prescrição</button></div>
      </div>
      <div id="at-aba-texto" hidden>
        <div class="aviso">⚠️ <b>Não coloque dados de pacientes</b> (nome, prontuário, CPF, data de nascimento). Use só o modelo em branco.</div>
        <input id="at-novo-nome" placeholder="Nome do botão (ex.: Evolução Hospital X)" maxlength="${ATALHOS_AD_MAX_NOME}">
        <textarea id="at-novo-texto" placeholder="Cole aqui o seu modelo (ex.: o modelo de prontuário do hospital)" maxlength="${ATALHOS_AD_MAX_TEXTO}"></textarea>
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
    let css = typeof adultoVerde === "function" ? adultoVerde(ATALHOS_AD_CSS) : ATALHOS_AD_CSS;
    return css + `
.res>.item{min-width:0}
body.painel .logo .marca{display:inline}
.topo button{flex:none}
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
    /* computador: o Chrome não deixa a janela por cima ficar menor que 240 × 52 (por dentro); minimizada fica nesse mínimo,
       só a barra verde, sem faixa branca embaixo (borda e barra de endereço da janela somadas por fora) */
    else { try { let bx = Math.max(0, win.outerWidth - win.innerWidth), by = Math.max(0, win.outerHeight - win.innerHeight);
        atalhosAdEstado.minimizado ? win.resizeTo(240 + bx, 52 + by) : win.resizeTo(380, 640); } catch (e) { } }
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
            let m = farmaciaAdulto[b.dataset.copiarCard]; if (m) atalhosAdCopiar(doc, m.calc({}).r, b);
        } else if (b.dataset.receita) {
            let res = atalhosAdCalc(b.dataset.receita, pac);
            if (!res || textoNaoPrescreve(res.r)) { win.alert(AVISO_NAO_PRESCREVE); return; }
            atalhosAdCopiar(doc, res.r, b);
        } else if (b.dataset.add) {
            if (atalhosAdAdicionar(b.dataset.add, pac, win)) atalhosAdMarcar(b, "✓ Na receita");
        } else if (b.dataset.tirar) {
            carrinhoAdulto.splice(+b.dataset.tirar, 1); atalhosAdMudouReceita();
        } else if (b.id === "at-copiar-receita") {
            atalhosAdCopiar(doc, textoReceitaDeItens(carrinhoAdulto), b);
        } else if (b.id === "at-limpar") {
            if (win.confirm("Limpar a receita do adulto?")) { carrinhoAdulto = []; atalhosAdMudouReceita(); }
        } else if (b.dataset.meu) {
            let a = atalhosAdMeus[+b.dataset.meu]; if (!a) return;
            if (a.tipo === "texto") { atalhosAdCopiar(doc, a.texto, b); return; }
            if (a.tipo === "kit") {
                let r = textoKitAtalhoAdulto(a, pac);
                if (!r.texto) {
                    win.alert(r.bloqueados.length ? "Nada foi copiado: nenhum item desta prescrição pode ser prescrito com os dados da calculadora (" + r.bloqueados.join(", ") + "). Confira o peso e a idade."
                        : "Os itens desta prescrição não existem mais no JR MED. Apague e crie de novo.");
                    return;
                }
                atalhosAdCopiar(doc, r.texto, b);
                let avisos = [];
                if (r.faltam.length) avisos.push(`${r.faltam.length} item(ns) não existem mais no JR MED`);
                if (r.bloqueados.length) avisos.push(`NÃO entrou na receita (falta peso/idade ou não indicado): ${r.bloqueados.join(", ")}`);
                if (avisos.length) win.alert("Copiado, mas atenção: " + avisos.join("; ") + ".");
                return;
            }
            let m = atalhosAdMed(a.id);
            if (!m) { win.alert("Este card não existe mais no JR MED. Apague o atalho (✕)."); return; }
            if (atalhoAdEhTextoPronto(m)) { atalhosAdCopiar(doc, atalhosAdCalc(a.id, pac).r, b); return; }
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
            if (atalhosAdKitNovo.length >= ATALHOS_AD_MAX_KIT) { win.alert(`Até ${ATALHOS_AD_MAX_KIT} itens por prescrição.`); return; }
            atalhosAdKitNovo.push(b.dataset.kitIncluir); atalhosAdKitHtml(doc);
        } else if (b.dataset.kitTirar) {
            atalhosAdKitNovo.splice(+b.dataset.kitTirar, 1); atalhosAdKitHtml(doc);
        } else if (b.id === "at-kit-salvar") {
            let nome = $("at-kit-nome").value.trim();
            if (!nome) { $("at-kit-nome").focus(); win.alert("Dê um nome à prescrição (ex.: Cistite, Lombalgia) no primeiro campo."); return; }
            if (!atalhosAdKitNovo.length) { $("at-kit-busca").focus(); win.alert("Inclua pelo menos um item na prescrição."); return; }
            if (atalhosAdMeus.length >= ATALHOS_AD_MAX) { win.alert(`Limite de ${ATALHOS_AD_MAX} atalhos. Apague algum para adicionar outro.`); return; }
            atalhosAdGravar(atalhosAdMeus.concat([{ tipo: "kit", nome, ids: atalhosAdKitNovo.slice() }]));
            atalhosAdKitNovo = []; $("at-kit-nome").value = ""; $("at-kit-busca").value = "";
            atalhosAdKitHtml(doc); $("at-novo").classList.remove("on"); atalhosAdMeusHtml(doc);
        } else if (b.dataset.sis) {
            if (atalhosAdMeus.length >= ATALHOS_AD_MAX) { win.alert(`Limite de ${ATALHOS_AD_MAX} atalhos. Apague algum para adicionar outro.`); return; }
            if (!atalhosAdMed(b.dataset.sis)) return;
            atalhosAdGravar(atalhosAdMeus.concat([{ tipo: "card", id: b.dataset.sis, nome: atalhosAdNome(b.dataset.sis) }]));
            atalhosAdMeusHtml(doc); atalhosAdSistemaHtml(doc);
        } else if (b.id === "at-novo-cancelar") {
            $("at-novo").classList.remove("on");
        } else if (b.id === "at-novo-salvar") {
            let nome = $("at-novo-nome").value.trim(), texto = $("at-novo-texto").value.trim();
            if (!nome || !texto) { (nome ? $("at-novo-texto") : $("at-novo-nome")).focus(); return; }
            if (atalhosAdMeus.length >= ATALHOS_AD_MAX) { win.alert(`Limite de ${ATALHOS_AD_MAX} atalhos. Apague algum para adicionar outro.`); return; }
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

/* Tablet: painel à direita dentro do JR MED (mesma ideia do painel da pediatria).
   É uma "janela do adulto" (id "ad-..." + classe modal-overlay aberto): o botão voltar do tablet já fecha esse tipo de janela sozinho
   (js/voltar.js tira o "aberto"), sem nenhuma mudança na pediatria; o observador abaixo termina de fechar. */
function abrirPainelAtalhosAdulto() {
    let painel = document.createElement("div");
    painel.id = "ad-painelAtalhos";
    painel.className = "modal-overlay aberto";
    painel.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:auto;width:min(400px,100vw);z-index:9999;box-shadow:-8px 0 30px rgba(0,0,0,.35);background:#eef2f6;backdrop-filter:none;transition:height .15s";
    let ifr = document.createElement("iframe");
    ifr.title = "JR MED · Atalhos do adulto";
    ifr.style.cssText = "border:0;width:100%;height:100%;display:block";
    painel.appendChild(ifr);
    document.body.appendChild(painel);
    if (!document.getElementById("ad-estiloPainelAtalhos")) {
        let st = document.createElement("style"); st.id = "ad-estiloPainelAtalhos";
        st.textContent = "#ad-painelAtalhos.min{bottom:auto !important;height:52px;width:150px !important}";
        document.head.appendChild(st);
    }
    new MutationObserver((m, obs) => { if (!painel.classList.contains("aberto")) { obs.disconnect(); if (atalhosAdEstado.painel === painel) fecharPainelAtalhosAdulto(); } })
        .observe(painel, { attributes: true, attributeFilter: ["class"] });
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

async function abrirAtalhosAdulto() {
    if (!atalhosAdDisponivel()) return;
    if (typeof fecharConfig === "function") fecharConfig();
    if (atalhosAdEstado.painel) { /* tablet: o botão abre e fecha o painel */
        if (atalhosAdEstado.minimizado) alternarAtalhosAdMinimizado(janelaAtalhosAdulto.document, janelaAtalhosAdulto);
        else fecharPainelAtalhosAdulto();
        return;
    }
    if (janelaAtalhosAdulto && !janelaAtalhosAdulto.closed) { try { janelaAtalhosAdulto.focus(); } catch (e) { } return; }
    atalhosAdEstado.minimizado = false;
    if (adultoEhTablet()) { abrirPainelAtalhosAdulto(); return; }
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
