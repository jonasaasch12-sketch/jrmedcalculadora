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
    /* PCR e arritmias (escolha do Dr. Jonas, 12/2026, opção C): abas PCR | Taquicardia | Bradicardia. PCR = cronômetro com ciclos de 2 min,
       som de compressão a 120/min e alerta de checar o ritmo; taquicardia e bradicardia = pergunta por pergunta; cada parte num ícone (SVA_PARTES) */
    { parte: "pcr", titulo: "PCR e arritmias", cor: "#ff3b30", decisao: true, ids: ["ad_adrenalina_pcr", "ad_amiodarona_ev@pcr", "ad_lidocaina_pcr"] },
    { parte: "sri", titulo: "Sequência rápida de intubação", cor: "#009785", fonte: "Doses e passos: Protocolo de SRI e Sedoanalgesia Contínua em Ventilação Mecânica (Dr. Jonas, 12/2026), com base em SCCM 2023 (sequência rápida no adulto grave) e Diretrizes MS/AMIB 2021.", passos: [
        { titulo: "Preparar o paciente", texto: [
            "Monitorizar (FC, SpO₂, PA, capnografia), 2 acessos venosos calibrosos.",
            "Cabeceira e tronco elevados, 30 a 45° (semi-Fowler): melhora a pré-oxigenação e diminui a regurgitação. Alinhar o meato acústico externo com o esterno."
        ] },
        { titulo: "Pré-oxigenar", texto: [
            "O₂ a 100% por 3 a 5 minutos (máscara não reinalante); bolsa-válvula-máscara se a respiração for insuficiente.",
            "Hipoxemia grave (PaO₂/FiO₂ < 150): VNI. Laringoscopia difícil prevista: cateter nasal de alto fluxo, se tiver."
        ] },
        { titulo: "Testar o material", texto: [
            "Aspirador ligado, laringoscópio com a lâmina testada, tubo e um número abaixo, fio-guia, cuff testado, bolsa-válvula-máscara, capnógrafo, dispositivo supraglótico de resgate."
        ] },
        { titulo: "Analgesia (pré-tratamento)", ids: ["ad_fentanil_ev@iot"] },
        { titulo: "Sedação (indução)", ids: ["ad_etomidato", "ad_cetamina@racemica", "ad_propofol", "ad_midazolam_5@iot"], texto: [
            "Sempre o indutor antes do bloqueador; e, usando indutor, sempre associar o bloqueador.",
            "Etomidato: sem diferença de mortalidade ou hipotensão frente aos outros; não dar corticoide depois para \"tratar\" a supressão adrenal."
        ] },
        { titulo: "Bloqueio neuromuscular", ids: ["ad_succinilcolina", "ad_rocuronio"], texto: ["Logo depois do indutor.", "Rocurônio quando a succinilcolina é contraindicada (hipercalemia, queimadura ou trauma há mais de 48 h, rabdomiólise, miopatia, hipertermia maligna)."] },
        { titulo: "Confirmar o tubo", texto: [
            "Capnografia com curva (padrão), ausculta e expansão do tórax. Fixar o tubo."
        ] },
        { titulo: "Depois do tubo: sedoanalgesia contínua", link: "sedcont", texto: [
            "Começar logo a analgesia contínua (ex.: fentanil) e o sedativo, sobretudo depois do rocurônio (bloqueio de 45 a 70 min): o paciente não pode ficar paralisado e acordado."
        ] }
    ] },
    { parte: "choque", titulo: "Choque", cor: "#ff9f0a", ids: ["ad_noradrenalina", "ad_vasopressina", "ad_dobutamina", "ad_adrenalina_bic@choque"] },
    { parte: "anafilaxia", titulo: "Anafilaxia", cor: "#af52de", ids: ["ad_adrenalina_im", "ad_sf_anafilaxia", "ad_hidrocortisona_ev", "ad_difenidramina_inj@ev"] },
    { parte: "convulsao", titulo: "Crise convulsiva", cor: "#5856d6", ids: ["ad_diazepam_ev", "ad_midazolam_5@im", "ad_fenitoina_ev@ataque", "ad_fenobarbital_ev@mal"] },
    { parte: "metab", titulo: "Hipoglicemia e hipercalemia", cor: "#34c759", ids: ["ad_glicose_50", "ad_glucagon", "ad_gluconato_calcio@hiperk", "ad_insulina_regular@hiperk"] }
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
const SVA_SIGLAS = { ml: "mL", ev: "EV", io: "IO", im: "IM", sf: "SF", sg: "SG", ui: "UI", meq: "mEq", pa: "PA", ecg: "ECG", fv: "FV", tv: "TV", iot: "IOT", sc: "SC", bps: "BPS", cpot: "CPOT", rass: "RASS", sdra: "SDRA" };
function svaFrase(t) {
    let x = String(t).toLowerCase().replace(/\b[a-zà-ú]+\b/g, w => SVA_SIGLAS[w] || w);
    return x.replace(/(^|[.:] )([a-zà-ú])/g, (m, a, b) => a + b.toUpperCase());
}
const svaLimpar = t => String(t || "").replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "");

function svaPosPcr() {
    return `<div class="sv-energia">
        <div class="sv-energia-item"><span>Assim que a circulação voltar</span>
            <em>Via aérea avançada e capnografia · O₂ a 100% até a saturação ser confiável, depois SpO₂ 90 a 98% · PaCO₂ 35 a 45 mmHg · PAM ≥ 65 mmHg (volume, noradrenalina; ver o ícone Choque).</em></div>
        <div class="sv-energia-item"><span>Procurar a causa</span>
            <em>ECG de 12 derivações · exames e imagem (tomografia, ultrassom) · cateterismo de urgência se supra de ST, choque cardiogênico, FV que volta ou isquemia grave.</em></div>
        <div class="sv-energia-item"><span>Proteger o cérebro</span>
            <em>Não obedece comandos: controle de temperatura entre 32 e 37,5 °C (evitar febre) · EEG · glicemia entre 70 e 180 mg/dL · prognóstico só depois de 72 horas · considerar antibiótico.</em></div>
        <div class="sv-fonte">Cuidados pós-PCR: ${SVA_FONTE_AHA}</div>
    </div>`;
}

/* ===================== PCR e arritmias (opção C escolhida pelo Dr. Jonas, 12/2026) =====================
   Abas PCR | Taquicardia | Bradicardia. Sequência, energia e intervalos: diretriz AHA 2025 (algoritmo de PCR do adulto).
   Doses: tiradas do texto dos cards (svpDose), nunca escritas aqui. */
let svpAba = "pcr";
let svpResp = { taqui: [], bradi: [] };
/* estado da PCR: guarda horários (Date.now()), sobrevive ao redesenho da tela (peso digitado) e à saída da página */
let svp = { desc: {}, descTxt: "", tFim: 0, rodando: false, t0: 0, c0: 0, ciclo: 1, ritmo: "choque", ritmos: {}, dados: {}, feitos: {}, chaveRem: "", som: true, aviso10: false, aviso0: false, ultimoAlarme: 0, rosc: false };
const SVP_CICLO_S = 120;      /* AHA: checar o ritmo a cada 2 minutos */
const SVP_BPM = 120;          /* pedido do Dr. Jonas: som de compressão a 120/min (AHA: 100 a 120/min) */
/* alerta de checar o ritmo: bipe + voz do próprio celular (escolha do Dr. Jonas, 12/2026; sem voz no aparelho, fica só o bipe) */
const SVP_VOZ = { dez: "Dez segundos.", zero: "Checar ritmo." };
let svpPacUlt = {}, svpRelogio = null, svpAudio = null, svpMetro = null, svpProxBatida = 0, svpTrava = null;

