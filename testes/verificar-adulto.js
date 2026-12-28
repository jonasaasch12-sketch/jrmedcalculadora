// =====================================================
// VERIFICAÇÃO AUTOMÁTICA DA PARTE ADULTO — rodar antes de publicar qualquer mudança no adulto:
//     node testes/verificar-adulto.js              → confere tudo
//     node testes/verificar-adulto.js --atualizar  → aceita as doses atuais como nova referência
//
// Separado do testes/verificar.js (pediatria) de propósito: um erro no adulto não trava a publicação
// da pediatria, e o verificar.js não carrega nada de adulto/.
//
// O que confere:
//  1. Separação: todo card do adulto começa com "ad_", nenhum id coincide com a pediatria, a pediatria
//     não ganhou nenhum card a mais por causa do adulto, e nenhum arquivo de adulto/ grava em variável da pediatria.
//  2. Todo card calcula sem erro para vários pacientes, sem "NaN"/"undefined"; aviso "ATENÇÃO" nunca junto com receita.
//  3. Menu: todo id do menu do adulto existe; todo card do adulto aparece no menu.
//  4. Fotografia das doses: compara a receita de todos os cards com testes/referencia-doses-adulto.json.
// Não precisa instalar nada: só Node.js.
// =====================================================
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const ARQ_REFERENCIA = path.join(__dirname, 'referencia-doses-adulto.json');
const atualizar = process.argv.includes('--atualizar');

// Pacientes de teste (calc(paciente) do adulto: peso, idade, clcr, gestante; todos opcionais)
const PACIENTES = [
    {}, { peso: 45, idade: 18 }, { peso: 70, idade: 40 }, { peso: 120, idade: 55 }, { peso: 60, idade: 80 },
    { peso: 70, idade: 40, clcr: 25 }, { peso: 70, idade: 70, clcr: 9 }, { peso: 65, idade: 28, gestante: true }
];
const PACIENTES_REF = [{}, { peso: 70, idade: 40 }, { peso: 60, idade: 80, clcr: 25 }, { peso: 65, idade: 28, gestante: true }];
const nomePac = p => Object.keys(p).length ? Object.entries(p).map(([k, v]) => `${k} ${v}`).join(', ') : 'sem dados';

let falhas = 0, avisos = 0;
const falha = msg => { falhas++; console.log('  ❌ ' + msg); };
const aviso = msg => { avisos++; console.log('  ⚠️  ' + msg); };

// ---------- carrega pediatria e adulto em contextos separados ----------
const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
const noIndex = [...html.matchAll(/<script[^>]*\bsrc="([^"]+)"/g)].map(m => m[1]).filter(u => !/^(https?:)?\/\//.test(u));
const ler = arq => fs.readFileSync(path.join(RAIZ, arq), 'utf8');
/* o index.html só carrega adulto/porta.js; a lista dos outros arquivos, na ordem, está nela (ADULTO_ARQUIVOS) */
const porta = vm.runInNewContext(ler('adulto/porta.js') + '\n;({ ADULTO_ARQUIVOS, ADULTO_AREAS_PRONTAS, ADULTO_LIBERADO })', { console });
const locais = noIndex.concat(porta.ADULTO_ARQUIVOS);

const scriptsPed = locais.filter(u => u === 'js/base.js' || u.startsWith('medicamentos/'));
const ctxPed = vm.createContext({ console });
for (const arq of scriptsPed) vm.runInContext(ler(arq), ctxPed, { filename: arq });
const idsPedSozinha = Object.keys(vm.runInContext('farmaciaJR', ctxPed));

/* Adulto carregado JUNTO com a pediatria (como no navegador), para ver se mexe em algo dela */
const scriptsAdu = locais.filter(u => u.startsWith('adulto/medicamentos/') || u === 'adulto/menu.js');
const ctx = vm.createContext({ console: { log: console.log, warn: m => falha('aviso do registro: ' + m) } });
for (const arq of [...scriptsPed, ...scriptsAdu]) vm.runInContext(ler(arq), ctx, { filename: arq });
const { farmaciaAdulto, categoriasAdulto, farmaciaJR } = vm.runInContext('({ farmaciaAdulto, categoriasAdulto, farmaciaJR })', ctx);
const ids = Object.keys(farmaciaAdulto).sort();
console.log(`JR MED ADULTO — ${ids.length} remédio(s) carregado(s) de ${scriptsAdu.length} arquivo(s)\n`);

