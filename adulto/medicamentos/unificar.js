// =====================================================
// ADULTO · UM CARD POR REMÉDIO (12/2026, pedido do Dr. Jonas: "muito card repetitivo").
// Variantes do mesmo remédio (outra dose, outra duração, outra apresentação) viram UM card com botões.
// Nada de dose é escrito aqui: cada botão usa o card original (calc, indicação, ficha e fonte dele),
// escrito no arquivo da categoria. Depois de unido, o card original sai de farmaciaAdulto e o menu
// cita só o card unido (com "@opção" para abrir já no botão certo daquela seção, ex.: "ad_azitromicina@1g").
// Carregado depois de todos os arquivos de categoria e antes do adulto/menu.js.
// Regra: oral junto com oral, injetável junto com injetável (exceto quando a indicação muda tudo, como a dexametasona).
// =====================================================

/* partes: [{ de: "ad_id_original", chave: "id curto do botão", rotulo: "texto do botão",
              sub: { idOpcaoOriginal: "texto do botão" } (só quando o card original já tinha opcoes) }] */
function adultoUnirCards(novoId, base, partes) {
    const opcoes = [], mapa = {}, kws = [base.kw || ""];
    partes.forEach(p => {
        const m = farmaciaAdulto[p.de];
        if (!m) { console.warn(`Adulto: "${p.de}" não existe para unir em "${novoId}".`); return; }
        kws.push(m.kw || "", m.nome || "");
        const subs = (m.opcoes || []).filter(o => !p.sub || p.sub[o.id]);
        if (subs.length) subs.forEach(o => {
            const id = `${p.chave}-${o.id}`;
            opcoes.push({ id, rotulo: (p.sub && p.sub[o.id]) || `${p.rotulo} · ${o.rotulo}` });
            mapa[id] = { m, sub: o.id };
        });
        else { opcoes.push({ id: p.chave, rotulo: p.rotulo }); mapa[p.chave] = { m, sub: undefined }; }
    });
    if (!opcoes.length) return;
    const parte = op => mapa[op] || mapa[opcoes[0].id];
    const primeiro = parte(opcoes[0].id).m;
    partes.forEach(p => { delete farmaciaAdulto[p.de]; });
    registrarMedicamentosAdulto({
        [novoId]: {
            cat: base.cat || primeiro.cat, nome: base.nome, apres: base.apres || primeiro.apres,
            kw: kws.join(" ").replace(/\s+/g, " ").trim(),
            opcoes,
            calc: (pac, op) => { const x = parte(op); return x.m.calc(pac, x.sub); },
            /* o que muda com o botão: apresentação, indicação/dose/atenção e ficha completa do card original */
            vista: op => { const x = parte(op).m; return { apres: x.apres, detalhes: x.detalhes, ficha: x.ficha }; },
            detalhes: primeiro.detalhes, ficha: primeiro.ficha,
            unidoDe: partes.map(p => p.de)
        }
    });
}