/* "(300 MG)" ou "(70 A 105 MG = ...)" da linha n da receita do card → "300 mg" / "70 a 105 mg"; card travado (sem peso) → "" */
function svpDose(chave, pac, linha) {
    let r = svaCalc(chave, pac); if (!r) return "";
    let txt = svaLimpar(r.r); if (typeof textoNaoPrescreve === "function" && textoNaoPrescreve(txt)) return "";
    let l = txt.split("\n").map(x => x.trim()).find(x => x.startsWith(linha + ")")) || "";
    let m = l.match(/\(([\d.,]+(?: A [\d.,]+)? MG)(?!\/)/);  /* "(20 MG/ML)" é a concentração, não a dose */
    return m ? m[1].toLowerCase() : "";
}

/* ritmo de cada ciclo: os já vividos guardam o seu (svp.ritmos); os próximos seguem o do ciclo atual */
function svpRitmoDe(n) {
    if (svp.ritmos[n]) return svp.ritmos[n];
    let k = Math.min(n, svp.ciclo); while (k > 0 && !svp.ritmos[k]) k--;
    return svp.ritmos[k] || svp.ritmo;
}
/* adrenalina a cada 4 min = ciclo sim, ciclo não (pedido do Dr. Jonas, 12/2026; dentro dos 3–5 min da AHA 2025). Depois de 5 min: atrasada */
const SVP_ADR_MIN = 240000, SVP_ADR_MAX = 300000;
/* hora em que a adrenalina dada no ciclo k e na hora t fica devida: início do ciclo k + 2 ou 4 min, o que vier antes */
function svpAdrDevida(t, k) { return Math.min(t + SVP_ADR_MIN, svp.c0 + (k + 2 - svp.ciclo) * SVP_CICLO_S * 1000); }
/* Plano da parada montado pela HISTÓRIA (pedido do Dr. Jonas, 12/2026):
   - ciclos passados: o que foi REGISTRADO ("✓ Feita", svp.dados[n] = { adr: hora, amio: nº da dose });
   - ciclo atual e próximos: projeção. Adrenalina pelo RELÓGIO: 1ª o quanto antes no não chocável ou depois do 2º choque; depois, no ciclo em que
     começa o 2º ciclo depois da última dose de verdade (ou 4 min, se ninguém trocar de ciclo). Amiodarona/lidocaína só em ciclo chocável: 1ª no 3º choque, 2ª dois choques depois da 1ª.
     Começou em assistolia/AESP e virou chocável: o algoritmo da AHA 2025 entra no quadro 5 ("Go to 5"): choque → RCP com adrenalina (relógio dela) → choque → amiodarona,
     ou seja, a 1ª amiodarona vem no 2º choque (pergunta do Dr. Jonas, 12/2026).
   Cada remédio vem com estado: "feito" (registrado), "agora" (devido já: pisca) ou "plano". */
function svpPlano(pac, quantos) {
    let agoraT = Date.now(), c0 = svp.rodando ? svp.c0 : agoraT;
    let inicio = m => c0 + (m - svp.ciclo) * SVP_CICLO_S * 1000;
    let choques = 0, adrT = null, adrK = 0, amio = 0, amioChoque = 0, viaAerea = false, lista = [], naoAntes = false, pelo5 = false;
    for (let n = 1; n <= quantos; n++) {
        let R = svpRitmoDe(n), d = svp.dados[n] || {}, rem = [], det = [];
        if (R === "choque") { if (choques === 0) pelo5 = naoAntes; choques++; } else if (choques === 0) naoAntes = true;
        let passado = svp.rodando && n < svp.ciclo, atual = svp.rodando && n === svp.ciclo;
        /* adrenalina */
        if (d.adr) { rem.push({ tipo: "adr", estado: "feito" }); adrT = d.adr; adrK = n; }
        else if (!passado) {
            let devidaEm = adrT === null ? ((R === "nao" || choques >= 2) ? inicio(n) : null) : Math.min(adrT + SVP_ADR_MIN, inicio(adrK + 2));
            if (devidaEm !== null && devidaEm < inicio(n) + SVP_CICLO_S * 1000) {
                let ja = atual && agoraT >= devidaEm;
                rem.push({ tipo: "adr", estado: ja ? "agora" : "plano", primeira: adrT === null });
                adrT = Math.max(devidaEm, inicio(n)); adrK = n;
            }
        }
        /* antiarrítmico */
        if (d.amio) { rem.push({ tipo: "amio", dose: d.amio, estado: "feito" }); amio = d.amio; amioChoque = choques; }
        else if (!passado && R === "choque" && ((amio === 0 && choques >= (pelo5 ? 2 : 3)) || (amio === 1 && choques >= amioChoque + 2))) {
            amio++; amioChoque = choques; rem.push({ tipo: "amio", dose: amio, estado: atual ? "agora" : "plano" });
        }
        if (n === 1) det.push("acesso IV/IO");
        else if (!viaAerea) { det.push("via aérea avançada e capnografia"); viaAerea = true; }
        if (n >= 3 && !rem.length) det.push("tratar causas (Hs e Ts)");
        /* os dois no mesmo ciclo: amiodarona logo depois do choque, adrenalina em seguida (cada um no seu relógio) */
        rem.sort((x, y) => (x.tipo === "amio" ? 0 : 1) - (y.tipo === "amio" ? 0 : 1));
        lista.push({ n, ritmo: R, choque: R === "choque", rem, det });
    }
    return lista;
}
/* nomes e doses dos remédios (tirados dos cards) */
function svpNomes(pac) {
    let li = [svpDose("ad_lidocaina_pcr", pac, 1), svpDose("ad_lidocaina_pcr", pac, 2)];
    return {
        adr: "adrenalina " + (svpDose("ad_adrenalina_pcr", pac, 1) || "1 mg"),
        amio: k => `amiodarona ${svpDose("ad_amiodarona_ev@pcr", pac, k)}`,
        lido: k => li[k - 1] ? `ou lidocaína ${li[k - 1]}` : "ou lidocaína (digite o peso)"
    };
}
function svpLinhaHtml(c, nomes) {
    let e = escaparHtml;
    let rem = c.rem.map(r => {
        let txt = r.tipo === "adr" ? nomes.adr : nomes.amio(r.dose);
        return `<span class="svp-rem ${r.estado}">${r.estado === "feito" ? "✓ " : ""}${e(txt)}</span>`;
    });
    let titulo = [c.choque ? "Choque" : "", ...rem].filter(Boolean).join(" + ") || "Só RCP";
    let det = ["RCP 2 min", ...c.det];
    c.rem.filter(r => r.tipo === "amio").forEach(r => det.push(nomes.lido(r.dose)));
    return { titulo, det: e(det.join(" · ")) };
}

/* ---------- painel "Remédios agora": o que fazer e quando, pelo relógio ---------- */
function svpUltimaAdr() { let u = null; Object.entries(svp.dados).forEach(([k, d]) => { if (d.adr && (u === null || d.adr > u.t)) u = { t: d.adr, k: +k }; }); return u; }
function svpEstadoRem(pac) {
    let plano = svpPlano(pac, svp.ciclo), atual = plano[svp.ciclo - 1] || { rem: [] }, ult = svpUltimaAdr(), agora = Date.now();
    let adrAtual = atual.rem.find(r => r.tipo === "adr"), amioAtual = atual.rem.find(r => r.tipo === "amio");
    let adr;
    /* sempre pelo relógio da última dose de verdade (mesmo que ninguém toque em "Próximo ciclo") */
    if (!ult) adr = adrAtual && adrAtual.estado === "agora" ? { cat: "atraso", txt: "FAZER AGORA (1ª dose)" } : { cat: "espera", txt: "1ª dose depois do 2º choque" };
    else {
        let p = agora - ult.t, devida = svpAdrDevida(ult.t, ult.k);
        if (agora < devida) adr = { cat: adrAtual && adrAtual.estado === "feito" ? "feito" : "espera", txt: `feita há ${svpMMSS(p / 1000)} · próxima no ${ult.k + 2}º ciclo (em ${svpMMSS((devida - agora) / 1000)})` };
        else if (p < SVP_ADR_MAX) adr = { cat: "janela", txt: `FAZER AGORA · última há ${svpMMSS(p / 1000)} · até 5 min: resta ${svpMMSS((SVP_ADR_MAX - p) / 1000)}` };
        else adr = { cat: "atraso", txt: `ATRASADA · última há ${svpMMSS(p / 1000)}` };
    }
    let amio = amioAtual ? { cat: amioAtual.estado === "feito" ? "feito" : "atraso", dose: amioAtual.dose } : null;
    return { adr, amio, chave: `${svp.ciclo}|${adr.cat}|${amio ? amio.cat : "-"}` };
}
function svpPainelHtml(pac) {
    if (!svp.rodando) return "";
    let e = escaparHtml, st = svpEstadoRem(pac), nomes = svpNomes(pac);
    let amio = st.amio
        ? `<div class="svp-agora ${st.amio.cat}"><div><b>${e(nomes.amio(st.amio.dose))}</b><small>${st.amio.cat === "feito" ? "feita neste ciclo" : "FAZER AGORA, logo após o choque (" + (st.amio.dose === 1 ? "1ª dose" : "2ª dose") + ") · " + e(nomes.lido(st.amio.dose))}</small></div>
            ${st.amio.cat === "feito" ? `<button type="button" data-svp="desfaz-amio">Desfazer</button>` : `<button type="button" class="svp-feita" data-svp="dar-amio">✓ Feita</button>`}</div>`
        : "";
    return `<div class="svp-painel" id="svpPainel"><div class="svp-sub" style="margin-top:0">Remédios agora</div>
        ${st.amio && st.amio.cat !== "feito" ? amio : ""}<div class="svp-agora ${st.adr.cat}" id="svpAdr"><div><b>${e(nomes.adr)}</b><small id="svpAdrTxt">${e(st.adr.txt)}</small></div>
            ${st.adr.cat === "feito" ? `<button type="button" data-svp="desfaz-adr">Desfazer</button>` : `<button type="button" class="svp-feita" data-svp="dar-adr">✓ Feita</button>`}</div>
        ${st.amio && st.amio.cat === "feito" ? amio : ""}</div>`;
}
/* toque curto de "hora do remédio" (diferente do alarme do ritmo) */
function svpAvisoRemedio() {
    let ctx = svpAudioCtx(); if (ctx) [0, 0.15, 0.3].forEach((t, k) => svpBipe(ctx.currentTime + t, [1200, 1600, 2000][k], 0.12, 1));
    try { if (navigator.vibrate) navigator.vibrate([150, 80, 150]); } catch (e) { }
}

const svpMMSS = s => { let a = Math.abs(Math.round(s)); return `${Math.floor(a / 60)}:${String(a % 60).padStart(2, "0")}`; };

function svpHtmlPcr(pac, itensPcr) {
    let e = escaparHtml;
    let total = svp.rodando ? (Date.now() - svp.t0) / 1000 : 0;
    let resta = svp.rodando ? SVP_CICLO_S - (Date.now() - svp.c0) / 1000 : SVP_CICLO_S;
    svpPacUlt = pac;
    let ciclos = svpPlano(pac, Math.max(5, svp.ciclo + 3)), nomes = svpNomes(pac);
    if (svp.rodando) svp.chaveRem = svpEstadoRem(pac).chave;
    let rAgora = svpRitmoDe(svp.ciclo), checando = svp.rodando && resta <= 0;
    let relogio = svp.rodando
        ? `<div class="svp-relogio${resta <= 0 ? " checar" : resta <= 10 ? " quase" : ""}" id="svpRelogio">
            <div><span>Tempo de PCR</span><b id="svpTotal">${svpMMSS(total)}</b></div>
            <div class="svp-ciclo"><span id="svpCicloN">${svp.ciclo}º ciclo</span><b id="svpResta">${resta > 0 ? svpMMSS(resta) : "CHECAR RITMO"}</b><span id="svpRestaTxt">${resta > 0 ? "para checar o ritmo" : "pausa curta: ritmo e pulso"}</span></div>
           </div>
           <div class="svp-botoes">
            <button type="button" class="svp-prox" data-svp="proximo">Próximo ciclo (${svp.ciclo + 1}º)</button>
            <button type="button" class="svp-som${svp.som ? " on" : ""}" data-svp="som">${svp.som ? "Som 120/min: ligado" : "Som 120/min: desligado"}</button>
            <button type="button" data-svp="encerrar">Encerrar</button>
           </div>${svpPainelHtml(pac)}`
        : `<button type="button" class="svp-iniciar" data-svp="iniciar">Iniciar PCR<small>cronômetro, som de compressão 120/min e alerta a cada 2 min</small></button>`;
    return `<div class="svp" id="svaPcrCaixa">
        ${relogio}
        <div class="svp-ritmo-tit">${checando ? `Qual o ritmo agora? Tocar já começa o ${svp.ciclo + 1}º ciclo` : svp.rodando ? `Ritmo do ${svp.ciclo}º ciclo (mudou na checagem? toque no novo)` : "Ritmo inicial"}</div>
        <div class="svp-ritmo${checando ? " checando" : ""}">
            <button type="button" class="${!checando && rAgora === "choque" ? "on" : ""}" data-svp="ritmo-choque">Chocável<small>FV / TV sem pulso</small></button>
            <button type="button" class="${!checando && rAgora === "nao" ? "on" : ""}" data-svp="ritmo-nao">Não chocável<small>Assistolia / AESP</small></button>
        </div>
        ${rAgora === "choque" ? `<div class="svp-energia">Choque: <b>bifásico 120 a 200 J</b> (o do fabricante; sem saber, o máximo) · monofásico <b>360 J</b></div>` : ""}
        <div class="svp-ciclos" id="svpLista">${ciclos.map((c, k) => {
            let n = k + 1, feito = !!svp.feitos[n], agora = svp.rodando && n === svp.ciclo;
            let l = svpLinhaHtml(c, nomes);
            return `<div class="svp-c${feito ? " feito" : ""}${agora ? " agora" : ""}"><span class="svp-n">${n}</span><div><span class="svp-tag ${c.ritmo}">${c.ritmo === "choque" ? "chocável" : "não chocável"}</span><b>${l.titulo}</b><small>${l.det}</small></div>
                <button type="button" class="svp-marcar" data-svp="marcar-${n}">${feito ? "✓ feito" : "marcar"}</button></div>`;
        }).join("")}</div>
        <details class="svp-mais"><summary>RCP de alta qualidade · causas reversíveis</summary>
            <p>Comprimir pelo menos 5 cm, 100 a 120/min, deixando o tórax voltar; trocar quem comprime a cada 2 min. Sem via aérea avançada: 30:2. Com via aérea avançada: 1 ventilação a cada 6 s, sem parar. ETCO₂ baixo ou caindo: melhorar a RCP.</p>
            <p><b>5 Hs:</b> hipovolemia, hipóxia, H⁺ (acidose), hipo/hipercalemia, hipotermia. <b>5 Ts:</b> pneumotórax hipertensivo, tamponamento, tóxicos, trombose pulmonar, trombose coronária.</p></details>
        <button type="button" class="svp-rosc" data-svp="rosc">Voltou a circulação → descrição e cuidados pós-PCR</button>
        <details class="svp-mais" id="svpPos"${svp.rosc ? " open" : ""}><summary>Cuidados após o retorno da circulação</summary>${svaPosPcr()}</details>
        <div class="svp-sub">Remédios da PCR (toque para ver e copiar)</div>
        ${itensPcr}
        ${svpDescHtml(pac)}
        <div class="sv-fonte svp-fonte">Sequência, energia e intervalos: ${SVA_FONTE_AHA}</div>
    </div>`;
}

/* ===== Descrição da parada para o prontuário (pedido do Dr. Jonas, 12/2026) =====
   Montada sozinha com o que foi marcado (ritmos, choques, "✓ Feita" dos remédios, tempo e ciclos), SEM horários (escolha dele),
   mais perguntas rápidas no fim. Nada fica salvo: some ao sair da tela ou ao iniciar outra PCR. */
const SVP_DESC_PERG = [
    { q: "fim", t: "Como terminou?", op: [["rce", "Voltou a circulação"], ["obito", "Óbito"]] },
    { q: "resp", t: "Respiração espontânea?", op: [["sim", "Sim"], ["nao", "Não (ventilação mecânica)"]], se: d => d.fim === "rce" },
    { q: "pos", t: "Ritmo depois do retorno", op: [["sinusal", "Sinusal"], ["outro", "Outro"]], se: d => d.fim === "rce" },
    { q: "via", t: "Via aérea", op: [["iot", "Intubação"], ["sga", "Supraglótico"], ["bvm", "Bolsa-máscara"]] },
    { q: "conf", t: "Confirmação do tubo", op: [["ausculta", "Ausculta"], ["capno", "Capnografia"], ["ambos", "Os dois"]], se: d => d.via === "iot" },
    { q: "acesso", t: "Acesso", op: [["periferico", "Periférico"], ["io", "Intraósseo"], ["central", "Central"]] },
    { q: "anti", t: "Antiarrítmico usado", op: [["amio", "Amiodarona"], ["lido", "Lidocaína"]], se: (d, n) => n.anti > 0 }
];
/* letras da descrição: MAIÚSCULAS (padrão, como na maioria dos prontuários) ou normal; a escolha fica guardada no aparelho (não é dado de paciente) */
let svpCaixa = (() => { try { return localStorage.getItem("jrmed_svp_caixa") || "mai"; } catch (e) { return "mai"; } })();
const SVP_DESC_PADRAO = { via: "iot", conf: "ausculta", acesso: "periferico", anti: "amio", resp: "nao", pos: "sinusal" };
function svpDescDados() {
    let n = svp.ciclo, ritmos = [], adr = 0, anti = [];
    for (let k = 1; k <= n; k++) ritmos.push(svpRitmoDe(k));
    Object.values(svp.dados).forEach(d => { if (d.adr) adr++; if (d.amio) anti.push(d.amio); });
    anti.sort();
    let fim = svp.tFim || Date.now(), min = Math.max(1, Math.round((fim - svp.t0) / 60000));
    return { n, ritmos, choques: ritmos.filter(r => r === "choque").length, adr, anti: anti.length, antiDoses: anti, min };
}
function svpDescTexto(pac) {
    let d = Object.assign({}, SVP_DESC_PADRAO, svp.desc), x = svpDescDados();
    let nomeR = r => r === "choque" ? "chocável (FV/TV sem pulso)" : "não chocável (assistolia/AESP)";
    let ciclos = (a, b) => a === b ? `no ciclo ${a}` : `nos ciclos ${a} ${b === a + 1 ? "e" : "a"} ${b}`;
    let acesso = { periferico: "acesso venoso periférico", io: "acesso intraósseo", central: "acesso venoso central" }[d.acesso];
    let t = "DESCRIÇÃO DE PARADA CARDIORRESPIRATÓRIA\n\n";
    t += `Paciente sem pulso central e sem respiração: constatada PCR. Iniciadas imediatamente compressões torácicas de alta qualidade (100 a 120/min), ventilação com O₂ a 100% e monitorização. Obtido ${acesso}.\n\n`;
    t += `Ritmo inicial: ${nomeR(x.ritmos[0])}.\n`;
    /* trechos seguidos do mesmo ritmo */
    let trechos = []; x.ritmos.forEach((r, i) => { let u = trechos[trechos.length - 1]; if (u && u.r === r) u.b = i + 1; else trechos.push({ r, a: i + 1, b: i + 1 }); });
    if (trechos.length > 1) t += `Evolução do ritmo: ${trechos.map(p => `${p.r === "choque" ? "chocável" : "não chocável"} ${ciclos(p.a, p.b)}`).join(", ")}.\n`;
    t += x.choques ? `Desfibrilação: ${x.choques} ${x.choques === 1 ? "choque" : "choques"}.\n` : "Sem indicação de choque (ritmo não chocável).\n";
    let meds = [];
    if (x.adr) meds.push(`adrenalina ${svpDose("ad_adrenalina_pcr", pac, 1) || "1 mg"} EV (${x.adr} ${x.adr === 1 ? "dose" : "doses"})`);
    if (x.anti) {
        if (d.anti === "lido") meds.push(`lidocaína EV (${x.anti} ${x.anti === 1 ? "dose" : "doses"})`);
        else { let ds = x.antiDoses.map(k => svpDose("ad_amiodarona_ev@pcr", pac, k)).filter(Boolean); meds.push(`amiodarona EV (${ds.length === x.anti ? ds.join(" e depois ") : x.anti + (x.anti === 1 ? " dose" : " doses")})`); }
    }
    t += meds.length ? `Medicações: ${meds.join(" e ")}.\n` : "Medicações: nenhuma registrada.\n";
    let conf = { ausculta: "confirmada por ausculta de murmúrio vesicular presente e simétrico nos 4 pontos do tórax", capno: "confirmada por capnografia", ambos: "confirmada por ausculta de murmúrio vesicular presente e simétrico nos 4 pontos do tórax e por capnografia" }[d.conf];
    t += `Via aérea: ${d.via === "iot" ? "intubação orotraqueal, " + conf : d.via === "sga" ? "dispositivo supraglótico" : "ventilação com bolsa-válvula-máscara e O₂ a 100%"}.\n`;
    if (svp.desc.causa) t += `Causa provável: ${svp.desc.causa}.\n`;
    let tempo = `${x.min} ${x.min === 1 ? "minuto" : "minutos"} de RCP (${x.n} ${x.n === 1 ? "ciclo" : "ciclos"})`;
    t += "\n";
    if (d.fim === "rce") t += `Retorno da circulação espontânea após ${tempo}. Ritmo após o retorno: ${d.pos === "sinusal" ? "sinusal" : "__________"}. ${d.resp === "sim" ? "Paciente com respiração espontânea." : "Paciente sem respiração espontânea, mantido em ventilação mecânica."}`;
    else if (d.fim === "obito") t += `Manobras mantidas por ${tempo}, sem retorno da circulação espontânea. Manobras encerradas e constatado o óbito.`;
    else t += `Parada em andamento: ${tempo} até agora.`;
    return svpCaixa === "mai" ? t.toUpperCase() : t;
}
function svpDescHtml(pac) {
    if (!svp.t0) return "";
    let e = escaparHtml, d = Object.assign({}, SVP_DESC_PADRAO, svp.desc), x = svpDescDados();
    let perg = SVP_DESC_PERG.filter(p => !p.se || p.se(d, x)).map(p => `<div class="svp-desc-q"><b>${p.t}</b><div>${p.op.map(([v, t]) =>
        `<button type="button" class="${d[p.q] === v ? "on" : ""}" data-svp="desc-${p.q}-${v}">${t}</button>`).join("")}</div></div>`).join("");
    let txt = svp.descTxt || svpDescTexto(pac);
    return `<section class="svp-desc" id="svpDesc"><div class="svp-sub" style="margin-top:0">Descrição da parada (para o prontuário)</div>
        ${perg}
        <div class="svp-desc-q"><b>Causa provável (opcional)</b><input type="text" id="svpDescCausa" value="${e(svp.desc.causa || "")}" placeholder="ex.: IAM, hipercalemia, hipóxia"></div>
        <div class="svp-desc-q"><b>Letras do texto</b><div><button type="button" class="${svpCaixa === "mai" ? "on" : ""}" data-svp="caixa-mai">MAIÚSCULAS</button><button type="button" class="${svpCaixa === "nor" ? "on" : ""}" data-svp="caixa-nor">Normal</button></div></div>
        <textarea id="svpDescTexto" rows="24">${e(txt)}</textarea>
        <button type="button" class="svp-desc-copiar" data-svp="desc-copiar">Copiar descrição</button>
        <small>Montada com o que foi marcado na parada. Dá para corrigir o texto antes de copiar. Nada fica salvo.</small></section>`;
}

/* Taquicardia e bradicardia: pergunta por pergunta (opção A dentro da C) */
const SVP_INSTAVEL = "Hipotensão, alteração aguda da consciência, sinais de choque, dor torácica isquêmica ou insuficiência cardíaca aguda.";
function svpHtmlArritmia(tipo, pac) {
    let e = escaparHtml, r = svpResp[tipo];
    let d = ch => { let x = svaCalc(ch, pac); return x ? `<span class="fx-d">${e(svaLimpar(x.v))}</span>` : ""; };
    let pergunta = (titulo, txt, simTxt, naoTxt) => `<div class="svp-perg"><h3>${titulo}</h3><p>${txt}</p>
        <div class="svp-duas"><button type="button" class="svp-sim" data-sva-resp="${tipo}:sim">SIM<small>${simTxt}</small></button>
        <button type="button" class="svp-nao" data-sva-resp="${tipo}:nao">NÃO<small>${naoTxt}</small></button></div></div>`;
    let conduta = (cls, titulo, passos) => `<div class="svp-conduta ${cls}"><h3>${titulo}</h3><ol>${passos.map(p => `<li>${p}</li>`).join("")}</ol></div>`;
    let corpo, trilha = [];
    if (tipo === "taqui") {
        let caixa = `<div class="fx-caixa">FC em geral ≥ 150 · O₂ se saturação baixa · monitor, PA e oxímetro · acesso venoso · ECG de 12 derivações se não atrasar</div>`;
        if (!r.length) corpo = caixa + pergunta("O paciente está instável?", SVP_INSTAVEL, "Cardioversão", "Ver o QRS");
        else if (r[0] === "sim") { trilha = ["Instável"]; corpo = conduta("inst", "Instável: cardioversão sincronizada", [
            `Sedar antes do choque, sem opioide (ícone Sedação procedimentos): etomidato ${d("ad_etomidato@sed")} ou cetamina ${d("ad_cetamina@cve")}; se a pressão aguentar, propofol ${d("ad_propofol@sed")}. Confirmar a perda do reflexo ciliar`,
            `FA e flutter: <span class="fx-d fx-j">200 J</span> · QRS estreito regular e TV monomórfica: <span class="fx-d fx-j">100 J</span>`,
            "TV polimórfica: <b>desfibrilar</b> (choque não sincronizado, energia alta)",
            `QRS estreito regular: pode tentar adenosina ${d("ad_adenosina")} enquanto prepara`,
            "Não reverteu: aumentar a energia, tratar a causa, antiarrítmico, chamar especialista"]); }
        else if (r.length === 1) { trilha = ["Estável"]; corpo = pergunta("O QRS é largo (≥ 0,12 s)?", "Olhe o ECG de 12 derivações.", "QRS largo", "QRS estreito"); }
        else if (r[1] === "sim") { trilha = ["Estável", "QRS largo"]; corpo = conduta("est", "Estável, QRS largo", [
            "Adenosina só se regular e monomórfica; <b>não</b> usar verapamil nem diltiazem",
            `Amiodarona ${d("ad_amiodarona_ev@vent")} em 10 min (repetir se voltar), depois 1 mg/min por 6 h`,
            "Chamar especialista; se ficar instável: cardioversão"]); }
        else { trilha = ["Estável", "QRS estreito"]; corpo = conduta("est", "Estável, QRS estreito", [
            "Manobra vagal",
            `Se regular: adenosina ${d("ad_adenosina")} em bolus rápido + flush`,
            `Depois: betabloqueador (metoprolol ${d("ad_metoprolol_ev")}) ou bloqueador de canal de cálcio (diltiazem ${d("ad_diltiazem_ev@1")} ou verapamil ${d("ad_verapamil_ev")})`,
            "Chamar especialista"]); }
    } else {
        let caixa = `<div class="fx-caixa">FC em geral &lt; 50 · O₂ · monitor, PA e oxímetro · acesso venoso · ECG de 12 derivações · procurar a causa (isquemia, betabloqueador, bloqueador de canal de cálcio, digoxina, hipóxia, hipercalemia)</div>`;
        if (!r.length) corpo = caixa + pergunta("O paciente está instável?", SVP_INSTAVEL, "Atropina e marca-passo", "Observar");
        else if (r[0] === "sim") { trilha = ["Instável"]; corpo = conduta("inst", "Bradicardia instável", [
            `<b>Atropina</b> ${d("ad_atropina")} a cada 3–5 min`,
            "Não melhorou: <b>marca-passo transcutâneo</b> (com analgesia e sedação) e/ou",
            `<b>Dopamina</b> ${d("ad_dopamina@bradi")} ou <b>adrenalina</b> em bomba ${d("ad_adrenalina_bic@bradi")}`,
            "Considerar marca-passo transvenoso e chamar especialista",
            "Bloqueio AV avançado sem acesso venoso: marca-passo transcutâneo logo",
            "Perdeu o pulso: ícone PCR"]); }
        else { trilha = ["Estável"]; corpo = conduta("est", "Bradicardia estável", ["Manter ABC e O₂ se precisar e observar", "ECG de 12 derivações", "Tratar a causa"]); }
    }
    let topo = r.length ? `<div class="svp-trilha">${trilha.map(t => `<span>${t}</span>`).join("")}<button type="button" data-sva-resp="${tipo}:voltar">‹ Voltar</button><button type="button" data-sva-resp="${tipo}:recomecar">Recomeçar</button></div>` : "";
    return topo + corpo + `<div class="sv-fonte svp-fonte">Algoritmos de ${tipo === "taqui" ? "taquicardia e cardioversão" : "bradicardia"} com pulso: ${SVA_FONTE_AHA} Doses dos cards da Prescrição do adulto.</div>`;
}

/* ---------- som (Web Audio: funciona sem arquivo e sem internet) ---------- */
function svpAudioCtx() {
    if (!svpAudio) { let C = window.AudioContext || window.webkitAudioContext; if (!C) return null; svpAudio = new C(); }
    if (svpAudio.state === "suspended") svpAudio.resume();
    /* iPhone: tocar mesmo com a chave do silencioso ligada (Safari 17+) */
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) { }
    return svpAudio;
}
/* BIPE MAIS ALTO (pedido do Dr. Jonas, 12/2026: "sala vermelha é barulhenta"): o alto-falante do celular quase não toca grave, e o ouvido
   escuta melhor entre 2.500 e 3.500 Hz (faixa dos alarmes de monitor). Por isso: tons agudos, dois juntos e um pouco desafinados (soa mais cheio),
   empurrados numa saturação forte (o som fica no máximo o tempo todo, sem estourar). O volume final é o volume de mídia do celular. */
