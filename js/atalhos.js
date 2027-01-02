// =====================================================
// ⚡ ATALHOS POR CIMA DO PRONTUÁRIO (só no teste, por enquanto)
// Uma janelinha que fica na frente de qualquer programa (prontuário do hospital), com:
//  - Prontuário: exame físico masculino/feminino e orientações de alta (um clique = copiado)
//    e "meus atalhos" (texto livre, salvo só neste computador);
//  - Calculadora: peso + busca → dose do card e "+ Receita" (a mesma receita do app: carrinhoPrescricao).
// Clique no botão → o texto vai para a área de transferência → Ctrl+V no prontuário.
// Usa a "janela flutuante" do Chrome/Edge no computador (Document Picture-in-Picture).
// Sem ela (Firefox, Safari, celular), abre uma janela comum.
// Todo o texto clínico vem dos próprios cards (farmaciaJR): nada é escrito aqui.
// =====================================================
const ATALHOS_LIBERADOS = true; /* liberados para todos (11/2026) */

const ATALHOS_ORIENTACOES = [
    ["orientacoes_gerais", "Alarme respiratório"],
    ["orientacoes_geca", "Alarme GECA"],
    ["orientacoes_bva", "Alarme bronquiolite"],
    ["orientacoes_dengue", "Alarme dengue"],
    ["orientacoes_tce", "Alarme TCE"]
];
const ATALHOS_CHAVE_MEUS = "jrmed_atalhos_meus";

let janelaAtalhos = null;
let atalhosEstado = { minimizado: false };

function atalhosDisponivel() {
    return ATALHOS_LIBERADOS || (typeof MODO_TESTE !== "undefined" && MODO_TESTE);
}

// ===== Meus atalhos: salvos NA CONTA do usuário (Firestore "atalhos_usuarios/{uid}", só ele lê e grava) =====
// Dois tipos: { tipo: "card", id, nome } = card do sistema; { tipo: "texto", nome, texto } = modelo próprio
// (ex.: modelo de prontuário do hospital do plantão). Nunca dados de paciente (aviso na tela).
// Sem login ou sem a regra publicada no Firebase: ficam só neste computador (localStorage), com aviso.
const ATALHOS_MAX = 30, ATALHOS_MAX_TEXTO = 5000, ATALHOS_MAX_NOME = 40, ATALHOS_MAX_KIT = 15;
/* { tipo: "kit", nome, ids: [...] } = prescrição pronta (ex.: GECA): só copia com peso E idade, que calculam as doses */
let atalhosKitNovo = []; /* cards escolhidos na aba "Prescrição pronta", antes de salvar */
let atalhosMeus = [];
let atalhosOrigem = "local"; /* "conta" ou "local" */

function lerAtalhosLocal() {
    try { return limparAtalhos(JSON.parse(localStorage.getItem(ATALHOS_CHAVE_MEUS) || "[]")); }
    catch (e) { return []; }
}
// Só aceita os dois formatos, com limite de tamanho (o que vem do banco também passa por aqui).
function limparAtalhos(lista) {
    if (!Array.isArray(lista)) return [];
    return lista.map((a) => {
        if (!a || typeof a.nome !== "string" || !a.nome.trim()) return null;
        let nome = a.nome.trim().slice(0, ATALHOS_MAX_NOME);
        if (a.tipo === "card" && typeof a.id === "string") return { tipo: "card", id: a.id.slice(0, 80), nome };
        if (a.tipo === "kit" && Array.isArray(a.ids)) {
            let ids = a.ids.filter(x => typeof x === "string").map(x => x.slice(0, 80)).slice(0, ATALHOS_MAX_KIT);
            return ids.length ? { tipo: "kit", nome, ids } : null;
        }
        if (typeof a.texto === "string" && a.texto.trim()) return { tipo: "texto", nome, texto: a.texto.slice(0, ATALHOS_MAX_TEXTO) };
        return null;
    }).filter(Boolean).slice(0, ATALHOS_MAX);
}
/* Promessa da leitura em andamento: quem vai gravar espera a leitura terminar, para não gravar por cima
   da lista da conta (antes, uma prescrição salva logo ao abrir os atalhos podia sumir quando a leitura chegava). */
