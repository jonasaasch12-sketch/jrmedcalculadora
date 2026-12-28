// Tela principal: renderização dos cards, busca, cálculo, carrinho, tema e fonte.

// ===================================================== 
// MEDICAMENTOS ADICIONADOS PELA EQUIPE (via Firestore)  
// ===================================================== 
// Preenchido pelo listener do Firestore (script de autenticação, mais abaixo).
// Chave = id do documento no Firestore. Valor = objeto no mesmo formato de farmaciaJR.
let medsCustomizados = {};

// Categorias criadas pela equipe na tela "🗂️ Categorias" (nome, emoji, cor, subcategorias).
// Chave = id do documento no Firestore. Valor = { titulo, icone, cor, subcategorias }.
let categoriasCustomizadas = {};

// "Ficha completa" de cada medicamento (contraindicações, interações, ajuste
// renal/hepático) — vale tanto pra remédio fixo do app quanto pra remédio
// criado pela equipe. Chave = o próprio ID do medicamento (ex: "amox" ou o
// ID do documento no Firestore de um remédio customizado).
let fichasMedicamentos = {};

function escaparHtml(str) {
    return (str || "").toString()
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function buscarMed(idRemedio) {
    return farmaciaJR[idRemedio] || medsCustomizados[idRemedio] || null;
}

// Motor de cálculo genérico para os medicamentos cadastrados pela equipe.
// Propositalmente NÃO executamos código JavaScript vindo do banco de dados
// (isso seria um risco de segurança sério). Em vez disso, guardamos uma
// "regra" simples (fator × peso, arredondamento, dose máxima) e interpretamos
// aqui, do mesmo jeito para todo mundo.
function arredondarConforme(valor, modo) {
    if (modo === "inteiro") return Math.round(valor);
    if (modo === "0.5") return Math.round(valor * 2) / 2;
    if (modo === "nenhum") return valor;
    return Math.round(valor * 10) / 10; // "1casa" (padrão)
}

function calcularDoseCustomizada(regra, p) {
    if (regra.tipoDose === "fixo") {
        return regra.textoFixo || "—";
    }
    let bruto = (parseFloat(p) || 0) * (parseFloat(regra.fator) || 0);
    let valor = arredondarConforme(bruto, regra.arredondamento);
    if (regra.doseMaxima) valor = Math.min(valor, parseFloat(regra.doseMaxima));
    return `${valor} ${regra.unidade || ""}`.trim();
}

function montarMedCustomizado(id, regra) {
    let base = {
        custom: true,
        criadoPor: regra.criadoPor || "",
        nome: regra.nome,
        recLabel: "Texto para selecionar e copiar:",
        categoriaId: regra.categoriaId || "cat-equipe",
        categoriaTitulo: regra.categoriaTitulo || "Adicionados pela Equipe", // apenas fallback; a fonte "de verdade" é categoriasCustomizadas
        subcategoriaTitulo: regra.subcategoriaTitulo || "Cadastrados dentro do app",
        _regra: regra // guardado para reabrir no formulário quando for editar
    };

    if (regra.tipoItem === "orientacao") {
        return {
            ...base,
            apres: regra.apresentacaoOrientacao || "Orientação",
            kw: normalizar(`${regra.nome} ${regra.apresentacaoOrientacao || ""} ${regra.observacoes || ""} ${regra.textoOrientacao || ""}`),
            info: `<strong>Descrição:</strong> ${escaparHtml(regra.observacoes || "Orientação / texto padrão.")}`,
            badgeSt: "static-blue", badge: "Orientações",
            ignoraPeso: true,
            calc: () => ({ v: "Orientações", r: regra.textoOrientacao || "" })
        };
    }

    return {
        ...base,
        apres: regra.apresentacao,
        kw: normalizar(`${regra.nome} ${regra.apresentacao} ${regra.observacoes || ""}`),
        info: `<strong>Posologia:</strong> ${escaparHtml(regra.observacoes || "Ver campos de dose.")}`,
        badge: "",
        ignoraPeso: regra.tipoDose === "fixo",
        calc: (p) => {
            let valorTxt = calcularDoseCustomizada(regra, p);
            let linha2 = regra.duracao ? `, ${regra.duracao}` : "";
            let texto = `${regra.nome.toUpperCase()} ${regra.apresentacao ? "(" + regra.apresentacao + ")" : ""} --- 1 UNID\nDAR ${valorTxt}, VIA ${regra.via || "ORAL"}, DE ${regra.intervalo || "CONFORME ORIENTAÇÃO"}${linha2}.`;
            return { v: valorTxt, r: texto };
        }
    };
}

// Chamado pelo listener do Firestore (script de autenticação) sempre que a
// lista de medicamentos da equipe mudar — inclusive em tempo real, quando um
// colega logado em outro aparelho adiciona ou remove algo.
// DESEMPENHO NA ABERTURA (12/2026): antes, os 388 cards eram montados até 5 vezes seguidas ao abrir o app (carregamento,
// confirmação de admin e a 1ª resposta de cada um dos 3 listeners da equipe). Agora:
//  - dado da equipe igual ao que já está na tela (ex.: lista vazia de novo) não redesenha nada;
//  - mudanças que chegam juntas são somadas num redesenho só (agendarInicializarApp, espera curta).
// A sincronização continua em tempo real: qualquer mudança de verdade redesenha logo depois.
let assinaturaEquipe = { meds: "[]", cats: "[]", fichas: "[]" };
let timerInicializarApp = null;
function agendarInicializarApp() {
    clearTimeout(timerInicializarApp);
    timerInicializarApp = setTimeout(() => { timerInicializarApp = null; inicializarApp(); }, 40);
}
function mudouEquipe(chave, lista) {
    let nova; try { nova = JSON.stringify(lista || []); } catch (e) { nova = String(Math.random()); }
    if (nova === assinaturaEquipe[chave]) return false;
    assinaturaEquipe[chave] = nova;
    return true;
}

window.atualizarMedicamentosCustomizados = function(lista) {
    if (!mudouEquipe("meds", lista)) return;
    medsCustomizados = {};
    lista.forEach(item => {
        medsCustomizados[item.id] = montarMedCustomizado(item.id, item.dados);
    });
    agendarInicializarApp();
};

// Chamado pelo listener do Firestore sempre que a lista de categorias da
// equipe mudar (criação, edição de cor/emoji/subcategorias, ou exclusão).
window.atualizarCategoriasCustomizadas = function(lista) {
    if (!mudouEquipe("cats", lista)) return;
    categoriasCustomizadas = {};
    lista.forEach(item => { categoriasCustomizadas[item.id] = item.dados; });
    agendarInicializarApp();
};

// Chamado pelo listener do Firestore sempre que alguma "ficha completa"
// (contraindicação/interação/ajuste renal ou hepático) mudar.
window.atualizarFichasMedicamentos = function(lista) {
    if (!mudouEquipe("fichas", lista)) return;
    fichasMedicamentos = {};
    lista.forEach(item => { fichasMedicamentos[item.id] = item.dados; });
    agendarInicializarApp();
};

// Monta o bloco "📋 Ficha completa" de um card: mostra os campos preenchidos
// (se houver) e, pro admin, sempre mostra um jeito de criar/editar a ficha —
// vale tanto pra remédio fixo do app quanto pra remédio da equipe, e não
// exige nenhuma alteração na lógica de cálculo de dose.
// Mostra a ficha padronizada (Indicação, Dose, Atenção) quando o
// remédio está em "detalhesMedicacoes"; senão, mantém o texto antigo do "info".
function renderizarInfoMed(idRemedio, med) {
    let d = !med.custom && detalhesMedicacoes[idRemedio];
    let quadro = htmlDoseFonte(idRemedio, med);
    if (!d) return quadro || `<div class="med-info-row">${med.info}</div>`;
    // A dose fica no quadro "📚 Dose preconizada" (com a fonte); aqui só Indicação e Atenção.
    return `<dl class="med-detalhes">
                <dt>Indicação</dt><dd>${escaparHtml(d.indicacao)}</dd>
                ${quadro ? '' : `<dt>Dose</dt><dd>${escaparHtml(d.dose)}</dd>`}
                <dt class="det-atencao">⚠️ Atenção</dt><dd class="det-atencao">${escaparHtml(d.atencao)}</dd>
            </dl>${quadro}`;
}

// Quadro "📚 Dose preconizada + Fonte" (pedido do Dr. Jonas): para quem prescreve conferir a dose.
// Não entra na receita. Fonte: FONTES_CARDS (medicamentos/fontes.js) → ficha.fonteRevisao → sigla do info.
function fonteDoCard(idRemedio, med) {
    if (typeof FONTES_CARDS !== 'undefined' && FONTES_CARDS[idRemedio]) return FONTES_CARDS[idRemedio];
    let ficha = fichasMedicamentos[idRemedio] || fichasPadrao[idRemedio];
    if (ficha && ficha.fonteRevisao) return String(ficha.fonteRevisao).replace(/^Dose:\s*/i, '').replace(/:?\s*https?:\/\/\S+/g, '').trim();
    let sigla = String(med.info || '').match(/<strong>[^<(]*\(([^)]+)\)/);
    if (sigla) return (typeof SIGLAS_FONTE !== 'undefined' && SIGLAS_FONTE[sigla[1]]) || sigla[1];
    return null;
}

function htmlDoseFonte(idRemedio, med) {
    if (!med || med.custom || med.cat === 'cat-exame-fisico') return '';
    let r = ''; try { r = String(med.calc(20, '5').r || ''); } catch (e) {}
    if (/^\s*ORIENTA/i.test(r)) return '';
    let d = detalhesMedicacoes[idRemedio], ficha = fichasMedicamentos[idRemedio] || fichasPadrao[idRemedio];
    let info = String(med.info || '');
    let media = (info.match(/App: dose média de ([^<]+?)\.?\s*<\/em>/) || [])[1];
    let dose = (d && d.dose) ? escaparHtml(d.dose)
        : (ficha && ficha.dose) ? escaparHtml(String(ficha.dose).split('\n').map(l => l.trim()).filter(Boolean).join(' · '))
        : info.replace(/<em>App: dose média[^<]*<\/em>/, '').replace(/^\s*<strong>[^<]*<\/strong>\s*/, '').trim();
    if (!dose) return '';
    let fonte = fonteDoCard(idRemedio, med);
    return `<div class="dose-fonte">📚 <b>Dose preconizada:</b> ${dose}${media ? `<br><span class="dose-media">O app usa a média: ${escaparHtml(media)}</span>` : ''}
                ${fonte ? `<div class="dose-fonte-ref"><b>Fonte:</b> ${escaparHtml(fonte)}</div>`
                    : (typeof MODO_TESTE !== 'undefined' && MODO_TESTE) ? `<div class="dose-fonte-ref"><span class="sem-fonte">⚠️ Fonte ainda não registrada no app.</span></div>` : ''}</div>`;
}

function renderizarBlocoFicha(idRemedio, instanceId) {
    let ficha = fichasMedicamentos[idRemedio] || fichasPadrao[idRemedio]; // a da equipe (Firestore) tem prioridade sobre a padrão
    let temConteudo = !!(ficha && (ficha.indicacoes || ficha.dose || ficha.doseMaxima || ficha.apresentacoes || ficha.via || ficha.intervalo || ficha.contraindicacoes || ficha.alertasPediatricos || ficha.efeitosAdversos || ficha.interacoes || ficha.ajusteRenal || ficha.ajusteHepatico || ficha.fonteRevisao || ficha.diluicao || ficha.reconstituicao || ficha.infusao || ficha.conservacao));
    let ehAdmin = !!window.usuarioEhAdmin;

    if (!temConteudo && !ehAdmin) return ""; // ninguém cadastrou ainda, e quem está vendo não pode cadastrar

    let botaoEditar = ehAdmin
        ? `<button class="btn-editar-ficha" onclick="abrirModalFicha('${idRemedio}')"><svg class="p-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/></svg> ${temConteudo ? "Editar" : "Adicionar"} ficha completa</button>`
        : "";

    if (!temConteudo) {
        return `<div class="ficha-completa-area">${botaoEditar}</div>`;
    }

    // Ordem da ficha: Apresentação > Indicação > Dose (uma indicação por linha) > Dose máxima > Via > Diluição > Infusão > Alertas > ... > Fonte (sempre por último).
    let campo = (rotulo, valor) => valor ? `<div class="ficha-campo"><strong>${rotulo}:</strong> ${escaparHtml(valor)}</div>` : "";
    let linhasDose = ficha.dose ? String(ficha.dose).split("\n").map(l => l.trim()).filter(Boolean) : [];
    let blocoDose = linhasDose.length > 1
        ? `<div class="ficha-campo"><strong>Dose:</strong><ul class="ficha-lista">${linhasDose.map(l => `<li>${escaparHtml(l)}</li>`).join("")}</ul></div>`
        : campo("Dose", linhasDose[0]);
    let linhas = campo("Apresentações/Concentrações", ficha.apresentacoes)
        + campo("Indicações", ficha.indicacoes)
        + blocoDose
        + campo("Dose máxima", ficha.doseMaxima)
        + campo("Via", ficha.via)
        + campo("Intervalo", ficha.intervalo)
        + campo("Reconstituição", ficha.reconstituicao)
        + campo("Diluição", ficha.diluicao)
        + campo("Infusão", ficha.infusao)
        + campo("Alertas pediátricos", ficha.alertasPediatricos)
        + campo("Contraindicações", ficha.contraindicacoes)
        + campo("Efeitos adversos importantes", ficha.efeitosAdversos)
        + campo("Interações importantes", ficha.interacoes)
        + campo("Ajuste na insuficiência renal", ficha.ajusteRenal)
        + campo("Ajuste na insuficiência hepática", ficha.ajusteHepatico)
        + campo("Conservação", ficha.conservacao)
        + campo("Fonte / Data de revisão", ficha.fonteRevisao);

    return `
                <div class="ficha-completa-area">
                    <button class="btn-toggle-ficha" onclick="alternarFicha('${instanceId}')">Ficha completa <span id="seta-${instanceId}">▾</span></button>
                    <div id="ficha-conteudo-${instanceId}" class="ficha-conteudo" style="display:none;">${linhas}</div>
                    ${botaoEditar}
                </div>`;
}

function alternarFicha(instanceId) {
    let conteudo = document.getElementById('ficha-conteudo-' + instanceId);
    let seta = document.getElementById('seta-' + instanceId);
    if (!conteudo) return;
    let estavaAberta = conteudo.style.display !== 'none';
    conteudo.style.display = estavaAberta ? 'none' : 'block';
    if (seta) seta.innerText = estavaAberta ? '▾' : '▴';
}

// Junta as categorias fixas do app + as categorias que a equipe criou na tela
// "🗂️ Categorias" (mesmo as que ainda não têm nenhum medicamento) + encaixa
// cada medicamento/orientação customizado na categoria/subcategoria certa.
function construirCategoriasComCustom() {
    // Clonagem rasa para nunca alterar o array original "categorias" na memória.
    let todas = categorias.map(cat => ({
        ...cat,
        patologias: cat.patologias.map(pat => ({ ...pat, remedios: pat.remedios.slice() }))
    }));
    let categoriasNovas = {}; // categoriaId -> objeto de categoria (criadas pela equipe)

    function garantirCategoriaNova(categoriaId) {
        if (todas.some(c => c.id === categoriaId)) return null; // é uma categoria fixa, nada a fazer
        if (!categoriasNovas[categoriaId]) {
            let fonte = categoriasCustomizadas[categoriaId]; // fonte "de verdade", se o documento ainda existir
            let titulo = fonte ? fonte.titulo : "(Categoria removida)";
            let icone = fonte ? (fonte.icone || "📁") : "⚠️";
            categoriasNovas[categoriaId] = {
                id: categoriaId,
                titulo: titulo,
                dotClass: "dot-personalizada",
                cor: "tarja-personalizada",
                corHex: fonte ? fonte.cor : null,
                nome: titulo,
                icone: `${icone} ${titulo}`,
                patologias: (fonte && Array.isArray(fonte.subcategorias)) ? fonte.subcategorias.map(s => ({ nome: s, remedios: [] })) : []
            };
        }
        return categoriasNovas[categoriaId];
    }

    // Primeiro, garante que TODA categoria criada pela equipe apareça (mesmo vazia,
    // sem nenhum medicamento ainda), para o admin ver que já está pronta pra usar.
    Object.keys(categoriasCustomizadas).forEach(garantirCategoriaNova);

    // Depois, encaixa cada medicamento/orientação customizado na categoria certa.
    Object.entries(medsCustomizados).forEach(([idRemedio, med]) => {
        let catAlvo = todas.find(c => c.id === med.categoriaId) || garantirCategoriaNova(med.categoriaId);
        if (!catAlvo) return; // segurança, não deveria acontecer

        let patAlvo = catAlvo.patologias.find(p => normalizar(p.nome) === normalizar(med.subcategoriaTitulo));
        if (!patAlvo) {
            patAlvo = { nome: med.subcategoriaTitulo, remedios: [] };
            catAlvo.patologias.push(patAlvo);
        }
        patAlvo.remedios.push(idRemedio);
    });

    return todas.concat(Object.values(categoriasNovas));
}

// Usado pelo formulário de cadastro para listar as subcategorias já existentes
// (fixas do app OU cadastradas pela equipe na tela de Categorias) dentro da
// categoria escolhida.
function obterSubcategoriasDe(categoriaId) {
    let nomes = [];
    let catFixa = categorias.find(c => c.id === categoriaId);
    if (catFixa) nomes.push(...catFixa.patologias.map(p => p.nome));
    let catCustom = categoriasCustomizadas[categoriaId];
    if (catCustom && Array.isArray(catCustom.subcategorias)) {
        catCustom.subcategorias.forEach(s => {
            if (!nomes.some(n => normalizar(n) === normalizar(s))) nomes.push(s);
        });
    }
    // Segurança: inclui também subcategorias já usadas por medicamentos antigos,
    // mesmo que não estejam (ou não estejam mais) na lista oficial da categoria.
    Object.values(medsCustomizados).forEach(med => {
        if (med.categoriaId === categoriaId && !nomes.some(n => normalizar(n) === normalizar(med.subcategoriaTitulo))) {
            nomes.push(med.subcategoriaTitulo);
        }
    });
    return nomes;
}

// Categorias criadas pela equipe (fora das fixas do app), para listar no formulário.
function obterCategoriasCustomizadas() {
    return Object.entries(categoriasCustomizadas).map(([id, c]) => ({ id, titulo: c.titulo, icone: c.icone, cor: c.cor }));
}

// ===================================================== 
// BUSCA TOLERANTE A ACENTO E PEQUENOS ERROS DE DIGITAÇÃO 
// ===================================================== 
function normalizar(str) {
    return (str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function distanciaLevenshtein(a, b) {
    if (a === b) return 0;
    let m = a.length, n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    let dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            let custo = a[i - 1] === b[j - 1] ? 0 : 1;
            dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + custo);
        }
    }
    return dp[m][n];
}