// ---------- Sintomáticos ----------
adultoUnirCards("ad_dipirona_vo", { nome: "Dipirona Via Oral", apres: "Comprimido 500 mg ou 1 g; gotas 500 mg/mL" }, [
    { de: "ad_dipirona_1g_cp", chave: "1g", rotulo: "Comprimido 1 g" },
    { de: "ad_dipirona_500_cp", chave: "500", rotulo: "Comprimido 500 mg" },
    { de: "ad_dipirona_gts", chave: "gts", rotulo: "Gotas" }
]);
adultoUnirCards("ad_paracetamol_vo", { nome: "Paracetamol Via Oral", apres: "Comprimido 500 mg ou 750 mg; gotas 200 mg/mL" }, [
    { de: "ad_paracetamol_750_cp", chave: "750", rotulo: "Comprimido 750 mg" },
    { de: "ad_paracetamol_500_cp", chave: "500", rotulo: "Comprimido 500 mg" },
    { de: "ad_paracetamol_gts", chave: "gts", rotulo: "Gotas" }
]);
adultoUnirCards("ad_escopolamina_vo", { nome: "Escopolamina Via Oral (Buscopan)", apres: "Drágea 10 mg ou comprimido composto (+ dipirona)" }, [
    { de: "ad_escopolamina_dipirona_cp", chave: "composto", rotulo: "Composto (+ dipirona)" },
    { de: "ad_escopolamina_10_cp", chave: "simples", rotulo: "Simples 10 mg" }
]);
adultoUnirCards("ad_escopolamina_inj", { nome: "Escopolamina Injetável (Buscopan)", apres: "Ampola simples 20 mg/mL ou composta (+ dipirona)" }, [
    { de: "ad_escopolamina_dipirona_ev", chave: "composto", rotulo: "Composto (+ dipirona)" },
    { de: "ad_escopolamina_ev", chave: "simples", rotulo: "Simples 20 mg" }
]);

// ---------- Antieméticos ----------
adultoUnirCards("ad_ondansetrona_vo", { nome: "Ondansetrona Via Oral", apres: "Comprimido ou orodispersível 4 mg ou 8 mg" }, [
    { de: "ad_ondansetrona_8_cp", chave: "cp", rotulo: "Comprimido", sub: { 8: "Comprimido 8 mg", 4: "Comprimido 4 mg" } },
    { de: "ad_ondansetrona_8_odt", chave: "odt", rotulo: "Orodispersível", sub: { 8: "Orodispersível 8 mg", 4: "Orodispersível 4 mg" } }
]);
adultoUnirCards("ad_dramin_vo", { nome: "Dimenidrinato Via Oral (Dramin)", apres: "Comprimido Dramin B6 ou cápsula 50 mg" }, [
    { de: "ad_dramin_b6_cp", chave: "b6", rotulo: "Dramin B6 comprimido" },
    { de: "ad_dramin_50_cap", chave: "50", rotulo: "Dramin 50 mg cápsula" }
]);

// ---------- Corticoides orais ----------
adultoUnirCards("ad_prednisolona_vo", { nome: "Prednisolona Comprimido (Predsim)", apres: "Comprimido 20 mg ou 40 mg" }, [
    { de: "ad_prednisolona_40_5d", chave: "40x5", rotulo: "40 mg por 5 dias" },
    { de: "ad_prednisolona_20_cp", chave: "20x5", rotulo: "20 mg por 5 dias", sub: { 20: "20 mg por 5 dias" } },
    { de: "ad_prednisolona_40_4d", chave: "40x4", rotulo: "40 mg por 4 dias (faringite)" },
    { de: "ad_prednisolona_40_ps", chave: "ps", rotulo: "40 mg no PS (dose única)" }
]);
adultoUnirCards("ad_prednisona_vo", { nome: "Prednisona Comprimido", apres: "Comprimido 20 mg" }, [
    { de: "ad_prednisona_40_ps", chave: "ps", rotulo: "40 mg no PS (dose única)" },
    { de: "ad_prednisona_bell", chave: "bell", rotulo: "Paralisia de Bell (60 mg com redução)" }
]);