// ---------- 1: separação ----------
console.log('1. Separação da pediatria');
for (const arq of ['adulto/medicamentos/registro.js', 'adulto/menu.js', 'adulto/adulto.js'])
    if (!locais.includes(arq)) falha(`ADULTO_ARQUIVOS (adulto/porta.js) não tem "${arq}"`);
ids.filter(id => !id.startsWith('ad_')).forEach(id => falha(`card do adulto "${id}" sem o prefixo ad_`));
ids.filter(id => idsPedSozinha.includes(id)).forEach(id => falha(`"${id}" existe na pediatria e no adulto`));
const idsPedJunto = Object.keys(farmaciaJR);
if (idsPedJunto.length !== idsPedSozinha.length || idsPedJunto.some(id => !idsPedSozinha.includes(id)))
    falha('carregar o adulto mudou a lista de remédios da pediatria (farmaciaJR)');
const PEDIATRIA = ['farmaciaJR', 'categorias', 'carrinhoPrescricao', 'GRUPOS_CARDS', 'instanciasRenderizadas', 'detalhesMedicacoes', 'fichasPadrao'];
const grava = new RegExp(`\\b(${PEDIATRIA.join('|')})\\s*(\\[[^\\]]*\\]\\s*=(?!=)|\\.(push|splice|unshift|pop|shift)\\(|=(?!=))`);
const arquivosAdulto = [];
(function listar(pasta) {
    for (const nome of fs.readdirSync(path.join(RAIZ, pasta))) {
        const rel = `${pasta}/${nome}`;
        if (fs.statSync(path.join(RAIZ, rel)).isDirectory()) listar(rel); else if (rel.endsWith('.js')) arquivosAdulto.push(rel);
    }
})('adulto');
for (const arq of arquivosAdulto) {
    if (!locais.includes(arq)) falha(`"${arq}" não está em ADULTO_ARQUIVOS (adulto/porta.js)`);
    ler(arq).replace(/\/\*[\s\S]*?\*\//g, '').split('\n').forEach((linha, n) => {
        const semComentario = linha.replace(/\/\/.*$/, '');
        if (grava.test(semComentario)) falha(`${arq}:${n + 1} grava em variável da pediatria → ${linha.trim().slice(0, 60)}`);
    });
}
for (const pasta of ['medicamentos', 'condutas']) for (const nome of fs.readdirSync(path.join(RAIZ, pasta))) {
    if (/\.js$/.test(nome) && /\b(farmaciaAdulto|registrarMedicamentosAdulto|categoriasAdulto|carrinhoAdulto)\b/.test(ler(`${pasta}/${nome}`)))
        falha(`${pasta}/${nome} (pediatria) usa dados do adulto`);
}

// ---------- 1b: a porta (carregar depois da tela inicial, sem perder o modo offline) ----------
console.log('1b. Porta do adulto (abertura e modo offline)');
if (!noIndex.includes('adulto/porta.js')) falha('index.html não carrega "adulto/porta.js"');
noIndex.filter(u => u.startsWith('adulto/') && u !== 'adulto/porta.js').forEach(u => falha(`index.html carrega "${u}" na abertura: tirar de lá e deixar só em ADULTO_ARQUIVOS (adulto/porta.js)`));
porta.ADULTO_ARQUIVOS.filter((u, i) => porta.ADULTO_ARQUIVOS.indexOf(u) !== i).forEach(u => falha(`"${u}" repetido em ADULTO_ARQUIVOS`));
porta.ADULTO_ARQUIVOS.filter(u => !fs.existsSync(path.join(RAIZ, u))).forEach(u => falha(`ADULTO_ARQUIVOS cita "${u}", que não existe`));
{
    const offline = escopo => vm.runInNewContext(ler('sw.js') + '\n;({ ARQUIVOS_OFFLINE, ARQUIVOS_ADULTO, ADULTO_LIBERADO })', { console, URL, caches: {}, self: { registration: { scope: escopo }, addEventListener() { } } });
    const sw = offline('https://site/'), swTeste = offline('https://site/teste/');
    const lista = porta.ADULTO_ARQUIVOS.map(u => './' + u);
    if (JSON.stringify([...sw.ARQUIVOS_ADULTO]) !== JSON.stringify(lista)) falha('ARQUIVOS_ADULTO (sw.js) diferente de ADULTO_ARQUIVOS (adulto/porta.js)');
    if (sw.ADULTO_LIBERADO !== porta.ADULTO_LIBERADO) falha('ADULTO_LIBERADO diferente em sw.js e adulto/porta.js: trocar nos dois');
    if (lista.some(u => !swTeste.ARQUIVOS_OFFLINE.includes(u))) falha('no teste, o adulto ficaria fora do modo offline');
    if (lista.some(u => sw.ARQUIVOS_OFFLINE.includes(u)) !== porta.ADULTO_LIBERADO) falha('no oficial, o adulto só entra no modo offline depois de liberado');
}
{
    /* áreas clicáveis na tela inicial = áreas que têm tela */
    const texto = arquivosAdulto.map(ler).join('\n');
    const bloco = (texto.match(/const ADULTO_AREAS = \{([\s\S]*?)\n\};/) || [])[1] || '';
    const comTela = [...bloco.matchAll(/^    (\w+):/gm)].map(m => m[1]).concat([...texto.matchAll(/ADULTO_AREAS\.(\w+)\s*=(?!=)/g)].map(m => m[1])).sort();
    if (comTela.join() !== [...porta.ADULTO_AREAS_PRONTAS].sort().join()) falha(`ADULTO_AREAS_PRONTAS (adulto/porta.js) diferente das áreas com tela: ${comTela.join(', ')}`);
}