let atalhosCarregando = null, atalhosGravando = null;
function carregarAtalhosMeus() {
    atalhosCarregando = carregarAtalhosMeusAgora();
    return atalhosCarregando;
}
async function atalhosProntos() { try { if (atalhosCarregando) await atalhosCarregando; } catch (e) {} }
async function carregarAtalhosMeusAgora() {
    try { if (atalhosGravando) await atalhosGravando; } catch (e) {} /* não ler a conta no meio de uma gravação */
    let locais = lerAtalhosLocal();
    try {
        if (!window.JRAtalhos || !window.__usuarioAtual) throw new Error("sem-login");
        atalhosMeus = limparAtalhos(await window.JRAtalhos.ler());
        atalhosOrigem = "conta";
        if (locais.length) { /* os criados antes, só neste computador, passam para a conta */
            let juntos = limparAtalhos(atalhosMeus.concat(locais));
            await window.JRAtalhos.salvar(juntos);
            atalhosMeus = juntos;
            try { localStorage.removeItem(ATALHOS_CHAVE_MEUS); } catch (e) {}
        }
    } catch (e) {
        atalhosMeus = locais; atalhosOrigem = "local";
    }
}
function gravarAtalhosMeus(lista) {
    atalhosGravando = gravarAtalhosMeusAgora(lista);
    return atalhosGravando;
}
async function gravarAtalhosMeusAgora(lista) {
    if (typeof lista === "function") { await atalhosProntos(); lista = lista(atalhosMeus); } /* lista montada depois da leitura */
    atalhosMeus = limparAtalhos(lista);
    if (atalhosOrigem === "conta") {
        try { await window.JRAtalhos.salvar(atalhosMeus); return true; }
        catch (e) { atalhosOrigem = "local"; }
    }
    try { localStorage.setItem(ATALHOS_CHAVE_MEUS, JSON.stringify(atalhosMeus)); } catch (e) {}
    return true;
}

const ATALHOS_CSS = `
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

function htmlAtalhos() {
    let e = escaparHtml;
    let ori = ATALHOS_ORIENTACOES.filter(([id]) => buscarMed(id))
        .map(([id, nome]) => `<span class="meu"><button class="b" data-copiar-card="${id}" title="Copiar só esta orientação">${e(nome)}</button><button class="b x mais" data-add="${id}" title="Pôr esta orientação na receita">+ Receita</button></span>`).join("");
    return `
<div class="topo">
  <div class="logo"><span class="marca">JR MED </span><span>⚡ Atalhos</span></div>
  <div class="esp"></div>
  <button id="at-novo-pac" title="Limpa peso, idade, busca e a receita">↺ Novo paciente</button>
  <button id="at-min" title="Diminuir / aumentar a janela">Diminuir</button>
  ${atalhosEstado.painel ? `<button id="at-fechar" title="Fechar os atalhos">✕</button>` : ""}
</div>
<div class="dica">Clique no botão, depois Ctrl+V no prontuário</div>
<div class="corpo">
  <div class="sec">
    <h2>PRONTUÁRIO</h2>
    <div class="btns">
      <button class="b forte" data-copiar-card="exame_masculino">♂ Exame físico masculino</button>
      <button class="b forte" data-copiar-card="exame_feminino">♀ Exame físico feminino</button>
    </div>
    <div class="sub">Orientações de alta <span class="onde">(nome = copia · + Receita = entra na receita)</span></div>
    <div class="btns">${ori}</div>
    <div class="sub">Meus atalhos <span id="at-onde" class="onde"></span></div>
    <div class="btns" id="at-meus"></div>
    <div class="btns" style="margin-top:6px"><button class="b" id="at-novo-btn">+ Adicionar atalho</button></div>
    <div class="novo" id="at-novo">
      <div class="abas"><button class="aba on" data-aba="sistema">Do sistema</button><button class="aba" data-aba="kit">Prescrição pronta</button><button class="aba" data-aba="texto">Texto meu</button></div>
      <div id="at-aba-sistema">
        <input id="at-sis-busca" placeholder="Buscar no JR MED (ex.: dipirona, GECA, exame)">
        <div class="res" id="at-sis-res"></div>
      </div>
      <div id="at-aba-kit" hidden>
        <input id="at-kit-nome" placeholder="Nome da prescrição (ex.: GECA, IVAS)" maxlength="${ATALHOS_MAX_NOME}">
        <div class="sub">Itens da prescrição</div>
        <div id="at-kit-lista"></div>
        <input id="at-kit-busca" placeholder="Buscar remédio ou orientação para incluir">
        <div class="res" id="at-kit-res"></div>
        <div class="vazio">As doses são calculadas na hora, com o peso e a idade da calculadora.</div>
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
    <h2>CALCULADORA</h2>
    <div class="linha2">
      <label class="campo" style="flex:1">Peso (kg)<input id="at-peso" type="number" min="0" step="0.1" inputmode="decimal" placeholder="ex.: 15"></label>
      <label class="campo" style="flex:1">Idade (anos)<input id="at-idade" type="number" min="0" step="0.1" inputmode="decimal" placeholder="ex.: 4"></label>
    </div>
    <label class="campo" style="margin-top:6px">Remédio ou doença<input id="at-busca" placeholder="ex.: amoxicilina, otite"></label>
    <div class="res" id="at-res"><div class="vazio">Digite o peso, a idade e o nome do remédio ou da doença.</div></div>
  </div>
  <div class="sec" id="at-receita"></div>
