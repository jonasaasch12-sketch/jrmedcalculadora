// =====================================================
// 🚨 FICHA DA SALA VERMELHA (pedido do Dr. Jonas, 11/2026): uma tela só, pelo peso e pela idade, com o que se usa
// nos primeiros minutos da emergência (sequência rápida de intubação em passos, PCR, arritmias, choque, anafilaxia, crise convulsiva).
// NENHUMA DOSE É ESCRITA AQUI: cada item chama o calc() do card da Prescrição (farmaciaJR). Corrigiu o card, muda aqui.
// Única conta própria: energia do desfibrilador/cardioversão (PALS/AHA 2020), em SV_ENERGIA.
// Tela inicial → Pediatria → "Sala vermelha" (logo abaixo de Emergência). Página própria como a de Procedimentos.
// Peso/idade da página escrevem em #pesoInput/#idadeInput (os mesmos da Prescrição).
// Liberada para todos em 11/2026 (SALA_VERMELHA_LIBERADA = true). Carregado depois de js/calculadoras.js.
// =====================================================
const SALA_VERMELHA_LIBERADA = true;

function salaVermelhaAtiva() {
    return SALA_VERMELHA_LIBERADA || (typeof MODO_TESTE !== "undefined" && MODO_TESTE);
}

const SV_BLOCOS = [
    /* Sequência rápida de intubação em passos, na ordem em que se faz (pedido do Dr. Jonas, 11/2026) */
    { id: "sri", t: "Intubação", titulo: "Sequência rápida de intubação", cor: "#0a84ff", passos: [
        { titulo: "Posicionar o paciente", texto: [
            "Decúbito dorsal, cabeceira plana, alinhar o meato acústico externo com o esterno (posição olfativa).",
            "Menores de 2 anos: coxim sob os ombros (occipício grande). Maiores de 2 anos: coxim sob o occipício.",
            "Monitorizar (FC, SpO₂, PA) e garantir acesso venoso ou intraósseo."
        ] },
        { titulo: "Pré-oxigenar", texto: [
            "O₂ a 100% por 3 minutos: máscara não reinalante, VNI ou bolsa-válvula-máscara (ambu) se a respiração for insuficiente."
        ] },
        { titulo: "Escolher e testar o material", ids: ["rsi_tubo"], texto: [
            "Aspirador ligado, laringoscópio com a lâmina testada, tubo do tamanho calculado e 0,5 acima e abaixo, fio-guia, ambu, capnógrafo."
        ] },
        { titulo: "Pré-medicação (se indicada)", ids: ["atropina", "rsi_lido"] },
        { titulo: "Analgesia", ids: ["rsi_fent"] },
        { titulo: "Sedação (indução)", ids: ["rsi_ceta", "rsi_midaz", "rsi_propofol"] },
        { titulo: "Bloqueio neuromuscular", ids: ["rsi_succi", "rsi_roc", "rsi_pancuronio"], texto: [
            "Sempre depois do sedativo.",
            "Não usar em quem depende do próprio tônus para manter a via aérea pérvia, nem com sinais de intubação e ventilação difíceis."
        ] }
    ] },
    { id: "pcr", t: "PCR", titulo: "Parada cardiorrespiratória e arritmias", cor: "#ff3b30", energia: true, ids: ["epinefrina_pals", "amiodarona_pals", "lidocaina_pals", "adenosina_pals", "atropina", "magnesio_pals", "bicarbonato_pals", "gluconato_calcio_pals"] },
    /* Fluxogramas do PALS (taquicardia e bradicardia com pulso), pedido do Dr. Jonas, 11/2026 */
    { id: "arritmias", t: "Arritmias com pulso", titulo: "Arritmias com pulso: estável ou instável", cor: "#ff6b3d", fluxo: true },
    { id: "choque", t: "Choque", titulo: "Choque", cor: "#ff9f0a", ids: ["sepse_expansao", "adrenalina_sepse", "nora_sepse"] },
    { id: "anafilaxia", t: "Anafilaxia", titulo: "Anafilaxia", cor: "#af52de", ids: ["adrenalina_im", "anaf_expansao"] },
    { id: "convulsao", t: "Crise convulsiva", titulo: "Crise convulsiva", cor: "#5856d6", ids: ["neuro_midaz_nasal", "neuro_midaz", "neuro_diaz", "neuro_levetiracetam", "neuro_fenitoina", "fenobarbital"] },
    { id: "hipoglicemia", t: "Hipoglicemia e antídotos", titulo: "Hipoglicemia e antídotos", cor: "#34c759", ids: ["glicose_pals", "naloxona_pals", "flumazenil_pals", "nac_ev", "carvao"] }
];

