// =====================================================
// ÁREA "📖 CONDUTAS"
// Cada doença fica no seu próprio arquivo (condutas/<doenca>.js)
// e se registra com registrarConduta({...}). As medicações são
// os mesmos cards da prescrição (farmaciaJR): a dose é calculada
// com o peso/idade digitados no topo, nunca repetida aqui.
// =====================================================
// Enquanto for false, a aba 📖 Condutas só aparece na versão de teste (/teste/).
// Para liberar as condutas para toda a equipe, trocar para true.
const CONDUTAS_LIBERADAS = true;

const condutasJR = {};
let modoAtual = "prescricao";
let condutaAberta = null;

function registrarConduta(c) { condutasJR[c.id] = c; }

function escCond(t) { return String(t).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch])); }

function montarEstruturaCondutas() {
    let painel = document.querySelector('#aplicativo-principal .control-panel');
    let layout = document.querySelector('#aplicativo-principal .app-layout');
    if (!painel || !layout || document.getElementById('abasModo')) return;
    if (!CONDUTAS_LIBERADAS && !MODO_TESTE) return; // site oficial: só a Prescrição
    document.body.classList.add('condutas-on'); // mostra os links "Conduta passo a passo" das tarjas

    let abas = document.createElement('div');
    abas.id = 'abasModo';
    abas.className = 'abas-modo';
    abas.innerHTML = `
        <button type="button" data-modo="prescricao" class="aba-modo ativa">Prescrição</button>
        <button type="button" data-modo="condutas" class="aba-modo">Condutas</button>`;
    let slot = document.getElementById('slotAbas'); // Layout B: abas no cabeçalho
    if (slot) slot.appendChild(abas); else painel.insertBefore(abas, painel.firstChild);
    abas.querySelectorAll('.aba-modo').forEach(b => b.addEventListener('click', () => trocarModo(b.dataset.modo)));

    // Cabeçalho (computador): sem a troca Prescrição/Condutas. Na tela de Condutas aparece o botão
    // "Prescrição" ao lado do Menu; Condutas fica no Menu (☰), na seção Telas.
    let btnPresc = document.createElement('button');
    btnPresc.type = 'button'; btnPresc.id = 'btnIrPrescricao'; btnPresc.className = 'btn-config btn-ir-prescricao';
    btnPresc.title = 'Voltar para a Prescrição';
    btnPresc.innerHTML = (typeof inIcone === 'function' ? inIcone('pilula') : '') + '<span class="btn-config-texto">Prescrição</span>';
    btnPresc.addEventListener('click', () => trocarModo('prescricao'));
    let btnMenu = document.getElementById('btnAbrirConfig');
    if (btnMenu) btnMenu.parentNode.insertBefore(btnPresc, btnMenu);

    let drawer = document.querySelector('#painelConfig .config-rodape') || document.getElementById('painelConfig');
    let secaoTelas = document.createElement('div');
    secaoTelas.className = 'config-secao';
    secaoTelas.innerHTML = `<div class="config-secao-titulo">Telas</div>
<button type="button" id="btnIrCondutas" class="config-acao"><svg class="p-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/></svg> Condutas</button>`;
    let primeiraSecao = document.querySelector('#painelConfig .config-secao');
    if (primeiraSecao) primeiraSecao.parentNode.insertBefore(secaoTelas, primeiraSecao);
    else if (drawer) drawer.parentNode.insertBefore(secaoTelas, drawer);
    secaoTelas.querySelector('button').addEventListener('click', () => { if (typeof fecharConfig === 'function') fecharConfig(); trocarModo('condutas'); });

    let area = document.createElement('div');
    area.id = 'area-condutas';
    area.style.display = 'none';
    layout.parentNode.insertBefore(area, layout.nextSibling);

    // Peso, idade ou unidade da idade mudaram (aviso de calcularTudo) → recalcula as doses mostradas na conduta aberta
    document.addEventListener('jr-paciente', () => {
        if (modoAtual === 'condutas' && condutaAberta) atualizarDosesConduta();
    });
    // A busca do topo filtra a lista de doenças quando estamos em Condutas
    document.getElementById('searchInput')?.addEventListener('input', () => {
        if (modoAtual === 'condutas' && !condutaAberta) renderizarListaCondutas();
    });
}

// Botão "voltar" do celular/navegador (pedido do Dr. Jonas): cada troca de aba e cada conduta aberta
// viram um passo no histórico. Voltar: conduta → lista de condutas → aba anterior, em vez de sair do app.
let restaurandoHistorico = false;
function empurrarHistorico(estado) {
    if (restaurandoHistorico) return;
    let atual = history.state || {};
    if (atual.modo === estado.modo && (atual.cond || null) === (estado.cond || null)) return;
    try { history.pushState(estado, '', location.href); } catch (e) { }
}
window.addEventListener('popstate', (ev) => {
    if (!document.getElementById('area-condutas')) return;
    if (typeof jrPopTratado === 'function' && jrPopTratado()) return;   /* só fechou uma janela (js/voltar.js) */
    let e = ev.state || { modo: 'prescricao' };
    restaurandoHistorico = true;
    try {
        if (e.modo === 'condutas') {
            condutaAberta = e.cond || null;
            trocarModo('condutas');
        } else if (modoAtual !== 'prescricao') {
            trocarModo('prescricao');
        }
    } finally { restaurandoHistorico = false; }
});