function cardCorrespondeABusca(keywordsNormalizadas, queryNormalizada) {
    if (queryNormalizada === "") return true;
    if (keywordsNormalizadas.includes(queryNormalizada)) return true;
    // Tolerância a erro de digitação: cada palavra da busca (>=4 letras)
    // pode ter até 1 letra diferente de alguma palavra das keywords.
    let palavrasBusca = queryNormalizada.split(/\s+/).filter(w => w.length >= 4);
    if (palavrasBusca.length === 0) return false;
    let tokensCard = keywordsNormalizadas.split(/\s+/);
    return palavrasBusca.every(pb => tokensCard.some(tc => distanciaLevenshtein(pb, tc) <= 1));
}

// Busca da Prescrição (refeita em 12/2026, pedido do Dr. Jonas): cada card ganha uma nota de relevância
// (nome que começa com o que foi digitado > nome que contém > palavra-chave que começa > palavra-chave que contém > erro de 1 letra),
// os resultados aparecem numa lista só, do mais relevante para o menos, e a tela volta para o topo dos resultados.
function notaDaBusca(nomeNorm, kwNorm, q) {
    if (!q) return 1;
    let palavras = q.split(/\s+/).filter(Boolean);
    let tokensNome = nomeNorm.split(/[^a-z0-9]+/).filter(Boolean);
    let tokensKw = kwNorm.split(/[^a-z0-9]+/).filter(Boolean);
    let total = 0;
    for (let w of palavras) {
        let n = 0;
        if (nomeNorm.startsWith(w)) n = 100;
        else if (tokensNome.some(t => t.startsWith(w))) n = 80;
        else if (w.length >= 3 && nomeNorm.includes(w)) n = 50;
        else if (tokensKw.some(t => t.startsWith(w))) n = 30;
        else if (w.length >= 4 && kwNorm.includes(w)) n = 15;
        else if (w.length >= 5 && tokensNome.concat(tokensKw).some(t => Math.abs(t.length - w.length) <= 1 && distanciaLevenshtein(w, t) <= 1)) n = 5;
        if (!n) return 0; /* toda palavra digitada precisa aparecer */
        total += n;
    }
    if (nomeNorm === q) total += 50;
    return total;
}