/* "Como fazer", sempre visível (pedido do Dr. Jonas, 11/2026: na emergência, ver a diluição sem clicar).
   Só o modo de preparo do próprio card (texto da receita dele); os números que mudam com o peso são tirados do texto do card (t).
   Tocar no item continua abrindo a receita completa. Card sem linha aqui: mostra só a dose. */
const SV_PREPARO = {
    rsi_lido: () => "Lidocaína 2% pura (20 mg/mL), sem vasoconstritor. IV/IO.",
    rsi_fent: () => "Diluir 1 mL + 9 mL de AD (5 mcg/mL). IV/IO lento.",
    rsi_ceta: () => "Puro (50 mg/mL). IV/IO.",
    rsi_midaz: () => "Puro (5 mg/mL). IV/IO.",
    rsi_roc: () => "Puro (10 mg/mL). IV/IO.",
    rsi_succi: () => "1 FA de 100 mg + 10 mL de AD (10 mg/mL). IV/IO.",
    epinefrina_pals: t => `IV/IO: 1 mL (1 mg) + 9 mL de AD (0,1 mg/mL), a cada 3 a 5 min. Tubo: ${svPega(t, /ASPIRAR ([\d.,]+ ML) PUROS/) || "pura"}, sem diluir.`,
    amiodarona_pals: () => "Pura (50 mg/mL), diluir em SG 5%. Correr em 20 a 60 min.",
    lidocaina_pals: () => "Lidocaína 2% pura (sem vasoconstritor). IV/IO em 2 a 3 min.",
    adenosina_pals: t => `Pura (3 mg/mL). Bolus rápido + flush de SF. 2ª dose: ${svPega(t, /2ª DOSE[\s\S]*?ASPIRAR ([\d.,]+ ML)/) || "ver receita"}.`,
    atropina: () => "Pura (0,25 mg/mL). Bolus IV/IO; pode repetir 1 vez.",
    magnesio_pals: () => "Magnésio 10% puro. IV/IO em 10 a 20 min.",
    bicarbonato_pals: () => "Bicarbonato 8,4% (1 mEq/mL). Bolus lento.",
    sepse_expansao: () => "Ringer lactato ou SF 0,9% em 5 a 20 min. Reavaliar após cada bolus.",
    adrenalina_sepse: () => "1 mL (1 mg) + 99 mL de SG 5% (10 mcg/mL). BIC.",
    nora_sepse: () => "2 mL + 248 mL de SG 5% (8 mcg/mL). BIC.",
    adrenalina_im: () => "Pura (1 mg/mL), sem diluir. IM na coxa; repetir a cada 5 a 15 min.",
    anaf_expansao: () => "SF 0,9% ou Ringer lactato em 5 min.",
    neuro_midaz_nasal: t => `Puro (5 mg/mL): ${svPega(t, /APLICAR ([\d.,]+ ML) EM CADA NARINA/) || "metade"} em cada narina.`,
    neuro_midaz: () => "Puro (5 mg/mL). IM.",
    neuro_diaz: () => "Puro (5 mg/mL). EV ou retal.",
    neuro_levetiracetam: t => `+ ${svPega(t, /\+ ([\d.,]+ ML) DE SF/) || "SF 0,9%"} de SF 0,9%. BIC em 15 min.`,
    neuro_fenitoina: t => `Puro EV lento (máx. 50 mg/min), ou + ${svPega(t, /\+ ([\d.,]+ ML) DE SF/) || "SF"} de SF 0,9% em BIC.`,
    fenobarbital: () => "Diluir em SF 0,9%. EV até 60 mg/min.",
    glicose_pals: t => ["RECÉM-NASCIDOS", "LACTENTES", "ADOLESCENTES"].map((k, n) => {
        let m = String(t).toUpperCase().match(new RegExp(k + "[^\\n]*\\(GLICOSE (\\d+%)\\):\\s*ADMINISTRAR ([\\d.,]+ A [\\d.,]+ ML)"));
        return m ? `${["RN", "Criança", "Adolescente"][n]}: glicose ${m[1]} ${m[2].toLowerCase()}` : "";
    }).filter(Boolean).join(" · "),
    naloxona_pals: () => "Pura (0,4 mg/mL). IV a cada 2 a 3 min.",
    nac_ev: t => `Diluir em SG 5%. 1ª etapa em 40 a 60 min; depois ${svPega(t, /2ª ETAPA: ([\d.,]+ MG)/) || "50 mg/kg"} em 4 h e ${svPega(t, /3ª ETAPA: ([\d.,]+ MG)/) || "100 mg/kg"} em 16 h.`,
    carvao: () => "VO ou por SNG, até 1 a 2 h da ingestão. Rebaixado: só com via aérea protegida.",
    rsi_propofol: () => "Puro (10 mg/mL). IV/IO.",
    rsi_pancuronio: () => "Puro (2 mg/mL). IV/IO.",
    gluconato_calcio_pals: () => "Gluconato de cálcio 10% puro. IV/IO lento.",
    flumazenil_pals: t => `Puro (0,1 mg/mL). IV em 15 s. Sem resposta em 45 s: repetir a cada 60 s (até 4 vezes), no total máximo de ${svPega(t, /TOTAL MÁXIMA DE ([\d.,]+ ML)/) || "0,05 mg/kg ou 1 mg"}.`
};
/* Indicação e contraindicação na SRI, sempre visíveis (tabela de medicações da sequência rápida enviada pelo Dr. Jonas, 11/2026) */
const SV_INDICACAO = {
    atropina: { ind: "Paciente tendendo à bradicardia (diminui a secreção das vias aéreas e a bradicardia).", contra: "Não há." },
    rsi_lido: { ind: "TCE e aumento da pressão intracraniana (diminui os reflexos de tosse e vômito). Usar sem vasoconstritor.", contra: "Instabilidade hemodinâmica." },
    rsi_fent: { ind: "Preferido no choque cardiogênico (estabilidade hemodinâmica), hipertensos, aumento da PIC e choque séptico. Infundir lento (30 a 60 s): risco de rigidez torácica (tratar com naloxona + relaxante muscular).", contra: "Não há." },
    rsi_ceta: { ind: "Preferência no choque séptico, na instabilidade hemodinâmica e na crise asmática (broncodilata; aumenta FC e PAM).", contra: "Cautela em menores de 3 meses, insuficiência cardíaca, HIC, isquemia coronariana grave, aneurisma cerebral e doença psiquiátrica." },
    rsi_midaz: { ind: "Estado de mal epiléptico. Antagonista: flumazenil.", contra: "Instabilidade hemodinâmica; evitar na insuficiência hepática." },
    rsi_propofol: { ind: "Aumento da pressão intracraniana e estado de mal epiléptico.", contra: "Instabilidade hemodinâmica, alergia a ovo, acidose metabólica importante." },
    rsi_succi: { ind: "Suspeita de estômago cheio, consciência plena ou parcial, agitação, convulsão, HIC, trauma, intoxicação.", contra: "Doença neuromuscular desnervante, hipercalemia, queimadura, trauma, doença muscular esquelética crônica." },
    rsi_roc: { ind: "Suspeita de estômago cheio, consciência plena ou parcial, agitação, convulsão, HIC, trauma, intoxicação. Antagonista: sugamadex 2 a 4 mg/kg.", contra: "Paciente que depende do próprio tônus para manter a via aérea; sinais de intubação e ventilação difíceis." }
};