let svpSaidaBip = null;
function svpSaidaBipe(ctx) {
    if (svpSaidaBip) return svpSaidaBip;
    let ganho = ctx.createGain(), sat = ctx.createWaveShaper(), curva = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) { let x = i / 511.5 - 1; curva[i] = Math.tanh(4 * x); }
    ganho.gain.value = 1.6; sat.curve = curva; ganho.connect(sat); sat.connect(ctx.destination);
    svpSaidaBip = ganho; return ganho;
}
function svpBipe(quando, freq, dur, vol) {
    let ctx = svpAudioCtx(); if (!ctx) return;
    let saida = svpSaidaBipe(ctx), g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, quando); g.gain.exponentialRampToValueAtTime(vol, quando + 0.005);
    g.gain.setValueAtTime(vol, quando + dur - 0.02); g.gain.exponentialRampToValueAtTime(0.0001, quando + dur);
    g.connect(saida);
    [freq, freq * 1.06].forEach(f => {
        let o = ctx.createOscillator(); o.type = "square"; o.frequency.value = f;
        o.connect(g); o.start(quando); o.stop(quando + dur + 0.02);
    });
}
/* "tac" de madeira das compressões (escolha do Dr. Jonas, 12/2026): batida de madeira (3 tons que somem rápido) + estalo curto de ruído,
   passados por uma saturação suave (tanh) para soar alto sem estourar */
