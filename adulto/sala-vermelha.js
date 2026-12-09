// =====================================================
// SALA VERMELHA DO ADULTO (pedido do Dr. Jonas, 12/2026: "igual eu fiz na pediatria", com o ACLS atualizado).
// Cópia da Sala vermelha da pediatria (js/sala-vermelha.js): mesma página, mesmas peças e classes (sv-*, fx-*), só os dados são do adulto.
// NENHUMA DOSE É ESCRITA AQUI: cada item chama o calc() do card da Prescrição do adulto (farmaciaAdulto), "id@opção" escolhe o botão do card.
// Corrigiu o card, muda aqui. Única informação própria: energia do choque e a sequência da PCR, da diretriz AHA 2025
// (Parte 9, Suporte Avançado de Vida do Adulto; algoritmos de PCR, bradicardia, taquicardia, cardioversão e cuidados pós-PCR), escrita com palavras nossas.
// Abre pela tela inicial → Adulto → "Sala vermelha" (ADULTO_AREAS.sala_vermelha, adulto/adulto.js). Só no teste até liberar (adultoAtivo).
// Ids e atributos próprios (svaPeso, data-sva-*) para não se misturar com a Sala vermelha da pediatria, que usa a mesma página.
// =====================================================

const SVA_BLOCOS = [
    { titulo: "Sequência rápida de intubação", cor: "#0a84ff", passos: [
        { titulo: "Preparar o paciente", texto: [
            "Monitorizar (FC, SpO₂, PA, capnografia), 2 acessos venosos calibrosos.",
            "Cabeceira elevada ou coxim sob o occipício, alinhando o meato acústico externo com o esterno."
        ] },
        { titulo: "Pré-oxigenar", texto: [
            "O₂ a 100% por 3 minutos (máscara não reinalante ou VNI); bolsa-válvula-máscara se a respiração for insuficiente."
        ] },
        { titulo: "Testar o material", texto: [
            "Aspirador ligado, laringoscópio com a lâmina testada, tubo e um número abaixo, fio-guia, cuff testado, bolsa-válvula-máscara, capnógrafo, dispositivo supraglótico de resgate."
        ] },
        { titulo: "Analgesia (pré-tratamento)", ids: ["ad_fentanil_ev@iot"] },
        { titulo: "Sedação (indução)", ids: ["ad_etomidato", "ad_cetamina@racemica", "ad_propofol"] },
        { titulo: "Bloqueio neuromuscular", ids: ["ad_succinilcolina@1.5", "ad_rocuronio"], texto: ["Logo depois do indutor."] },
        { titulo: "Confirmar o tubo", texto: [
            "Capnografia com curva (padrão), ausculta e expansão do tórax. Fixar o tubo e iniciar a sedação contínua."
        ] }
    ] },
    { titulo: "Parada cardiorrespiratória", cor: "#ff3b30", pcr: true, ids: ["ad_adrenalina_pcr", "ad_amiodarona_ev@pcr", "ad_lidocaina_pcr"] },
    { titulo: "Cuidados após o retorno da circulação", cor: "#ff6b3d", posPcr: true },
    { titulo: "Arritmias com pulso: estável ou instável", cor: "#ff9f0a", fluxo: true },
    { titulo: "Choque", cor: "#ff9f0a", ids: ["ad_noradrenalina", "ad_vasopressina", "ad_dobutamina", "ad_adrenalina_bic@choque"] },
    { titulo: "Anafilaxia", cor: "#af52de", ids: ["ad_adrenalina_im", "ad_sf_anafilaxia", "ad_hidrocortisona_ev", "ad_difenidramina_inj@ev"] },
    { titulo: "Crise convulsiva", cor: "#5856d6", ids: ["ad_diazepam_ev", "ad_midazolam_5@im", "ad_fenitoina_ev@ataque", "ad_fenobarbital_ev@mal"] },
    { titulo: "Hipoglicemia e hipercalemia", cor: "#34c759", ids: ["ad_glicose_50", "ad_glucagon", "ad_gluconato_calcio@hiperk", "ad_insulina_regular@hiperk"] }
];

