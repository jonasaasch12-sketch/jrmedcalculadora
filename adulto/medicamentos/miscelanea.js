// =====================================================
// ADULTO · MISCELÂNEA — cat: "ad-cat-miscelanea" (12/2026, pedido do Dr. Jonas: "pegar todo o material de dose" do manual do PS).
// Hemotransfusão: Manual de Prescrição Pronto Socorro (Medroute, p. 106 e 107), enviado pelo Dr. Jonas. Hemocomponente não tem bula.
// Dengue, mordedura e monkeypox usam cards de outras categorias (ver adulto/menu.js).
// =====================================================
const AD_MSC_PS = "Manual de Prescrição Pronto Socorro (Medroute, p. 106 e 107), enviado pelo Dr. Jonas em 12/2026";
const AD_MSC_EV = "VIA ENDOVENOSA\n\n";

registrarMedicamentosAdulto({
    // ---------- Hemotransfusão (hospitalar) — fonte: só o manual do PS (hemocomponente não tem bula) ----------
    "ad_hemacias": {
        cat: "ad-cat-miscelanea", nome: "Concentrado de Hemácias", apres: "1 unidade = 230 a 300 mL",
        kw: "concentrado de hemacias transfusao hemotransfusao anemia hemorragia choque sangue",
        calc: pac => pac && pac.peso
            ? { v: "1 U", r: `${AD_MSC_EV}1) CONCENTRADO DE HEMÁCIAS: TRANSFUNDIR 1 UNIDADE, EV EM 60 A 120 MINUTOS, EM ACESSO EXCLUSIVO. DOSAR HB/HT 1 A 2 HORAS APÓS.\n(CHOQUE HEMORRÁGICO: ${Math.round(pac.peso * 10)} A ${Math.round(pac.peso * 20)} ML = 10 A 20 ML/KG.)` }
            : { v: "1 U", r: `${AD_MSC_EV}1) CONCENTRADO DE HEMÁCIAS: TRANSFUNDIR 1 UNIDADE, EV EM 60 A 120 MINUTOS, EM ACESSO EXCLUSIVO. DOSAR HB/HT 1 A 2 HORAS APÓS.` },
        detalhes: { indicacao: "Hb < 7 g/dL (normovolêmico); Hb < 8 com doença cardíaca ou pós-operatório; Hb < 7,5 com hemorragia digestiva; choque hemorrágico grau III e IV.", dose: "1 unidade sobe a Hb em cerca de 1 g/dL. Choque: 10 a 20 mL/kg (manual do PS).", atencao: "Decidir também pela clínica, não só pela Hb. Leucodepletada: reação febril de repetição. Lavada: anafilaxia ou deficiência de IgA. Irradiada: transplantado." },
        ficha: { apresentacoes: "Bolsa de 230 a 300 mL.", indicacoes: "Anemia sintomática ou abaixo dos limiares; hemorragia.", dose: "1 unidade por vez; choque: 10 a 20 mL/kg.", via: "EV, acesso exclusivo.", infusao: "60 a 120 minutos.", fonteRevisao: `${AD_MSC_PS} (hemocomponente: não há bula).` }
    },
    "ad_plasma": {
        cat: "ad-cat-miscelanea", nome: "Plasma Fresco Congelado", apres: "1 unidade = 200 a 250 mL",
        kw: "plasma fresco congelado pfc transfusao hemotransfusao coagulopatia varfarina cid sangue",
        calc: pac => pac && pac.peso
            ? { v: `${Math.round(pac.peso * 15)}–${Math.round(pac.peso * 20)} mL`, r: `${AD_MSC_EV}1) PLASMA FRESCO CONGELADO: ${Math.round(pac.peso * 15)} A ${Math.round(pac.peso * 20)} ML (15 A 20 ML/KG), EV EM ATÉ 1 HORA.` }
            : { v: "4 U", r: `${AD_MSC_EV}1) PLASMA FRESCO CONGELADO: 4 UNIDADES (OU 15 A 20 ML/KG), EV EM ATÉ 1 HORA.` },
        detalhes: { indicacao: "Transfusão maciça; intoxicação por varfarina sem complexo protrombínico; PTT; cirrótico com INR > 2,5 antes de procedimento; sangramento cirúrgico com INR > 1,8; CIVD.", dose: "15 a 20 mL/kg ou 4 unidades (manual do PS).", atencao: "Informe o peso para calcular o volume." },
        ficha: { apresentacoes: "Bolsa de 200 a 250 mL.", dose: "15 a 20 mL/kg (sobe os fatores de coagulação em 20 a 30%).", via: "EV.", infusao: "No máximo 1 hora.", fonteRevisao: `${AD_MSC_PS} (hemocomponente: não há bula).` }
    },
    "ad_crioprecipitado": {
        cat: "ad-cat-miscelanea", nome: "Crioprecipitado", apres: "1 unidade = 30 a 40 mL",
        kw: "crioprecipitado crio transfusao hemotransfusao fibrinogenio sangramento von willebrand",
        calc: pac => pac && pac.peso
            ? { v: `${Math.round(pac.peso / 10)} U`, r: `${AD_MSC_EV}1) CRIOPRECIPITADO: ${Math.round(pac.peso / 10)} UNIDADES (1 UNIDADE A CADA 10 KG), EV, LOGO APÓS DESCONGELAR.` }
            : { v: "8 a 10 U", r: `${AD_MSC_EV}1) CRIOPRECIPITADO: 8 A 10 UNIDADES (1 UNIDADE A CADA 10 KG), EV, LOGO APÓS DESCONGELAR.` },
        detalhes: { indicacao: "Sangramento maciço com fibrinogênio < 150 a 200 mg/dL; leucemia promielocítica aguda com fibrinogênio < 100; von Willebrand ou hemofilia A sem fator; sangramento intracraniano após fibrinolítico com fibrinogênio < 200.", dose: "1 unidade a cada 10 kg (manual do PS).", atencao: "Cada unidade sobe o fibrinogênio em 5 a 10 mg/dL." },
        ficha: { apresentacoes: "Bolsa de 30 a 40 mL (fator VIII, fibrinogênio, fator de von Willebrand).", dose: "1 unidade a cada 10 kg; adulto: 8 a 10 bolsas.", via: "EV.", fonteRevisao: `${AD_MSC_PS} (hemocomponente: não há bula).` }
    },
    "ad_plaquetas": {
        cat: "ad-cat-miscelanea", nome: "Concentrado de Plaquetas", apres: "1 unidade = 50 mL; aférese = 200 mL",
        kw: "plaquetas concentrado aferese transfusao hemotransfusao plaquetopenia sangramento",
        calc: pac => pac && pac.peso
            ? { v: `${Math.round(pac.peso / 10)} U`, r: `${AD_MSC_EV}1) CONCENTRADO DE PLAQUETAS: ${Math.round(pac.peso / 10)} UNIDADES (1 UNIDADE A CADA 10 KG), EV. OU 1 BOLSA DE AFÉRESE.` }
            : { v: "5 a 10 U", r: `${AD_MSC_EV}1) CONCENTRADO DE PLAQUETAS: 5 A 10 UNIDADES (1 UNIDADE A CADA 7 A 10 KG), EV. OU 1 BOLSA DE AFÉRESE.` },
        detalhes: { indicacao: "Profilaxia: < 10.000 (exceto PTI); < 20.000 com risco (sepse); abaixo do mínimo antes de procedimento. Terapêutica: < 20.000 com distúrbio de coagulação; < 100.000 em politrauma, sangramento no SNC, neuro ou oftalmo.", dose: "1 unidade a cada 7 a 10 kg ou 1 aférese, que sobe cerca de 50.000 (manual do PS).", atencao: "Mínimos para procedimento: CVC e punção de medula > 20.000; extração dentária > 30.000; cirurgia menor, endoscopia e punção lombar > 50.000; cirurgia maior > 80.000; neuro/oftalmo > 100.000." },
        ficha: { apresentacoes: "Unidade randômica 50 mL; aférese 200 mL (= 6 unidades, leucodepletada).", dose: "1 unidade a cada 7 a 10 kg.", via: "EV.", fonteRevisao: `${AD_MSC_PS} (hemocomponente: não há bula).` }
    }
});