let svpSaida = null, svpRuido = null;
function svpSaidaTac(ctx) {
    if (svpSaida) return svpSaida;
    let sat = ctx.createWaveShaper(), curva = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) { let x = i / 511.5 - 1; curva[i] = Math.tanh(2.2 * x); }
    sat.curve = curva; sat.connect(ctx.destination); svpSaida = sat;
    svpRuido = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.03), ctx.sampleRate);
    let d = svpRuido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return sat;
}
function svpTac(quando) {
    let ctx = svpAudioCtx(); if (!ctx) return;
    let saida = svpSaidaTac(ctx);
    [[950, 0.6, 0.022], [2350, 0.35, 0.010], [520, 0.25, 0.03]].forEach(([f, v, tau]) => {
        let o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(v, quando); g.gain.setTargetAtTime(0.0001, quando, tau);
        o.connect(g); g.connect(saida); o.start(quando); o.stop(quando + 0.15);
    });
    let n = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), gn = ctx.createGain();
    n.buffer = svpRuido; bp.type = "bandpass"; bp.frequency.value = 2000; bp.Q.value = 0.8;
    gn.gain.setValueAtTime(0.9, quando); gn.gain.setTargetAtTime(0.0001, quando, 0.003);
    n.connect(bp); bp.connect(gn); gn.connect(saida); n.start(quando);
}
/* alarme de checar o ritmo: 4 bipes longos, alternando 2 tons agudos (como alarme de monitor), diferentes do "tac" da compressão */
function svpBipesAlarme() {
    let ctx = svpAudioCtx(); if (ctx) [0, 0.3, 0.6, 0.9].forEach((t, k) => svpBipe(ctx.currentTime + t, k % 2 ? 2600 : 3150, 0.25, 1));
}
/* aviso de 10 segundos: 2 bipes curtos agudos */
function svpBipesDez() {
    let ctx = svpAudioCtx(); if (ctx) [0, 0.22].forEach(t => svpBipe(ctx.currentTime + t, 3000, 0.14, 1));
}
/* voz do próprio celular (português do Brasil; funciona sem internet). Sem voz no aparelho: volta para o bipe */
let svpVozBR = null;
try { if ("speechSynthesis" in window) speechSynthesis.addEventListener("voiceschanged", () => svpAcharVoz()); } catch (e) { }
function svpTemVoz() { return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window; }
function svpAcharVoz() {
    let vs = svpTemVoz() ? speechSynthesis.getVoices() : [];
    svpVozBR = vs.find(v => /^pt[-_]BR/i.test(v.lang) && v.localService) || vs.find(v => /^pt[-_]BR/i.test(v.lang)) || vs.find(v => /^pt/i.test(v.lang)) || null;
}
function svpFalar(txt, naFila, vol) {
    if (!svpTemVoz()) return false;
    try {
        let ss = speechSynthesis, cortou = false;
        /* iPhone: cancelar e falar logo em seguida perde a fala; só cancela se estiver falando, e espera um pouco */
        if (!naFila && (ss.speaking || ss.pending)) { ss.cancel(); cortou = true; }
        if (!svpVozBR) svpAcharVoz();
        let u = new SpeechSynthesisUtterance(txt);
        u.lang = "pt-BR"; if (svpVozBR) u.voice = svpVozBR; u.rate = 1.05; u.volume = vol === undefined ? 1 : vol;
        let vai = () => { try { if (ss.paused) ss.resume(); ss.speak(u); } catch (e) { } };
        if (cortou) setTimeout(vai, 150); else vai();
        return true;
    } catch (e) { return false; }
}
/* iPhone: a voz só sai depois de um toque; fala "nada" no toque de iniciar para liberar */
function svpLiberarVoz() { svpAudioCtx(); svpFalar("ok", false, 0.01); }
function svpAlarme() {
    svpBipesAlarme();
    setTimeout(() => svpFalar(SVP_VOZ.zero), 1300);
    try { if (navigator.vibrate) navigator.vibrate([300, 120, 300, 120, 300]); } catch (e) { }
}
function svpAviso10() {
    svpBipesDez();
    setTimeout(() => svpFalar(SVP_VOZ.dez), 500);
}
/* metrônomo: agenda os cliques com folga (preciso mesmo com o celular ocupado); para durante a checagem do ritmo */
function svpMetronomo(ligar) {
    if (svpMetro) { clearInterval(svpMetro); svpMetro = null; }
    if (!ligar) return;
    let ctx = svpAudioCtx(); if (!ctx) return;
    svpProxBatida = ctx.currentTime + 0.05;
    svpMetro = setInterval(() => {
        let resta = SVP_CICLO_S - (Date.now() - svp.c0) / 1000;
        if (!svp.rodando || !svp.som || resta <= 0) { svpProxBatida = ctx.currentTime + 0.05; return; }
        while (svpProxBatida < ctx.currentTime + 0.12) { svpTac(svpProxBatida); svpProxBatida += 60 / SVP_BPM; }
    }, 25);
}