const SVA_FONTE_AHA = "Diretriz AHA 2025 de RCP e Cuidados Cardiovasculares de Emergência (Partes 7, 9 e 11 e algoritmos), material enviado pelo Dr. Jonas em 12/2026.";

/* card "id@opção" → { m, op } (sem opção: a 1ª do card, como na Prescrição) */
function svaCard(chave) {
    let [id, op] = String(chave).split("@");
    let m = typeof farmaciaAdulto !== "undefined" ? farmaciaAdulto[id] : null;
    if (!m) return null;
    if (!op && m.opcoes && m.opcoes.length) op = m.opcoes[0].id;
    return { id, m, op };
}
function svaCalc(chave, pac) {
    let c = svaCard(chave); if (!c) return null;
    try { return Object.assign({ v: "", r: "" }, c.m.calc(Object.assign({}, pac), c.op)); } catch (e) { return { v: "—", r: "" }; }
}
/* receita em MAIÚSCULAS → frase normal, mantendo siglas e unidades ("Como fazer") */
const SVA_SIGLAS = { ml: "mL", ev: "EV", io: "IO", im: "IM", sf: "SF", sg: "SG", ui: "UI", meq: "mEq", pa: "PA", ecg: "ECG", fv: "FV", tv: "TV", iot: "IOT", sc: "SC" };
function svaFrase(t) {
    let x = String(t).toLowerCase().replace(/\b[a-zà-ú]+\b/g, w => SVA_SIGLAS[w] || w);
    return x.replace(/(^|[.:] )([a-zà-ú])/g, (m, a, b) => a + b.toUpperCase());
}
const svaLimpar = t => String(t || "").replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "");