function trocarModo(modo) {
    if (modo !== modoAtual) empurrarHistorico(modo === 'condutas' ? { modo, cond: condutaAberta || null } : { modo });
    modoAtual = modo;
    document.querySelectorAll('.aba-modo, .tab-b[data-modo]').forEach(b => b.classList.toggle('ativa', b.dataset.modo === modo));
    document.body.classList.toggle('modo-condutas', modo === 'condutas');
    document.querySelector('#aplicativo-principal .app-layout').style.display = modo === 'condutas' ? 'none' : '';
    document.getElementById('area-condutas').style.display = modo === 'condutas' ? 'block' : 'none';
    let busca = document.getElementById('searchInput');
    busca.placeholder = modo === 'condutas'
        ? "Buscar doença ou conduta (bronquiolite, asma, crupe...)"
        : "Buscar medicamento, indicação, sintoma, RSI, asma, sarna...";
    if (modo === 'condutas') { condutaAberta ? abrirConduta(condutaAberta) : renderizarListaCondutas(); }
    if (typeof atualizarAlturaTopo === 'function') atualizarAlturaTopo();
    window.scrollTo(0, 0);
}

// "← Condutas": sempre mostra a lista de condutas. Se a conduta foi aberta a partir da lista, volta pelo
// histórico (igual ao botão do celular). Se veio direto da Prescrição (link "Conduta passo a passo"),
// voltar pelo histórico levaria à Prescrição (bug relatado pelo Dr. Jonas): troca o passo atual pela lista.
function voltarListaCondutas() {
    let st = history.state || {};
    if (st.cond && st.daLista) { history.back(); return; }
    if (st.cond) { try { history.replaceState({ modo: 'condutas', cond: null }, '', location.href); } catch (e) { } }
    renderizarListaCondutas(); window.scrollTo(0, 0);
}

// Botão "Início" fora da tarja (computador), no mesmo estilo do item Início da lateral
function htmlBotaoInicioCondutas() {
    return (typeof inicioAtivo === 'function' && inicioAtivo())
        ? `<div class="cond-inicio-linha"><button type="button" class="cond-btn-inicio" onclick="mostrarInicio()" title="Voltar à tela inicial">${typeof inIcone === 'function' ? inIcone('casa') : ''}Início</button></div>`
        : '';
}

function renderizarListaCondutas() {
    condutaAberta = null;
    let termo = (typeof normalizar === 'function' ? normalizar : s => s.toLowerCase())(document.getElementById('searchInput').value || '');
    let lista = Object.values(condutasJR).filter(c => !termo ||
        (typeof normalizar === 'function' ? normalizar : s => s.toLowerCase())(c.nome + ' ' + c.kw + ' ' + c.categoria).includes(termo));
    let porCat = {};
    lista.sort((a, b) => (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0)); /* conduta com destaque: true vem primeiro (ventilação mecânica, pedido do Dr. Jonas) */
    lista.forEach(c => (porCat[c.categoria] = porCat[c.categoria] || []).push(c));

    let topoInicio = htmlBotaoInicioCondutas();
    let html = topoInicio + (CONDUTAS_VISUAL_NOVO
        ? `<div class="cond-intro"><h2>Condutas</h2><p>Protocolos das doenças mais prevalentes. As medicações de cada conduta usam o peso e a idade digitados acima.</p></div>`
        : `<div class="cond-intro"><strong>Condutas</strong> — protocolos das doenças mais prevalentes. As medicações de cada conduta usam o peso e a idade digitados acima.</div>`);
    if (!lista.length) html += `<div class="cond-vazio">Nenhuma conduta encontrada.</div>`;
    Object.keys(porCat).forEach(cat => {
        html += `<div class="cond-cat-titulo">${escCond(cat)}</div><div class="cond-grade">`;
        porCat[cat].forEach(c => {
            html += `<button type="button" class="cond-item${c.destaque ? ' cond-item-destaque' : ''}" style="--cor-cat:${c.cor}" onclick="abrirConduta('${c.id}')">
                <span class="cond-item-nome">${escCond(semEmoji(c.nome))}</span>
                <span class="cond-item-resumo">${escCond(c.resumo || '')}</span>
                <span class="cond-item-seta">›</span></button>`;
        });
        html += `</div>`;
    });
    document.getElementById('area-condutas').innerHTML = html;
}