/* ---------- relógio ---------- */
function svpGarantirRelogio() {
    if (!svp.rodando) return;
    if (!svpRelogio) svpRelogio = setInterval(svpTique, 250);
    if (!svpMetro && svp.som) svpMetronomo(true);
}
function svpTique() {
    if (!document.getElementById("svaConteudo") || !svp.rodando) {
        /* saiu da Sala vermelha: para o som; o tempo continua guardado e volta ao reabrir */
        clearInterval(svpRelogio); svpRelogio = null; svpMetronomo(false); return;
    }
    if (!svpTrava || (svpVideo && svpVideo.paused)) svpManterTelaLigada(true);  /* o celular soltou a trava: pede de novo */
    let total = (Date.now() - svp.t0) / 1000, resta = SVP_CICLO_S - (Date.now() - svp.c0) / 1000;
    /* nas abas Taquicardia/Bradicardia o relógio não aparece, mas o som e os alertas continuam */
    let caixa = document.getElementById("svpRelogio");
    if (caixa) {
        document.getElementById("svpTotal").textContent = svpMMSS(total);
        document.getElementById("svpResta").textContent = resta > 0 ? svpMMSS(resta) : "CHECAR RITMO";
        document.getElementById("svpRestaTxt").textContent = resta > 0 ? "para checar o ritmo" : `pausa curta: ritmo e pulso · ${svpMMSS(-resta)}`;
        caixa.classList.toggle("quase", resta <= 10 && resta > 0);
        caixa.classList.toggle("checar", resta <= 0);
    }
    let and = document.getElementById("svaAndTotal"); if (and) and.textContent = svpMMSS(total);
    let st = svpEstadoRem(svpPacUlt);
    let txt = document.getElementById("svpAdrTxt"); if (txt) txt.textContent = st.adr.txt;
    if (st.chave !== svp.chaveRem) {
        let antes = svp.chaveRem.split("|"), agora = st.chave.split("|");
        svp.chaveRem = st.chave;
        if ((agora[1] !== antes[1] && (agora[1] === "janela" || agora[1] === "atraso")) || (agora[2] === "atraso" && antes[2] !== "atraso")) svpAvisoRemedio();
        svaAtualizar();
    }
    if (resta <= 10 && !svp.aviso10) { svp.aviso10 = true; svpAviso10(); }
    if (resta <= 0 && !svp.aviso0) { svp.aviso0 = true; svp.ultimoAlarme = Date.now(); svpAlarme(); svaAtualizar(); }
    /* ninguém tocou em "Próximo ciclo": repete o alarme a cada 10 s */
    if (resta <= 0 && Date.now() - svp.ultimoAlarme >= 10000) { svp.ultimoAlarme = Date.now(); svpAlarme(); }
}
/* TELA SEMPRE ACESA com a PCR rodando (pedido do Dr. Jonas, 12/2026, depois da 1ª parada real: "a tela não pode desligar").
   1) Trava de tela do navegador (Wake Lock): o celular solta a trava sozinho quando a tela some ou o app sai da frente; o app pede de novo
      ao voltar e a cada toque do relógio (svpTique), enquanto a PCR roda.
   2) Reserva para aparelhos em que a trava falha (iPhone com o app na tela inicial antes do iOS 18.4, alguns Android): um vídeo preto, mudo,
      de 16 px, tocando em repetição e escondido. Vídeo tocando impede o celular de apagar a tela. Feito aqui (ffmpeg), 1,5 KB. */