function filtrarMedicas() {
    let q = normalizar(document.getElementById('searchInput').value.trim()).replace(/\s+/g, ' ');
    let container = document.getElementById('app-container');
    let buscando = q !== '';
    let gruposMostrados = {}; // na busca, o card agrupado aparece uma vez só
    let achados = [];
    document.querySelectorAll('#app-container .category-group').forEach(cat => {
        let catHasVisible = false;
        let nomeCat = ((cat.querySelector('.section-header') || {}).textContent || '').replace(/›.*$/, '').trim();
        cat.querySelectorAll('.subtype-group').forEach(sub => {
            let subHasVisible = false;
            let nomeSub = ((sub.querySelector('.sub-type-title span') || sub.querySelector('.sub-type-title') || {}).textContent || '').trim();
            sub.querySelectorAll('.med-card').forEach(card => {
                if (!card.dataset.onde) card.dataset.onde = [nomeCat, nomeSub].filter(Boolean).join(' · ');
                let nota = notaDaBusca(card.getAttribute('data-nome') || '', normalizar(card.getAttribute('data-keywords') || ''), q);
                let g = card.getAttribute('data-grupo');
                if (nota && g && buscando) { if (gruposMostrados[g]) nota = 0; else gruposMostrados[g] = true; }
                card.style.display = nota ? "flex" : "none";
                card.style.order = buscando && nota ? String(-nota) : '';
                if (nota) { subHasVisible = true; catHasVisible = true; achados.push(card); }
            });
            sub.style.display = subHasVisible ? "" : "none"; // "" mantém a grade de cards do Layout B
        });
        cat.style.display = catHasVisible ? "" : "none";
    });
    if (!container) return;
    container.classList.toggle('buscando', buscando);
    let aviso = document.getElementById('buscaResumo');
    if (!aviso) {
        aviso = document.createElement('div');
        aviso.id = 'buscaResumo'; aviso.className = 'busca-resumo'; aviso.setAttribute('aria-live', 'polite');
        container.insertBefore(aviso, container.firstChild);
    }
    aviso.textContent = !buscando ? '' : achados.length
        ? `${achados.length} ${achados.length === 1 ? 'resultado' : 'resultados'}, do mais parecido para o menos parecido`
        : 'Nenhum remédio encontrado. Confira a grafia ou busque pela doença ou pelo sintoma.';
    /* volta para o topo dos resultados (antes a tela ficava onde estava e mostrava os últimos da lista) */
    if (buscando && filtrarMedicas._ultima !== q) {
        let topo = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--altura-topo')) || 0;
        let chips = document.getElementById('bottom-menu'); /* celular: a fileira de categorias fica presa no topo */
        if (chips && chips.offsetHeight && getComputedStyle(chips).position === 'sticky') topo += chips.offsetHeight;
        let y = container.getBoundingClientRect().top + window.scrollY - topo - 12;
        if (Math.abs(window.scrollY - y) > 4) window.scrollTo(0, Math.max(0, y));
    }
    filtrarMedicas._ultima = q;
}

// ===================================================== 
// ALERGIAS: destaca visualmente cards de risco             
// ===================================================== 
function medPodeConflitarComAlergia(med, termosAlergia) {
    if (termosAlergia.length === 0) return false;
    let alvo = normalizar(`${med.nome} ${med.kw}`);
    return termosAlergia.some(termo => termo.length >= 3 && alvo.includes(termo));
}

// ===================================================== 
// ALERTA DE PESO INCOMPATÍVEL COM A IDADE (heurística)     
// ===================================================== 
// Faixas aproximadas (não são fórmula clínica exata — só uma checagem de
// plausibilidade para pegar erro de digitação, ex: trocar 3,5 kg por 35 kg).
function pesoEsperadoParaIdade(idadeAnos) {
    if (idadeAnos < 1) return (idadeAnos * 12 / 2) + 4;      // meses/2 + 4
    if (idadeAnos <= 5) return (idadeAnos * 2) + 8;
    if (idadeAnos <= 12) return (idadeAnos * 3) + 7;
    return null; // acima de 12 anos, faixa é grande demais para uma heurística simples
}

function atualizarAvisoPesoIdade(p, iRaw) {
    let avisoBox = document.getElementById('avisoPesoIdade');
    if (iRaw === "" || isNaN(p) || p <= 0) { avisoBox.classList.remove('visivel'); return; }
    let idade = parseFloat(iRaw);
    let esperado = pesoEsperadoParaIdade(idade);
    if (esperado === null) { avisoBox.classList.remove('visivel'); return; }
    let desvio = Math.abs(p - esperado) / esperado;
    if (desvio > 0.5) {
        avisoBox.innerText = `⚠️ Peso informado (${p} kg) foge bastante do esperado para ${idade} ano(s) (≈ ${esperado.toFixed(1)} kg). Confira se peso e idade foram digitados corretamente antes de prescrever.`;
        avisoBox.classList.add('visivel');
    } else {
        avisoBox.classList.remove('visivel');
    }
}

// ===================================================== 
// RENDERIZAÇÃO PRINCIPAL                                   
// ===================================================== 
let instanciasRenderizadas = [];