// ---------- Antibióticos e antivirais ----------
adultoUnirCards("ad_amoxclav_875", { nome: "Amoxicilina + Clavulanato 875/125 mg", apres: "Comprimido 875/125 mg" }, [
    { de: "ad_amoxclav_875_10d", chave: "10d", rotulo: "10 dias" },
    { de: "ad_amoxclav_875_dpoc", chave: "7d", rotulo: "7 dias" }
]);
adultoUnirCards("ad_azitromicina", { nome: "Azitromicina", apres: "Comprimido 500 mg" }, [
    { de: "ad_azitromicina_500_5d", chave: "5d", rotulo: "500 mg por 5 dias" },
    { de: "ad_azitromicina_500_7d", chave: "7d", rotulo: "500 mg por 7 dias (PAC)" },
    { de: "ad_azitromicina_1g", chave: "1g", rotulo: "1 g dose única (IST)" }
]);
adultoUnirCards("ad_levofloxacino_750", { nome: "Levofloxacino", apres: "Comprimido 750 mg ou 500 mg" }, [
    { de: "ad_levofloxacino_750_7d", chave: "7d", rotulo: "750 mg · 7 dias (DPOC/PAC)" },
    { de: "ad_levofloxacino_750_10d", chave: "10d", rotulo: "750 mg · 10 dias (sinusite)" },
    { de: "ad_levofloxacino_500_7d", chave: "500", rotulo: "500 mg · 7 dias (PAC)" }
]);
adultoUnirCards("ad_cefuroxima", { nome: "Cefuroxima 500 mg", apres: "Comprimido 500 mg (Zinnat)" }, [
    { de: "ad_cefuroxima_500", chave: "c500", rotulo: "", sub: { 7: "7 dias (PAC)", 10: "10 dias (otite)" } },
    { de: "ad_cefuroxima_250_itu", chave: "cistite", rotulo: "7 dias (cistite na gestante)" }
]);
adultoUnirCards("ad_metronidazol", { nome: "Metronidazol", apres: "Comprimido 250 mg ou 400 mg; gel vaginal 100 mg/g" }, [
    { de: "ad_metronidazol_400_8h", chave: "400", rotulo: "400 mg 8/8h (diverticulite)" },
    { de: "ad_metronidazol_250_12h", chave: "250", rotulo: "", sub: { 7: "500 mg 12/12h · 7 dias (vaginose)", 14: "500 mg 12/12h · 14 dias (DIP)" } },
    { de: "ad_metronidazol_2g", chave: "2g", rotulo: "2 g dose única (tricomoníase)" },
    { de: "ad_metronidazol_gel", chave: "gel", rotulo: "", sub: { 10: "Gel vaginal · 10 noites", 20: "Gel vaginal · 20 noites" } }
]);
adultoUnirCards("ad_valaciclovir", { nome: "Valaciclovir", apres: "Comprimido 500 mg" }, [
    { de: "ad_valaciclovir_simples", chave: "simples", rotulo: "Herpes simples (500 mg)" },
    { de: "ad_valaciclovir_zoster", chave: "zoster", rotulo: "Herpes zóster (1 g)" }
]);
adultoUnirCards("ad_penicilina_benzatina", { nome: "Penicilina Benzatina", apres: "Frasco-ampola 1.200.000 UI" }, [
    { de: "ad_penicilina_benzatina_faringo", chave: "faringite", rotulo: "1,2 milhão UI (faringite)" },
    { de: "ad_penicilina_benzatina_sifilis", chave: "sifilis", rotulo: "2,4 milhões UI (sífilis)" }
]);
adultoUnirCards("ad_ceftriaxona", { nome: "Ceftriaxona Injetável", apres: "Frasco-ampola 500 mg ou 1 g" }, [
    { de: "ad_ceftriaxona_ev", chave: "1gev", rotulo: "1 g EV (celulite)" },
    { de: "ad_ceftriaxona_500_im", chave: "500im", rotulo: "500 mg IM (IST e DIP)" }
]);