</div>
<div class="rod">Doses calculadas pelos cards do JR MED: confira antes de prescrever.</div>`;
}

// Copia o texto pela própria janela (o foco está nela quando o médico clica).
function atalhosCopiar(doc, texto, botao) {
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
        try { doc.execCommand("copy"); ok(); } catch (e) {}
        ta.remove();
    };
    try { win.navigator.clipboard.writeText(texto).then(ok, reserva); } catch (e) { reserva(); }
}

function atalhosResultados(doc) {
    let caixa = doc.getElementById("at-res");
    let p = parseFloat(doc.getElementById("at-peso").value);
    let q = normalizar(doc.getElementById("at-busca").value.trim());
    if (!q) { caixa.innerHTML = `<div class="vazio">Digite o peso, a idade e o nome do remédio ou da doença.</div>`; return; }
    let idade = doc.getElementById("at-idade").value.trim();
    let ids = Object.keys(farmaciaJR).concat(Object.keys(typeof medsCustomizados !== "undefined" ? medsCustomizados : {}));
    let achados = ids.filter((id) => {
        let m = buscarMed(id);
        if (!m || m.referencia || /^exame_/.test(id)) return false; /* orientações de alta também aparecem (+ Receita) */
        return cardCorrespondeABusca(normalizar([m.nome, m.kw, m.apres, m.sub].join(" ")), q);
    }).slice(0, 12);
    if (!achados.length) { caixa.innerHTML = `<div class="vazio">Nada encontrado para "${escaparHtml(q)}".</div>`; return; }
    let semPeso = isNaN(p) || p <= 0;
    caixa.innerHTML = achados.map((id) => {
        let m = buscarMed(id), d = "", pode = true;
        if (semPeso && !m.ignoraPeso) { d = "Digite o peso"; pode = false; }
        else { try { let res = m.calc(p, idade); d = res.v; if (textoNaoPrescreve(res.r)) { d = String(res.r).split("\n")[0]; pode = false; } } catch (e) { d = "Erro no cálculo"; pode = false; } }
        return `<div class="item"><div class="n">${escaparHtml(m.nome)}</div><div class="a">${escaparHtml(m.apres || "")}</div>
<div class="d">${escaparHtml(String(d))}</div>${pode ? `<div class="btns"><button class="b forte" data-add="${escaparHtml(id)}">+ Receita</button><button class="b" data-receita="${escaparHtml(id)}">Copiar só este</button></div>` : ""}</div>`;
    }).join("");
}

// Receita: a mesma do app (carrinhoPrescricao). Atualiza sozinha quando muda no app ou aqui.
function atalhosReceitaHtml(doc) {
    let caixa = doc.getElementById("at-receita"); if (!caixa) return;
    let n = carrinhoPrescricao.length;
    if (!n) { caixa.innerHTML = `<h2>RECEITA</h2><div class="vazio">Vazia. Use "+ Receita" nos remédios acima.</div>`; return; }
    caixa.innerHTML = `<h2>RECEITA (${n})</h2><div class="res">` + carrinhoPrescricao.map((it, i) =>
        `<div class="item"><div class="cab"><span class="n">${i + 1}. ${escaparHtml(it.nome)}</span><button class="b x" data-tirar="${i}" title="Tirar da receita">✕</button></div>