let adminDesenhado = false;   /* se os botões de administrador já estão nos cards (atualizarVisibilidadeAdmin) */
function inicializarApp() {
    clearTimeout(timerInicializarApp); timerInicializarApp = null;   /* um redesenho agendado vira este */
    adminDesenhado = !!window.usuarioEhAdmin;
    let container = document.getElementById('app-container');
    let sidebarMenu = document.getElementById('sidebar-menu');
    let bottomMenu = document.getElementById('bottom-menu');

    instanciasRenderizadas = [];
    let contadorPorRemedio = {};

    let htmlFinal = "";
    // Item "Início" no topo da lateral (quando a tela inicial está ligada), acima de NAVEGAÇÃO (mesmo padrão da tela inicial)
    let itemInicioLateral = ((typeof inicioAtivo === 'function' && inicioAtivo()) && document.getElementById('tela-inicio'))
        ? `<button type="button" class="sidebar-link sidebar-inicio" onclick="mostrarInicio()" title="Voltar à tela inicial"><span class="dot"></span><span class="rail-ico" aria-hidden="true"><svg class="p-ic" viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/></svg></span><span class="rail-txt">Início</span><span class="rail-nome">Início</span></button>`
        : '';
    let htmlMenuSidebar = `${itemInicioLateral}<div class="nav-category-title">NAVEGAÇÃO</div>`;
    let htmlMenuBottom = "";

    let todasCategorias = construirCategoriasComCustom();

    todasCategorias.forEach(cat => {
        let corCat = cat.corHex || CORES_CATEGORIA[cat.cor] || "#0284c7";
        // --cor-cat: cor da categoria para o visual (tarja clara com faixa colorida, chips do menu de baixo).
        let estiloCor = ` style="--cor-cat:${escaparHtml(corCat)};${cat.corHex ? `background-color:${escaparHtml(cat.corHex)};` : ''}"`;
        // Computador: ao clicar na categoria, abre embaixo a lista das doenças (seções) dela.
        let subSidebar = cat.patologias.map((pat, pi) => {
            let hosp = /hospitalar/i.test(pat.nome) || SECOES_HOSPITALARES.includes(pat.nome);
            return `<button class="sidebar-sublink" onclick="irParaSecao('${cat.id}', ${pi})">${hosp ? ICONE_HOSPITAL : ''}${escaparHtml(pat.nome)}</button>`;
        }).join('');
        // Layout B: barra lateral com ícone (emoji do início de cat.icone) e rótulo curto.
        let partesIcone = String(cat.icone || '').trim().split(/\s+/);
        let emojiCat = partesIcone.length > 1 ? partesIcone[0] : '•';
        let rotuloCat = partesIcone.length > 1 ? partesIcone.slice(1).join(' ') : cat.nome;
        htmlMenuSidebar += `
                    <button class="sidebar-link" data-cat="${cat.id}" onclick="clicarCategoriaMenu('${cat.id}')" title="${escaparHtml(cat.titulo || cat.nome)}">
                        <span class="dot ${cat.dotClass || ''}"${estiloCor}></span><span class="rail-ico" aria-hidden="true">${iconeCategoria(cat.id)}</span><span class="rail-txt">${escaparHtml(rotuloCat)}</span><span class="rail-nome">${escaparHtml(cat.nome)}</span>
                    </button>
                    <div class="sidebar-sub" data-cat="${cat.id}" style="--cor-cat:${escaparHtml(cat.corHex || CORES_CATEGORIA[cat.cor] || '#0284c7')}">${subSidebar}</div>
                `;
        htmlMenuBottom += `<button class="nav-btn ${cat.cor || ''}"${estiloCor} onclick="irParaCategoria('${cat.id}')">${escaparHtml(cat.nome)}</button>`;

        // Categoria ou seção com conduta (conduta: "<id>" no menu.js): botão que abre a conduta já na
        // condução (emergência/hospital). Só aparece onde a aba Condutas existe (body.condutas-on).
        let botaoConduta = (item) => item.conduta
            ? `<button type="button" class="link-conduta" style="--cor-link:${escaparHtml(corCat)}" onclick="event.stopPropagation(); irParaConduta('${item.conduta}', 'condução')">${ICONE_LIVRO}${escaparHtml(item.condutaNome || 'Conduta passo a passo')} ›</button>` : '';
        let linkConduta = botaoConduta(cat);
        htmlFinal += `<div id="${cat.id}" class="category-group"><div class="section-header ${cat.cor || ''}${linkConduta ? ' com-link-conduta' : ''}"${estiloCor}><span>${escaparHtml(cat.titulo)}</span>${linkConduta}</div>`;

        cat.patologias.forEach((pat, pi) => {
            // Seções de uso hospitalar ganham o símbolo do hospital no início e no fim do título.
            let ehHosp = /hospitalar/i.test(pat.nome) || SECOES_HOSPITALARES.includes(pat.nome);
            let tituloPat = ehHosp ? `🏥 ${escaparHtml(pat.nome)} 🏥` : pat.nome;
            let linkPat = botaoConduta(pat), comLink = linkPat ? ' com-link-conduta' : '';
            htmlFinal += ehHosp
                ? `<div class="subtype-group" id="${cat.id}-s${pi}"><div class="sub-type-title sub-type-hosp${comLink}" style="--cor-cat:${escaparHtml(corCat)}"><span>${tituloPat}</span>${linkPat}</div>`
                : `<div class="subtype-group" id="${cat.id}-s${pi}"><div class="sub-type-title${comLink}"><span>${tituloPat}</span>${linkPat}</div>`;

            let gruposNaSecao = {};
            pat.remedios.forEach(idRemedio => {
                // Card agrupado (medicamentos/grupos.js): um card só por remédio na seção; a doença é escolhida na lista.
                let grupo = GRUPO_DO_CARD[idRemedio];
                if (grupo && !gruposNaSecao[grupo]) {
                    gruposNaSecao[grupo] = true;
                    contadorPorRemedio['grupo:' + grupo] = (contadorPorRemedio['grupo:' + grupo] || 0) + 1;
                    let oc = contadorPorRemedio['grupo:' + grupo];
                    let instanceId = 'g-' + grupo + (oc === 1 ? '' : '--' + oc);
                    instanciasRenderizadas.push({ instanceId, medKey: null, grupo, opcao: null, escolha: null, via: null });
                    htmlFinal += htmlCardGrupo(grupo, instanceId);
                    return;
                }
                if (grupo) return;
                let med = buscarMed(idRemedio);
                if (!med) {
                    console.warn(`[JR MED] Aviso: "${idRemedio}" está referenciado numa categoria mas não existe em farmaciaJR nem nos medicamentos da equipe. O card não será exibido.`);
                    return;
                }

                // Gera um sufixo -2, -3... apenas quando o mesmo remédio se repete.
                contadorPorRemedio[idRemedio] = (contadorPorRemedio[idRemedio] || 0) + 1;
                let ocorrencia = contadorPorRemedio[idRemedio];
                let instanceId = ocorrencia === 1 ? idRemedio : `${idRemedio}--${ocorrencia}`;
                instanciasRenderizadas.push({ instanceId, medKey: idRemedio });

                /* Quadro de referência (medicamentos/exames.js, referencia: true): só para conferir, sem Copiar, + Receita nem ficha */
                if (med.referencia) {
                    htmlFinal += `
                        <div id="card-${instanceId}" class="med-card ref-card" data-keywords="${escaparHtml(med.kw)}" data-nome="${escaparHtml(normalizar(med.nome))}">
                            <div class="med-header">
                                <div><span class="med-name">${escaparHtml(med.nome)}</span><span class="med-presentation">${escaparHtml(med.apres)}</span></div>
                                <div id="res-${instanceId}" class="result-box">—</div>
                            </div>
                            <div id="rec-${instanceId}" class="ref-corpo"></div>
                        </div>`;
                    return;
                }

                let badgeHtml = "";
                if (med.badge) {
                    let bClass = med.badgeSt ? `result-box ${med.badgeSt}` : "badge-teto";
                    badgeHtml = `<div class="${bClass}">${med.badge}</div>`;
                }

                let btnCopiarId = "btn-copy-" + instanceId;
                let btnCarrinhoId = "btn-cart-" + instanceId;

                let btnExcluir = (med.custom && window.usuarioEhAdmin)
                    ? `<button class="btn-excluir-custom" onclick="abrirModalEdicao('${idRemedio}')"><svg class="p-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/></svg> Editar</button> <button class="btn-excluir-custom" onclick="excluirMedicamentoCustom('${idRemedio}')"><svg class="p-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg> Remover</button>`
                    : "";

                let blocoFicha = renderizarBlocoFicha(idRemedio, instanceId);

                htmlFinal += `
                        <div id="card-${instanceId}" class="med-card" data-keywords="${escaparHtml(med.kw)}" data-nome="${escaparHtml(normalizar(med.nome))}">
                            <div class="med-header">
                                <div><span class="med-name">${ehInjetavel(med) ? ICONE_SERINGA : ""}${escaparHtml(med.nome)}</span><span class="med-presentation">${escaparHtml(med.apres)}</span></div>
                                ${med.campoExtra
                                    ? `<label class="card-campo-extra"><span class="cce-rot">${escaparHtml(med.campoExtra.rotulo)}</span><span class="cce-linha"><input id="extra-${instanceId}" type="number" inputmode="decimal" step="0.1" min="0" placeholder="${escaparHtml(med.campoExtra.placeholder || "")}" oninput="calcularTudo()"><span>${escaparHtml(med.campoExtra.unidade || "")}</span></span></label><div id="res-${instanceId}" class="result-box" hidden>—</div>`
                                    : `<div id="res-${instanceId}" class="result-box">—</div>`}
                            </div>
                            ${renderizarInfoMed(idRemedio, med)}
                            ${badgeHtml}
                            <div id="alerta-alergia-${instanceId}" style="display:none;" class="tarja-alergia">⚠️ Paciente referiu alergia compatível — confira antes de prescrever</div>
                            <div class="prescription-header-row">
                                <div class="prescription-label">${med.recLabel}</div>
                                <div class="card-actions-row">
                                    <button id="${btnCarrinhoId}" class="btn-add-carrinho" onclick="adicionarAoCarrinho('${instanceId}', '${btnCarrinhoId}')">+ Receita</button>
                                    <button id="${btnCopiarId}" class="btn-copiar" onclick="copiarTexto('${btnCopiarId}', '${instanceId}')">Copiar</button>
                                </div>
                            </div>
                            <div id="rec-${instanceId}" class="prescription-text-box">Insira o peso ou digite a idade acima.</div>
                            ${blocoFicha}
                            ${btnExcluir}
                        </div>`;
            });
            htmlFinal += `</div>`;
        });
        htmlFinal += `</div>`;
    });

    container.innerHTML = htmlFinal;
    sidebarMenu.innerHTML = htmlMenuSidebar;
    bottomMenu.innerHTML = htmlMenuBottom;
    calcularTudo();
    filtrarMedicas();
}

