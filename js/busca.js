// =====================================================
// 🔎 BUSCA GERAL DA TELA INICIAL (pedido do Dr. Jonas, 11/2026): a caixinha do Início procura no site todo e já
// sugere enquanto se digita: remédios (cards), condutas, partes de dentro das condutas (escores, calculadoras,
// passos, tabelas), páginas (Calendário vacinal, Sala vermelha...), seções do menu da Prescrição e, no teste,
// as Calculadoras e os Procedimentos. Tocar numa sugestão leva direto ao lugar.
// O índice é montado na 1ª busca (todos os scripts já carregaram) e nada é salvo.
// Carregado depois de js/vacinas.js.
// =====================================================
let buscaIndice = null;

function buscaNorm(t) {
    return String(t || "").replace(/<[^>]+>/g, " ").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9%₂ ]+/g, " ").replace(/\s+/g, " ").trim();
}
function buscaLimpo(t) { return String(t || "").replace(/<[^>]+>/g, "").replace(/^[^\wÀ-ÿ(]+/u, "").trim(); }

/* Páginas e atalhos fixos: o "kw" traz os jeitos comuns de procurar */
function buscaPaginas() {
    let p = [
        { titulo: "Prescrição", kw: "remedios medicamentos doses receita cards", ir: () => irDoInicio("prescricao") },
        { titulo: "Condutas", kw: "protocolos diretrizes passo a passo doencas", ir: () => irDoInicio("condutas") },
        { titulo: "Emergência (PALS)", kw: "pals parada cardiorrespiratoria pcr arritmia urgencia emergencia reanimacao", ir: () => irDoInicio("emergencia") },
        { titulo: "Exame físico e orientações", kw: "exame fisico modelo orientacoes de alta sinais de alarme prontuario", ir: () => irDoInicio("exame") },
        { titulo: "Atalhos", kw: "atalhos janela por cima prontuario copiar prescricao pronta kit", ir: () => irDoInicio("atalhos") }
    ];
    let ped = typeof INICIO_PEDIATRIA !== "undefined" ? INICIO_PEDIATRIA : [];
    let tem = d => ped.some(x => x.d === d);
    if (tem("vacinas")) p.push({ titulo: "Calendário vacinal", kw: "vacina vacinas vacinacao calendario sbp atraso caderneta imunizacao", ir: () => irDoInicio("vacinas") });
    if (tem("sala_vermelha")) p.push({ titulo: "Sala vermelha", kw: "sala vermelha emergencia intubacao sequencia rapida sri tubo choque desfibrilador cardioversao", ir: () => irDoInicio("sala_vermelha") });
    if (tem("procedimentos")) p.push({ titulo: "Descrição de procedimentos", kw: "procedimentos descricao prontuario modelo texto puncao", ir: () => irDoInicio("procedimentos") });
    if (tem("calculadoras")) p.push({ titulo: "Calculadoras e escores", kw: "calculadora calculadoras escore escores score", ir: () => irDoInicio("calculadoras") });
    return p.map(x => Object.assign({ tipo: "pagina", sub: "" }, x));
}

function buscaMontarIndice() {
    let lista = buscaPaginas();

    /* Remédios (cards) */
    if (typeof farmaciaJR !== "undefined") Object.keys(farmaciaJR).forEach(id => {
        let m = farmaciaJR[id]; if (!m || !m.nome) return;
        lista.push({ tipo: "card", titulo: buscaLimpo(m.nome), sub: buscaLimpo(m.apres || ""), kw: `${m.kw || ""} ${buscaLimpo(m.info || "")}`, ir: () => buscaAbrirCard(m) });
    });

    /* Seções do menu da Prescrição (doenças dentro de cada sistema) */
    if (typeof categorias !== "undefined") categorias.forEach(cat => {
        (cat.patologias || []).forEach((pat, i) => {
            lista.push({ tipo: "menu", titulo: buscaLimpo(pat.nome), sub: buscaLimpo(cat.titulo || cat.nome), kw: buscaLimpo(cat.titulo), ir: () => buscaAbrirSecaoMenu(cat.id, i) });
        });
    });

    /* Condutas e o que tem dentro delas (seções, escores, tabelas, calculadoras) */
    if (typeof condutasJR !== "undefined") Object.keys(condutasJR).forEach(id => {
        let c = condutasJR[id];
        lista.push({ tipo: "conduta", titulo: buscaLimpo(c.nome), sub: c.categoria || "", kw: `${c.kw || ""} ${buscaLimpo(c.resumo || "")}`, ir: () => buscaAbrirConduta(id) });
        let n = 0;
        (c.blocos || [{ secoes: c.secoes || [] }]).forEach(b => (b.secoes || []).forEach(s => {
            let i = n++;
            if (/linha do tempo/i.test(s.titulo || "")) return;
            let extra = [s.escore && s.escore.itens ? s.escore.itens.map(x => x.nome).join(" ") : "", s.tabela ? s.tabela.titulo || "" : "", s.ferramenta ? "calculadora" : ""].join(" ");
            /* calculadora (ferramenta) e escore clicável sobem na lista */
            let bonus = s.ferramenta ? 30 : s.escore ? 8 : 0;
            lista.push({ tipo: "secao", titulo: buscaLimpo(s.titulo), sub: buscaLimpo(c.nome), kw: `${buscaLimpo(s.resumo || "")} ${extra}`, bonus, ir: () => buscaAbrirConduta(id, i) });
        }));
    });

    /* Calculadoras e Procedimentos (só onde a página existe) */
    let ped = typeof INICIO_PEDIATRIA !== "undefined" ? INICIO_PEDIATRIA : [];
    if (typeof CALCULADORAS !== "undefined" && ped.some(x => x.d === "calculadoras")) CALCULADORAS.forEach(x => {
        lista.push({ tipo: "calc", titulo: x.nome, sub: "", kw: "calculadora escore calculadoras e escores", ir: () => { abrirCalculadoras(); calcAtual = x.id; if (typeof paginaRaiz === "function") paginaRaiz("calc", x.id); calcDesenhar(); } });
    });
    if (typeof PROCEDIMENTOS !== "undefined" && ped.some(x => x.d === "procedimentos")) PROCEDIMENTOS.forEach(x => {
        lista.push({ tipo: "proc", titulo: x.nome, sub: "", kw: "procedimento descricao de procedimentos", ir: () => { abrirProcedimentos(); procAtual = x.id; if (typeof paginaRaiz === "function") paginaRaiz("proc", x.id); procDesenhar(); } });
    });

    lista.forEach(x => { x._t = buscaNorm(x.titulo); x._k = buscaNorm(`${x.kw || ""} ${x.sub || ""}`); });
    return lista;
}

/* Erro de digitação: até 1 letra diferente (palavras de 4 letras ou mais) */
function buscaParecida(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, dif = 0;
    while (i < a.length && j < b.length) {
        if (a[i] === b[j]) { i++; j++; continue; }
        if (++dif > 1) return false;
        if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
    }
    return dif + (a.length - i) + (b.length - j) <= 1;
}

const BUSCA_PESO_TIPO = { pagina: 45, conduta: 22, calc: 20, proc: 16, secao: 12, menu: 10, card: 14 };

function buscaProcurar(q) {
    /* remontar se a equipe acrescentou remédios (Firebase) depois da 1ª busca */
    let nMed = typeof farmaciaJR !== "undefined" ? Object.keys(farmaciaJR).length : 0;
    if (!buscaIndice || buscaIndice._nMed !== nMed) { buscaIndice = buscaMontarIndice(); buscaIndice._nMed = nMed; }
    let qn = buscaNorm(q); if (qn.length < 2) return [];
    let termos = qn.split(" ").filter(Boolean);
    let res = [];
    buscaIndice.forEach(x => {
        let pontos = 0;
        for (let t of termos) {
            let noTitulo = x._t.includes(t), naChave = x._k.includes(t);
            if (noTitulo) pontos += x._t.split(" ").some(w => w.startsWith(t)) ? 12 : 8;
            else if (naChave) pontos += 4;
            else if (t.length >= 4 && (x._t + " " + x._k).split(" ").some(w => buscaParecida(t, w))) pontos += 2;
            else return;
        }
        if (x._t.startsWith(qn)) pontos += 40;
        else if (x._t.includes(qn)) pontos += 20;
        pontos += (BUSCA_PESO_TIPO[x.tipo] || 0) + (x.bonus || 0);
        if (x.tipo === "secao" && !termos.some(t => x._t.includes(t))) pontos -= 14; /* seção que só bate no resumo vai para baixo */
        res.push({ x, pontos });
    });
    res.sort((a, b) => b.pontos - a.pontos || a.x.titulo.length - b.x.titulo.length);
    return res.slice(0, 12).map(r => r.x);
}

// ===== Ir até o resultado =====
function buscaAbrirCard(m) {
    irDoInicio("prescricao", buscaLimpo(m.nome));
}
function buscaAbrirSecaoMenu(catId, i) {
    irDoInicio("prescricao");
    setTimeout(() => { if (typeof irParaSecao === "function") irParaSecao(catId, i); }, 60);
}
function buscaAbrirConduta(id, secao) {
    irDoInicio("condutas");
    if (typeof abrirConduta === "function") abrirConduta(id);
    if (typeof secao === "number") setTimeout(() => { if (typeof abrirSecaoConduta === "function") abrirSecaoConduta(secao); }, 80);
}

// ===== Lista de sugestões embaixo da caixinha =====
const BUSCA_ICONE = { pagina: ["casa", "#0a84ff"], card: ["pilula", "var(--in-ped)"], conduta: ["livro", "var(--in-cond)"], secao: ["lista", "#5e5ce6"], menu: ["receita", "#ff9f0a"], calc: ["pulso", "#0a84ff"], proc: ["prancheta", "#5856d6"] };
const BUSCA_ROTULO = { pagina: "Página", card: "Remédio", conduta: "Conduta", secao: "Dentro da conduta", menu: "Prescrição", calc: "Calculadora", proc: "Procedimento" };
let buscaAtuais = [], buscaMarcado = -1;

function buscaCaixa(input) {
    let rotulo = input.closest(".in-busca"); if (!rotulo) return null;
    let caixa = rotulo.querySelector(".busca-sugestoes");
    if (!caixa) { caixa = document.createElement("div"); caixa.className = "busca-sugestoes"; caixa.setAttribute("role", "listbox"); rotulo.appendChild(caixa); }
    return caixa;
}
function buscaFechar() {
    document.querySelectorAll(".busca-sugestoes").forEach(c => { c.innerHTML = ""; c.hidden = true; });
    buscaAtuais = []; buscaMarcado = -1;
}
function buscaMostrar(input) {
    let caixa = buscaCaixa(input); if (!caixa) return;
    let q = input.value.trim();
    buscaAtuais = buscaProcurar(q); buscaMarcado = buscaAtuais.length ? 0 : -1;
    if (q.length < 2) { caixa.hidden = true; caixa.innerHTML = ""; return; }
    let e = escaparHtml, quad = t => typeof inQuad === "function" ? inQuad(BUSCA_ICONE[t][0], BUSCA_ICONE[t][1]) : "";
    caixa.innerHTML = buscaAtuais.length
        ? buscaAtuais.map((x, i) => `<button type="button" class="busca-item${i === buscaMarcado ? " on" : ""}" data-busca="${i}" role="option">${quad(x.tipo)}<span class="busca-tx"><b>${e(x.titulo)}</b><small>${e(BUSCA_ROTULO[x.tipo])}${x.sub ? " · " + e(x.sub) : ""}</small></span></button>`).join("")
        : `<div class="busca-vazio">Nada encontrado para "${e(q)}". Tente outra palavra (nome do remédio, da doença ou do escore).</div>`;
    caixa.hidden = false;
}
function buscaEscolher(i) {
    let x = buscaAtuais[i]; if (!x) return;
    document.querySelectorAll("#inicioBusca, #inicioBuscaLado").forEach(c => { c.value = ""; });
    buscaFechar();
    x.ir();
}

document.addEventListener("input", ev => {
    if (ev.target.matches && ev.target.matches("#inicioBusca, #inicioBuscaLado")) buscaMostrar(ev.target);
});
/* fase de captura: roda antes do Enter antigo (js/inicio.js), que só filtrava a Prescrição */
document.addEventListener("keydown", ev => {
    if (!ev.target.matches || !ev.target.matches("#inicioBusca, #inicioBuscaLado")) return;
    let caixa = buscaCaixa(ev.target);
    let itens = caixa ? [...caixa.querySelectorAll(".busca-item")] : [];
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
        if (!itens.length) return;
        ev.preventDefault();
        buscaMarcado = (buscaMarcado + (ev.key === "ArrowDown" ? 1 : -1) + itens.length) % itens.length;
        itens.forEach((b, i) => b.classList.toggle("on", i === buscaMarcado));
        itens[buscaMarcado].scrollIntoView({ block: "nearest" });
    } else if (ev.key === "Escape") {
        buscaFechar();
    } else if (ev.key === "Enter" && buscaAtuais.length && buscaMarcado >= 0) {
        ev.preventDefault(); ev.stopPropagation();
        buscaEscolher(buscaMarcado);
    }
}, true);
document.addEventListener("click", ev => {
    let b = ev.target.closest && ev.target.closest("[data-busca]");
    if (b) { ev.preventDefault(); buscaEscolher(+b.dataset.busca); return; }
    if (!ev.target.closest || !ev.target.closest(".in-busca")) buscaFechar();
});