// ---------- 2: cálculo ----------
console.log('2. Cálculo em ' + PACIENTES.length + ' pacientes de teste');
const ruim = /\b(NaN|undefined|Infinity|null)\b|\[object/;
for (const id of ids) {
    const med = farmaciaAdulto[id];
    if (typeof med.calc !== 'function') { falha(`${id}: sem calc`); continue; }
    if (!med.ficha) aviso(`${id}: sem ficha completa`);
    const opcoesMed = (med.opcoes || []).map(o => o.id);
    if (med.opcoes && (!opcoesMed.length || opcoesMed.some(o => !o))) falha(`${id}: "opcoes" sem id`);
    for (const opc of opcoesMed.length ? opcoesMed : [undefined])
    for (const pac of PACIENTES) {
        let r;
        try { r = med.calc(Object.assign({}, pac), opc); } catch (e) { falha(`${id}${opc ? ' [' + opc + ']' : ''} (${nomePac(pac)}): erro "${e.message}"`); break; }
        if (!r || typeof r.v === 'undefined' || typeof r.r !== 'string') { falha(`${id} (${nomePac(pac)}): resultado sem {v, r}`); break; }
        if (ruim.test(String(r.v)) || ruim.test(r.r)) { falha(`${id} (${nomePac(pac)}): texto com valor inválido`); break; }
        const linhas = r.r.split('\n').map(l => l.trim()).filter(Boolean);
        if (/^ATENÇÃO/i.test(linhas[0] || '') && linhas.some(l => /^(USO |VIA |NEBULIZA)/i.test(l))) { falha(`${id} (${nomePac(pac)}): aviso "ATENÇÃO" junto com a receita`); break; }
    }
}

// ---------- 3: menu ----------
console.log('3. Menu do adulto');
const noMenu = new Set();
(categoriasAdulto || []).forEach(c => (c.patologias || []).forEach(pat => {
    (pat.remedios || []).forEach(chave => {
        /* "id@opção" = card que abre já num botão (adulto/medicamentos/unificar.js) */
        const [id, opc] = chave.split('@');
        noMenu.add(id);
        if (!farmaciaAdulto[id]) { falha(`menu do adulto "${c.titulo || c.id} > ${pat.nome}" cita "${id}", que não existe`); return; }
        if (opc !== undefined && !(farmaciaAdulto[id].opcoes || []).some(o => o.id === opc))
            falha(`menu do adulto "${c.titulo || c.id} > ${pat.nome}": "${id}" não tem o botão "${opc}"`);
    });
    const base = (pat.remedios || []).map(ch => ch.split('@')[0]);
    base.filter((id, i) => base.indexOf(id) !== i).forEach(id => falha(`menu do adulto "${c.titulo || c.id} > ${pat.nome}": "${id}" repetido na mesma seção`));
    (pat.ver || []).forEach(([rotulo, cat, i]) => {
        const alvo = (categoriasAdulto || []).find(x => x.id === cat);
        if (!alvo || !(alvo.patologias || [])[i]) falha(`menu do adulto "${c.titulo || c.id} > ${pat.nome}": atalho "${rotulo}" aponta para seção que não existe`);
    });
    if (!(pat.remedios || []).length && !(pat.ver || []).length) falha(`menu do adulto "${c.titulo || c.id} > ${pat.nome}": seção vazia`);
}));
ids.filter(id => !noMenu.has(id)).forEach(id => aviso(`"${id}" não aparece no menu do adulto`));

// ---------- 3b: tela ----------
/* monta a Prescrição do adulto inteira (adultoHtmlPrescricao) e procura palavra de programação no texto que o médico lê
   (12/2026: "undefined" aparecia embaixo do nome em 289 cards) */
console.log('3b. Textos da tela da Prescrição do adulto');
{
    const falso = () => new Proxy(function () { }, { get: (t, k) => (k === Symbol.toPrimitive ? () => '' : falso()), set: () => true, apply: () => falso(), construct: () => falso() });
    const tela = vm.createContext({ console: { log() { }, warn() { } }, document: falso(), window: {}, history: falso(), navigator: falso(), localStorage: falso(), location: { pathname: '/teste/', href: '' }, setTimeout: () => 0, MODO_TESTE: true });
    tela.window.addEventListener = () => { };
    const comuns = ['js/base.js', 'adulto/porta.js'];
    try {
        vm.runInContext((ler('js/app.js').match(/^function escaparHtml\([\s\S]*?^}/m) || [''])[0], tela);  /* só esta função: o resto do app.js precisa da página */
        for (const arq of [...comuns, ...porta.ADULTO_ARQUIVOS.filter(u => u !== 'adulto/sala-vermelha.js' && u !== 'adulto/atalhos.js')]) vm.runInContext(ler(arq), tela, { filename: arq });
        const pagina = vm.runInContext('adultoHtmlPrescricao()', tela);
        const cards = pagina.split(/(?=<div id="ad-card-)/).slice(1);
        if (!cards.length) falha('a tela da Prescrição do adulto saiu sem nenhum card');
        const comErro = cards.filter(c => ruim.test(c.replace(/<[^>]*>/g, ' ')) || /="(undefined|null|NaN)"/.test(c)).map(c => (c.match(/data-nome="([^"]*)"/) || [])[1]);
        if (comErro.length) falha(`${comErro.length} card(s) com "undefined" (ou parecido) escrito na tela: ${[...new Set(comErro)].slice(0, 5).join('; ')}...`);
    } catch (e) { falha(`não consegui montar a tela da Prescrição do adulto: ${e.message}`); }
}

// ---------- 4: fotografia das doses ----------
console.log('4. Fotografia das doses do adulto');
const atual = {};
for (const id of ids) {
    atual[id] = {};
    const opcoesMed = (farmaciaAdulto[id].opcoes || []).map(o => o.id);
    opcoesMed.forEach((opc, i) => { for (const pac of PACIENTES_REF) {
        const chave = nomePac(pac) + (i ? ` [${opc}]` : '');  /* a 1ª opção (padrão) guarda o nome simples */
        try { const r = farmaciaAdulto[id].calc(Object.assign({}, pac), opc); atual[id][chave] = `[${r.v}] ${r.r}`; } catch (e) { atual[id][chave] = 'ERRO'; }
    } });
    if (!opcoesMed.length) for (const pac of PACIENTES_REF) {
        try { const r = farmaciaAdulto[id].calc(Object.assign({}, pac)); atual[id][nomePac(pac)] = `[${r.v}] ${r.r}`; } catch (e) { atual[id][nomePac(pac)] = 'ERRO'; }
    }
}
if (atualizar || !fs.existsSync(ARQ_REFERENCIA)) {
    fs.writeFileSync(ARQ_REFERENCIA, JSON.stringify(atual, null, 1) + '\n');
    console.log('  📸 Referência salva em testes/referencia-doses-adulto.json');
} else {
    const ref = JSON.parse(fs.readFileSync(ARQ_REFERENCIA, 'utf8'));
    const mudou = [];
    for (const id of new Set([...Object.keys(ref), ...ids])) {
        if (!ref[id]) { mudou.push(`+ novo: ${id}`); continue; }
        if (!atual[id]) { mudou.push(`- removido: ${id}`); continue; }
        for (const k of new Set([...Object.keys(ref[id]), ...Object.keys(atual[id])])) if (ref[id][k] !== atual[id][k]) {
            mudou.push(`~ ${id} (${k}):\n      antes:  ${String(ref[id][k]).replace(/\n/g, ' / ')}\n      agora:  ${String(atual[id][k]).replace(/\n/g, ' / ')}`);
            break;
        }
    }
    if (mudou.length) {
        falha(`${mudou.length} remédio(s) do adulto com receita diferente da referência:`);
        mudou.forEach(m => console.log('    ' + m));
        console.log('    → Se a mudança foi intencional: node testes/verificar-adulto.js --atualizar');
    }
}

console.log(`\n${falhas ? '❌ ' + falhas + ' falha(s)' : '✅ Tudo certo'}${avisos ? ' · ' + avisos + ' aviso(s)' : ''}`);
process.exit(falhas ? 1 : 0);