<div class="txt">${escaparHtml(it.texto)}</div></div>`).join("") +
        `</div><div class="btns" style="margin-top:8px"><button class="b forte" id="at-copiar-receita">📋 Copiar receita completa</button><button class="b" id="at-limpar">Limpar</button></div>`;
}
function atalhosAtualizarReceita() {
    if (atalhosEmBusca()) { atbReceitaMudou(); return; } /* js/atalhos-busca.js */
    if (janelaAtalhos && !janelaAtalhos.closed) atalhosReceitaHtml(janelaAtalhos.document);
}
function atalhosAdicionar(id, p, idade) {
    let med = buscarMed(id); if (!med) return false;
    let texto = String(med.calc(p, idade).r || "").trim();
    if (!texto || textoNaoPrescreve(texto)) { if (texto && janelaAtalhos && !janelaAtalhos.closed) janelaAtalhos.alert(AVISO_NAO_PRESCREVE.replace("copiado", "posto na receita")); return false; }
    carrinhoPrescricao.push({ nome: med.nome, apres: med.apres, texto, via: viaDaReceita(texto, med) });
    atualizarCarrinhoUI();
    return true;
}

// Card que só tem texto pronto (exame, orientações): o atalho copia. Remédio: o atalho põe na receita.
function atalhoEhTextoPronto(med) { return !!(med && (med.ignoraPeso || med.cat === "cat-exame-fisico")); }

function atalhosMeusHtml(doc) {
    let onde = doc.getElementById("at-onde");
    if (onde) onde.textContent = atalhosOrigem === "conta" ? "(salvos na sua conta)" : (atalhosEstado.painel ? "(salvos só neste aparelho)" : "(salvos só neste computador)");
    doc.getElementById("at-meus").innerHTML = atalhosMeus.length ? atalhosMeus.map((a, i) => {
        let icone = a.tipo === "texto" ? "📝 " : a.tipo === "kit" ? "🧾 " : (atalhoEhTextoPronto(buscarMed(a.id)) ? "📋 " : "💊 ");
        let dica = a.tipo === "texto" ? "Copia o seu texto" : a.tipo === "kit" ? "Copia a prescrição inteira (precisa do peso e da idade)" : (icone === "💊 " ? "Põe na receita (usa o peso e a idade da calculadora)" : "Copia o texto do card");
        let mais = (icone === "📋 " && !/^exame_/.test(a.id)) ? `<button class="b x mais" data-add="${escaparHtml(a.id)}" title="Pôr na receita">+ Receita</button>` : "";
        return `<span class="meu"><button class="b" data-meu="${i}" title="${dica}">${icone}${escaparHtml(a.nome)}</button>${mais}<button class="b x" data-apagar="${i}" title="Apagar este atalho">✕</button></span>`;
    }).join("") : `<span class="vazio">Nenhum ainda. Toque em "+ Adicionar atalho".</span>`;
}

// Busca de cards do sistema para virar atalho.
function atalhosSistemaHtml(doc) {
    let caixa = doc.getElementById("at-sis-res");
    let q = normalizar(doc.getElementById("at-sis-busca").value.trim());
    if (!q) { caixa.innerHTML = `<div class="vazio">Digite o nome do remédio, da orientação ou "exame".</div>`; return; }
    let ids = Object.keys(farmaciaJR).concat(Object.keys(typeof medsCustomizados !== "undefined" ? medsCustomizados : {}));
    let achados = ids.filter((id) => {
        let m = buscarMed(id);
        return m && !m.referencia && cardCorrespondeABusca(normalizar([m.nome, m.kw, m.apres, m.sub].join(" ")), q);
    }).slice(0, 10);
    if (!achados.length) { caixa.innerHTML = `<div class="vazio">Nada encontrado.</div>`; return; }
    caixa.innerHTML = achados.map((id) => {
        let m = buscarMed(id), ja = atalhosMeus.some(a => a.tipo === "card" && a.id === id);
        return `<div class="item sis"><div><div class="n">${escaparHtml(m.nome)}</div><div class="a">${escaparHtml(m.apres || "")}</div></div>` +
            (ja ? `<span class="ja">✓ Já é atalho</span>` : `<button class="b forte" data-sis="${escaparHtml(id)}" style="flex:none">+ Adicionar</button>`) + `</div>`;
    }).join("");
}

// Aba "Prescrição pronta": itens escolhidos e busca de cards para incluir.
function atalhosKitHtml(doc) {
    doc.getElementById("at-kit-lista").innerHTML = atalhosKitNovo.length
        ? atalhosKitNovo.map((id, i) => { let m = buscarMed(id);
            return `<div class="item cab"><span class="n">${i + 1}. ${escaparHtml(m ? m.nome : id)}</span><button class="b x" data-kit-tirar="${i}" title="Tirar">✕</button></div>`; }).join("")
        : `<div class="vazio">Nenhum item ainda. Busque abaixo e toque em "+ Incluir".</div>`;
    let caixa = doc.getElementById("at-kit-res");
    let q = normalizar(doc.getElementById("at-kit-busca").value.trim());
    if (!q) { caixa.innerHTML = ""; return; }
    let ids = Object.keys(farmaciaJR).concat(Object.keys(typeof medsCustomizados !== "undefined" ? medsCustomizados : {}));
    let achados = ids.filter((id) => {
        let m = buscarMed(id);
        return m && m.cat !== "cat-exame-fisico" && !m.referencia && cardCorrespondeABusca(normalizar([m.nome, m.kw, m.apres, m.sub].join(" ")), q) || (m && m.cat === "cat-exame-fisico" && id.startsWith("orientacoes") && cardCorrespondeABusca(normalizar([m.nome, m.kw].join(" ")), q));
    }).slice(0, 8);
    caixa.innerHTML = achados.length ? achados.map((id) => {
        let m = buscarMed(id), ja = atalhosKitNovo.includes(id);
        return `<div class="item sis"><div><div class="n">${escaparHtml(m.nome)}</div><div class="a">${escaparHtml(m.apres || "")}</div></div>` +
            (ja ? `<span class="ja">✓ Incluído</span>` : `<button class="b forte" data-kit-incluir="${escaparHtml(id)}" style="flex:none">+ Incluir</button>`) + `</div>`;
    }).join("") : `<div class="vazio">Nada encontrado.</div>`;
}

// Texto da prescrição pronta com o peso e a idade (mesmo formato da "Copiar receita completa").
function textoKitAtalho(a, p, idade) {
    let itens = [], faltam = [], erros = [], bloqueados = [];
    a.ids.forEach((id) => {
        let m = buscarMed(id);
        if (!m) { faltam.push(id); return; }
        /* um card com problema não derruba a prescrição inteira: fica de fora, com aviso */
        try {
            let res = m.calc(p, idade) || {};
            let texto = String(res.r || "").trim();
            /* não indicado para a idade/peso: fica FORA da prescrição pronta, com aviso (pedido do Dr. Jonas, 12/2026) */
            if (texto && textoNaoPrescreve(texto)) bloqueados.push(m.nome || id);
            else if (texto) itens.push({ texto, via: viaDaReceita(texto, m) });
        } catch (e) { erros.push(m.nome || id); console.warn("Atalho: erro no card", id, e); }
    });
    return { texto: itens.length ? textoReceitaDeItens(itens) : "", faltam, erros, bloqueados };
}

// Diminuir / aumentar a janela de atalhos. Vale para o botão "Diminuir" e, quando está minimizada,
// para qualquer clique no ícone (a janela inteira): o ✕ continua só fechando.
function alternarAtalhosMinimizado(doc, win) {
    atalhosEstado.minimizado = !atalhosEstado.minimizado;
    doc.body.classList.toggle("min", atalhosEstado.minimizado);
    let b = doc.getElementById("at-min");
    if (b) b.textContent = atalhosEstado.minimizado ? "Aumentar" : "Diminuir";
    if (atalhosEstado.painel) atalhosEstado.painel.classList.toggle("min", atalhosEstado.minimizado);
    else { try { atalhosEstado.minimizado ? win.resizeTo(260, 90) : win.resizeTo(380, 640); } catch (e) { } }
}

function montarAtalhos(win) {
    if (atalhosEmBusca()) { montarAtalhosBusca(win); return; } /* "uma busca só" (js/atalhos-busca.js); daqui para baixo é a janela antiga, guardada para poder voltar */
    let doc = win.document;
    doc.title = "JR MED · Atalhos";
    let st = doc.createElement("style"); st.textContent = ATALHOS_CSS; doc.head.appendChild(st);
    doc.documentElement.classList.toggle("escuro", document.documentElement.getAttribute("data-theme") === "dark");
    doc.body.innerHTML = htmlAtalhos();
    doc.body.classList.toggle("painel", !!atalhosEstado.painel);
    let $ = (id) => doc.getElementById(id);
    let pesoApp = (document.getElementById("pesoInput") || {}).value;
    if (pesoApp) $("at-peso").value = pesoApp;
    let idadeApp = typeof idadeComoAnos === "function" ? idadeComoAnos() : (document.getElementById("idadeInput") || {}).value;
    if (idadeApp) $("at-idade").value = idadeApp;
    let idadeJanela = () => $("at-idade").value.trim();
    atalhosMeusHtml(doc);
    atalhosReceitaHtml(doc);
    carregarAtalhosMeus().then(() => atalhosMeusHtml(doc));

    doc.addEventListener("click", (ev) => {
        if (atalhosEstado.minimizado && !(ev.target.closest && ev.target.closest("#at-fechar"))) { alternarAtalhosMinimizado(doc, win); return; }
        let b = ev.target.closest("button"); if (!b) return;
        if (b.dataset.copiarCard) {
            let m = buscarMed(b.dataset.copiarCard); if (m) atalhosCopiar(doc, m.calc().r, b);
        } else if (b.dataset.receita) {
            let m = buscarMed(b.dataset.receita), p = parseFloat($("at-peso").value);
            try { let t = m.calc(p, idadeJanela()).r; if (textoNaoPrescreve(t)) { win.alert(AVISO_NAO_PRESCREVE); return; } atalhosCopiar(doc, t, b); } catch (e) {}
        } else if (b.dataset.add) {
            try {
                if (atalhosAdicionar(b.dataset.add, parseFloat($("at-peso").value), idadeJanela())) {
                    let antes = b.textContent;
                    b.classList.add("copiado"); b.textContent = "✓ Na receita";
                    setTimeout(() => { b.classList.remove("copiado"); b.textContent = antes; }, 1100);
                }
            } catch (e) {}
        } else if (b.dataset.tirar) {
            carrinhoPrescricao.splice(+b.dataset.tirar, 1); atualizarCarrinhoUI();
        } else if (b.id === "at-copiar-receita") {
            atalhosCopiar(doc, textoReceitaCompleta(), b);
        } else if (b.id === "at-limpar") {
            if (win.confirm("Limpar a receita?")) { carrinhoPrescricao = []; atualizarCarrinhoUI(); }
        } else if (b.dataset.meu) {
            let a = atalhosMeus[+b.dataset.meu]; if (!a) return;
            if (a.tipo === "texto") { atalhosCopiar(doc, a.texto, b); return; }
            if (a.tipo === "kit") {
                let p = parseFloat($("at-peso").value), idade = idadeJanela();
                if (isNaN(p) || p <= 0 || idade === "" || isNaN(parseFloat(idade))) {
                    (isNaN(p) || p <= 0 ? $("at-peso") : $("at-idade")).focus();
                    win.alert("Para copiar a prescrição pronta, digite o PESO e a IDADE na calculadora: as doses são calculadas com eles.");
                    return;
                }
                if (typeof textoReceitaDeItens !== "function" || typeof viaDaReceita !== "function") {
                    win.alert("O JR MED foi atualizado. Feche e abra de novo a página para usar a prescrição pronta."); return;
                }
                let r; try { r = textoKitAtalho(a, p, idade); } catch (e) { console.warn(e); win.alert("Não foi possível calcular esta prescrição (" + (e && e.message || e) + ")."); return; }
                if (!r.texto && r.bloqueados.length) { win.alert("Nada foi copiado: nenhum item desta prescrição está indicado para esta idade ou peso (" + r.bloqueados.join(", ") + ")."); return; }
                if (!r.texto) { win.alert(r.erros.length ? "Não foi possível calcular: " + r.erros.join(", ") + "." : "Os itens desta prescrição não existem mais no JR MED. Apague e crie de novo."); return; }
                atalhosCopiar(doc, r.texto, b);
                let avisos = [];
                if (r.faltam.length) avisos.push(`${r.faltam.length} item(ns) não existem mais no JR MED`);
                if (r.erros.length) avisos.push(`não foi possível calcular: ${r.erros.join(", ")}`);
                if (r.bloqueados.length) avisos.push(`não indicado(s) para esta idade ou peso, NÃO entrou na receita: ${r.bloqueados.join(", ")}`);
                if (avisos.length) win.alert("Copiado, mas atenção: " + avisos.join("; ") + ". Esses itens ficaram de fora.");
                return;
            }
            let m = buscarMed(a.id);
            if (!m) { win.alert("Este card não existe mais no JR MED. Apague o atalho (✕)."); return; }
            if (atalhoEhTextoPronto(m)) { atalhosCopiar(doc, m.calc().r, b); return; }
            let p = parseFloat($("at-peso").value);
            if (isNaN(p) || p <= 0) { $("at-peso").focus(); win.alert("Digite o peso na calculadora para pôr este remédio na receita."); return; }
            let antes = b.textContent;
            try { if (atalhosAdicionar(a.id, p, idadeJanela())) { b.classList.add("copiado"); b.textContent = "✓ Na receita"; setTimeout(() => { b.classList.remove("copiado"); b.textContent = antes; }, 1100); } } catch (e) {}
        } else if (b.dataset.apagar) {
            let a = atalhosMeus[+b.dataset.apagar];
            if (a && win.confirm(`Apagar o atalho "${a.nome}"?`)) {
                let lista = atalhosMeus.slice(); lista.splice(+b.dataset.apagar, 1);
                gravarAtalhosMeus(lista).then(() => { atalhosMeusHtml(doc); atalhosSistemaHtml(doc); });
            }
        } else if (b.id === "at-novo-btn") {
            $("at-novo").classList.add("on"); atalhosSistemaHtml(doc); $("at-sis-busca").focus();
        } else if (b.dataset.aba) {
            doc.querySelectorAll(".aba").forEach(x => x.classList.toggle("on", x === b));
            $("at-aba-sistema").hidden = b.dataset.aba !== "sistema";
            $("at-aba-texto").hidden = b.dataset.aba !== "texto";
            $("at-aba-kit").hidden = b.dataset.aba !== "kit";
            if (b.dataset.aba === "kit") atalhosKitHtml(doc);
            ({ texto: $("at-novo-nome"), kit: $("at-kit-nome"), sistema: $("at-sis-busca") })[b.dataset.aba].focus();
        } else if (b.dataset.kitIncluir) {
            if (atalhosKitNovo.length >= ATALHOS_MAX_KIT) { win.alert(`Até ${ATALHOS_MAX_KIT} itens por prescrição.`); return; }
            atalhosKitNovo.push(b.dataset.kitIncluir); atalhosKitHtml(doc);
        } else if (b.dataset.kitTirar) {
            atalhosKitNovo.splice(+b.dataset.kitTirar, 1); atalhosKitHtml(doc);
        } else if (b.id === "at-kit-salvar") {
            let nome = $("at-kit-nome").value.trim();
            if (!nome) { $("at-kit-nome").focus(); win.alert("Dê um nome à prescrição (ex.: GECA, IVAS) no primeiro campo."); return; }
            if (!atalhosKitNovo.length) { $("at-kit-busca").focus(); win.alert("Inclua pelo menos um item na prescrição."); return; }
            if (atalhosMeus.length >= ATALHOS_MAX) { win.alert(`Limite de ${ATALHOS_MAX} atalhos. Apague algum para adicionar outro.`); return; }
            let novo = { tipo: "kit", nome, ids: atalhosKitNovo.slice() };
            b.disabled = true; b.textContent = "Salvando...";
            gravarAtalhosMeus(atuais => atuais.concat([novo])).then(() => {
                atalhosKitNovo = []; $("at-kit-nome").value = ""; $("at-kit-busca").value = "";
                atalhosKitHtml(doc); $("at-novo").classList.remove("on"); atalhosMeusHtml(doc);
                if (typeof inicioKitsHtml === "function") inicioKitsHtml();
                if (atalhosOrigem !== "conta" && window.__usuarioAtual) win.alert("Prescrição salva só neste aparelho: não foi possível salvar na sua conta agora.");
            }).catch((e) => { win.alert("Não foi possível salvar a prescrição (" + (e && e.message || e) + "). Tente de novo."); })
              .finally(() => { b.disabled = false; b.textContent = "Salvar prescrição"; });
        } else if (b.dataset.sis) {
            if (atalhosMeus.length >= ATALHOS_MAX) { win.alert(`Limite de ${ATALHOS_MAX} atalhos. Apague algum para adicionar outro.`); return; }
            let m = buscarMed(b.dataset.sis); if (!m) return;
            gravarAtalhosMeus(atuais => atuais.concat([{ tipo: "card", id: b.dataset.sis, nome: m.nome }]))
                .then(() => { atalhosMeusHtml(doc); atalhosSistemaHtml(doc); });
        } else if (b.id === "at-novo-cancelar") {
            $("at-novo").classList.remove("on");
        } else if (b.id === "at-novo-salvar") {
            let nome = $("at-novo-nome").value.trim(), texto = $("at-novo-texto").value.trim();
            if (!nome || !texto) { (nome ? $("at-novo-texto") : $("at-novo-nome")).focus(); return; }
            if (atalhosMeus.length >= ATALHOS_MAX) { win.alert(`Limite de ${ATALHOS_MAX} atalhos. Apague algum para adicionar outro.`); return; }
            gravarAtalhosMeus(atuais => atuais.concat([{ tipo: "texto", nome, texto }])).then(() => {
                $("at-novo-nome").value = ""; $("at-novo-texto").value = ""; $("at-novo").classList.remove("on");
                atalhosMeusHtml(doc);
            });
        } else if (b.id === "at-novo-pac") {
            /* mesmo "Novo paciente" do app (limpa peso, idade, alergias e receita) + os campos da janela */
            if (typeof novoPaciente === "function") novoPaciente(); else { carrinhoPrescricao = []; atualizarCarrinhoUI(); }
            ["at-peso", "at-idade", "at-busca"].forEach(id => { $(id).value = ""; });
            atalhosResultados(doc); atalhosReceitaHtml(doc);
            b.textContent = "✓ Limpo"; setTimeout(() => { b.textContent = "↺ Novo paciente"; }, 1000);
            $("at-peso").focus();
        } else if (b.id === "at-min") {
            alternarAtalhosMinimizado(doc, win);
        } else if (b.id === "at-fechar") {
            fecharPainelAtalhos();
        }
    });
    $("at-peso").addEventListener("input", () => atalhosResultados(doc));
    $("at-idade").addEventListener("input", () => atalhosResultados(doc));
    $("at-busca").addEventListener("input", () => atalhosResultados(doc));
    $("at-sis-busca").addEventListener("input", () => atalhosSistemaHtml(doc));
    $("at-kit-busca").addEventListener("input", () => atalhosKitHtml(doc));
    atalhosResultados(doc);
}

// Tablet (Android/iPad): o navegador não abre janela por cima de outro aplicativo. Os atalhos abrem
// num painel à direita, dentro do JR MED (dá para usar com a tela dividida do tablet, ao lado do prontuário).
function ehTablet() {
    let toque = /Android|iPad/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    return toque && Math.min(screen.width, screen.height) >= 600;
}
function ehCelular() {
    return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) && !ehTablet();
}
function abrirPainelAtalhos() {
    let painel = document.createElement("div");
    painel.id = "painelAtalhos";
    painel.style.cssText = "position:fixed;top:0;right:0;bottom:0;width:min(400px,100vw);z-index:9999;box-shadow:-8px 0 30px rgba(0,0,0,.35);background:#eef2f6;transition:height .15s";
    let ifr = document.createElement("iframe"); /* sem src: documento em branco do próprio site */
    ifr.title = "JR MED · Atalhos";
    ifr.style.cssText = "border:0;width:100%;height:100%;display:block";
    painel.appendChild(ifr);
    document.body.appendChild(painel);
    let st = document.getElementById("estiloPainelAtalhos");
    if (!st) {
        st = document.createElement("style"); st.id = "estiloPainelAtalhos";
        st.textContent = "#painelAtalhos.min{bottom:auto;height:52px}";
        document.head.appendChild(st);
    }
    atalhosEstado.painel = painel;
    janelaAtalhos = ifr.contentWindow;
    let meta = ifr.contentDocument.createElement("meta");
    meta.name = "viewport"; meta.content = "width=device-width, initial-scale=1";
    ifr.contentDocument.head.appendChild(meta);
    montarAtalhos(ifr.contentWindow);
}
function fecharPainelAtalhos() {
    if (atalhosEstado.painel) atalhosEstado.painel.remove();
    atalhosEstado.painel = null; janelaAtalhos = null; atalhosEstado.minimizado = false;
}

async function abrirAtalhos() {
    if (typeof fecharConfig === "function") fecharConfig();
    if (atalhosEstado.painel) { /* tablet: o botão abre e fecha o painel */
        if (atalhosEstado.minimizado) { atalhosEstado.minimizado = false; atalhosEstado.painel.classList.remove("min"); janelaAtalhos.document.body.classList.remove("min"); let b = janelaAtalhos.document.getElementById("at-min"); if (b) b.textContent = "Diminuir"; }
        else fecharPainelAtalhos();
        return;
    }
    if (janelaAtalhos && !janelaAtalhos.closed) { try { janelaAtalhos.focus(); } catch (e) {} return; }
    atalhosEstado.minimizado = false;
    let nova = atalhosEmBusca(), larg = nova ? ATB_LARGURA : 380, alt = nova ? ATB_ALTURA : 640;
    if (ehTablet()) { abrirPainelAtalhos(); return; }
    let win = null;
    if ("documentPictureInPicture" in window) {
        try { win = await documentPictureInPicture.requestWindow({ width: larg, height: alt }); } catch (e) { win = null; }
    }
    if (!win) {
        win = window.open("", "jrmed_atalhos", `popup,width=${larg},height=${alt}`);
        if (!win) { alert("O navegador bloqueou a janela. Permita pop-ups para este site e tente de novo."); return; }
        if (!("documentPictureInPicture" in window)) {
            setTimeout(() => alert("Neste navegador a janela de atalhos não fica por cima dos outros programas. Para isso, use o Google Chrome ou o Microsoft Edge no computador."), 300);
        }
    }
    janelaAtalhos = win;
    montarAtalhos(win);
}

// Botão no Menu (seção "Ferramentas") e no cabeçalho (computador e tablet na horizontal).
function instalarBotaoAtalhos() {
    if (!atalhosDisponivel()) return;
    if (ehCelular()) return; /* celular: tela pequena demais; tablet abre como painel (abrirPainelAtalhos) */
    let grupo = document.getElementById("cfgFerramentas");
    if (grupo && !document.getElementById("btnAtalhosCfg")) {
        grupo.insertAdjacentHTML("afterbegin", `<button type="button" id="btnAtalhosCfg" class="config-acao" title="Janela que fica por cima do prontuário do hospital"><svg class="p-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2.5 4.5 13.5H12l-1 8 8.5-11H12z"/></svg><span>Atalhos por cima do prontuário</span><svg class="p-ic mn-seta" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>`);
        document.getElementById("btnAtalhosCfg").addEventListener("click", abrirAtalhos);
    }
    let cfg = document.getElementById("btnAbrirConfig");
    if (cfg && !document.getElementById("btnAtalhosTopo")) {
        let b = document.createElement("button");
        b.type = "button"; b.id = "btnAtalhosTopo"; b.className = "btn-config btn-atalhos-topo";
        b.title = "Atalhos por cima do prontuário: exame físico e doses para colar com Ctrl+V";
        b.innerHTML = `<svg class="p-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2.5 4.5 13.5H12l-1 8 8.5-11H12z"/></svg><span class="btn-config-texto">Atalhos</span>`;
        b.addEventListener("click", abrirAtalhos);
        cfg.parentNode.insertBefore(b, cfg);
    }
}
if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", instalarBotaoAtalhos);
    else instalarBotaoAtalhos();
}