// =====================================================
// CARD AGRUPADO (um remédio, várias doenças: medicamentos/grupos.js)
// =====================================================
// Começa sem nada escolhido. Botões de via (IM/EV) filtram as doenças. Até 5 doenças: botões para tocar;
// mais que isso: lista que abre (pedido do Dr. Jonas). A receita é a do card da doença escolhida,
// com a linha "DOSE: ... MG/KG/DOSE" no final (só injetáveis).
const MAX_BOTOES_GRUPO = 5;
function htmlEscolhaGrupo(inst) {
    let grupo = inst.grupo, via = inst.via, instanceId = inst.instanceId;
    // Só o nome das doenças, em ordem alfabética. Sem via escolhida, doença repetida (IM e EV) leva a via no nome.
    let todas = GRUPOS_CARDS[grupo].opcoes;
    let opcoes = todas.filter(o => !via || o.via === via).slice().sort((a, b) => a.rotulo.localeCompare(b.rotulo, 'pt'));
    let nome = (o) => escaparHtml(o.rotulo) + (!via && todas.filter(x => x.rotulo === o.rotulo).length > 1 ? ` (${o.via})` : '');
    let html = opcoes.length <= MAX_BOTOES_GRUPO
        ? `<div class="grupo-chips" role="group" aria-label="Doença / patologia">${opcoes.map(o =>
            `<button type="button" class="grupo-chip${o.chave === inst.opcao ? ' on' : ''}" onclick="marcarDoencaGrupo('${instanceId}', '${o.chave}')">${nome(o)}</button>`).join('')}</div>`
        : `<select class="grupo-select${inst.opcao ? '' : ' vazio'}" aria-label="Doença / patologia" onchange="marcarDoencaGrupo('${instanceId}', this.value)">
        <option value="">Escolher doença / patologia</option>${opcoes.map(o => `<option value="${o.chave}"${o.chave === inst.opcao ? ' selected' : ''}>${nome(o)}</option>`).join('')}</select>`;
    // Doença com mais de um frasco/via: 2ª fila de botões.
    let escolhida = todas.find(o => o.chave === inst.opcao);
    if (escolhida && escolhida.variantes) {
        html += `<div class="grupo-sub">Frasco / via</div><div class="grupo-chips" role="group" aria-label="Frasco / via">${escolhida.variantes.map(v =>
            `<button type="button" class="grupo-chip${v.id === inst.escolha ? ' on' : ''}" onclick="marcarVarianteGrupo('${instanceId}', '${v.id}')">${escaparHtml(v.rotulo)}</button>`).join('')}</div>`;
    }
    return html;
}

function htmlCardGrupo(grupo, instanceId) {
    let g = GRUPOS_CARDS[grupo];
    let membros = itensDoGrupo(grupo).map(x => buscarMed(x.id)).filter(Boolean);
    let kw = [g.nome].concat(membros.map(m => `${m.nome} ${m.kw || ''}`), g.opcoes.map(o => o.rotulo)).join(' ');
    let injetavel = membros.some(m => ehInjetavel(m));
    let botoesVia = g.vias ? `<div class="grupo-vias">${g.vias.map(v =>
        `<button type="button" class="grupo-via" data-via="${v.via}" onclick="escolherViaGrupo('${instanceId}', '${v.via}')">${escaparHtml(v.rotulo)}</button>`).join('')}</div>` : '';
    let btnCopiarId = "btn-copy-" + instanceId, btnCarrinhoId = "btn-cart-" + instanceId;
    return `
                        <div id="card-${instanceId}" class="med-card med-card-grupo" data-grupo="${grupo}" data-keywords="${escaparHtml(kw)}" data-nome="${escaparHtml(normalizar(g.nome))}">
                            <div class="med-header">
                                <div><span class="med-name">${injetavel ? ICONE_SERINGA : ""}${escaparHtml(g.nome)}</span><span class="med-presentation">${escaparHtml(g.apres)}</span></div>
                                <div id="res-${instanceId}" class="result-box">—</div>
                            </div>
                            ${botoesVia}
                            <div id="opc-${instanceId}">${htmlEscolhaGrupo({ grupo, via: null, opcao: null, escolha: null, instanceId })}</div>
                            <div id="dosefonte-${instanceId}"></div>
                            <div id="badge-${instanceId}"></div>
                            <div id="alerta-alergia-${instanceId}" style="display:none;" class="tarja-alergia">⚠️ Paciente referiu alergia compatível — confira antes de prescrever</div>
                            <div class="prescription-header-row">
                                <div class="prescription-label">Texto para selecionar e copiar:</div>
                                <div class="card-actions-row">
                                    <button id="${btnCarrinhoId}" class="btn-add-carrinho" onclick="adicionarAoCarrinho('${instanceId}', '${btnCarrinhoId}')">+ Receita</button>
                                    <button id="${btnCopiarId}" class="btn-copiar" onclick="copiarTexto('${btnCopiarId}', '${instanceId}')">Copiar</button>
                                </div>
                            </div>
                            <div id="rec-${instanceId}" class="prescription-text-box">Escolha a doença / patologia acima.</div>
                            <div id="ficha-${instanceId}"></div>
                        </div>`;
}

function escolherViaGrupo(instanceId, via) {
    let inst = instanciasRenderizadas.find(i => i.instanceId === instanceId);
    if (!inst) return;
    inst.via = inst.via === via ? null : via; // tocar de novo tira o filtro
    document.querySelectorAll(`#card-${instanceId} .grupo-via`).forEach(b => b.classList.toggle('on', b.dataset.via === inst.via));
    let aindaExiste = inst.opcao && GRUPOS_CARDS[inst.grupo].opcoes.some(o => o.chave === inst.opcao && (!inst.via || o.via === inst.via));
    if (!aindaExiste) { inst.opcao = null; inst.escolha = null; }
    // Via com uma opção só (ex.: ondansetrona EV/IM): já marca, sem precisar tocar na doença.
    let daVia = inst.via ? GRUPOS_CARDS[inst.grupo].opcoes.filter(o => o.via === inst.via) : [];
    if (daVia.length === 1 && daVia[0].id) { inst.opcao = daVia[0].chave; inst.escolha = daVia[0].id; }
    atualizarCardGrupo(inst);
}

// Toca na doença (tocar de novo desmarca). Doença com variantes espera a escolha do frasco/via.
function marcarDoencaGrupo(instanceId, chave) {
    let inst = instanciasRenderizadas.find(i => i.instanceId === instanceId);
    if (!inst) return;
    inst.opcao = (chave && chave !== inst.opcao) ? chave : null;
    let o = inst.opcao && GRUPOS_CARDS[inst.grupo].opcoes.find(x => x.chave === inst.opcao);
    inst.escolha = o && o.id ? o.id : null;
    atualizarCardGrupo(inst);
}

function marcarVarianteGrupo(instanceId, id) {
    let inst = instanciasRenderizadas.find(i => i.instanceId === instanceId);
    if (!inst) return;
    inst.escolha = inst.escolha === id ? null : id;
    atualizarCardGrupo(inst);
}

function atualizarCardGrupo(inst) {
    let instanceId = inst.instanceId;
    let caixa = document.getElementById('opc-' + instanceId);
    if (caixa) caixa.innerHTML = htmlEscolhaGrupo(inst);
    let med = inst.escolha && buscarMed(inst.escolha);
    let quadro = document.getElementById('dosefonte-' + instanceId);
    if (quadro) quadro.innerHTML = med ? htmlDoseFonte(inst.escolha, med) : '';
    let badge = document.getElementById('badge-' + instanceId);
    if (badge) badge.innerHTML = med && med.badge ? `<div class="badge-teto">${med.badge}</div>` : '';
    let ficha = document.getElementById('ficha-' + instanceId);
    if (ficha) ficha.innerHTML = med ? renderizarBlocoFicha(inst.escolha, instanceId) : '';
    calcularTudo();
}

function calcularCardGrupo(inst, p, iRaw, invalido, termosAlergia) {
    let id = inst.instanceId;
    let resBox = document.getElementById('res-' + id), recBox = document.getElementById('rec-' + id);
    let cardBox = document.getElementById('card-' + id), alertaBox = document.getElementById('alerta-alergia-' + id);
    if (!resBox || !recBox) return;
    let g = GRUPOS_CARDS[inst.grupo];
    if (alertaBox && cardBox) {
        let conflita = medPodeConflitarComAlergia({ nome: g.nome, kw: cardBox.getAttribute('data-keywords') }, termosAlergia);
        alertaBox.style.display = conflita ? "inline-block" : "none";
        cardBox.classList.toggle('alerta-alergia', conflita);
    }
    let med = inst.escolha && buscarMed(inst.escolha);
    if (!med) { resBox.innerText = "—"; recBox.innerText = inst.opcao ? "Escolha o frasco / via acima." : "Escolha a doença / patologia acima."; return; }
    if (invalido && !med.ignoraPeso) { resBox.innerText = "—"; recBox.innerText = "Insira o peso ou digite a idade acima."; return; }
    try {
        let calc = med.calc(p, iRaw);
        let achado = acharNoGrupo(inst.grupo, inst.escolha);
        let dose = achado && (achado.variante ? achado.variante.dose : achado.opcao.dose);
        // Injetáveis: a linha "DOSE: X MG/KG/DOSE" vai no final da receita copiada. Via oral: sem essa linha.
        let texto = String(calc.r).replace(/\s+$/, '');
        if (typeof dose === 'function') texto += '\n\n' + dose(p, iRaw, calc);
        resBox.innerText = med.badgeSt ? (med.badge || calc.v) : calc.v;
        recBox.innerText = texto;
    } catch (e) {
        resBox.innerText = "Erro";
        recBox.innerText = "Erro de cálculo.";
    }
}