const SVP_VIDEO_ACORDADO = "data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAMzbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAD6AAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAl10cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAD6AAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAABAAAAAQAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAA+gAAAAAAABAAAAAAHVbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAABAAAABAABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABgG1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAUBzdGJsAAAAuHN0c2QAAAAAAAAAAQAAAKhhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAABAAEABIAAAASAAAAAAAAAABFUxhdmM2MC4zMS4xMDIgbGlieDI2NAAAAAAAAAAAAAAAGP//AAAALmF2Y0MBQsAe/+EAFmdCwB7ZHsBEAAADAAQAAAMACDxYuSABAAVoy4PEyAAAABBwYXNwAAAAAQAAAAEAAAAUYnRydAAAAAAAAAVSAAAFUgAAABhzdHRzAAAAAAAAAAEAAAAEAABAAAAAABRzdHNzAAAAAAAAAAEAAAABAAAAHHN0c2MAAAAAAAAAAQAAAAEAAAAEAAAAAQAAACRzdHN6AAAAAAAAAAAAAAAEAAACiQAAAAsAAAALAAAACgAAABRzdGNvAAAAAAAAAAEAAANjAAAAYnVkdGEAAABabWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAbWRpcmFwcGwAAAAAAAAAAAAAAAAtaWxzdAAAACWpdG9vAAAAHWRhdGEAAAABAAAAAExhdmY2MC4xNi4xMDAAAAAIZnJlZQAAArFtZGF0AAACcgYF//9u3EXpvebZSLeWLNgg2SPu73gyNjQgLSBjb3JlIDE2NCByMzEwOCAzMWUxOWY5IC0gSC4yNjQvTVBFRy00IEFWQyBjb2RlYyAtIENvcHlsZWZ0IDIwMDMtMjAyMyAtIGh0dHA6Ly93d3cudmlkZW9sYW4ub3JnL3gyNjQuaHRtbCAtIG9wdGlvbnM6IGNhYmFjPTAgcmVmPTMgZGVibG9jaz0xOi0zOi0zIGFuYWx5c2U9MHgxOjB4MTExIG1lPWhleCBzdWJtZT03IHBzeT0xIHBzeV9yZD0yLjAwOjAuNzAgbWl4ZWRfcmVmPTEgbWVfcmFuZ2U9MTYgY2hyb21hX21lPTEgdHJlbGxpcz0xIDh4OGRjdD0wIGNxbT0wIGRlYWR6b25lPTIxLDExIGZhc3RfcHNraXA9MSBjaHJvbWFfcXBfb2Zmc2V0PS00IHRocmVhZHM9MSBsb29rYWhlYWRfdGhyZWFkcz0xIHNsaWNlZF90aHJlYWRzPTAgbnI9MCBkZWNpbWF0ZT0xIGludGVybGFjZWQ9MCBibHVyYXlfY29tcGF0PTAgY29uc3RyYWluZWRfaW50cmE9MCBiZnJhbWVzPTAgd2VpZ2h0cD0wIGtleWludD0yNTAga2V5aW50X21pbj0xIHNjZW5lY3V0PTQwIGludHJhX3JlZnJlc2g9MCByY19sb29rYWhlYWQ9NDAgcmM9Y3JmIG1idHJlZT0xIGNyZj0yMy4wIHFjb21wPTAuNjAgcXBtaW49MCBxcG1heD02OSBxcHN0ZXA9NCBpcF9yYXRpbz0xLjQwIGFxPTE6MS4yMACAAAAAD2WIhAXzn///D0UAAVefgAAAAAdBmjgL5zqAAAAAB0GaVAL5zqAAAAAGQZpgF851";
let svpVideo = null, svpTravaPedindo = false;
function svpVideoAcordado(ligar) {
    if (ligar) {
        if (!svpVideo) {
            let v = document.createElement("video");
            v.muted = true; v.loop = true; v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true");
            v.className = "svp-acordado"; v.src = SVP_VIDEO_ACORDADO;
            document.body.appendChild(v); svpVideo = v;
        }
        if (svpVideo.paused) { let p = svpVideo.play(); if (p && p.catch) p.catch(() => { }); }
    } else if (svpVideo) svpVideo.pause();
}
async function svpManterTelaLigada(ligar) {
    svpVideoAcordado(ligar);
    try {
        if (ligar && "wakeLock" in navigator && !svpTrava && !svpTravaPedindo && document.visibilityState === "visible") {
            svpTravaPedindo = true;
            let t = await navigator.wakeLock.request("screen");
            svpTravaPedindo = false;
            if (!svp.rodando) { t.release(); return; }
            svpTrava = t; t.addEventListener("release", () => { if (svpTrava === t) svpTrava = null; });
        }
        if (!ligar && svpTrava) { let t = svpTrava; svpTrava = null; await t.release(); }
    } catch (e) { svpTrava = null; svpTravaPedindo = false; }
}
/* voltou para o app (desbloqueou, trocou de aba e voltou): pede a tela acesa de novo */
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && svp.rodando) svpManterTelaLigada(true); });

function svpNovoCiclo(r) {
    svp.feitos[svp.ciclo] = true;
    svp.ciclo++; svp.ritmos[svp.ciclo] = r; svp.ritmo = r;
    svp.c0 = Date.now(); svp.aviso10 = false; svp.aviso0 = false;
}
function svpClique(b) {
    if (b.dataset.svaAba) { svpAba = b.dataset.svaAba; svaAtualizar(); return; }
    if (b.dataset.svaResp) {
        let [tipo, r] = b.dataset.svaResp.split(":");
        if (r === "voltar") { let st = history.state; if (st && st.sva === tipo && st.r > 0) { history.back(); return; } svpResp[tipo].pop(); }
        else if (r === "recomecar") svpResp[tipo] = [];
        else { svpResp[tipo].push(r); svaPasso(tipo); }
        svaAtualizar(); return;
    }
    let a = b.dataset.svp;
    if (a === "iniciar") {
        svpLiberarVoz();  /* o som e a voz só podem começar com um toque */
        svp = Object.assign(svp, { rodando: true, t0: Date.now(), c0: Date.now(), ciclo: 1, ritmos: { 1: svpRitmoDe(1) }, dados: {}, feitos: {}, chaveRem: "", aviso10: false, aviso0: false, rosc: false, desc: {}, descTxt: "", tFim: 0 });
        svpManterTelaLigada(true);
    } else if (a === "proximo") {
        svpNovoCiclo(svpRitmoDe(svp.ciclo));
    } else if (a === "som") {
        svp.som = !svp.som; svpMetronomo(svp.som && svp.rodando);
    } else if (a === "encerrar") {
        if (!confirm("Encerrar o cronômetro da PCR?")) return;
        svp.rodando = false; svp.tFim = Date.now(); svp.descTxt = ""; if (!svp.desc.fim) svp.desc.fim = "obito"; svpMetronomo(false); svpManterTelaLigada(false);
    } else if (a === "rosc") {
        svp.rodando = false; svp.rosc = true; svp.tFim = Date.now(); svp.descTxt = ""; svp.desc.fim = "rce"; svpMetronomo(false); svpManterTelaLigada(false);
    } else if (a === "desc-copiar") {
        let t = (document.getElementById("svpDescTexto") || {}).value || "";
        let ok = () => { b.textContent = "✓ Copiado"; setTimeout(() => { b.textContent = "Copiar descrição"; }, 1500); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok).catch(() => { if (typeof procCopiarAntigo === "function") procCopiarAntigo(t, ok); });
        else if (typeof procCopiarAntigo === "function") procCopiarAntigo(t, ok);
        return;
    } else if (a === "caixa-mai" || a === "caixa-nor") {
        svpCaixa = a.slice(6); try { localStorage.setItem("jrmed_svp_caixa", svpCaixa); } catch (e) { }
        /* texto corrigido à mão: em maiúsculas é só converter; de volta ao normal, o texto é refeito */
        svp.descTxt = svpCaixa === "mai" && svp.descTxt ? svp.descTxt.toUpperCase() : "";
    } else if (a && a.startsWith("desc-")) {
        let [, q, v] = a.split("-"); svp.desc[q] = v; svp.descTxt = "";
    } else if (a === "ritmo-choque" || a === "ritmo-nao") {
        let r = a === "ritmo-choque" ? "choque" : "nao";
        /* na checagem (alarme tocando): o ritmo visto abre o próximo ciclo; fora dela: corrige o ritmo do ciclo atual */
        if (svp.rodando && SVP_CICLO_S - (Date.now() - svp.c0) / 1000 <= 0) svpNovoCiclo(r);
        else { svp.ritmos[svp.ciclo] = r; svp.ritmo = r; }
    } else if (a === "dar-adr" || a === "dar-amio" || a === "desfaz-adr" || a === "desfaz-amio") {
        let d = svp.dados[svp.ciclo] = svp.dados[svp.ciclo] || {};
        if (a === "dar-adr") d.adr = Date.now();
        else if (a === "desfaz-adr") delete d.adr;
        else if (a === "dar-amio") { let st = svpEstadoRem(svpPacUlt); if (st.amio) d.amio = st.amio.dose; }
        else delete d.amio;
    } else if (a && a.startsWith("marcar-")) {
        let k = a.slice(7); svp.feitos[k] = !svp.feitos[k];
    }
    svaAtualizar();
    if (a === "rosc" || a === "encerrar") { let p = document.getElementById("svpDesc"); if (p) p.scrollIntoView({ behavior: "smooth", block: "start" }); }
}

/* ===================== Sedação para procedimentos (12/2026) =====================
   Protocolo de sedoanalgesia para procedimentos na sala vermelha, feito pelo Dr. Jonas (base: ACEP 2014 e ASA 2018), com palavras nossas.
   Doses por peso: dos cards (opção "sed", "cve", "analg"); o botão "Reduzir" manda paciente.sedReduzir para o card (30 a 50% menos na dose inicial).
   As doses fixas pequenas do protocolo (midazolam 1 a 2 mg, fentanil 25 a 50 mcg, cetamina 10 a 20 mg) ficam no texto, como estão nele. */
