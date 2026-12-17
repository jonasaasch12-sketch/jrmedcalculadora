// =====================================================
// BOTÃO "VOLTAR" DO CELULAR/TABLET — REGRA DO APP INTEIRO (Dr. Jonas, 12/2026: "independente da página que eu abrir
// ou que eu estiver, tem que retornar para a página anterior"). Nunca sair do app nem pular direto para a tela inicial.
//
// Três peças, uma regra (o "voltar" desfaz o último passo):
//  1) JANELAS POR CIMA (este arquivo, AUTOMÁTICO): toda janela que abre por cima da tela — receita, menu, fichas, cadastros,
//     painel de atalhos, foto ampliada, janelas do adulto — vira um passo sozinha, sem código em quem abre. Voltar fecha a janela.
//     Janela nova com outra classe: acrescentar em jrCamadasAbertas().
//  2) TELAS DENTRO DE UMA PÁGINA da tela inicial (calculadora aberta, procedimento aberto, parte da Sala vermelha, tabela/lista
//     das vacinas): paginaPasso(nome, dados) a cada troca de tela + PAGINAS[nome] = função que redesenha (js/inicio.js).
//  3) Início ↔ Prescrição/Condutas (js/inicio.js) e conduta aberta (condutas/condutas.js).
// Todo "popstate" de outro arquivo começa com: if (typeof jrPopTratado === "function" && jrPopTratado()) return;
// Carregado logo depois de js/base.js, para o popstate daqui rodar antes dos outros.
// =====================================================

let jrCamadas = [];          /* janelas abertas, na ordem: { el, chave, n, fechar } */
let jrSeq = 0;               /* número de cada passo de janela no histórico */
const jrMortos = new Set();  /* passos de janelas fechadas pelo X: o voltar pula */
let jrPopTratadoAte = 0;
let jrFechandoPeloVoltar = false;

function jrPopTratado() { return Date.now() < jrPopTratadoAte; }
function jrMarcarPopTratado() { jrPopTratadoAte = Date.now() + 80; }

/* Janelas por cima que estão abertas agora */
function jrCamadasAbertas() {
    let lista = [];
    document.querySelectorAll(".modal-overlay.aberto").forEach(el => lista.push({
        el, chave: "modal:" + (el.id || ""),
        fechar: () => { if (el.id && !el.id.startsWith("ad-") && typeof fecharModal === "function" && document.getElementById(el.id) === el) fecharModal(el.id); else el.classList.remove("aberto"); }
    }));
    if (document.body.classList.contains("config-aberto")) lista.push({ el: document.body, chave: "menu", fechar: () => { if (typeof fecharConfig === "function") fecharConfig(); else document.body.classList.remove("config-aberto"); } });
    let atalhos = document.getElementById("painelAtalhos");
    if (atalhos) lista.push({ el: atalhos, chave: "atalhos", fechar: () => { if (typeof fecharPainelAtalhos === "function") fecharPainelAtalhos(); else atalhos.remove(); } });
    document.querySelectorAll(".ex-zoom").forEach(el => lista.push({ el, chave: "foto", fechar: () => el.remove() }));
    return lista;
}

function jrSincronizarCamadas() {
    let abertas = jrCamadasAbertas();
    /* abriu: um passo novo */
    abertas.forEach(c => {
        if (jrCamadas.some(x => x.el === c.el)) return;
        c.n = ++jrSeq;
        jrCamadas.push(c);
        try { history.pushState(Object.assign({}, history.state || {}, { jrCamada: c.chave, jrN: c.n, jrMorto: false }), "", location.href); } catch (e) { }
    });
    /* fechou pelo X (ou pelo próprio app): o passo dela sai do caminho do voltar */
    for (let i = jrCamadas.length - 1; i >= 0; i--) {
        let c = jrCamadas[i];
        if (abertas.some(x => x.el === c.el)) continue;
        jrCamadas.splice(i, 1);
        if (!jrFechandoPeloVoltar) jrTirarPasso(c);
    }
}
function jrTirarPasso(c) {
    jrMortos.add(c.n);
    let st = history.state;
    if (!(st && st.jrN === c.n)) return;   /* já tem outro passo depois: este será pulado quando o voltar chegar nele */
    try { history.replaceState(Object.assign({}, st, { jrMorto: true }), "", location.href); } catch (e) { }
    /* nada novo foi aberto em seguida: desfaz o passo agora, para o próximo voltar já ir à tela anterior */
    setTimeout(() => { let s = history.state; if (s && s.jrN === c.n && s.jrMorto) { jrMarcarPopTratado(); history.back(); } }, 0);
}

window.addEventListener("popstate", ev => {
    let st = ev.state || {}, nAtual = st.jrN && !st.jrMorto && !jrMortos.has(st.jrN) ? st.jrN : 0;
    /* voltar com janela aberta: fecha a(s) janela(s) acima deste passo, e mais nada muda */
    let fechar = jrCamadas.filter(c => c.n > nAtual);
    if (fechar.length) {
        jrMarcarPopTratado();
        jrFechandoPeloVoltar = true;
        try { fechar.reverse().forEach(c => { jrCamadas.splice(jrCamadas.indexOf(c), 1); try { c.fechar(); } catch (e) { } }); }
        finally { setTimeout(() => { jrFechandoPeloVoltar = false; }, 0); }
        if (st.jrN && (st.jrMorto || jrMortos.has(st.jrN))) history.back();
        return;
    }
    /* caiu num passo de janela já fechada: pula */
    if (st.jrN && (st.jrMorto || jrMortos.has(st.jrN))) { jrMarcarPopTratado(); history.back(); return; }
    /* passo de janela que ainda está aberta (andou para frente): nada a redesenhar */
    if (st.jrN && jrCamadas.some(c => c.n === st.jrN)) jrMarcarPopTratado();
});

(function jrIniciarCamadas() {
    let iniciar = () => {
        let agendado = false;
        new MutationObserver(() => {
            if (agendado) return;
            agendado = true;
            Promise.resolve().then(() => { agendado = false; jrSincronizarCamadas(); });
        }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
    };
    if (document.body) iniciar(); else document.addEventListener("DOMContentLoaded", iniciar);
})();