// Mede a altura real do cabeçalho e do painel fixo (que muda com A-/A+, com o aviso de peso
// e com a largura da tela) e guarda em variáveis CSS usadas pelo menu lateral e pela rolagem.
function atualizarAlturaTopo() {
    let header = document.querySelector('.header-banner');
    let painel = document.querySelector('.control-panel');
    if (!header || !painel) return;
    let hHeader = header.getBoundingClientRect().height;
    let hPainel = painel.getBoundingClientRect().height;
    document.documentElement.style.setProperty('--altura-header', hHeader + 'px');
    document.documentElement.style.setProperty('--altura-topo', (hHeader + hPainel) + 'px');
}
window.addEventListener('resize', atualizarAlturaTopo);
window.addEventListener('load', atualizarAlturaTopo);
if (window.ResizeObserver) {
    let observadorTopo = new ResizeObserver(atualizarAlturaTopo);
    document.addEventListener('DOMContentLoaded', () => {
        ['.header-banner', '.control-panel'].forEach(sel => { let el = document.querySelector(sel); if (el) observadorTopo.observe(el); });
        atualizarAlturaTopo();
    });
}

// Medicação injetável (EV, IM, IV/IO, infusão em BIC, hemoderivados): detectada pelo texto da receita
// de um paciente de exemplo. Nebulizações e inalatórios não entram.
function ehInjetavel(med) {
    if (med._injetavel !== undefined) return med._injetavel;
    let texto = "";
    try { texto = String((med.calc && med.calc(20, "5").r) || ""); } catch (e) {}
    let t = texto.toUpperCase();
    med._injetavel = !/^(NEBULIZA|VIA INALAT|USO INALAT|ORIENTA)/.test(t.trim())
        && /ENDOVENOS|INTRAMUSCULAR|\bIV\b|\bEV\b|\bIM\b|INFUS|INFUND|\bBIC\b|HEMOTRANSFUS|VEN[ÓO]CLISE/.test(t);
    return med._injetavel;
}

// Menu de navegação: vai direto para a categoria (sem rolar) e a tarja pisca uma vez.
function piscarElemento(el) {
    if (!el) return;
    el.classList.remove('piscar');
    void el.offsetWidth; // reinicia a animação se clicar de novo no mesmo lugar
    el.classList.add('piscar');
}
function irParaCategoria(id) {
    let cat = document.getElementById(id);
    if (!cat) return;
    cat.scrollIntoView({ behavior: 'instant', block: 'start' });
    piscarElemento(cat.querySelector('.section-header'));
    // Menu lateral (computador): abre a lista de doenças só desta categoria.
    document.querySelectorAll('.sidebar-sub, .sidebar-link').forEach(el => el.classList.toggle('aberto', el.dataset.cat === id));
}
// Barra inferior do celular: Prescrição / Condutas.
function irParaModo(modo) {
    if (typeof trocarModo === 'function' && document.getElementById('area-condutas')) trocarModo(modo);
    else window.scrollTo(0, 0);
}
// Menu lateral: clicar de novo na categoria aberta fecha a lista de doenças.
function clicarCategoriaMenu(id) {
    let sub = document.querySelector(`.sidebar-sub[data-cat="${id}"]`);
    if (sub && sub.classList.contains('aberto')) {
        document.querySelectorAll(`[data-cat="${id}"]`).forEach(el => el.classList.remove('aberto'));
        return;
    }
    irParaCategoria(id);
}
function irParaSecao(catId, i) {
    let sec = document.getElementById(catId + '-s' + i);
    if (!sec) return;
    sec.scrollIntoView({ behavior: 'instant', block: 'start' });
    piscarElemento(sec.querySelector('.sub-type-title'));
    document.querySelectorAll('.sidebar-sublink').forEach(b => b.classList.remove('ativo'));
    let sub = document.querySelector(`.sidebar-sub[data-cat="${catId}"]`);
    if (sub && sub.children[i]) sub.children[i].classList.add('ativo');
}

// Seringa com líquido vermelho (desenho próprio, igual em qualquer aparelho) para medicações injetáveis.
// Ícones de traço das categorias (padrão visual 12/2026: sem emoji na interface; mesmo desenho em qualquer celular)
const ICONES_CATEGORIA = {
    'cat-exame-fisico': '<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
    'cat-sinais-vitais': '<path d="M3 12h4l2-5 3 10 2-5h7"/>',
    'cat-exames': '<path d="M9 3h6M10 3v7l-5 8.5A2 2 0 0 0 6.7 21h10.6a2 2 0 0 0 1.7-2.5L14 10V3"/><path d="M7.5 15h9"/>',
    'cat-sintomaticos': '<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',
    'cat-vomitos': '<path d="M12 3c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11z"/>',
    'cat-antialergicos': '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    'cat-respiratorio': '<path d="M12 4v8M12 12c-2 1-3 2.5-3 5v2.5c0 1-1 1.5-2 1.5-2 0-3-2-3-5 0-4 2-8 5-9"/><path d="M12 12c2 1 3 2.5 3 5v2.5c0 1 1 1.5 2 1.5 2 0 3-2 3-5 0-4-2-8-5-9"/>',
    'cat-antibioticos': '<rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-45 12 12)"/><path d="m8.5 8.5 7 7"/>',
    'cat-rsi': '<path d="M9 3v8a5 5 0 0 0 10 0V8"/><path d="M19 8a2 2 0 1 0 0-4"/><path d="M6 3h6"/>',
    'cat-pals': '<path d="M20.8 8.6a5 5 0 0 0-8.8-3.2 5 5 0 0 0-8.8 3.2c0 5.4 8.8 11.4 8.8 11.4s8.8-6 8.8-11.4z"/><path d="M3.5 12h4l1.5-3 3 6 1.5-3h7"/>',
    'cat-neuro': '<path d="M12 5a3 3 0 0 0-5.5-1.6A3 3 0 0 0 4 8a3 3 0 0 0 0 5 3 3 0 0 0 3 4.5A3 3 0 0 0 12 19z"/><path d="M12 5a3 3 0 0 1 5.5-1.6A3 3 0 0 1 20 8a3 3 0 0 1 0 5 3 3 0 0 1-3 4.5A3 3 0 0 1 12 19z"/>',
    'cat-urinario': '<path d="M12 3c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
    'cat-diarreia': '<path d="M8 3v5c0 2-3 3-3 7a6 6 0 0 0 6 6h2a5 5 0 0 0 0-10h-1a3 3 0 0 1-3-3V3"/>',
    'cat-pele': '<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="M10 10h.01M14 14h.01M12 12h.01"/>',
    'cat-cad': '<path d="M12 3c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11z"/><path d="M12 11v6M9 14h6"/>',
    'cat-especialidades': '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
};
function iconeCategoria(id) { return `<svg class="p-ic" viewBox="0 0 24 24" aria-hidden="true">${ICONES_CATEGORIA[id] || '<circle cx="12" cy="12" r="4"/>'}</svg>`; }
const ICONE_HOSPITAL = '<svg class="p-ic p-ic-mini" viewBox="0 0 24 24" aria-label="hospitalar"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 7v6M9 10h6M9 21v-4h6v4"/></svg> ';
const ICONE_LIVRO = '<svg class="p-ic p-ic-mini" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/></svg> ';
const ICONE_SERINGA = '<span class="icone-injetavel" title="Medicação injetável"><svg viewBox="0 0 24 24" aria-hidden="true"><g transform="rotate(45 12 12)"><rect x="10.6" y="0.5" width="2.8" height="2.2" rx="0.6" fill="#475569"/><rect x="11.4" y="2.6" width="1.2" height="3" fill="#64748b"/><rect x="8" y="5.4" width="8" height="1.6" rx="0.6" fill="#475569"/><rect x="9" y="7" width="6" height="11" rx="1" fill="#f8fafc" stroke="#475569" stroke-width="1.1"/><rect x="9.6" y="10" width="4.8" height="7.4" rx="0.4" fill="#dc2626"/><path d="M10 9.4h1.4M10 12h1.4M10 14.6h1.4" stroke="#475569" stroke-width="0.7"/><rect x="11.2" y="18" width="1.6" height="1.6" fill="#475569"/><rect x="11.75" y="19.6" width="0.5" height="4" fill="#94a3b8"/></g></svg></span> ';

// Seções de uso hospitalar cujo título não tem a palavra "Hospitalar" (também ganham o 🏥 e o destaque).
const SECOES_HOSPITALARES = [
    "Escolha de Material e Dispositivos", "Pré-medicação e Indução em Bólus", "Manutenção por Infusão Contínua", // RSI
    "Parada e Arritmias", // PALS
    "Crise Convulsiva Aguda", // Neuro
    "Correção de Potássio e Sódio", // TGI
    "Expansão, Hidratação e Potássio", "Insulina EV e Transição para SC", "Complicações: Edema Cerebral, Acidose Grave e Hipoglicemia" // CAD
];

// Cor de cada categoria (a mesma da tarja), usada nos títulos de uso hospitalar.
const CORES_CATEGORIA = {
    "tarja-exame": "#0d9488", "tarja-sintomaticos": "#dc2626", "tarja-respiratorio": "#0284c7",
    "tarja-antibioticos": "#16a34a", "tarja-rsi": "#4f46e5", "tarja-urinario": "#d97706",
    "tarja-diarreia": "#0891b2", "tarja-pele": "#db2777", "tarja-neuro": "#7c3aed",
    "tarja-alergias": "#c026d3", "tarja-especialidades": "#0d9488", "tarja-cad": "#be123c", "tarja-personalizada": "#334155"
};