// Um item da lista. Padrão de texto (pedido do Dr. Jonas): ver "Padrão de escrita" no CLAUDE.md.
//   "texto"                          item simples (negrito só no rótulo do início, "<strong>Rótulo:</strong> ...")
//   { texto, sub: ["...", "..."] }    item que abre uma lista: os subitens vêm recuados, com marcador ›
//   { alerta: "..." }                 ponto de atenção (caixa amarela com ⚠️), no lugar de negrito no meio da frase
function htmlItemConduta(t) {
    if (t && typeof t === 'object') {
        if (t.alerta) return `<li class="cond-item-alerta"><span aria-hidden="true">⚠️</span> <strong>Atenção:</strong> ${t.alerta}</li>`;
        return `<li>${t.texto || ''}${t.sub ? `<ul class="cond-sub">${t.sub.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</li>`;
    }
    return `<li>${t}</li>`;
}

// Monta o conteúdo de uma seção ou de um grupo: lista, tabelas, nota e medicações.
function htmlBlocoConduta(b) {
    let html = '';
    if (b.itens) html += `<ul${b.lista === 'passos' ? ' class="cond-lista-passos"' : ''}>${b.itens.map(htmlItemConduta).join('')}</ul>`;
    [b.tabela, ...(b.tabelas || [])].filter(Boolean).forEach(t => {
        if (t.titulo) html += `<div class="cond-tabela-titulo">${t.titulo}</div>`;
        html += `<div class="cond-tabela-wrap"><table class="cond-tabela${t.gravidade ? ' cond-tabela-gravidade' : ''}"><thead><tr>${t.colunas.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>`;
        t.linhas.forEach(l => { html += `<tr>${l.map((c, j) => j === 0 ? `<th>${c}</th>` : `<td>${c}</td>`).join('')}</tr>`; });
        html += `</tbody></table></div>`;
        if (t.nota) html += `<div class="cond-nota">${t.nota}</div>`;
    });
    // Ferramenta própria de uma conduta (ex.: boneco clicável dos queimados): nome de uma função global que devolve o HTML.
    if (b.ferramenta && typeof window[b.ferramenta] === 'function') html += window[b.ferramenta]();
    if (b.escore) html += htmlEscore(b.escore);
    if (b.remedios && b.remedios.length) {
        html += `<div class="cond-meds-titulo">Medicações desta etapa</div><div class="cond-meds">`;
        b.remedios.forEach(rid => { html += htmlMedConduta(rid); });
        html += `</div>`;
    }
    (b.grupos || []).forEach(g => {
        html += `<div class="cond-grupo"><div class="cond-grupo-nome">${g.nome}</div>${htmlBlocoConduta(g)}</div>`;
    });
    if (b.nota) html += `<div class="cond-nota">${b.nota}</div>`;
    return html;
}

// Visual "referência clínica" (escolhido pelo Dr. Jonas, 11/2026): sem emojis nos títulos, uma cor de destaque,
// abas por etapa (Diagnóstico | Emergência | Ambulatório) e seções que abrem e fecham com + e −.
// Uma conduta pode ter "blocos" (cada um vira uma aba, com suas seções) ou só "secoes" (sem abas).
// As seções começam fechadas (pedido do Dr. Jonas); "aberta" é ignorado.
// O visual novo (abas, sem emojis) vale só na versão de teste até o Dr. Jonas liberar (decisão de 11/2026).
// No oficial, as condutas mantêm o visual anterior (índice colorido, blocos com ícone, "Abrir tudo").
const CONDUTAS_VISUAL_NOVO = false; /* visual 'referência clínica' aposentado (11/2026): teste e oficial usam a estrutura oficial, com o estilo Apple (css/inicio.css, html.estilo-apple) */
document.documentElement.classList.toggle('cond-visual-novo', CONDUTAS_VISUAL_NOVO);
// Os textos das condutas falam em "aba Diagnóstico/Emergência/Ambulatório"; no visual anterior viram "bloco 🔎/🚨/🏠".
function textoVisualAntigo(html) {
    const ic = { 'Diagnóstico': '🔎', 'Emergência': '🚨', 'Ambulatório': '🏠' };
    return html.replace(/\bna aba (Diagnóstico|Emergência|Ambulatório)/g, (m, x) => 'no bloco ' + ic[x])
        .replace(/\bda aba (Diagnóstico|Emergência|Ambulatório)/g, (m, x) => 'do bloco ' + ic[x])
        .replace(/\baba (Diagnóstico|Emergência|Ambulatório)/g, (m, x) => 'bloco ' + ic[x])
        .replace(/nas abas acima/g, 'no índice acima');
}
let blocoAtivoConduta = 0;
const RE_EMOJI = /[\p{Extended_Pictographic}\uFE0F\u200D]/gu;
function semEmoji(t) { return String(t || '').replace(RE_EMOJI, '').replace(/\s{2,}/g, ' ').trim(); }

// Nome curto da aba a partir do título do bloco (ou b.aba, se a conduta quiser outro).
/* Ícone e cor de cada seção (estilo Apple), pelo SIGNIFICADO do título, não pela posição.
   Cada tipo tem um ícone e uma cor fixos: atenção = laranja com triângulo; emergência = vermelho com cruz;
   diagnóstico = azul com lupa; casa/alta = verde; tratamento = verde-azulado com pílula; etc.
   A primeira regra que bater vence. */
const TIPOS_APPLE = {
    atencao:   { cor: '#ff9f0a', ic: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 4.2 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/>' },
    emergencia:{ cor: '#ff3b30', ic: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>' },
    diagnostico:{ cor: '#0a84ff', ic: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/>' },
    diferencial:{ cor: '#5e5ce6', ic: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>' },
    escore:    { cor: '#ff2d55', ic: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>' },
    exames:    { cor: '#af52de', ic: '<path d="M9 3h6M10 3v6.5L5 18.5A2 2 0 0 0 6.8 21.5h10.4a2 2 0 0 0 1.8-3L14 9.5V3"/><path d="M8 15h8"/>' },
    hidratacao:{ cor: '#64d2ff', ic: '<path d="M12 3.5s6 6.2 6 10.5a6 6 0 0 1-12 0c0-4.3 6-10.5 6-10.5z"/>' },
    tratamento:{ cor: '#30b0c7', ic: '<rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-45 12 12)"/><path d="m8.5 8.5 7 7"/>' },
    casa:      { cor: '#34c759', ic: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>' },
    prevencao: { cor: '#00b894', ic: '<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6z"/>' },
    sinais:    { cor: '#ff375f', ic: '<path d="M2.5 12h4l2.5-6 4 12 2.5-6h6"/>' },
    respiracao:{ cor: '#5ac8fa', ic: '<path d="M3 8h11a3 3 0 1 0-3-3M3 16h14a3 3 0 1 1-3 3"/>' },
    tempo:     { cor: '#8e8e93', ic: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>' },
    outro:     { cor: '#636366', ic: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>' }
};
const REGRAS_TIPO_APPLE = [
    [/diferencial/, 'diferencial'],
    [/crit[eé]rios de interna|interna[çc][ãa]o|terapia intensiva|\buti\b|choque|refrat|(?<!alta da )emerg|herniação|transfer[êe]ncia|intubar|via a[ée]rea|manitol|leito de interna|grave:|suporte ventilat|vasoativo|convuls|hipertens[ãa]o intracran|exsangu|interromp|reconhecer|piora s[úu]bita|estado de mal|destino/, 'emergencia'],
    [/sinais? de (alerta|alarme|gravidade|choque)|sinais de alerta|alarme/, 'atencao'],
    [/em casa|ambulat|alta|seguimento|orienta|fam[íi]lia|volta|retorno|escola|prescri[çc][ãa]o para casa|depois d|pequeno queimado|plano de a[çc][ãa]o|cart[ãa]o|plano a\b|domic|encaminh/, 'casa'],
    [/\bexames?\b|laborat|l[ií]quor|hemocultura|colher|imagem|ecocardiogr|\beco\b|gasometria|pun[çc][ãa]o|cultura|hemograma|notificar, colher/, 'exames'],
    [/prevenç|preven|prevenir|isolar|isolamento|notifica|vacin|contato|quimioprofil/, 'prevencao'],
    [/escore|gravidade|classifica|glasgow|\bescala\b|calculadora|pecarn|mcisaac|phoenix|rochester|meningitis score|prova do la[çc]o|scq|tabela|menor de 30|\d+ a \d+ meses|algoritmo|semáforo|calcul/, 'escore'],
    [/hidrata|reidrat|plano [bc]\b|expans[ãa]o vol[êe]mica|volume:|^0 a 1 hora|^a partir da 2[ªa] hora|grupo c|soro|potássio|pot[áa]ssio|desnutrid|alimenta|nutri|l[ií]quido|diurese/, 'hidratacao'],
    [/tratamento|antibi[óo]tic|medica[çc]|adrenalina|insulina|dexametasona|aciclovir|analges|sintom[áa]tic|antit[ée]rmic|antiem[ée]tic|corticoide|imunoglobulina|aas\b|ceftriaxona|manuten|neuroprote|suspender|medicamento|dor e febre|cir[úu]rg|dura[çc][ãa]o|doses ev|dose|escalada|t[ée]tano|ferida|escarot|vitamina|anti-hist/, 'tratamento'],
    [/aten[çc][ãa]o|al[ée]rg|n[ãa]o recomendado|o que n[ãa]o fazer|sem melhora|recorrência|recorrencia|gestante|encefalopatia|kernicterus|hiperinfec|complica[çc][õo]es|a qualquer momento|risco|cuidado|perigo|suspeita de maus|petéquia|falha|reavalia[çc][ãa]o e sinais|dano|sequela|desencadeante|obstru|suboclus|áscaris|ascaris/, 'atencao'],
    [/vital|monitor|esfor[çc]o|press[ãa]o|pulso|f[ií]sico|glicemia|abcde|abc\b|neurol[óo]gico|^[a-e] [—-]|circula[çc][ãa]o|acesso|estado geral/, 'sinais'],
    [/oxig|respira|ventila|sopro|inalat|cianeto|broncoespasmo|laringe|peep|modos|pulmonar|dope|aer[óo]bica/, 'respiracao'],
    [/^linha do tempo|hora em hora|^\d+ ?a \d+ ?(min|h|hora)|^chegada|1\/1h|2\/2h/, 'tempo'],
    [/diagn[óo]stic|defini[çc]|quadro cl[ií]nico|apresenta[çc][ãa]o|manifesta[çc]|caso suspeito|identificar|fases|agentes|etiologia|causas|investig|profundidade|como (descrever|estimar)|sinusite|\boma\b|recorrente|outras formas|amebíase|icterícia|arboviroses|fase febril|fatores de risco|escarlatina|avalia[çc][ãa]o do controle|pac complicada/, 'diagnostico']
];
function tipoSecaoApple(titulo) {
    let m = semEmoji(titulo || '').toLowerCase();
    let r = REGRAS_TIPO_APPLE.find(([re]) => re.test(m));
    return TIPOS_APPLE[r ? r[1] : 'outro'];
}
function icoSecaoApple(t) { return tipoSecaoApple(t).ic; }
function nomeAbaBloco(b) {
    if (b.aba) return b.aba;
    let t = semEmoji(b.titulo), m = t.toLowerCase();
    if (m.startsWith('diagnóstico')) return 'Diagnóstico';
    if (m.includes('emergência') || m.includes('pronto-socorro')) return 'Emergência';
    if (m.startsWith('condução hospitalar')) return 'Hospitalar';
    if (m.startsWith('condução')) return 'Condução';
    if (m.startsWith('ambulatório')) return 'Ambulatório';
    return t.split(/[:,]/)[0].trim();
}

function abrirConduta(id, bloco) {
    let c = condutasJR[id];
    if (!c) return;
    let mesma = condutaAberta === id;
    condutaAberta = id;
    let st = history.state || {};
    /* daLista: a conduta foi aberta a partir da lista; aí o "← Condutas" pode voltar pelo histórico */
    empurrarHistorico({ modo: 'condutas', cond: id, daLista: st.modo === 'condutas' && !st.cond });
    let blocos = c.blocos || [{ secoes: c.secoes }];
    let novo = CONDUTAS_VISUAL_NOVO;
    let apple = document.documentElement.classList.contains('estilo-apple'); /* estilo Apple: sem emojis (desenho aprovado) */
    let comAbas = novo && !apple && blocos.filter(b => b.titulo).length > 1; /* estilo Apple: sem a tarja de abas; todos os blocos aparecem */
    if (typeof bloco === 'number') blocoAtivoConduta = bloco;
    else if (!mesma) blocoAtivoConduta = 0;
    if (!blocos[blocoAtivoConduta]) blocoAtivoConduta = 0;
    let n = 0;
    let abas = comAbas ? blocos.map((b, bi) => b.titulo
        ? `<button type="button" role="tab" class="cond-aba${bi === blocoAtivoConduta ? ' ativa' : ''}" data-bloco="${bi}" aria-selected="${bi === blocoAtivoConduta}" onclick="mostrarBlocoConduta(${bi})" title="${escCond(semEmoji(b.titulo))}">${escCond(nomeAbaBloco(b))}</button>` : '').join('') : '';
    let indice = (novo || apple) ? '' : blocos.filter(b => b.titulo).map((b, bi) =>
        `<a href="#cond-bloco-${bi}" class="cond-indice-bloco" style="--cor-bloco:${b.cor || c.cor}" onclick="document.getElementById('cond-bloco-${bi}').scrollIntoView({behavior:'smooth'});return false;">${apple ? '' : (b.icone || '') + ' '}${escCond(apple ? nomeAbaBloco(b) : b.titulo)}</a>`).join('');
    let html = `
        <div class="cond-barra"><button type="button" class="cond-voltar" onclick="voltarListaCondutas()" title="Voltar para todas as condutas">← Condutas</button><span class="cond-caminho">${(typeof inicioAtivo === 'function' && inicioAtivo()) ? '<a href="#" class="cond-caminho-inicio" onclick="mostrarInicio();return false;">Início</a> › ' : ''}Condutas › <b>${escCond(c.nome)}</b></span></div>
        <div class="cond-cabecalho" style="--cor-cat:${c.cor}">
            <div class="cond-cabecalho-cat">${escCond(c.categoria)}</div>
            <h2>${escCond(c.nome)}</h2>
            <div class="cond-cabecalho-resumo">${escCond(c.resumo || '')}</div>
        </div>
        ${c.legenda ? `<div class="cond-legenda">${c.legenda}</div>` : ''}
        ${indice ? `<nav class="cond-indice cond-indice-blocos">${indice}</nav>` : ''}
        ${c.ferramentaTopo && typeof window[c.ferramentaTopo] === 'function' ? window[c.ferramentaTopo]() : ''}
        ${abas ? `<nav class="cond-abas" role="tablist">${abas}</nav>` : ''}
        ${novo ? '' : `<div class="cond-acoes"><button type="button" onclick="abrirTodasSecoes(true)">⊕ Abrir tudo</button><button type="button" onclick="abrirTodasSecoes(false)">⊖ Fechar tudo</button></div>`}`;

    blocos.forEach((b, bi) => {
        let oculto = comAbas && bi !== blocoAtivoConduta;
        html += `<div class="cond-bloco-corpo" id="cond-bloco-${bi}" data-bloco="${bi}"${oculto ? ' hidden' : ''}>`;
        if (b.titulo) html += novo
            ? `<div class="cond-bloco"><span class="cond-bloco-titulo">${escCond(semEmoji(b.titulo))}</span>${b.subtitulo ? `<small>${b.subtitulo}</small>` : ''}</div>`
            : `<div class="cond-bloco" style="--cor-bloco:${b.cor || c.cor}"><span>${apple ? '' : (b.icone || '') + ' '}${escCond(apple ? semEmoji(b.titulo) : b.titulo)}</span>${b.subtitulo ? `<small>${b.subtitulo}</small>` : ''}</div>`;
        b.secoes.forEach(s => {
            let i = n++;
            let tit = novo ? `${s.passo ? `<span class="cond-passo">${s.passo}</span>` : ''}${escCond(semEmoji(s.titulo))}`
                : `${s.passo ? `<span class="cond-passo">${s.passo}</span>` : (apple ? '' : (s.icone || '') + ' ')}${escCond(apple ? semEmoji(s.titulo) : s.titulo)}`;
            html += `<details class="cond-secao${s.alerta ? ' cond-alerta' : ''}" id="cond-sec-${i}" style="--cor-cat:${c.cor}">
                <summary>${apple && s.passo ? `<i class="cond-ico cond-num" aria-hidden="true" style="background:${tipoSecaoApple(s.titulo).cor}">${s.passo}</i><h3>${escCond(semEmoji(s.titulo))}</h3>` : apple ? `<i class="cond-ico" aria-hidden="true" style="background:${tipoSecaoApple(s.titulo).cor}"><svg viewBox="0 0 24 24">${icoSecaoApple(s.titulo)}</svg></i><h3>${tit}</h3>` : `<h3>${tit}</h3>`}${s.resumo ? `<div class="cond-secao-resumo">${s.resumo}</div>` : ''}</summary>
                <div class="cond-secao-corpo">${htmlBlocoConduta(s)}</div>
            </details>`;
        });
        html += `</div>`;
    });
    html += `<div class="cond-fonte" id="cond-fontes"><strong>Fontes:</strong><ol>${c.fontes.map((f, k) => `<li id="cond-fonte-${k}"><span class="cond-fonte-txt">${escCond(f)}</span><button type="button" class="cond-fonte-voltar" onclick="voltarDaFonte()">↩ voltar ao texto</button></li>`).join('')}</ol><strong>Revisão:</strong> ${escCond(c.revisao)}</div>`;
    let area = document.getElementById('area-condutas');
    let topoInicio = ''; /* padrão 12/2026: na conduta aberta a volta ao Início fica na trilha (Início › Condutas › nome) */
    area.innerHTML = novo ? topoInicio + html : topoInicio + textoVisualAntigo(html);
    area.classList.toggle('cond-padrao', !!c.padraoTexto); /* conduta já reescrita no padrão de escrita (rótulo azul) */
    linkarCitacoes(area, c);
    atualizarDosesConduta();
    window.scrollTo(0, 0);
}

// ===== Citações no texto → fonte numerada no fim =====
// Cada conduta pode ter citacoes: { "SPP": 0, "IMIP": 1, "AAP": [0, 1] } (sigla ou trecho → índice(s) em fontes).
// O texto que cita vira um link com o número; o clique rola até a fonte e a destaca.
// Não mexe no texto das receitas (cards), nas ferramentas, nos botões e nos campos.
let citacaoOrigem = null;
function linkarCitacoes(area, c) {
    let mapa = c.citacoes;
    if (!mapa || !c.fontes) return;
    let chaves = Object.keys(mapa).sort((x, y) => y.length - x.length);
    if (!chaves.length) return;
    let esc = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    let re = new RegExp('(?<![\\wÀ-ú])(' + chaves.map(esc).join('|') + ')(?![\\wÀ-ú])', 'g');
    let pular = 'a, button, input, select, textarea, label, script, .cond-fonte, .cond-med, .cond-indice, .cond-voltar, .cond-barra, .vm-sim, .cond-acoes, .cadh, .cadg, .sy, .tr, .qm, .exg, [data-texto], [data-dose]';
    let walker = document.createTreeWalker(area, NodeFilter.SHOW_TEXT, {
        acceptNode: n => (!n.nodeValue.trim() || n.parentElement.closest(pular)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    let nos = [];
    while (walker.nextNode()) nos.push(walker.currentNode);
    nos.forEach(no => {
        let txt = no.nodeValue;
        re.lastIndex = 0;
        if (!re.test(txt)) return;
        re.lastIndex = 0;
        let frag = document.createDocumentFragment(), ult = 0, m;
        while ((m = re.exec(txt))) {
            let idx = [].concat(mapa[m[1]]).filter(k => c.fontes[k] !== undefined);
            if (!idx.length) continue;
            frag.appendChild(document.createTextNode(txt.slice(ult, m.index)));
            let a = document.createElement('a');
            a.href = '#cond-fontes';
            a.className = 'cond-cit';
            a.dataset.fonte = idx.join(',');
            a.title = idx.map(k => c.fontes[k]).join(' | ');
            a.innerHTML = `${escCond(m[1])}<sup>${idx.map(k => k + 1).join(',')}</sup>`;
            a.addEventListener('click', ev => { ev.preventDefault(); ev.stopPropagation(); irParaFonte(a); });
            frag.appendChild(a);
            ult = m.index + m[1].length;
        }
        frag.appendChild(document.createTextNode(txt.slice(ult)));
        no.parentNode.replaceChild(frag, no);
    });
}
function irParaFonte(link) {
    citacaoOrigem = link;
    document.querySelectorAll('#cond-fontes li.destacada').forEach(li => li.classList.remove('destacada'));
    let alvos = link.dataset.fonte.split(',').map(k => document.getElementById('cond-fonte-' + k)).filter(Boolean);
    alvos.forEach(li => { li.classList.remove('destacada'); void li.offsetWidth; li.classList.add('destacada'); });
    if (alvos[0]) alvos[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
}
function voltarDaFonte() {
    document.querySelectorAll('#cond-fontes li.destacada').forEach(li => li.classList.remove('destacada'));
    if (citacaoOrigem && citacaoOrigem.isConnected) {
        mostrarAbaDe(citacaoOrigem);
        citacaoOrigem.scrollIntoView({ behavior: 'smooth', block: 'center' });
        citacaoOrigem.classList.add('piscando');
        let el = citacaoOrigem; setTimeout(() => el.classList.remove('piscando'), 1600);
    }
}

// Troca de aba (sem recriar a página: o que foi aberto e marcado continua lá).
function mostrarBlocoConduta(bi) {
    blocoAtivoConduta = bi;
    document.querySelectorAll('#area-condutas .cond-bloco-corpo').forEach(el => { el.hidden = Number(el.dataset.bloco) !== bi; });
    document.querySelectorAll('#area-condutas .cond-aba').forEach(a => { let on = Number(a.dataset.bloco) === bi; a.classList.toggle('ativa', on); a.setAttribute('aria-selected', on); });
    let abas = document.querySelector('#area-condutas .cond-abas');
    if (abas) {
        let topo = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--altura-topo')) || 0) + 34;
        let y = abas.getBoundingClientRect().top;
        if (y < topo) window.scrollBy(0, y - topo);
        let ativa = abas.querySelector('.cond-aba.ativa'); if (ativa) ativa.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
}
// Mostra a aba em que está um elemento (seção, citação...) antes de rolar até ele.
function mostrarAbaDe(el) {
    let corpo = el && el.closest && el.closest('.cond-bloco-corpo');
    if (corpo && corpo.hidden) mostrarBlocoConduta(Number(corpo.dataset.bloco));
}

function abrirTodasSecoes(abrir) {
    document.querySelectorAll('#area-condutas details.cond-secao').forEach(d => d.open = abrir);
}

// Atalho do índice: abre a seção (se estiver recolhida) e rola até ela.
// Vem da Prescrição (link na tarja da categoria): abre a conduta já no bloco pedido
// (ex.: 'condução' = primeiro bloco cujo título tem "condução": emergência/hospital).
function irParaConduta(id, bloco) {
    if (!condutasJR[id] || !document.getElementById('area-condutas')) return;
    if (condutaAberta !== id) blocoAtivoConduta = 0;
    condutaAberta = id;
    trocarModo('condutas');
    let blocos = condutasJR[id].blocos || [];
    let bi = bloco ? blocos.findIndex(b => (b.titulo || '').toLowerCase().includes(bloco)) : -1;
    if (bi >= 0 && CONDUTAS_VISUAL_NOVO) mostrarBlocoConduta(bi); /* abre já na aba da condução (emergência/hospital) */
    else if (bi >= 0) { let alvo = document.getElementById('cond-bloco-' + bi); if (alvo) setTimeout(() => alvo.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50); }
}

function abrirSecaoConduta(i) {
    let sec = document.getElementById('cond-sec-' + i);
    if (!sec) return;
    mostrarAbaDe(sec);
    sec.open = true;
    sec.scrollIntoView({ behavior: 'smooth' });
}

function htmlMedConduta(rid) {
    let med = (typeof buscarMed === 'function') ? buscarMed(rid) : null;
    if (!med) return '';
    let seringa = (typeof ehInjetavel === 'function' && ehInjetavel(med) && typeof ICONE_SERINGA !== 'undefined') ? ICONE_SERINGA : '';
    return `<div class="cond-med" data-med="${rid}">
        <div class="cond-med-topo">
            <div><div class="cond-med-nome">${seringa}${escCond(med.nome)}</div><div class="cond-med-apres">${escCond(med.apres || '')}</div></div>
            ${med.campoExtra
                ? `<label class="card-campo-extra"><span class="cce-rot">${escCond(med.campoExtra.rotulo)}</span><span class="cce-linha"><input data-extra type="number" inputmode="decimal" step="0.1" min="0" placeholder="${escCond(med.campoExtra.placeholder || '')}" oninput="atualizarDosesConduta()"><span>${escCond(med.campoExtra.unidade || '')}</span></span></label><div class="cond-med-dose" data-dose hidden>—</div>`
                : `<div class="cond-med-dose" data-dose>—</div>`}
        </div>
        <div class="cond-med-texto" data-texto></div>
        <div class="cond-med-botoes">
            <button type="button" class="cond-btn-receita" onclick="addCondutaReceita('${rid}', this)">＋ Receita</button>
            <button type="button" class="cond-btn-copiar" onclick="copiarCondutaMed(this)">Copiar</button>
        </div>
    </div>`;
}

/* box = a caixa do card na conduta: de lá vem o valor da caixinha própria (campoExtra), igual ao card da Prescrição */
function calcCondutaMed(med, box) {
    let pRaw = document.getElementById('pesoInput').value;
    let p = parseFloat(pRaw);
    let iRaw = idadeComoAnos(); /* em anos, já convertida de dias/meses */
    if ((isNaN(p) || p <= 0) && !med.ignoraPeso) return { v: "—", r: "Insira o peso ou digite a idade acima." };
    let extra = med.campoExtra ? (((box && box.querySelector('[data-extra]')) || {}).value || "") : undefined;
    try { return med.calc(p, iRaw, extra); } catch (e) { return { v: "Erro", r: "Erro de cálculo." }; }
}

function atualizarDosesConduta() {
    document.querySelectorAll('#area-condutas .cond-med').forEach(box => {
        let med = buscarMed(box.dataset.med);
        if (!med) return;
        let c = calcCondutaMed(med, box);
        box.querySelector('[data-dose]').innerText = med.badgeSt ? (med.badge || c.v) : c.v;
        box.querySelector('[data-texto]').innerText = c.r;
        travarBotoesCard(box, c.r);
        box.classList.toggle('sem-peso', c.v === '—');
    });
}

function viaDoTextoConduta(texto, med) {
    let primeira = texto.split('\n')[0].trim();
    let up = primeira.toUpperCase();
    if (up.startsWith("USO") || up.startsWith("VIA") || up.includes("NEBULIZAÇÃO") || up.includes("VENÓCLISE") ||
        up.includes("DISPOSITIVOS") || up.includes("ORIENTAÇÕES")) return primeira;
    if (med.custom && med._regra && med._regra.via) return `USO ${med._regra.via.toUpperCase()}`;
    return "USO ORAL";
}

function addCondutaReceita(rid, botao) {
    let med = buscarMed(rid);
    let box = botao.closest('.cond-med');
    let texto = box.querySelector('[data-texto]').innerText.trim();
    if (box.classList.contains('sem-peso')) {
        let caixa = box.querySelector('[data-extra]');
        alert(caixa && !caixa.value && document.getElementById('pesoInput').value ? `Digite o ${med.campoExtra.rotulo} no card antes de adicionar à receita.` : "Digite o peso (ou a idade) do paciente no topo antes de adicionar à receita.");
        return;
    }
    if (textoNaoPrescreve(texto)) { alert(AVISO_NAO_PRESCREVE.replace("copiado", "posto na receita")); return; }
    carrinhoPrescricao.push({ nome: med.nome, apres: med.apres, texto, via: viaDoTextoConduta(texto, med) });
    manterNaTela(box, atualizarCarrinhoUI); /* a receita aparecendo à direita não muda o ponto da tela */
    let original = botao.innerHTML;
    botao.innerHTML = "✓ Na receita";
    botao.classList.add('adicionado');
    setTimeout(() => { botao.innerHTML = original; botao.classList.remove('adicionado'); }, 1200);
}

function copiarCondutaMed(botao) {
    let texto = botao.closest('.cond-med').querySelector('[data-texto]').innerText;
    if (textoNaoPrescreve(texto)) { alert(AVISO_NAO_PRESCREVE); return; }
    navigator.clipboard?.writeText(texto);
    let original = botao.innerHTML;
    botao.innerHTML = "✓ Copiado";
    setTimeout(() => { botao.innerHTML = original; }, 1200);
}

// =====================================================
// ESCORES CLICÁVEIS (ex.: Wood-Downes-Ferrés)
// Cada item tem opções [pontos, texto]; a soma e a classificação são automáticas.
// =====================================================
const escoresConduta = {};   // definição, por id
const escoresMarcados = {};  // { idEscore: { indiceItem: pontos } }

function htmlEscore(e) {
    escoresConduta[e.id] = e;
    escoresMarcados[e.id] = escoresMarcados[e.id] || {};
    let html = `<div class="escore" id="escore-${e.id}">`;
    if (e.instrucao) html += `<div class="escore-instrucao">👆 ${e.instrucao}</div>`;
    e.itens.forEach((item, i) => {
        html += `<div class="escore-item">${item.nome ? `<div class="escore-item-nome">${item.nome}</div>` : ''}<div class="escore-opcoes">`;
        item.opcoes.forEach(([pts, txt, selo]) => {
            let marcado = escoresMarcados[e.id][i] === pts ? ' marcado' : '';
            html += `<button type="button" class="escore-opcao${marcado}" onclick="marcarEscore('${e.id}', ${i}, ${pts})"><span class="escore-pts">${selo !== undefined ? selo : pts}</span>${txt}</button>`;
        });
        html += `</div></div>`;
    });
    html += `<div class="escore-resultado" id="escore-res-${e.id}"></div><div class="escore-extra" id="escore-extra-${e.id}"></div></div>`;
    if (e.nota) html += `<div class="cond-nota">${e.nota}</div>`;
    setTimeout(() => atualizarEscore(e.id), 0);
    return html;
}

function marcarEscore(id, item, pts) {
    let m = escoresMarcados[id];
    if (m[item] === pts) delete m[item]; else m[item] = pts;   // tocar de novo desmarca
    let caixa = document.getElementById('escore-' + id);
    caixa.querySelectorAll('.escore-item').forEach((el, i) => {
        el.querySelectorAll('.escore-opcao').forEach((b, j) => {
            b.classList.toggle('marcado', m[i] === escoresConduta[id].itens[i].opcoes[j][0]);
        });
    });
    atualizarEscore(id);
}

function limparEscore(id) {
    escoresMarcados[id] = {};
    document.querySelectorAll(`#escore-${id} .escore-opcao.marcado`).forEach(b => b.classList.remove('marcado'));
    atualizarEscore(id);
}

function atualizarEscore(id) {
    let e = escoresConduta[id], m = escoresMarcados[id] || {};
    let res = document.getElementById('escore-res-' + id);
    if (!e || !res) return;
    let feitos = Object.keys(m).length, total = Object.values(m).reduce((a, b) => a + b, 0);
    let faixa;
    if (e.classificar) {
        // Regra própria (ex.: Plano A/B/C da desidratação): devolve { num, rotulo, cor, texto }
        let r = e.classificar(Object.values(m), m, e.itens.length); // m: { índice do item: valor }
        total = r.num; faixa = r;
    } else {
        faixa = e.faixas.find(f => total >= f.min && total <= f.max);
    }
    // checklist: só se marca o que está presente; o resultado sai já com o 1º item marcado
    let completo = e.checklist ? feitos > 0 : feitos === e.itens.length;
    if (faixa && faixa.final) completo = true; /* classificar decidiu antes de todos os itens (ex.: raiva com roedor urbano) */
    let cor = faixa && completo ? faixa.cor : '#64748b';
    res.style.setProperty('--cor-escore', cor);
    res.innerHTML = `
        <div class="escore-total"><span class="escore-total-num">${total}</span><span class="escore-total-de">${e.unidade || "pontos"}</span></div>
        <div class="escore-classe">
            <strong>${!feitos ? 'Marque os itens acima' : !completo ? `Parcial: ${feitos} de ${e.itens.length} itens` : faixa ? faixa.rotulo : 'Sem pontuação'}</strong>
            ${completo && faixa ? (faixa.texto ? `<span>${faixa.texto}</span>` : '') : feitos ? `<span>${faixa && faixa.rotulo ? 'até agora: ' + faixa.rotulo : ''}</span>` : ''}
        </div>
        ${feitos ? `<button type="button" class="escore-limpar" onclick="limparEscore('${id}')">Limpar</button>` : ''}`;
    /* Resultado que pede cards e/ou orientações (classificar devolve remedios: [ids] e orientacoes: [textos]).
       Os cards só aparecem quando o resultado indica (pedido do Dr. Jonas, 12/2026: raiva). */
    let extra = document.getElementById('escore-extra-' + id);
    if (extra) {
        let rem = completo && faixa && faixa.remedios ? faixa.remedios : [];
        let ori = completo && faixa && faixa.orientacoes ? faixa.orientacoes : [];
        let chave = JSON.stringify([rem, ori]);
        if (extra.dataset.chave !== chave) {
            extra.dataset.chave = chave;
            let h = '';
            if (ori.length) h += `<div class="escore-orientacoes"><div class="escore-orientacoes-titulo">Orientações para a família</div><ul>${ori.map(t => `<li>${escCond(t)}</li>`).join('')}</ul><button type="button" class="cond-btn-copiar" onclick="copiarOrientacoesEscore(this)">Copiar orientações</button></div>`;
            if (rem.length) h += `<div class="cond-meds-titulo">Medicações indicadas</div><div class="cond-meds">${rem.map(htmlMedConduta).join('')}</div>`;
            extra.innerHTML = h;
            if (rem.length) atualizarDosesConduta();
        }
    }
}

function copiarOrientacoesEscore(botao) {
    let itens = [...botao.parentElement.querySelectorAll('li')].map(li => '- ' + li.textContent.trim().toUpperCase());
    let texto = 'ORIENTAÇÕES\n\n' + itens.join('\n');
    navigator.clipboard?.writeText(texto);
    let original = botao.innerHTML;
    botao.innerHTML = '✓ Copiado';
    setTimeout(() => { botao.innerHTML = original; }, 1200);
}

montarEstruturaCondutas();
// "Novo Paciente" também zera os escores marcados
document.getElementById('btnNovoPaciente')?.addEventListener('click', () => {
    setTimeout(() => { if (!carrinhoPrescricao.length) Object.keys(escoresMarcados).forEach(limparEscore); }, 0);
});
