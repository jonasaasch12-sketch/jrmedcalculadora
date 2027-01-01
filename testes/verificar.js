// =====================================================
// VERIFICAÇÃO AUTOMÁTICA DO JR MED — rodar antes de publicar:
//     node testes/verificar.js              → confere tudo
//     node testes/verificar.js --atualizar  → aceita as doses atuais como nova referência
//
// O que confere:
//  1. Todo remédio calcula sem erro, para vários pesos e idades, sem "NaN"/"undefined".
//  2. Nenhuma dose passa do teto definido em TETOS (abaixo).
//  3. Todo id do menu existe; todo remédio aparece no menu.
//  4. Todo arquivo .js/.css usado pelo index.html existe e está no sw.js (modo offline).
//  5. Idade em dias, meses e anos: a mesma dose na Prescrição e nas Condutas.
//  6. Fotografia das doses: compara o texto da receita de TODOS os remédios com
//     testes/referencia-doses.json e mostra exatamente o que mudou.
//     Mudança intencional? Rode com --atualizar e confira o diff no git.
// Não precisa instalar nada: só Node.js.
// =====================================================
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const ARQ_REFERENCIA = path.join(__dirname, 'referencia-doses.json');
const atualizar = process.argv.includes('--atualizar');

// Tetos por dose: o 1º número do resultado (quadro azul do card) nunca pode passar disso.
const TETOS = {
    buscopan_composto_ev: 5, // mL (1 ampola por vez, bula)
    fleet: 133,           // mL (1 frasco adulto, bula)
    aas_kawasaki_aguda: 1000, // mg por tomada (4 g/dia, bula do AAS)
    amox: 40,             // mL de 250 mg/5 mL = 2 g/dose (6 g/dia, bula Amoxil)
    amox400: 37.5,        // mL de 400 mg/5 mL = 3 g/dose de 12/12h (bula Amoxil)
    clav: 11,             // mL de 400+57 mg/5 mL = 880 mg de amoxicilina/dose (adulto da bula: 875 mg)
    pct_bebe: 10,         // mL de 100 mg/mL = 1 g/dose (bula: 4 g/dia)
    vigabatrina_cp: 1500, // mg por dose (3 g/dia, bula Sabril)
    loperamida: 4,        // mg por dose (bula Imosec: máx. 16 mg/dia)
    gluconato_calcio_pals: 30, // mL (3.000 mg)
    cefdinir: 6,               // mL de 250 mg/5 mL = 300 mg/dose (600 mg/dia, bula)
    pantoprazol: 40,           // mg/dia (bula, ≥ 40 kg)
    flumazenil_pals: 2,        // mL (0,2 mg)
    dexa_crupe: 5,        // mL (20 mg)
    anaf_expansao: 1000,  // mL por bolus
    sepse_expansao: 1000, // mL por bolus
    cef_sepse: 20,        // mL 12/12h (2 g; 4 g/dia, Whitebook)
    dip_gts: 40,          // gotas (1 g)
    dip_xpe: 20,          // mL (1 g)
    dip_inj: 2,           // mL (1 g)
    azi_oral: 12.5,       // mL (500 mg)
    azi_ev: 5,            // mL (500 mg)
    ondan_ev: 4,          // mL (8 mg)
    ondan_im: 4,          // mL (8 mg)
    pyverm: 60,           // mL (600 mg)
    oseltamivir: 75,      // mg por dose (> 40 kg), Manual HIAS 2026
    micafungina_ev: 100,  // mg/dose (> 40 kg) ou mL de 10 mg/mL (≤ 40 kg: 150 mg = 15 mL)
    piptazo_ev: 23,       // mL de 174 mg/mL (4 g/dose = 16 g/dia)
    imipenem_ev: 200,     // mL de 5 mg/mL (1 g/dose = 4 g/dia)
    secnidazol: 66,       // mL de 30 mg/mL (2 g)
    valproato_xpe: 30,    // mL de 50 mg/mL por dose (3.000 mg/dia ÷ 2)
    clobazam_cp: 30,      // mg por dose (60 mg/dia ÷ 2)
    oxcarbazepina_susp: 5, // mL de 60 mg/mL por dose (início: máx. 600 mg/dia ÷ 2)
    cetorolaco_ev: 1,     // mL de 30 mg/mL (30 mg/dose ≥ 50 kg = 120 mg/dia ÷ 4)
    difenidramina_ev: 1,  // mL de 50 mg/mL (50 mg/dose)
    terbutalina: 0.8,     // mL de 0,5 mg/mL SC (0,4 mg)
    esomeprazol: 20,      // mg/dia (Manual HIAS: > 20 kg 20 mg/dia; máx. 40 mg/dose)
    ursacol_atresia: 300, // mg/dose 12/12h (600 mg/dia)
    ursacol_fc: 300,      // mg/dose 12/12h (600 mg/dia)
    ursacol_npt: 200,     // mg/dose 8/8h (600 mg/dia)
    ursacol_prurido: 300, // mg/dose 12/12h (600 mg/dia)
    clister_glicerina: 250, // mL
    clister_sf: 500,      // mL
    nifedipina_urg: 10,   // mg/dose
    hidralazina_ev: 1,    // mL (20 mg/dose)
    hidralazina_vo: 66.7, // mg/dose 8/8h (200 mg/dia)
    anlodipina: 5,        // mL (< 6 anos: 5 mg/dia)
    atenolol: 100,        // mg/dia
    carvedilol: 25,       // mg/dose
    propranolol: 120,     // mg/dose 12/12h (240 mg/dia)
    enalapril: 40,        // mL (40 mg/dia)
    losartana: 20,        // mL (50 mg/dia)
    hidroclorotiazida: 37.5, // mg 1x/dia
    clortalidona: 50,     // mg/dia
    espironolactona: 50,  // mg/dose 12/12h (100 mg/dia)
    minoxidil: 16.7,      // mg/dose 8/8h (50 mg/dia)
    varfarina: 10,        // mg (dose inicial)
    vitamina_k: 1,        // mL (10 mg)
    filgrastim: 1,        // mL (300 mcg)
    rasburicase: 6,       // mg
    rivaroxabana: 20,     // mg/dia (≥ 50 kg)
    neuro_fenitoina: 30,  // mL (1.500 mg, Whitebook)
    fenobarbital: 10,     // mL de 100 mg/mL (1 g, Whitebook)
    neuro_midaz: 2,       // mL (10 mg)
    neuro_midaz_nasal: 2, // mL (10 mg, Whitebook)
    neuro_levetiracetam: 45, // mL (4.500 mg, AES/ESETT)
    cef_resp_ev: 20,      // mL 24/24h (2 g)
    metil: 0.96,          // mL (60 mg)
    ipra: 40,             // gotas
    salb_crise: 10,       // jatos (máx. 10 por série)
    genta: 3,             // mL por dose 12/12h (120 mg)
    pen_cristalina_pac: 12, // mL (6 milhões UI/dose)
    claritro_pac: 10,     // mL de 250 mg/5 mL (500 mg)
    eritro_pac: 10,       // mL de 250 mg/5 mL (500 mg)
    amoxclav_ev: 20,      // mL (1 g de amoxicilina)
    linezolida_ev: 300,   // mL (600 mg)
    cef_disenteria: 20,   // mL (2 g; EV 100 mg/mL, IM 7 mL)
    metro_parasitas: 6.25, // mL de 40 mg/mL na giardíase (250 mg/dose)
    insulina_cad: 10,
    rifampicina_profilaxia: 30, // mL de 20 mg/mL = 600 mg/dose
    metro_orbitaria: 100, // mL de 5 mg/mL (500 mg/dose, Whitebook)
    amox_erisipela: 10,   // mL (500 mg)
    clav_erisipela: 10,   // mL (500 mg)
    cefalexina_erisipela: 10, // mL (500 mg)
    cefalexina_celulite: 10, // mL (500 mg/dose, Whitebook)
    cefadroxila_celulite: 20, // mL (1 g/dose = 2 g/dia, Whitebook)
    smx_celulite: 20,     // mL (160 mg TMP, Whitebook)
    cefalexina_impetigo: 10, // mL (500 mg)
    eritro_impetigo: 10,  // mL (500 mg)
    claritro_impetigo: 10, // mL (500 mg, Whitebook)
    smx_impetigo: 20,     // mL (160 mg TMP, Whitebook)
    urina_cefa: 10,       // mL de 250 mg/5 mL = 500 mg/dose (Whitebook)
    urina_clav: 10,       // mL de 250 mg/5 mL = 500 mg/dose
    cefuroxima_vo_itu: 10, // mL de 250 mg/5 mL = 500 mg/dose (Whitebook)
    cefaclor_itu: 6.5,    // mL (1 g/dia em 3 doses, Whitebook)
    cefuroxima_ev_itu: 7.5, // mL de 100 mg/mL = 750 mg/dose (Whitebook)
    rifampicina_hib: 30,  // mL de 20 mg/mL = 600 mg/dose
    dexa_meningite: 2.5,  // mL de 4 mg/mL = 10 mg/dose
    aciclovir_varicela_vo: 20, // mL de 200 mg/5 mL = 800 mg/dose
    amox_sinusite: 25,    // mL de 400 mg/5 mL = 2 g/dose
    clav_sinusite: 40,    // mL de 250+62,5 mg/5 mL = 2 g de amoxicilina/dose
    cef_sinusite: 3.5,    // mL IM 285,7 mg/mL (1 g)
    amox_oma: 25,         // mL de 400 mg/5 mL = 2 g/dose (AAP)
    clav_oma: 40,         // mL de 250+62,5 mg/5 mL = 2 g de amoxicilina/dose
    cad_bicarbonato: 100, // mL de bicarbonato 8,4% (1 mEq/mL) = 100 mEq por infusão (conferido com HCO₃ 4)
    cef_oma: 3.5,         // mL IM 285,7 mg/mL (1 g)
    amox_faringo: 10,     // mL de 250 mg/5 mL = 500 mg/dose (IDSA)
    amox_faringo400: 6.25, // mL de 400 mg/5 mL = 500 mg/dose (IDSA)
    prometa: 2,           // mL de 25 mg/mL = 50 mg/dose (SBP)
    hixizine: 16.5,       // mL de 2 mg/mL (100 mg/dia acima de 40 kg, bula)
    ondan_vo: 10,         // mL de 4 mg/5 mL = 8 mg (SBP/MS)
    azitro_faringo: 12.5, // mL de 200 mg/5 mL = 500 mg/dia (IDSA)     // mL/h de 1 U/mL (10 U/h, IMIP)
    kcl_ev: 530,          // mL/h na periférica (40 mEq em 2h)
    kcl_xarope: 50,       // mL por dose (40 mEq)
    omeprazol: 20,        // mg/dia (faixa ≥ 20 kg, Whitebook)
    cef_fssl: 7,          // mL IM 285,7 mg/mL (2 g)
    tramadol_ev: 2,       // mL de 50 mg/mL (100 mg)
    nimesulida_gts: 40,   // gotas por dose
    omeprazol_ev: 10,     // mL de 4 mg/mL (40 mg)
    dramin_im: 1,         // mL de 50 mg/mL (50 mg)
    leite_magnesia: 30,   // mL/dia
    fluconazol: 10,       // mL da diluição 15 mg/mL (150 mg)
};