/* Idade digitada em dias, meses ou anos; os cálculos recebem sempre em anos (texto).
   ÚNICO jeito de ler a idade do paciente em qualquer tela: ler #idadeInput direto ignora a caixinha (3 meses vira 3 anos). */
function idadeComoAnos() {
    let raw = document.getElementById('idadeInput').value;
    if (raw === "") return "";
    let n = parseFloat(raw);
    if (isNaN(n) || n < 0) return "";
    let unidade = (document.getElementById('idadeUnidade') || {}).value || "anos";
    let anos = unidade === "dias" ? n / 365.25 : unidade === "meses" ? n / 12 : n;
    return String(anos);
}

/* A mesma idade com até 2 casas, para preencher campos "Idade (anos)" (calculadoras, ventilador). Corta, não arredonda para cima. */
function idadeAnosCurta() {
    let anos = idadeComoAnos();
    return anos === "" ? "" : String(Math.floor(parseFloat(anos) * 100 + 1e-6) / 100);
}

/* Ao sair do campo: NÃO muda o número nem a unidade que a pessoa digitou (sem arredondar). Só recalcula. */
function ajustarUnidadeIdade() { calcularTudo(); }

function calcularTudo() {
    calcularTudoSemTrava();
    /* trava os botões de todo card cujo texto não é receita (aviso de idade/peso ou falta de dado) */
    instanciasRenderizadas.forEach(inst => travarBotoesCard(document.getElementById('card-' + inst.instanceId), (document.getElementById('rec-' + inst.instanceId) || {}).innerText));
    /* peso, idade, caixinha dias/meses/anos ou "Novo paciente": as condutas e as ferramentas delas também se refazem */
    document.dispatchEvent(new CustomEvent('jr-paciente'));
}
function calcularTudoSemTrava() {
    let pRaw = document.getElementById('pesoInput').value;
    let p = parseFloat(pRaw);
    let iRaw = idadeComoAnos();
    let invalido = isNaN(p) || p <= 0 || pRaw === "";

    atualizarAvisoPesoIdade(p, iRaw);

    let termosAlergia = normalizar(document.getElementById('alergiaInput').value)
        .split(",").map(t => t.trim()).filter(t => t.length > 0);

    instanciasRenderizadas.forEach((inst) => {
        let { instanceId, medKey } = inst;
        if (inst.grupo) { calcularCardGrupo(inst, p, iRaw, invalido, termosAlergia); return; }
        let med = buscarMed(medKey);
        let resBox = document.getElementById('res-' + instanceId);
        let recBox = document.getElementById('rec-' + instanceId);
        let cardBox = document.getElementById('card-' + instanceId);
        let alertaBox = document.getElementById('alerta-alergia-' + instanceId);
        if (!med || !resBox || !recBox) return;

        if (alertaBox && cardBox) {
            let conflita = medPodeConflitarComAlergia(med, termosAlergia);
            alertaBox.style.display = conflita ? "inline-block" : "none";
            cardBox.classList.toggle('alerta-alergia', conflita);
        }

        /* Quadro de referência: a tabela é montada pelo próprio arquivo (só números dele), por isso innerHTML */
        if (med.referencia) {
            let c = med.calc(p, iRaw);
            resBox.innerText = c.v;
            recBox.innerHTML = c.html;
            return;
        }

        if (invalido && !med.ignoraPeso) {
            if (!med.badgeSt) resBox.innerText = "—";
            recBox.innerText = "Insira o peso ou digite a idade acima.";
            return;
        }

        try {
            /* campoExtra: caixinha própria do card (ex.: HCO₃ no bicarbonato da CAD), passada como 3º argumento do calc */
            let extra = med.campoExtra ? ((document.getElementById('extra-' + instanceId) || {}).value || "") : undefined;
            let calc = med.calc(p, iRaw, extra);
            if (!med.badgeSt) resBox.innerText = calc.v;
            recBox.innerText = calc.r;
        } catch (e) {
            resBox.innerText = "Erro";
            recBox.innerText = "Erro de cálculo.";
        }
    });
}

// ===================================================== 
// NOVO PACIENTE                                            
// ===================================================== 
function novoPaciente() {
    document.getElementById('pesoInput').value = "";
    document.getElementById('idadeInput').value = "";
    if (document.getElementById('idadeUnidade')) document.getElementById('idadeUnidade').value = "anos";
    document.getElementById('alergiaInput').value = "";
    document.getElementById('searchInput').value = "";
    document.querySelectorAll('.card-campo-extra input').forEach(c => { c.value = ""; });
    carrinhoPrescricao = [];
    atualizarCarrinhoUI();
    filtrarMedicas();
    calcularTudo();
}

// ===================================================== 
// CARRINHO DE PRESCRIÇÃO                                   
// ===================================================== 
let carrinhoPrescricao = []; // { nome, apres, texto }

// No computador (≥ 1024 px) a receita fica fixa à direita e só aparece com 1 item ou mais: quando ela
// aparece ou some, a coluna dos cards muda de largura, os cards mudam de altura e a página "pulava"
// para outra categoria (bug relatado pelo Dr. Jonas em TGI → tela ia para Urinário).
// manterNaTela() guarda onde o card estava na tela, faz a mudança e devolve a rolagem para o mesmo ponto.
function manterNaTela(ancora, mudar) {
    if (!ancora) { mudar(); return; }
    let alvo = ancora.getBoundingClientRect().top;
    mudar();
    let corrigir = () => {
        if (!document.body.contains(ancora)) return;
        let dif = ancora.getBoundingClientRect().top - alvo;
        if (Math.abs(dif) > 1) window.scrollBy(0, dif);
    };
    corrigir();
    let fim = performance.now() + 600; /* repete enquanto a fonte e as imagens terminam de acomodar */
    let seguir = () => { corrigir(); if (performance.now() < fim) requestAnimationFrame(seguir); };
    requestAnimationFrame(seguir);
}
// Primeiro card visível abaixo do cabeçalho (âncora quando o clique foi na própria receita).
function cardVisivelNaTela() {
    let topo = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--altura-topo')) || 0;
    return [...document.querySelectorAll('.med-card')].find(c => { let r = c.getBoundingClientRect(); return r.height > 0 && r.bottom > topo + 10; }) || null;
}

// Via da receita (cabeçalho do grupo na receita copiada) = 1ª linha do texto do card, quando ela indica a via.
function viaDaReceita(textoCompleto, med) {
    let primeiraLinha = textoCompleto.split('\n')[0].trim();
    let primeiraLinhaUpper = primeiraLinha.toUpperCase();
    if (primeiraLinhaUpper.startsWith("USO") ||
        primeiraLinhaUpper.startsWith("VIA") ||
        primeiraLinhaUpper.includes("NEBULIZAÇÃO") ||
        primeiraLinhaUpper.includes("VENÓCLISE") ||
        primeiraLinhaUpper.includes("DISPOSITIVOS") ||
        primeiraLinhaUpper.includes("ORIENTAÇÕES")) return primeiraLinha;
    /* remédio da equipe cadastrado sem cabeçalho */
    if (med && med.custom && med._regra && med._regra.via) return `USO ${med._regra.via.toUpperCase()}`;
    return "USO ORAL"; /* padrão de segurança */
}

        function adicionarAoCarrinho(instanceId, btnId) {
    let inst = instanciasRenderizadas.find(i => i.instanceId === instanceId);
    let med = buscarMed(inst && (inst.grupo ? inst.escolha : inst.medKey));
    let recBox = document.getElementById('rec-' + instanceId);
    if (inst && inst.grupo && !inst.escolha) { alert("Escolha a doença/patologia (e o frasco, se pedir) no card."); return; }
    if (!med || !recBox) return;

    // Extrai o texto gerado
    let textoCompleto = textoDaCaixa(recBox).trim();
    if (textoNaoPrescreve(textoCompleto)) { alert(AVISO_NAO_PRESCREVE.replace("copiado", "posto na receita")); return; }
    let cabecalhoVia = viaDaReceita(textoCompleto, med);

    let nomeItem = med.nome;
    if (inst && inst.grupo) {
        let a = acharNoGrupo(inst.grupo, inst.escolha);
        nomeItem = `${GRUPOS_CARDS[inst.grupo].nome} (${a ? a.opcao.rotulo + (a.variante ? ' · ' + a.variante.rotulo : '') : ''})`;
    }
    carrinhoPrescricao.push({ nome: nomeItem, apres: med.apres, texto: textoCompleto, via: cabecalhoVia });

    let botao = document.getElementById(btnId);
    let original = botao.innerHTML;
    botao.innerHTML = "✓ Na receita";
    botao.classList.add("adicionado");
    setTimeout(() => { botao.innerHTML = original; botao.classList.remove("adicionado"); }, 1200);

    manterNaTela(document.getElementById('card-' + instanceId) || botao, atualizarCarrinhoUI);
}

function removerDoCarrinho(index) {
    carrinhoPrescricao.splice(index, 1);
    manterNaTela(cardVisivelNaTela(), atualizarCarrinhoUI);
}

function limparCarrinho() {
    carrinhoPrescricao = [];
    manterNaTela(cardVisivelNaTela(), atualizarCarrinhoUI);
}