let svaSed = { reduzir: false, proc: "", chk: {} };
const SVA_SED_SOAPME = [
    ["S", "Sucção", "aspirador ligado e testado"],
    ["O", "Oxigênio", "O₂ e bolsa-válvula-máscara prontos"],
    ["A", "Via aérea", "material de intubação e dispositivo supraglótico à mão"],
    ["P", "Farmacologia", "remédios da sedação aspirados e os reversores separados"],
    ["M", "Monitorização", "oxímetro, cardioscópio e PA a cada 3 a 5 min; capnografia, se disponível"],
    ["E", "Equipe", "um profissional só para a via aérea e o monitor"]
];
const SVA_SED_PROC = [
    { id: "cvee", t: "Cardioversão · estável", ids: ["ad_propofol@sed"], txt: d => [`Propofol ${d("ad_propofol@sed")}, sem opioide.`, "Antes do choque: confirmar a perda do reflexo ciliar."] },
    { id: "cvei", t: "Cardioversão · instável", ids: ["ad_etomidato@sed", "ad_cetamina@cve"], txt: d => [`Etomidato ${d("ad_etomidato@sed")} (pode ficar no início da faixa) ou cetamina ${d("ad_cetamina@cve")}, sem opioide.`, "Antes do choque: confirmar a perda do reflexo ciliar."] },
    { id: "lux", t: "Luxação ou fratura", ids: ["ad_cetofol", "ad_fentanil_ev@sed", "ad_propofol@sed", "ad_cetamina@sed"], txt: d => [`Primeira escolha: cetofol ${d("ad_cetofol")}.`, `Outra opção: fentanil ${d("ad_fentanil_ev@sed")} e, 2 a 3 min depois, propofol ${d("ad_propofol@sed")}.`, `Paciente instável: cetamina ${d("ad_cetamina@sed")}.`, "Evitar etomidato sozinho: não tira a dor."] },
    { id: "dreno", t: "Drenagem de tórax", ids: ["ad_midazolam_5@sed", "ad_fentanil_ev@sed", "ad_cetamina@analg"], txt: () => ["Bloqueio anestésico local sempre.", "Junto: midazolam 1 a 2 mg ou fentanil 25 a 50 mcg.", "Outra opção: cetamina em dose analgésica (subdissociativa), 10 a 20 mg."] },
    { id: "absc", t: "Abscesso ou queimado", ids: ["ad_cetamina@sed", "ad_cetofol"], txt: d => [`Cetamina ${d("ad_cetamina@sed")} ou cetofol ${d("ad_cetofol")}.`] },
    { id: "leve", t: "Sedação leve (ansiólise)", ids: ["ad_midazolam_5@sed", "ad_fentanil_ev@sed"], txt: () => ["Midazolam 1 a 2,5 mg EV, com ou sem fentanil 25 a 50 mcg.", "Precisou de mais: midazolam 0,5 a 1 mg por vez."] }
];
const SVA_SED_TODOS = ["ad_fentanil_ev@sed", "ad_propofol@sed", "ad_cetamina@sed", "ad_cetofol", "ad_etomidato@sed", "ad_midazolam_5@sed", "ad_cetamina@analg"];
function svaSedacaoHtml(pac, itens) {
    let e = escaparHtml, d = ch => { let x = svaCalc(ch, pac); return x ? `<span class="fx-d">${e(svaLimpar(x.v))}</span>` : ""; };
    let passo = (n, t, html) => `<div class="sv-passo"><div class="sv-passo-tit"><span class="sv-passo-n">${n}</span>${e(t)}</div>${html}</div>`;
    let chk = `<div class="sva-sed-chk">${SVA_SED_SOAPME.map(([l, t, x]) => `<button type="button" class="${svaSed.chk[l] ? "on" : ""}" data-sva-sed="chk-${l}"><b>${l}</b><span><strong>${t}:</strong> ${x}</span></button>`).join("")}</div>`;
    let red = `<div class="svp-desc-q"><div><button type="button" class="${svaSed.reduzir ? "" : "on"}" data-sva-sed="red-0">Dose cheia</button><button type="button" class="${svaSed.reduzir ? "on" : ""}" data-sva-sed="red-1">Reduzir 30 a 50%</button></div></div>
        <ul class="sv-passo-txt"><li>Reduzir a dose inicial no idoso, cardiopata, hepatopata, nefropata ou instável. O repique não muda.</li><li>Doses arredondadas para baixo em 0,1 mL.</li></ul>`;
    let pr = SVA_SED_PROC.find(x => x.id === svaSed.proc);
    let proc = `<div class="svp-desc-q"><div>${SVA_SED_PROC.map(x => `<button type="button" class="${svaSed.proc === x.id ? "on" : ""}" data-sva-sed="proc-${x.id}">${e(x.t)}</button>`).join("")}</div></div>`
        + (pr ? `<div class="svp-conduta est"><h3>${e(pr.t)}</h3><ol>${pr.txt(d).map(t => `<li>${t}</li>`).join("")}</ol></div>${itens(pr.ids)}` : "");
    let rev = itens(["ad_naloxona", "ad_flumazenil"]) + `<ul class="sv-passo-txt">
        <li>Agitação ou alucinação ao acordar da cetamina: midazolam 1 a 2 mg EV.</li>
        <li>Laringoespasmo: manobra de Larson (pressão firme com o dedo no ponto entre o ramo da mandíbula, a mastoide e o lóbulo da orelha, dos dois lados) com ventilação com pressão positiva; sem melhora, propofol 0,5 mg/kg.</li>
        <li>Flumazenil: não usar em quem toma benzodiazepínico há muito tempo nem com história de convulsão.</li></ul>`;
    return passo(1, "Antes de começar: SOAPME", chk)
        + passo(2, "Paciente", red)
        + passo(3, "Procedimento", proc)
        + passo(4, "Remédios (doses pelo peso)", itens(SVA_SED_TODOS))
        + passo(5, "Reversores e intercorrências", rev)
        + `<div class="sv-fonte">Protocolo de Sedoanalgesia para Procedimentos na Sala Vermelha (Dr. Jonas, 12/2026), com base em ACEP 2014 (sedação e analgesia para procedimentos no pronto-socorro) e ASA 2018 (sedação moderada).</div>`;
}
/* Sedoanalgesia contínua em ventilação mecânica (protocolo do Dr. Jonas, 12/2026; PADIS 2018 e MS/AMIB 2021). Doses (mL/h) nos cards, opção "bic". */
function svaSedContHtml(itens) {
    let e = escaparHtml, passo = (n, t, html) => `<div class="sv-passo"><div class="sv-passo-tit"><span class="sv-passo-n">${n}</span>${e(t)}</div>${html}</div>`;
    let lista = xs => `<ul class="sv-passo-txt">${xs.map(x => `<li>${x}</li>`).join("")}</ul>`;
    return passo(1, "Metas", lista([
            "Analgesia primeiro (analgossedação): tratar a dor antes de aprofundar a sedação.",
            "Dor a cada 2 a 4 h: BPS &lt; 5 ou CPOT &lt; 3.",
            "Sedação leve: RASS -2 a 0. Profunda (RASS -3 a -5) só em assincronia grave, SDRA grave com ventilação protetora ou hipertensão intracraniana.",
            "Delirium: CAM-ICU."]))
        + passo(2, "Analgesia (opioide)", itens(["ad_fentanil_ev@bic", "ad_morfina_ev@bic"]) + lista(["Morfina: evitar na insuficiência renal (o metabólito ativo acumula).", "Fentanil por mais de 48 a 72 h: acumula; risco de íleo."]))
        + passo(3, "Sedação", itens(["ad_propofol@bic", "ad_dexmedetomidina", "ad_midazolam_5@bic"]) + lista([
            "Preferir propofol ou dexmedetomidina ao midazolam: menos tempo de ventilação e menos delirium.",
            "Propofol acima de 4 mg/kg/h por mais de 48 h: dosar triglicerídeos e vigiar a síndrome da infusão do propofol.",
            "Dexmedetomidina: ótima para sedação leve e desmame; causa bradicardia e hipotensão; sem bolus.",
            "Midazolam: só para sedação profunda ou refratária; acumula na disfunção renal e hepática."]))
        + passo(4, "Adjuvante", itens(["ad_cetamina@bic"]) + lista(["Dor refratária, broncoespasmo grave ou instabilidade hemodinâmica; poupa opioide e sedativo."]))
        + passo(5, "Todo dia", lista([
            "Reavaliar a necessidade da infusão e tentar reduzir.",
            "Bloqueador neuromuscular contínuo (ex.: cisatracúrio): garantir antes sedação profunda (RASS -3 a -5) e não fazer o despertar diário enquanto estiver curarizado."]))
        + `<div class="sv-fonte">Protocolo de SRI e Sedoanalgesia Contínua em Ventilação Mecânica (Dr. Jonas, 12/2026), com base em PADIS 2018 (Devlin e cols., Crit Care Med) e Diretrizes MS/CONITEC/AMIB 2021 (dor, sedação e delirium na ventilação mecânica).</div>`;
}
function svaSedClique(v) {
    if (v === "red-0" || v === "red-1") svaSed.reduzir = v === "red-1";
    else if (v.startsWith("proc-")) { let id = v.slice(5); svaSed.proc = svaSed.proc === id ? "" : id; }
    else if (v.startsWith("chk-")) { let l = v.slice(4); svaSed.chk[l] = !svaSed.chk[l]; }
    let y = window.scrollY; svaAtualizar(); window.scrollTo(0, y);
}