// Card com caixinha própria (campoExtra, ex.: HCO₃ do bicarbonato): testado com um valor de exemplo.
const extraDe = med => med && med.campoExtra ? (med.campoExtra.exemplo || '4') : undefined;
const PESOS = [2.5, 4, 7, 10, 15, 22, 30, 45, 70];
const IDADES = ["", "0.1", "0.5", "1", "3", "7", "11", "14"];
// Combinações guardadas na fotografia (menos, para o arquivo não ficar enorme)
const PESOS_REF = [3, 10, 25, 70];
const IDADES_REF = ["", "0.5", "4", "13"];

let falhas = 0, avisos = 0;
const falha = msg => { falhas++; console.log('  ❌ ' + msg); };
const aviso = msg => { avisos++; console.log('  ⚠️  ' + msg); };

// Cards que mostram um aviso e AINDA prescrevem (decisão clínica do Dr. Jonas): o aviso vai junto na receita.
const AVISO_COM_RECEITA = ['domperidona'];

// ---------- carrega os arquivos na mesma ordem do index.html ----------
const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
const locais = [...html.matchAll(/<(?:script[^>]*\bsrc|link[^>]*\bhref)="([^"]+)"/g)].map(m => m[1]).filter(u => !/^(https?:)?\/\//.test(u));
const scriptsDados = locais.filter(u => u === 'js/base.js' || u.startsWith('medicamentos/'));
const ctx = vm.createContext({ console });
for (const arq of scriptsDados) vm.runInContext(fs.readFileSync(path.join(RAIZ, arq), 'utf8'), ctx, { filename: arq });
const { farmaciaJR, categorias } = vm.runInContext('({ farmaciaJR, categorias })', ctx);
const ids = Object.keys(farmaciaJR).sort();
console.log(`JR MED — ${ids.length} remédios carregados de ${scriptsDados.length} arquivos\n`);