// ---------- Respiratório e pele ----------
adultoUnirCards("ad_salbutamol", { nome: "Salbutamol", apres: "Spray 100 mcg/jato ou solução para nebulização 5 mg/mL" }, [
    { de: "ad_salbutamol_spray_crise", chave: "crise", rotulo: "Spray na crise (PS)" },
    { de: "ad_salbutamol_neb", chave: "neb", rotulo: "Nebulização (PS)" },
    { de: "ad_salbutamol_spray_casa", chave: "casa", rotulo: "Spray para casa" }
]);
adultoUnirCards("ad_ipratropio", { nome: "Ipratrópio", apres: "Spray 20 mcg/jato ou solução para nebulização 0,25 mg/mL" }, [
    { de: "ad_ipratropio_spray_crise", chave: "spray", rotulo: "Spray na crise" },
    { de: "ad_ipratropio_neb", chave: "neb", rotulo: "Nebulização" }
]);
adultoUnirCards("ad_budesonida_nasal", { nome: "Budesonida Spray Nasal", apres: "Spray nasal 50, 64 ou 100 mcg/jato" }, [
    { de: "ad_budesonida_nasal_64", chave: "64", rotulo: "64 mcg (rinite)" },
    { de: "ad_budesonida_nasal_100", chave: "100", rotulo: "100 mcg (rinite)" },
    { de: "ad_budesonida_nasal_50", chave: "50", rotulo: "50 mcg (sinusite)" }
]);
/* Guia da UPA 2026 (12/2026): apresentações novas entram como botão no card do mesmo remédio */
adultoUnirCards("ad_fexofenadina", { nome: "Fexofenadina (Allegra)", apres: "Comprimido 180 mg ou 60 mg" }, [
    { de: "ad_fexofenadina_180_cp", chave: "180", rotulo: "180 mg 1x/dia" },
    { de: "ad_fexofenadina_60_cp", chave: "60", rotulo: "60 mg 12/12h" }
]);
adultoUnirCards("ad_beclometasona", { nome: "Beclometasona Spray (Clenil HFA)", apres: "Aerossol 250 mcg ou 50 mcg/jato" }, [
    { de: "ad_beclometasona_250", chave: "250", rotulo: "250 mcg/jato" },
    { de: "ad_beclometasona_50", chave: "50", rotulo: "50 mcg/jato" }
]);
adultoUnirCards("ad_formoterol_budesonida", { nome: "Formoterol + Budesonida (Alenia)", apres: "Cápsula inalatória 12/400, 6/200 ou 6/100 mcg" }, [
    { de: "ad_formoterol_budesonida_12_400", chave: "400", rotulo: "12/400 mcg" },
    { de: "ad_formoterol_budesonida_6", chave: "6", rotulo: "", sub: { "200": "6/200 mcg", "100": "6/100 mcg" } }
]);
adultoUnirCards("ad_aciclovir", { nome: "Aciclovir", apres: "Comprimido 400 mg ou 200 mg" }, [
    { de: "ad_aciclovir_400", chave: "400", rotulo: "400 mg 8/8h · 7 dias" },
    { de: "ad_aciclovir_200", chave: "200", rotulo: "", sub: { "10d": "200 mg 5x/dia · 10 dias", "supr": "200 mg 12/12h (supressão)" } }
]);
adultoUnirCards("ad_amoxicilina", { nome: "Amoxicilina", apres: "Comprimido 875 mg ou 500 mg" }, [
    { de: "ad_amoxicilina_875", chave: "875", rotulo: "875 mg 12/12h · 10 dias (sinusite)" },
    { de: "ad_amoxicilina_500", chave: "500", rotulo: "", sub: { "10d": "500 mg 8/8h · 10 dias", "14d": "500 mg 8/8h · 14 dias" } }
]);
adultoUnirCards("ad_permetrina", { nome: "Permetrina Loção", apres: "Loção 5% ou 1%" }, [
    { de: "ad_permetrina_5", chave: "5", rotulo: "5% (sarna)" },
    { de: "ad_permetrina_1", chave: "1", rotulo: "1% (piolho)" }
]);
adultoUnirCards("ad_naproxeno", { nome: "Naproxeno 500 mg", apres: "Comprimido 500 mg" }, [
    { de: "ad_naproxeno_500_12h", chave: "12h", rotulo: "", sub: { 4: "12/12h por 4 dias", 5: "12/12h por 5 dias (gota)" } },
    { de: "ad_naproxeno_500", chave: "1x", rotulo: "1 vez ao dia" }
]);