function atualizarCarrinhoUI() {
    let fab = document.getElementById('btnAbrirCarrinho');
    let badge = document.getElementById('cartBadgeCount');
    badge.innerText = carrinhoPrescricao.length;
    fab.classList.toggle('visivel', carrinhoPrescricao.length > 0);

    if (typeof atalhosAtualizarReceita === 'function') atalhosAtualizarReceita(); /* janela de ⚡ Atalhos */
    let lista = document.getElementById('listaCarrinho');
    document.body.classList.toggle('receita-vazia', carrinhoPrescricao.length === 0);
    if (carrinhoPrescricao.length === 0) {
        // Receita vazia: some sem mensagem (no celular fecha a janela; no computador o painel some).
        lista.innerHTML = "";
        let modal = document.getElementById('modalCarrinho');
        if (modal) modal.classList.remove('aberto');
        return;
    }
    let html = `<div class="cart-itens">`;
    carrinhoPrescricao.forEach((item, idx) => {
        html += `
                <div class="cart-item">
                    <div class="cart-item-header">
                        <span class="cart-item-nome">${idx + 1}. ${item.nome}</span>
                        <button class="btn-remover-item" onclick="removerDoCarrinho(${idx})">Remover</button>
                    </div>
                    <div class="cart-item-texto">${item.texto}</div>
                </div>`;
    });
    html += `</div><div class="cart-acoes">`;
    html += `<button class="btn-copiar-receita-completa" onclick="copiarReceitaCompleta()">Copiar receita completa (${carrinhoPrescricao.length} itens)</button>`;
    html += `<button class="btn-limpar-carrinho" onclick="limparCarrinho()"><svg class="p-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg> Limpar receita</button></div>`;
    lista.innerHTML = html;
}

// Texto da receita completa (itens agrupados pela via). Usado aqui e na janela de ⚡ Atalhos.
function textoReceitaCompleta() { return textoReceitaDeItens(carrinhoPrescricao); }
// Monta a receita (agrupada pela via) de uma lista { texto, via }: a do carrinho ou a de uma prescrição pronta (⚡ Atalhos).
function textoReceitaDeItens(itens) {
    // Agrupar itens pela via exata que capturamos
    let porVia = {};
    itens.forEach(item => {
        let via = item.via || "USO ORAL";
        if (!porVia[via]) porVia[via] = [];
        porVia[via].push(item.texto);
    });

    // Montar receita agrupada
    // Ordena alfabeticamente, mas as orientações vão sempre por último (depois das medicações)
    let ehOrientacao = v => v.toUpperCase().includes("ORIENTAÇÕES");
    let vias = Object.keys(porVia).sort((a, b) => (ehOrientacao(a) - ehOrientacao(b)) || a.localeCompare(b));
    let texto = vias.map(via => {
        let items = porVia[via];
        let linhas = [via]; // O cabeçalho (ex: USO TÓPICO, VIA ENDOVENOSA)

        items.forEach((itemTexto, idx) => {
            let linhasItem = itemTexto.trim().split('\n');
            
            // Removemos a 1ª linha do texto do remédio se for igual ao cabeçalho da via (para não duplicar)
            let primeira = linhasItem[0].trim().toUpperCase();
            if (primeira === via.toUpperCase() || primeira.startsWith("USO ") || primeira.startsWith("VIA ") || primeira.includes("NEBULIZAÇÃO")) {
                linhasItem.shift(); 
            }
            
            // Remove linhas em branco que sobraram no começo
            while(linhasItem.length > 0 && linhasItem[0].trim() === "") {
                linhasItem.shift();
            }

            let textoLimpo = linhasItem.join('\n').trim();
            
            // Remove a numeração antiga ("1) ", "2) ", etc)
            textoLimpo = textoLimpo.replace(/^\d+\)\s*/, '');

            // Adiciona a nova numeração (1, 2, 3...) reiniciando dentro de cada grupo.
            // Orientações não são numeradas (pedido do Dr. Jonas): ficava "1) - Agravamento...".
            linhas.push(ehOrientacao(via) ? textoLimpo : `${idx + 1}) ${textoLimpo}`);
        });

        return linhas.join('\n\n'); // Espaçamento duplo entre as medicações de um grupo
    }).join('\n\n'); // Entre vias diferentes: só uma linha em branco, sem traço
    return texto;
}

function copiarReceitaCompleta() {
    let texto = textoReceitaCompleta();

    navigator.clipboard.writeText(texto).then(() => {
        let btn = document.querySelector('.btn-copiar-receita-completa');
        if(btn) {
            let original = btn.innerText;
            btn.innerText = "✓ Copiado!";
            setTimeout(() => btn.innerText = original, 1500);
        }
    }).catch(() => alert("Erro ao copiar."));
}

// ===================================================== 
// MODO ESCURO E TAMANHO DA FONTE (preferência por aparelho)
// ===================================================== 
// Tema: claro, escuro ou automático (segue o aparelho). Escolhido no Menu (12/2026).
const temaDoAparelho = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
function temaSalvo() { try { let t = localStorage.getItem('jrmed_tema'); return t === 'escuro' || t === 'auto' ? t : 'claro'; } catch (e) { return 'claro'; } }
function aplicarTemaSalvo() {
    let tema = temaSalvo(), escuro = tema === 'escuro' || (tema === 'auto' && !!temaDoAparelho && temaDoAparelho.matches);
    document.documentElement.setAttribute('data-theme', escuro ? 'dark' : 'light');
    document.querySelectorAll('#escolhaTema [data-tema]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tema === tema ? 'true' : 'false'));
}
function escolherTema(tema) {
    try { localStorage.setItem('jrmed_tema', tema); } catch (e) { }
    aplicarTemaSalvo();
}
if (temaDoAparelho && temaDoAparelho.addEventListener) temaDoAparelho.addEventListener('change', aplicarTemaSalvo);

/* Tamanho do texto em degraus fixos de 10% (90% a 130%), sempre passando pelo 100%. Antes o mínimo era 85% e, depois de bater
   nele, a conta seguia de 5 em 5 (95%, 105%...) sem nunca voltar a 100% (relato do Dr. Jonas, 12/2026): o valor salvo é
   arredondado para o degrau mais próximo. */
function nivelFonteSalvo() {
    let n = parseFloat((function () { try { return localStorage.getItem('jrmed_fonte'); } catch (e) { return null; } })() || "1");
    if (!(n > 0)) n = 1;
    return Math.min(1.3, Math.max(0.9, Math.round(n * 10) / 10));
}
function aplicarFonteSalva() {
    let nivel = nivelFonteSalvo();
    document.body.style.zoom = nivel; // suportado por Chrome/Edge/Safari mobile, base do público-alvo deste app
    let valor = document.getElementById('fonteValor');
    if (valor) valor.innerText = Math.round(nivel * 100) + '%';
}
function ajustarFonte(delta) {
    let nivel = Math.min(1.3, Math.max(0.9, Math.round((nivelFonteSalvo() + delta) * 10) / 10));
    try { localStorage.setItem('jrmed_fonte', nivel); } catch (e) { }
    aplicarFonteSalva();
}

// Menu lateral (computador): com o mouse em cima dele, a rodinha nunca rola a página,
// mesmo quando o menu inteiro cabe na tela (o CSS "overscroll-behavior" cobre o resto).
document.addEventListener('DOMContentLoaded', () => {
    const menu = document.getElementById('sidebar-menu');
    if (!menu) return;
    menu.addEventListener('wheel', e => {
        if (menu.scrollHeight <= menu.clientHeight + 1) e.preventDefault();
    }, { passive: false });
});


// Tecla Tab no computador (pedido do Dr. Jonas, 12/2026): peso → idade → caixa de busca dos remédios.
// Sem isso, o Tab saía da idade para a unidade e depois para outros campos. Shift+Tab na busca volta para a idade.
document.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Tab' || !window.matchMedia('(min-width: 850px)').matches) return;
    let busca = document.getElementById('searchInput'), idade = document.getElementById('idadeInput');
    if (!busca || !idade || !busca.offsetParent || !idade.offsetParent) return;
    if (!ev.shiftKey && ev.target === idade) { ev.preventDefault(); busca.focus(); busca.select(); }
    else if (ev.shiftKey && ev.target === busca) { ev.preventDefault(); idade.focus(); idade.select(); }
});

// Celular: alergias abrem ao tocar no triângulo (padrão visual 12/2026, css/padrao.css). Com alergia digitada, o botão fica vermelho e o campo aberto.
(function instalarBotaoAlergia() {
    let campo = document.getElementById('alergiaInput'), painel = document.querySelector('#aplicativo-principal .control-panel');
    if (!campo || !painel || document.getElementById('btnAlergiaToggle')) return;
    let b = document.createElement('button');
    b.type = 'button'; b.id = 'btnAlergiaToggle'; b.title = 'Alergias do paciente'; b.setAttribute('aria-label', 'Alergias do paciente');
    b.innerHTML = '<svg class="p-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/></svg>';
    campo.parentNode.insertBefore(b, campo);
    let atualizar = () => {
        let tem = campo.value.trim() !== '';
        b.classList.toggle('tem-alergia', tem);
        if (tem) painel.classList.add('alergia-aberta');
        b.setAttribute('aria-expanded', painel.classList.contains('alergia-aberta') ? 'true' : 'false');
    };
    b.addEventListener('click', () => {
        let abrir = !painel.classList.contains('alergia-aberta') || campo.value.trim() !== '';
        painel.classList.toggle('alergia-aberta', abrir);
        if (abrir) campo.focus();
        atualizar();
    });
    campo.addEventListener('input', atualizar);
    campo.addEventListener('change', atualizar);
    atualizar();
})();