function svPega(t, re) { let m = String(t).toUpperCase().match(re); return m ? m[1].toLowerCase().replace(/ ml$/, " mL") : ""; }

/* PALS (AHA 2020), choque a choque (pedido do Dr. Jonas, 11/2026: ver rápido na emergência).
   Desfibrilação: 1º 2 J/kg, 2º 4 J/kg, seguintes ≥ 4 J/kg, máximo 10 J/kg ou a dose de adulto (o que for menor; adulto bifásico em geral 200 J).
   O PALS não fixa degraus entre 4 e 10 J/kg: do 3º em diante mostra 4 J/kg e até onde pode subir.
   Drogas entre os choques (algoritmo de PCR do PALS): adrenalina após o 2º choque, a cada 3–5 min; amiodarona ou lidocaína após o 3º.
   Cardioversão sincronizada: 0,5–1 J/kg; se não reverter, 2 J/kg. */
const SV_DESFIB_ADULTO = 200;
function svEnergia(p) {
    let max = Math.min(10 * p, SV_DESFIB_ADULTO);
    let J = x => Math.round(Math.min(x, max)) + " J";
    let maxTxt = 10 * p <= SV_DESFIB_ADULTO ? "10 J/kg" : "dose de adulto";
    let linhas = [
        ["1º choque", "2 J/kg", J(2 * p), "RCP 2 min · acesso IV/IO"],
        ["2º choque", "4 J/kg", J(4 * p), "RCP 2 min · adrenalina (repetir a cada 3–5 min)"],
        ["3º choque", "≥ 4 J/kg", `${J(4 * p)} (até ${J(max)})`, "RCP 2 min · amiodarona ou lidocaína"],
        ["4º choque", "≥ 4 J/kg", `${J(4 * p)} (até ${J(max)})`, "RCP 2 min · adrenalina a cada 3–5 min"],
        ["5º e seguintes", "≥ 4 J/kg", `${J(4 * p)} (até ${J(max)})`, "RCP 2 min · amiodarona até 3 doses; tratar causas (Hs e Ts)"]
    ];
    let tab = (cab, ls) => `<table class="sv-choques"><thead><tr>${cab.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${ls.map(l => `<tr>${l.map((c, k) => k === 2 ? `<td><b>${c}</b></td>` : `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    return `<div class="sv-energia">
        <div class="sv-energia-item"><span>Desfibrilação (FV / TV sem pulso): choque a choque</span>
            ${tab(["Choque", "Carga", "Energia", "Depois do choque"], linhas)}
            <em>Carga máxima: ${maxTxt} = ${J(max)}. Entre os choques: RCP de alta qualidade por 2 minutos.</em></div>
        <div class="sv-energia-item"><span>Cardioversão sincronizada (TSV / TV com pulso, instável)</span>
            ${tab(["Choque", "Carga", "Energia", ""], [
                ["1º choque", "0,5 a 1 J/kg", `${J(0.5 * p)} a ${J(1 * p)}`, "sincronizar antes de cada choque"],
                ["2º e seguintes", "2 J/kg", J(2 * p), "se não reverteu; sedar se não atrasar"]
            ])}</div>
        <div class="sv-fonte">Energia e sequência: PALS (AHA 2020).</div>
    </div>`;
}

/* Fluxogramas de taquicardia e de bradicardia com pulso do PALS (AHA 2020). As doses vêm dos cards (calc); a energia, de svEnergia. */
function svFluxoArritmias(p, i) {
    let e = escaparHtml;
    let d = id => { try { return typeof farmaciaJR !== "undefined" && farmaciaJR[id] ? `<span class="fx-d">${e(String(farmaciaJR[id].calc(p, i).v).replace(/<[^>]+>/g, ""))}</span>` : ""; } catch (err) { return ""; } };
    let max = Math.min(10 * p, SV_DESFIB_ADULTO), J = x => `${Math.round(Math.min(x, max))} J`;
    return `<div class="fx">
<h3>Taquicardia com pulso</h3>
<div class="fx-caixa">Avaliar e apoiar ABC · O₂ · monitor e oxímetro · ECG de 12 derivações se não atrasar · acesso IV/IO · tratar causas</div>
<div class="fx-pergunta">QRS estreito (≤ 0,09 s) ou largo (> 0,09 s)?</div>
<div class="fx-2">
 <div class="fx-caixa"><b>QRS estreito</b><br>Sinusal provável: P normais, FC variável, lactente &lt; 220, criança &lt; 180 → tratar a causa.<br><b>TSV provável:</b> P ausentes ou anormais, FC fixa, lactente ≥ 220, criança ≥ 180.</div>
 <div class="fx-caixa"><b>QRS largo</b><br>TV provável.</div>
</div>
<div class="fx-pergunta">Comprometimento cardiopulmonar? (hipotensão, alteração aguda da consciência, sinais de choque)</div>
<div class="fx-2">
 <div class="fx-ramo fx-inst"><b class="t">SIM · Instável</b><ol>
  <li><b>TSV:</b> adenosina se o acesso já estiver pronto ${d("adenosina_pals")} (2ª dose 0,2 mg/kg)</li>
  <li>ou <b>cardioversão sincronizada</b> <span class="fx-d fx-j">${J(0.5 * p)} a ${J(p)}</span>; se não reverter <span class="fx-d fx-j">${J(2 * p)}</span></li>
  <li><b>TV:</b> cardioversão sincronizada (mesmas cargas); sedar se não atrasar</li>
  <li>Refratária: amiodarona ${d("amiodarona_pals")} em 20–60 min ou procainamida ${d("procainamida_pals")} em 30–60 min (nunca as duas juntas); chamar especialista</li></ol></div>
 <div class="fx-ramo fx-est"><b class="t">NÃO · Estável</b><ol>
  <li><b>TSV:</b> manobras vagais (gelo na face no lactente; Valsalva na criança maior)</li>
  <li>Sem resposta: adenosina ${d("adenosina_pals")} em bolus rápido + flush (2ª dose 0,2 mg/kg)</li>
  <li><b>TV:</b> adenosina só se regular e monomórfica; chamar especialista</li>
  <li>Considerar amiodarona ${d("amiodarona_pals")} ou procainamida ${d("procainamida_pals")}</li></ol></div>
</div>
<h3>Bradicardia com pulso</h3>
<div class="fx-caixa">Via aérea e ventilação com O₂ · monitor e oxímetro · acesso IV/IO · ECG · tratar causas (hipóxia, hipotermia, bloqueio, tóxicos)</div>
<div class="fx-pergunta">Comprometimento cardiopulmonar?</div>
<div class="fx-2">
 <div class="fx-ramo fx-inst"><b class="t">SIM · Instável</b><ol>
  <li>FC &lt; 60 apesar de oxigenação e ventilação: <b>iniciar RCP</b></li>
  <li><b>Adrenalina</b> ${d("epinefrina_pals")} a cada 3–5 min</li>
  <li><b>Atropina</b> ${d("atropina")} se tônus vagal aumentado ou bloqueio AV primário; pode repetir 1 vez</li>
  <li>Considerar marcapasso transtorácico ou transvenoso</li>
  <li>Sem pulso: seguir a parada cardiorrespiratória (bloco acima)</li></ol></div>
 <div class="fx-ramo fx-est"><b class="t">NÃO · Estável</b><ol>
  <li>Manter ABC e O₂, observar</li>
  <li>ECG de 12 derivações</li>
  <li>Tratar a causa e chamar especialista</li></ol></div>
</div>
<div class="sv-fonte">Fluxogramas de taquicardia e bradicardia com pulso: PALS (AHA 2020). Doses dos cards da Prescrição.</div>
</div>`;
}

/* Uma parte por botão (pedido do Dr. Jonas, 12/2026: "ficou melhor separado", como a Sala vermelha do adulto).
   A tela abre na grade de partes (SV_BLOCOS: id = parte, t = nome do botão); tocar abre só aquela parte. Peças do css/padrao.css (sva-grade, sva-icone, sva-voltar). */
const SV_ICONES = {
    sri: '<path d="M7 3v6a5 5 0 0 0 10 0V3"/><path d="M12 14v7M9 21h6"/>',
    pcr: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/><path d="M3 12h4l1.5-2.5 2 5 1.5-2.5h9"/>',
    arritmias: '<path d="M2.5 13h3l1.5-5 2 9 2-9 2 9 2-9 2 9 1.5-4h2"/>',
    choque: '<path d="M12 3 21 19H3z"/><path d="M12 9v5M12 17h.01"/>',
    anafilaxia: '<path d="M4 20 17 7M14 4l6 6M15.5 5.5l3 3M7 14l3 3M4 20l2-2"/>',
    convulsao: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    hipoglicemia: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>'
};
let svParte = null;
function svGradeHtml() {
    let e = escaparHtml;
    return `<div class="sva-grade">${SV_BLOCOS.map(b => `<button type="button" class="sva-icone" data-sv-parte="${b.id}" style="--sv-cor:${b.cor}">
        <span class="in-q grande" style="background:${b.cor}"><svg class="in-i" viewBox="0 0 24 24" aria-hidden="true">${SV_ICONES[b.id] || ""}</svg></span><b>${e(b.t)}</b></button>`).join("")}</div>`;
}

let svEscutando = false;
function abrirSalaVermelha() {
    svParte = null;
    if (typeof mostrarInicio === "function") mostrarInicio();
    let tela = document.getElementById("tela-inicio"); if (!tela) return;
    if (!svEscutando) {
        svEscutando = true; tela.addEventListener("click", svClique); tela.addEventListener("input", svDigitou);
        /* aba "Início" da barra do celular: volta até a tela inicial; na fase de captura, para nenhum outro "voltar" rodar junto */
        tela.addEventListener("click", ev => {
            if (!document.getElementById("svConteudo") || !ev.target.closest('.in-tab button[data-acao="fechar"]')) return;
            ev.stopPropagation(); svFechar();
        }, true);
    }
    svDesenhar();
}

function svDesenhar() {
    let main = document.querySelector("#tela-inicio main"), e = escaparHtml;
    if (!main) return;
    if (typeof procModoPagina === "function") procModoPagina();
    let peso = typeof calcLer === "function" ? calcLer("pesoInput") : (document.getElementById("pesoInput") || {}).value || "";
    /* idade em dias, meses ou anos, igual à Prescrição (pedido do Dr. Jonas, 11/2026) */
    let idade = (document.getElementById("idadeInput") || {}).value || "";
    let un = (document.getElementById("idadeUnidade") || {}).value || "anos";
    main.innerHTML = `<div class="proc-corpo sv-corpo">
        <div class="cond-inicio-linha"><button type="button" class="cond-btn-inicio" data-sv-acao="fechar" title="Voltar à tela inicial">${typeof inIcone === "function" ? inIcone("casa") : ""}Início</button></div>
        <h1>Sala vermelha</h1>
        <p class="proc-dica">Toque numa parte para abrir. Dentro dela, toque num remédio para ver o preparo e copiar.</p>
        <div class="calc-paciente sv-paciente">
            <label>Peso (kg)<input type="number" inputmode="decimal" min="0" step="0.1" id="svPeso" value="${e(peso)}" placeholder="—"></label>
            <label>Idade<input type="number" inputmode="decimal" min="0" step="any" id="svIdade" value="${e(idade)}" placeholder="—"></label>
            <label>Em<select id="svUnidade">${["dias", "meses", "anos"].map(u => `<option value="${u}"${u === un ? " selected" : ""}>${u}</option>`).join("")}</select></label>
        </div>
        <div id="svConteudo"></div>
        <p class="proc-aviso">As doses vêm dos cards da Prescrição. Confira sempre antes de administrar.</p></div>`;
    svAtualizar();
    window.scrollTo(0, 0);
}

function svAtualizar() {
    let caixa = document.getElementById("svConteudo"); if (!caixa) return;
    let b = SV_BLOCOS.find(x => x.id === svParte);
    if (!b) { caixa.innerHTML = svGradeHtml(); return; }
    let p = parseFloat(String(calcLerSv("svPeso")).replace(",", "."));
    let i = svIdadeAnos();
    let voltar = `<button type="button" class="sva-voltar" data-sv-parte="">‹ Todas as partes</button>`;
    if (!(p > 0)) { caixa.innerHTML = voltar + `<div class="sv-vazio">Digite o <strong>peso</strong> para ver as doses e os materiais.</div>`; return; }
    let e = escaparHtml, limpar = t => String(t).replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "");
    let html = voltar;
    if (!i && b.id === "sri") html += `<div class="sv-aviso">Sem a idade, o tamanho do tubo é estimado pelo peso. Digite a idade para mais precisão.</div>`;
    let svItens = ids => ids.filter(id => typeof farmaciaJR !== "undefined" && farmaciaJR[id]).map(id => {
            let m = farmaciaJR[id], r;
            try { r = m.calc(p, i); } catch (err) { r = { v: "—", r: "" }; }
            let prep = ""; try { prep = SV_PREPARO[id] ? SV_PREPARO[id](limpar(r.r || "")) : ""; } catch (err) { prep = ""; }
            return `<details class="sv-item">
                <summary><span class="sv-nome">${e(limpar(m.nome))}<small>${e(limpar(m.apres || ""))}</small></span><span class="sv-dose">${/ver receita/i.test(r.v) ? "" : e(limpar(r.v))}</span>${prep ? `<span class="sv-prep">${e(prep)}</span>` : ""}${svIndicacaoHtml(id)}</summary>
                <div class="sv-receita" id="sv-r-${id}">${e(limpar(r.r || ""))}</div>
                <button type="button" class="sv-copiar" data-sv-copiar="${id}">Copiar</button>
            </details>`;
        }).join("");
    {
        let corpo = b.passos
            ? b.passos.map((ps, n) => `<div class="sv-passo"><div class="sv-passo-tit"><span class="sv-passo-n">${n + 1}</span>${e(ps.titulo)}</div>
                ${ps.texto ? `<ul class="sv-passo-txt">${ps.texto.map(x => `<li>${e(x)}</li>`).join("")}</ul>` : ""}${ps.ids ? svItens(ps.ids) : ""}</div>`).join("")
                + `<div class="sv-fonte sv-fonte-srl">Indicações e contraindicações: tabela de medicações da sequência rápida de intubação (material do Dr. Jonas).</div>`
            : b.fluxo ? svFluxoArritmias(p, i) : svItens(b.ids);
        html += `<section class="sv-bloco" style="--sv-cor:${b.cor}"><h2>${e(b.titulo)}</h2>${b.energia ? svEnergia(p) : ""}${corpo}</section>`;
    }
    caixa.innerHTML = html;
}
function svIndicacaoHtml(id) {
    let x = SV_INDICACAO[id]; if (!x) return "";
    let e = escaparHtml;
    return `<span class="sv-ind"><b>Indicação:</b> ${e(x.ind)}</span><span class="sv-ind sv-contra"><b>Contraindicação:</b> ${e(x.contra)}</span>`;
}
/* idade digitada → anos (texto), como idadeComoAnos() da Prescrição; vazio = "" */
function svIdadeAnos() {
    let n = parseFloat(String(calcLerSv("svIdade")).replace(",", "."));
    if (isNaN(n) || n < 0) return "";
    let u = calcLerSv("svUnidade") || "anos";
    return String(u === "dias" ? n / 365.25 : u === "meses" ? n / 12 : n);
}
function calcLerSv(id) { let c = document.getElementById(id); return c ? c.value.trim() : ""; }

function svDigitou(ev) {
    let t = ev.target;
    if (t.id !== "svPeso" && t.id !== "svIdade" && t.id !== "svUnidade") return;
    if (t.id === "svPeso") { if (typeof calcEscrever === "function") calcEscrever("pesoInput", t.value); }
    else {
        /* mesma idade e unidade no topo da Prescrição */
        let u = document.getElementById("idadeUnidade"); if (u) u.value = calcLerSv("svUnidade") || "anos";
        if (typeof calcEscrever === "function") calcEscrever("idadeInput", calcLerSv("svIdade"));
    }
    svAtualizar();
}

function svClique(ev) {
    if (!document.getElementById("svConteudo")) return;
    let b = ev.target.closest("[data-sv-acao],[data-sv-copiar],[data-sv-parte]"); if (!b) return;
    if (b.dataset.svParte !== undefined) {
        let id = b.dataset.svParte || null, st = history.state;
        /* "‹ Todas as partes": desfaz o passo gravado (o popstate redesenha a grade) */
        if (!id && st && st.modo === "pagina" && st.n > 0) { history.go(-st.n); return; }
        svParte = id;
        if (id) { let n = (st && st.modo === "pagina" && st.n ? st.n : 0) + 1; try { history.pushState({ modo: "pagina", sv: id, n }, "", location.href); } catch (e) { } }
        svAtualizar(); window.scrollTo(0, 0); return;
    }
    if (b.dataset.svAcao === "fechar") { svFechar(); return; }
    if (b.dataset.svCopiar) {
        let t = (document.getElementById("sv-r-" + b.dataset.svCopiar) || {}).textContent || "";
        if (textoNaoPrescreve(t)) { alert(AVISO_NAO_PRESCREVE); return; }
        let ok = () => { b.textContent = "✓ Copiado"; setTimeout(() => { b.textContent = "Copiar"; }, 1500); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok).catch(() => { if (typeof procCopiarAntigo === "function") procCopiarAntigo(t, ok); });
        else if (typeof procCopiarAntigo === "function") procCopiarAntigo(t, ok);
    }
}

/* Botão "voltar" do celular: volta à tela anterior (parte → grade → tela inicial) */
window.addEventListener("popstate", ev => {
    let st = ev.state; if (!st || st.modo !== "pagina" || !document.getElementById("svConteudo")) return;
    svParte = st.sv || null;
    svAtualizar(); window.scrollTo(0, 0);
});
/* "Início" (botão da página ou aba de baixo): volta todos os passos de uma vez, até a tela inicial */
function svFechar() {
    let st = history.state;
    if (st && st.modo === "pagina" && st.n > 0) { try { history.go(-(st.n + 1)); return; } catch (e) { } }
    if (typeof voltarDaPagina === "function") voltarDaPagina();
}

// Item na tela inicial (Pediatria), logo depois de "Condutas".
if (salaVermelhaAtiva() && typeof INICIO_PEDIATRIA !== "undefined" && !INICIO_PEDIATRIA.some(x => x.d === "sala_vermelha")) {
    INICIO_ICONES.sirene = '<path d="M7 17v-5a5 5 0 0 1 10 0v5"/><path d="M4 21h16M5 17h14v4H5zM12 3v2M4.2 6.2l1.4 1.4M19.8 6.2l-1.4 1.4"/>';
    let ref = INICIO_PEDIATRIA.findIndex(x => x.d === "condutas");
    INICIO_PEDIATRIA.splice(ref + 1, 0, { d: "sala_vermelha", ic: "sirene", cor: "#ff3b30", t: "Sala vermelha", s: "Doses, tubo e choque pelo peso, numa tela" });
    if (typeof irDoInicio === "function") {
        let original = window.irDoInicio;
        window.irDoInicio = function (destino) {
            if (destino === "sala_vermelha") { abrirSalaVermelha(); return; }
            return original.apply(this, arguments);
        };
    }
}