/* PCR do adulto (AHA 2025): energia e o que fazer em cada volta de 2 minutos */
function svaPcr() {
    let tab = (cab, ls) => `<table class="sv-choques"><thead><tr>${cab.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${ls.map(l => `<tr>${l.map((c, k) => k === 2 ? `<td><b>${c}</b></td>` : `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    return `<div class="sv-energia">
        <div class="sv-energia-item"><span>RCP de alta qualidade</span>
            <em>Comprimir pelo menos 5 cm, 100 a 120 por minuto, deixando o tórax voltar todo; trocar quem comprime a cada 2 minutos. Sem via aérea avançada: 30 compressões para 2 ventilações. Com via aérea avançada: 1 ventilação a cada 6 segundos, sem parar as compressões. Capnografia: ETCO₂ baixo ou caindo = melhorar a RCP.</em></div>
        <div class="sv-energia-item"><span>FV / TV sem pulso: choque a choque</span>
            ${tab(["Etapa", "Choque", "Energia", "Depois do choque"], [
                ["1º choque", "Bifásico", "120 a 200 J", "RCP 2 min · acesso IV/IO"],
                ["2º choque", "Igual ou maior", "120 a 200 J ou mais", "RCP 2 min · adrenalina 1 mg (repetir a cada 3–5 min) · via aérea avançada e capnografia"],
                ["3º choque", "Igual ou maior", "120 a 200 J ou mais", "RCP 2 min · amiodarona ou lidocaína · tratar causas"],
                ["Seguintes", "Igual ou maior", "120 a 200 J ou mais", "RCP 2 min · adrenalina a cada 3–5 min · 2ª dose de amiodarona ou lidocaína"]
            ])}
            <em>Energia do bifásico: a do fabricante do aparelho; se não souber, a máxima. Monofásico: 360 J em todos os choques.</em></div>
        <div class="sv-energia-item"><span>Assistolia / AESP (sem choque)</span>
            <em>Adrenalina 1 mg o quanto antes e a cada 3–5 min · RCP 2 min e checar o ritmo · via aérea avançada e capnografia · tratar causas. Virou FV/TV: ir para o choque.</em></div>
        <div class="sv-energia-item"><span>Causas reversíveis (5 Hs e 5 Ts)</span>
            <em>Hipovolemia, hipóxia, H⁺ (acidose), hipo/hipercalemia, hipotermia · pneumotórax hipertensivo, tamponamento, tóxicos, trombose pulmonar, trombose coronária.</em></div>
        <div class="sv-fonte">Energia e sequência: ${SVA_FONTE_AHA}</div>
    </div>`;
}

function svaPosPcr() {
    return `<div class="sv-energia">
        <div class="sv-energia-item"><span>Assim que a circulação voltar</span>
            <em>Via aérea avançada e capnografia · O₂ a 100% até a saturação ser confiável, depois SpO₂ 90 a 98% · PaCO₂ 35 a 45 mmHg · PAM ≥ 65 mmHg (volume, noradrenalina; ver o bloco Choque).</em></div>
        <div class="sv-energia-item"><span>Procurar a causa</span>
            <em>ECG de 12 derivações · exames e imagem (tomografia, ultrassom) · cateterismo de urgência se supra de ST, choque cardiogênico, FV que volta ou isquemia grave.</em></div>
        <div class="sv-energia-item"><span>Proteger o cérebro</span>
            <em>Não obedece comandos: controle de temperatura entre 32 e 37,5 °C (evitar febre) · EEG · glicemia entre 70 e 180 mg/dL · prognóstico só depois de 72 horas · considerar antibiótico.</em></div>
        <div class="sv-fonte">Cuidados pós-PCR: ${SVA_FONTE_AHA}</div>
    </div>`;
}

/* Fluxogramas de taquicardia e de bradicardia com pulso do adulto (AHA 2025). As doses vêm dos cards (calc). */
function svaFluxoArritmias(pac) {
    let e = escaparHtml;
    let d = chave => { let r = svaCalc(chave, pac); return r ? `<span class="fx-d">${e(svaLimpar(r.v))}</span>` : ""; };
    return `<div class="fx">
<h3>Taquicardia com pulso (FC em geral ≥ 150)</h3>
<div class="fx-caixa">Via aérea e O₂ se saturação baixa · monitor, PA e oxímetro · acesso venoso · ECG de 12 derivações se não atrasar · tratar causas</div>
<div class="fx-pergunta">Instável? (hipotensão, alteração aguda da consciência, sinais de choque, dor torácica isquêmica, insuficiência cardíaca aguda)</div>
<div class="fx-2">
 <div class="fx-ramo fx-inst"><b class="t">SIM · Instável</b><ol>
  <li><b>Cardioversão sincronizada</b>, sedar sempre que der (ex.: ${d("ad_fentanil_ev@analg")})</li>
  <li>FA e flutter: <span class="fx-d fx-j">200 J</span> · QRS estreito regular e TV monomórfica: <span class="fx-d fx-j">100 J</span></li>
  <li>TV polimórfica: <b>desfibrilar</b> (choque não sincronizado, energia alta)</li>
  <li>QRS estreito regular: pode tentar adenosina ${d("ad_adenosina")} enquanto prepara</li>
  <li>Não reverteu: aumentar a energia, tratar a causa, antiarrítmico, chamar especialista</li></ol></div>
 <div class="fx-ramo fx-est"><b class="t">NÃO · Estável</b><ol>
  <li><b>QRS estreito (&lt; 0,12 s):</b> manobra vagal; se regular, adenosina ${d("ad_adenosina")} em bolus rápido + flush</li>
  <li>Depois: betabloqueador ${d("ad_metoprolol_ev")} ou bloqueador de canal de cálcio (diltiazem ${d("ad_diltiazem_ev@1")} ou verapamil ${d("ad_verapamil_ev")})</li>
  <li><b>QRS largo (≥ 0,12 s):</b> adenosina só se regular e monomórfica; não usar verapamil nem diltiazem</li>
  <li>Antiarrítmico: amiodarona ${d("ad_amiodarona_ev@vent")} em 10 min (repetir se voltar), depois 1 mg/min por 6 h; chamar especialista</li></ol></div>
</div>
<h3>Bradicardia com pulso (FC em geral &lt; 50)</h3>
<div class="fx-caixa">Via aérea e O₂ · monitor, PA e oxímetro · acesso venoso · ECG de 12 derivações · procurar a causa (isquemia, remédios como betabloqueador, bloqueador de canal de cálcio e digoxina, hipóxia, hipercalemia)</div>
<div class="fx-pergunta">Instável? (hipotensão, alteração aguda da consciência, sinais de choque, dor torácica isquêmica, insuficiência cardíaca aguda)</div>
<div class="fx-2">
 <div class="fx-ramo fx-inst"><b class="t">SIM · Instável</b><ol>
  <li><b>Atropina</b> ${d("ad_atropina")} a cada 3–5 min</li>
  <li>Não melhorou: <b>marca-passo transcutâneo</b> (analgesia e sedação) e/ou</li>
  <li><b>Dopamina</b> ${d("ad_dopamina@bradi")} ou <b>adrenalina</b> em bomba ${d("ad_adrenalina_bic@bradi")}</li>
  <li>Considerar marca-passo transvenoso e chamar especialista</li>
  <li>Bloqueio AV avançado sem acesso venoso: marca-passo transcutâneo logo</li>
  <li>Perdeu o pulso: seguir a parada cardiorrespiratória (bloco acima)</li></ol></div>
 <div class="fx-ramo fx-est"><b class="t">NÃO · Estável</b><ol>
  <li>Manter ABC e O₂ se precisar, observar</li>
  <li>ECG de 12 derivações</li>
  <li>Tratar a causa</li></ol></div>
</div>
<div class="sv-fonte">Fluxogramas de taquicardia, cardioversão e bradicardia com pulso: ${SVA_FONTE_AHA} Doses dos cards da Prescrição do adulto.</div>
</div>`;
}

let svaEscutando = false;
function abrirSalaVermelhaAdulto() {
    if (typeof mostrarInicio === "function") mostrarInicio();
    let tela = document.getElementById("tela-inicio"); if (!tela) return;
    if (!svaEscutando) { svaEscutando = true; tela.addEventListener("click", svaClique); tela.addEventListener("input", svaDigitou); }
    svaDesenhar();
}

function svaDesenhar() {
    let main = document.querySelector("#tela-inicio main"), e = escaparHtml;
    if (!main) return;
    if (typeof procModoPagina === "function") procModoPagina();
    let pac = typeof adultoPaciente !== "undefined" ? adultoPaciente : {};
    let peso = pac.peso !== undefined ? pac.peso : "", idade = pac.idade !== undefined ? pac.idade : "";
    main.innerHTML = `<div class="proc-corpo sv-corpo">
        <div class="cond-inicio-linha"><button type="button" class="cond-btn-inicio" data-sva-acao="fechar" title="Voltar à tela inicial">${typeof inIcone === "function" ? inIcone("casa") : ""}Início</button></div>
        <h1>Sala vermelha · Adulto</h1>
        <p class="proc-dica">Tudo da emergência do adulto numa tela. Toque num item para ver a receita e copiar.</p>
        <div class="calc-paciente sv-paciente">
            <label>Peso (kg)<input type="number" inputmode="decimal" min="0" step="0.1" id="svaPeso" value="${e(String(peso))}" placeholder="—"></label>
            <label>Idade (anos)<input type="number" inputmode="decimal" min="0" step="any" id="svaIdade" value="${e(String(idade))}" placeholder="—"></label>
        </div>
        <div id="svaConteudo"></div>
        <p class="proc-aviso">As doses vêm dos cards da Prescrição do adulto. Confira sempre antes de administrar.</p></div>`;
    svaAtualizar();
    window.scrollTo(0, 0);
}

function svaNum(id) { let c = document.getElementById(id); let n = c ? parseFloat(String(c.value).replace(",", ".")) : NaN; return n > 0 ? n : undefined; }

function svaAtualizar() {
    let caixa = document.getElementById("svaConteudo"); if (!caixa) return;
    let pac = {}, p = svaNum("svaPeso"), i = svaNum("svaIdade");
    if (p !== undefined) pac.peso = p;
    if (i !== undefined) pac.idade = i;
    let e = escaparHtml, html = "";
    if (p === undefined) html += `<div class="sv-aviso">Sem o <strong>peso</strong>, as doses por peso (indução, bloqueio, lidocaína, drogas em bomba) ficam travadas. As doses fixas já aparecem.</div>`;
    let itens = chaves => chaves.map(ch => {
        let c = svaCard(ch); if (!c) return "";
        let r = svaCalc(ch, pac), txt = svaLimpar(r.r), trava = typeof textoNaoPrescreve === "function" && textoNaoPrescreve(txt);
        let rot = c.op && c.m.opcoes ? (c.m.opcoes.find(o => o.id === c.op) || {}).rotulo : "";
        /* "Como fazer" sempre visível: a 1ª linha da receita do próprio card, sem o número */
        let prep = trava ? "" : (txt.split("\n").map(l => l.trim()).find(l => /^1\)/.test(l)) || "").replace(/^1\)\s*/, "");
        let chaveDom = ch.replace(/[^\w-]/g, "_");
        return `<details class="sv-item">
            <summary><span class="sv-nome">${e(svaLimpar(c.m.nome))}<small>${e(svaLimpar(c.m.apres || ""))}${rot ? " · " + e(rot) : ""}</small></span><span class="sv-dose">${trava ? "Digite o peso" : e(svaLimpar(r.v))}</span>${prep ? `<span class="sv-prep">${e(svaFrase(prep))}</span>` : ""}</summary>
            <div class="sv-receita" id="sva-r-${chaveDom}">${e(txt)}</div>
            ${trava ? "" : `<button type="button" class="sv-copiar" data-sva-copiar="${chaveDom}">Copiar</button>`}
        </details>`;
    }).join("");
    SVA_BLOCOS.forEach(b => {
        let corpo = b.passos
            ? b.passos.map((ps, n) => `<div class="sv-passo"><div class="sv-passo-tit"><span class="sv-passo-n">${n + 1}</span>${e(ps.titulo)}</div>
                ${ps.texto ? `<ul class="sv-passo-txt">${ps.texto.map(x => `<li>${e(x)}</li>`).join("")}</ul>` : ""}${ps.ids ? itens(ps.ids) : ""}</div>`).join("")
            : b.fluxo ? svaFluxoArritmias(pac) : b.posPcr ? svaPosPcr() : itens(b.ids);
        html += `<section class="sv-bloco" style="--sv-cor:${b.cor}"><h2>${e(b.titulo)}</h2>${b.pcr ? svaPcr() : ""}${corpo}</section>`;
    });
    caixa.innerHTML = html;
}

function svaDigitou(ev) {
    let t = ev.target;
    if (t.id !== "svaPeso" && t.id !== "svaIdade") return;
    /* mesmo paciente da Prescrição do adulto */
    if (typeof adultoPaciente !== "undefined") {
        let p = svaNum("svaPeso"), i = svaNum("svaIdade");
        if (p !== undefined) adultoPaciente.peso = p; else delete adultoPaciente.peso;
        if (i !== undefined) adultoPaciente.idade = i; else delete adultoPaciente.idade;
    }
    svaAtualizar();
}

function svaClique(ev) {
    let b = ev.target.closest("[data-sva-acao],[data-sva-copiar]"); if (!b) return;
    if (b.dataset.svaAcao === "fechar") { if (typeof voltarDaPagina === "function") voltarDaPagina(); return; }
    if (b.dataset.svaCopiar) {
        let t = (document.getElementById("sva-r-" + b.dataset.svaCopiar) || {}).textContent || "";
        if (typeof textoNaoPrescreve === "function" && textoNaoPrescreve(t)) { alert(AVISO_NAO_PRESCREVE); return; }
        let ok = () => { b.textContent = "✓ Copiado"; setTimeout(() => { b.textContent = "Copiar"; }, 1500); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok).catch(() => { if (typeof procCopiarAntigo === "function") procCopiarAntigo(t, ok); });
        else if (typeof procCopiarAntigo === "function") procCopiarAntigo(t, ok);
    }
}

/* Área do adulto: o item "Sala vermelha" da tela inicial (INICIO_ADULTO, js/inicio.js) abre esta página */
if (typeof ADULTO_AREAS !== "undefined") ADULTO_AREAS.sala_vermelha = () => abrirSalaVermelhaAdulto();