/* Ícones separados para cada parte (pedido do Dr. Jonas, 12/2026): a página abre na grade; tocar abre só aquela parte */
let svaParte = null;
const SVA_ICONES = {
    pcr: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/><path d="M3 12h4l1.5-2.5 2 5 1.5-2.5h9"/>',
    taqui: '<path d="M2.5 13h3l1.5-5 2 9 2-9 2 9 2-9 2 9 1.5-4h2"/>',
    bradi: '<path d="M2.5 13h6l1.5-6 2 11 1.5-5h8"/>',
    sri: '<path d="M7 3v6a5 5 0 0 0 10 0V3"/><path d="M12 14v7M9 21h6"/>',
    sedcont: '<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 7h8v4H8zM8 15h2M12 15h4M8 18h2M12 18h4"/>',
    sedacao: '<path d="m18 2 4 4M17 7l3-3M19 9 8.7 19.3a2.4 2.4 0 0 1-3.4 0l-.6-.6a2.4 2.4 0 0 1 0-3.4L15 5M9 11l4 4M5 19l-3 3M14 4l6 6"/>',
    choque: '<path d="M12 3 21 19H3z"/><path d="M12 9v5M12 17h.01"/>',
    anafilaxia: '<path d="M4 20 17 7M14 4l6 6M15.5 5.5l3 3M7 14l3 3M4 20l2-2"/>',
    convulsao: '<path d="M9.5 4.5a3 3 0 0 0-5 3 3 3 0 0 0 0 5 3 3 0 0 0 3 4.5 2.5 2.5 0 0 0 4.5 1.5V5.5a2.5 2.5 0 0 0-2.5-1z"/><path d="M14.5 4.5a3 3 0 0 1 5 3 3 3 0 0 1 0 5 3 3 0 0 1-3 4.5 2.5 2.5 0 0 1-4.5 1.5"/><path d="m13 9 2 2-2 2"/>',
    metab: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    pos: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'
};
const SVA_PARTES = [
    { id: "pcr", t: "PCR", s: "Cronômetro, choques e remédios", cor: "#ff3b30" },
    { id: "taqui", t: "Taquicardia", s: "Com pulso", cor: "#ff2d55" },
    { id: "bradi", t: "Bradicardia", s: "Com pulso", cor: "#ff6b3d" },
    { id: "pos", t: "Pós-PCR", s: "Voltou a circulação", cor: "#30b0c7" },
    { id: "sri", t: "Intubação", s: "Sequência rápida (SRI)", cor: "#009785" },
    { id: "sedcont", t: "Sedação contínua", s: "Bombas na ventilação mecânica", cor: "#5e5ce6" },
    { id: "sedacao", t: "Sedação procedimentos", s: "Sedoanalgesia por peso", cor: "#16b6a3" },
    { id: "choque", t: "Choque", s: "Drogas vasoativas", cor: "#ff9f0a" },
    { id: "anafilaxia", t: "Anafilaxia", s: "Adrenalina IM e suporte", cor: "#af52de" },
    { id: "convulsao", t: "Crise convulsiva", s: "Estado de mal", cor: "#5856d6" },
    { id: "metab", t: "Hipoglicemia e hipercalemia", s: "Glicose, cálcio, insulina", cor: "#34c759" }
];
function svaIcone(id) { return `<svg class="in-i" viewBox="0 0 24 24" aria-hidden="true">${SVA_ICONES[id] || ""}</svg>`; }
function svaGradeHtml() {
    let e = escaparHtml;
    let andamento = svp.rodando ? `<button type="button" class="sva-andamento" data-sva-parte="pcr"><span>PCR em andamento · ${svp.ciclo}º ciclo</span><b id="svaAndTotal">${svpMMSS((Date.now() - svp.t0) / 1000)}</b><small>Voltar à PCR ›</small></button>` : "";
    return andamento + `<div class="sva-grade">${SVA_PARTES.map(p => `<button type="button" class="sva-icone" data-sva-parte="${p.id}" style="--sv-cor:${p.cor}">
        <span class="in-q grande" style="background:${p.cor}">${svaIcone(p.id)}</span><b>${e(p.t)}</b></button>`).join("")}</div>`;
}

let svaEscutando = false;
function abrirSalaVermelhaAdulto() {
    if (typeof mostrarInicio === "function") mostrarInicio();
    let tela = document.getElementById("tela-inicio"); if (!tela) return;
    svaParte = null;
    tela.classList.add("tela-adulto");   /* adulto = verde (css/padrao.css); montarInicio tira */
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
        <p class="proc-dica">Toque numa parte para abrir. Dentro dela, toque num remédio para ver a receita e copiar.</p>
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
    if (svaParte === "sedacao" && svaSed.reduzir) pac.sedReduzir = true;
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
    let parte = SVA_PARTES.find(p => p.id === svaParte);
    if (!parte) { caixa.innerHTML = svaGradeHtml(); svpGarantirRelogio(); return; }
    let corpo;
    if (parte.id === "pcr") { svpAba = "pcr"; corpo = svpHtmlPcr(pac, itens(SVA_BLOCOS[0].ids)); }
    else if (parte.id === "taqui" || parte.id === "bradi") { svpAba = parte.id; corpo = svpHtmlArritmia(parte.id, pac); }
    else if (parte.id === "pos") corpo = svaPosPcr();
    else if (parte.id === "sedacao") corpo = svaSedacaoHtml(pac, itens);
    else if (parte.id === "sedcont") corpo = svaSedContHtml(itens);
    else {
        let b = SVA_BLOCOS.find(x => x.parte === parte.id);
        corpo = b.passos
            ? b.passos.map((ps, n) => `<div class="sv-passo"><div class="sv-passo-tit"><span class="sv-passo-n">${n + 1}</span>${e(ps.titulo)}</div>
                ${ps.texto ? `<ul class="sv-passo-txt">${ps.texto.map(x => `<li>${e(x)}</li>`).join("")}</ul>` : ""}${ps.ids ? itens(ps.ids) : ""}${ps.link ? `<button type="button" class="sva-link" data-sva-parte="${ps.link}">Abrir Sedação contínua (bombas) ›</button>` : ""}</div>`).join("")
            + (b.fonte ? `<div class="sv-fonte">${e(b.fonte)}</div>` : "")
            : itens(b.ids);
    }
    let voltar = `<button type="button" class="sva-voltar" data-sva-parte="">‹ Todas as partes</button>`;
    let aviso = svp.rodando && parte.id !== "pcr" ? `<button type="button" class="sva-andamento" data-sva-parte="pcr"><span>PCR em andamento · ${svp.ciclo}º ciclo</span><b id="svaAndTotal">${svpMMSS((Date.now() - svp.t0) / 1000)}</b><small>Voltar à PCR ›</small></button>` : "";
    caixa.innerHTML = voltar + aviso + html + `<section class="sv-bloco" style="--sv-cor:${parte.cor}"><h2>${e(parte.id === "sri" ? "Sequência rápida de intubação" : parte.t)}</h2>${corpo}</section>`;
    svpGarantirRelogio();
}

function svaDigitou(ev) {
    let t = ev.target;
    /* descrição da parada: texto corrigido à mão fica até mudar uma resposta; causa refaz o texto */
    if (t.id === "svpDescTexto") { svp.descTxt = t.value; return; }
    if (t.id === "svpDescCausa") { svp.desc.causa = t.value.trim(); svp.descTxt = ""; let x = document.getElementById("svpDescTexto"); if (x) x.value = svpDescTexto(svpPacUlt); return; }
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
    let b = ev.target.closest("[data-sva-acao],[data-sva-copiar],[data-svp],[data-sva-aba],[data-sva-resp],[data-sva-parte],[data-sva-sed]"); if (!b) return;
    if (b.dataset.svaSed) { svaSedClique(b.dataset.svaSed); return; }
    if (b.dataset.svaParte !== undefined) {
        let id = b.dataset.svaParte || null, st = history.state;
        /* "‹ Todas as partes": desfaz os passos gravados (o popstate redesenha a grade) */
        if (!id && st && st.modo === "pagina" && st.n > 0) { history.go(-st.n); return; }
        svaParte = id; if (id) svaPasso(id);
        svaAtualizar(); window.scrollTo(0, 0); return;
    }
    if (b.dataset.svp || b.dataset.svaAba || b.dataset.svaResp) { svpClique(b); return; }
    if (b.dataset.svaAcao === "fechar") { svaFechar(); return; }
    if (b.dataset.svaCopiar) {
        let t = (document.getElementById("sva-r-" + b.dataset.svaCopiar) || {}).textContent || "";
        if (typeof textoNaoPrescreve === "function" && textoNaoPrescreve(t)) { alert(AVISO_NAO_PRESCREVE); return; }
        let ok = () => { b.textContent = "✓ Copiado"; setTimeout(() => { b.textContent = "Copiar"; }, 1500); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok).catch(() => { if (typeof procCopiarAntigo === "function") procCopiarAntigo(t, ok); });
        else if (typeof procCopiarAntigo === "function") procCopiarAntigo(t, ok);
    }
}

/* BOTÃO "VOLTAR" DO CELULAR (regra do Dr. Jonas, 12/2026): volta à tela ANTERIOR, nunca direto à tela inicial.
   Cada tela nova (abrir uma parte, responder SIM/NÃO na taquicardia/bradicardia) grava um passo {modo: "pagina", sva, n, r} no histórico;
   o popstate redesenha a tela daquele passo (n = passos desde a grade; r = respostas já dadas). */
function svaPasso(parte) {
    let st = history.state || {}, n = (st.modo === "pagina" && st.n ? st.n : 0) + 1;
    let r = parte === "taqui" || parte === "bradi" ? svpResp[parte].length : 0;
    try { history.pushState({ modo: "pagina", sva: parte, n, r }, "", location.href); } catch (e) { }
}
window.addEventListener("popstate", ev => {
    let st = ev.state; if (!st || st.modo !== "pagina" || !document.getElementById("svaConteudo")) return;
    svaParte = st.sva || null;
    if (st.sva === "taqui" || st.sva === "bradi") svpResp[st.sva] = svpResp[st.sva].slice(0, st.r || 0);
    svaAtualizar(); window.scrollTo(0, 0);
});
/* Aba "Início" da barra de baixo: responde UMA vez só e só na página do adulto (#svaConteudo). Ouvido na fase de captura, antes do ouvinte geral
   das páginas (js/procedimentos.js), que é barrado aqui para não voltar duas vezes; na página da pediatria nada disto age. */
document.addEventListener("click", ev => {
    if (!document.getElementById("svaConteudo") || !ev.target.closest || !ev.target.closest('#tela-inicio .in-tab button[data-acao="fechar"]')) return;
    ev.stopPropagation(); svaFechar();
}, true);
/* "Início" (botão da página ou aba de baixo): volta todos os passos de uma vez, até a tela inicial */
function svaFechar() {
    let st = history.state;
    if (st && st.modo === "pagina" && st.n > 0) { try { history.go(-(st.n + 1)); return; } catch (e) { } }
    if (typeof voltarDaPagina === "function") voltarDaPagina();
}

/* Área do adulto: o item "Sala vermelha" da tela inicial (INICIO_ADULTO, js/inicio.js) abre esta página */
if (typeof ADULTO_AREAS !== "undefined") ADULTO_AREAS.sala_vermelha = () => abrirSalaVermelhaAdulto();