// ---------- 1 e 2: cálculo e tetos ----------
console.log('1-2. Cálculo em ' + PESOS.length * IDADES.length + ' combinações de peso/idade e tetos');
const ruim = /\b(NaN|undefined|Infinity|null)\b|\[object/;
for (const id of ids) {
    const med = farmaciaJR[id];
    const falhasAntes = falhas;
    for (const p of PESOS) for (const i of IDADES) {
        if (falhas > falhasAntes) break; // um erro por remédio basta
        let r;
        try { r = med.calc(p, i, extraDe(med)); } catch (e) { falha(`${id} (${p} kg, ${i || 'sem'} idade): erro "${e.message}"`); continue; }
        if (!r || typeof r.v === 'undefined' || typeof r.r !== 'string') { falha(`${id} (${p} kg): resultado sem {v, r}`); continue; }
        if (ruim.test(String(r.v)) || ruim.test(r.r)) falha(`${id} (${p} kg, ${i || 'sem'} idade): texto com valor inválido → ${String(r.v).slice(0, 40)}`);
        /* aviso de contraindicação junto com receita: o aviso iria para a receita copiada (pedido do Dr. Jonas, 12/2026).
           Card que não prescreve: texto começa com ATENÇÃO/Insira/Digite e sem linha de via (textoNaoPrescreve, js/base.js). */
        const linhasR = r.r.split('\n').map(l => l.trim()).filter(Boolean);
        if (/^ATENÇÃO/i.test(linhasR[0] || '') && linhasR.some(l => /^(USO |VIA |NEBULIZA)/i.test(l)) && !AVISO_COM_RECEITA.includes(id))
            falha(`${id} (${p} kg, ${i || 'sem'} idade): aviso "ATENÇÃO" junto com a receita; se não é indicado, devolver só o aviso (sem a receita)`);
        if (TETOS[id] !== undefined) {
            // 1º número seguido de unidade (ex.: "24/24h: 20.0 mL" → 20)
            const m = String(r.v).match(/(\d+(?:[.,]\d+)?)\s*(mL|ml|gts|gotas|mg)\b/);
            const n = m ? parseFloat(m[1].replace(',', '.')) : NaN;
            if (!isNaN(n) && n > TETOS[id] + 1e-9) falha(`${id} (${p} kg): "${r.v.replace(/\n/g, ' / ')}" passa do teto de ${TETOS[id]}`);
        }
    }
}
Object.keys(TETOS).forEach(id => { if (!farmaciaJR[id]) falha(`TETOS cita "${id}", que não existe`); });

// ---------- 3: menu ----------
console.log('3. Menu');
const noMenu = new Set();
categorias.forEach(c => (c.patologias || []).forEach(pat => (pat.remedios || []).forEach(id => {
    noMenu.add(id);
    if (!farmaciaJR[id]) falha(`menu "${c.titulo || c.id} > ${pat.nome}" cita "${id}", que não existe`);
})));
ids.filter(id => !noMenu.has(id)).forEach(id => aviso(`"${id}" não aparece em nenhuma seção do menu`));
const GRUPOS = vm.runInContext('typeof GRUPOS_CARDS === "undefined" ? {} : GRUPOS_CARDS', ctx);
const itensGrupo = vm.runInContext('typeof itensDoGrupo === "undefined" ? null : itensDoGrupo', ctx);
Object.keys(GRUPOS).forEach(g => itensGrupo(g).forEach(({ opcao, variante, id }) => {
    const nomeOp = opcao.rotulo + (variante ? ' / ' + variante.rotulo : '');
    if (!farmaciaJR[id]) { falha(`card agrupado "${g}" > "${nomeOp}" cita "${id}", que não existe`); return; }
    const dose = variante ? variante.dose : opcao.dose;
    const injetavel = /ENDOVENOS|INTRAMUSCULAR/.test(farmaciaJR[id].calc(20, '5').r);
    if (injetavel && typeof dose !== 'function') falha(`card agrupado "${g}" > "${nomeOp}": injetável sem a linha DOSE`);
    if (!injetavel && dose) falha(`card agrupado "${g}" > "${nomeOp}": via oral não leva a linha DOSE`);
    if (typeof dose === 'function') for (const p of PESOS) for (const i of IDADES) {
        const t = dose(p, i, farmaciaJR[id].calc(p, i));
        if (!/^DOSE: /.test(t) || ruim.test(t)) { falha(`card agrupado "${g}" > "${nomeOp}" (${p} kg): linha DOSE inválida → ${t}`); break; }
    }
}));

const FONTES = vm.runInContext('typeof FONTES_CARDS === "undefined" ? {} : FONTES_CARDS', ctx);
Object.keys(FONTES).forEach(id => { if (!farmaciaJR[id]) falha(`FONTES_CARDS (medicamentos/fontes.js) cita "${id}", que não existe`); });

// ---------- 4: arquivos e modo offline ----------
console.log('4. Arquivos e modo offline (sw.js)');
const sw = fs.readFileSync(path.join(RAIZ, 'sw.js'), 'utf8');
for (const u of locais) {
    if (!fs.existsSync(path.join(RAIZ, u))) falha(`index.html usa "${u}", que não existe`);
    if (/\.(js|css)$/.test(u) && !sw.includes(`"./${u}"`)) falha(`"${u}" não está em ARQUIVOS_ESSENCIAIS do sw.js (ficaria fora do modo offline)`);
}

// ---------- 5: idade em dias, meses e anos ----------
// 12/2026: as condutas liam o número da idade sem a caixinha ("3 meses" virava 3 anos) e a trava de idade não funcionava.
console.log('5. Idade em dias, meses e anos (Prescrição e Condutas)');
{
    const ler = arq => fs.readFileSync(path.join(RAIZ, arq), 'utf8');
    const funcao = (arq, nome) => { const m = ler(arq).match(new RegExp('^function ' + nome + '\\([\\s\\S]*?\\n\\}', 'm')); if (!m) falha(`não achei a função ${nome} em ${arq}`); return m ? m[0] : ''; };
    const campos = { pesoInput: { value: '' }, idadeInput: { value: '' }, idadeUnidade: { value: 'anos' } };
    ctx.document = { getElementById: id => campos[id] || null };
    vm.runInContext(funcao('js/app.js', 'idadeComoAnos') + '\n' + funcao('condutas/condutas.js', 'calcCondutaMed'), ctx);
    const por = (peso, n, un) => { campos.pesoInput.value = String(peso); campos.idadeInput.value = String(n); campos.idadeUnidade.value = un; };
    const anos = () => vm.runInContext('idadeComoAnos()', ctx);
    for (const [n, un, certo] of [[3, 'meses', 0.25], [6, 'meses', 0.5], [18, 'meses', 1.5], [24, 'meses', 2], [15, 'dias', 15 / 365.25], [366, 'dias', 366 / 365.25], [4, 'anos', 4]]) {
        por(10, n, un);
        if (Math.abs(parseFloat(anos()) - certo) > 1e-9) falha(`idade "${n} ${un}" virou ${anos()} ano(s); o certo é ${certo}`);
    }
    // todo card, aberto dentro de uma conduta, tem de dar o mesmo resultado que com a idade já em anos
    const naConduta = vm.runInContext('calcCondutaMed', ctx);
    for (const [peso, n, un, i] of [[4, 15, 'dias', 15 / 365.25], [6, 3, 'meses', 3 / 12], [8, 8, 'meses', 8 / 12], [11, 18, 'meses', 18 / 12], [16, 4, 'anos', 4]]) {
        por(peso, n, un);
        const errados = ids.filter(id => !farmaciaJR[id].campoExtra && naConduta(farmaciaJR[id]).r !== farmaciaJR[id].calc(peso, String(i)).r);
        if (errados.length) falha(`Condutas com ${n} ${un}: ${errados.length} card(s) com a dose de outra idade (ex.: ${errados.slice(0, 5).join(', ')})`);
    }
    // ninguém lê a idade direto do campo: só por idadeComoAnos() (js/app.js). As telas com campo de idade próprio ficam na lista.
    const podem = ['js/app.js', 'js/sala-vermelha.js', 'js/vacinas.js', 'js/calculadoras.js', 'js/atalhos.js', 'js/atalhos-barra.js'];
    for (const pasta of ['js', 'condutas']) for (const arq of fs.readdirSync(path.join(RAIZ, pasta)).filter(a => a.endsWith('.js')).map(a => pasta + '/' + a)) {
        if (!podem.includes(arq) && /['"#]idadeInput\b/.test(ler(arq))) falha(`${arq} lê a idade direto do campo #idadeInput; usar idadeComoAnos(), senão dias e meses viram anos`);
    }
    delete ctx.document;
}

// ---------- 6: fotografia das doses ----------
console.log('6. Fotografia das doses');
const atual = {};
for (const id of ids) {
    atual[id] = {};
    for (const p of PESOS_REF) for (const i of IDADES_REF) {
        try { const r = farmaciaJR[id].calc(p, i, extraDe(farmaciaJR[id])); atual[id][`${p} kg | idade ${i || '-'}`] = `[${r.v}] ${r.r}`; } catch (e) { atual[id][`${p} kg | idade ${i || '-'}`] = 'ERRO'; }
    }
}
if (atualizar || !fs.existsSync(ARQ_REFERENCIA)) {
    fs.writeFileSync(ARQ_REFERENCIA, JSON.stringify(atual, null, 1) + '\n');
    console.log('  📸 Referência salva em testes/referencia-doses.json');
} else {
    const ref = JSON.parse(fs.readFileSync(ARQ_REFERENCIA, 'utf8'));
    const mudou = [];
    for (const id of new Set([...Object.keys(ref), ...ids])) {
        if (!ref[id]) { mudou.push(`+ novo: ${id}`); continue; }
        if (!atual[id]) { mudou.push(`- removido: ${id}`); continue; }
        for (const k of Object.keys(ref[id])) if (ref[id][k] !== atual[id][k]) {
            mudou.push(`~ ${id} (${k}):\n      antes:  ${ref[id][k].replace(/\n/g, ' / ')}\n      agora:  ${String(atual[id][k]).replace(/\n/g, ' / ')}`);
            break;
        }
    }
    if (mudou.length) {
        falha(`${mudou.length} remédio(s) com receita diferente da referência:`);
        mudou.forEach(m => console.log('    ' + m));
        console.log('    → Se a mudança foi intencional: node testes/verificar.js --atualizar');
    }
}

console.log(`\n${falhas ? '❌ ' + falhas + ' falha(s)' : '✅ Tudo certo'}${avisos ? ' · ' + avisos + ' aviso(s)' : ''}`);
process.exit(falhas ? 1 : 0);
