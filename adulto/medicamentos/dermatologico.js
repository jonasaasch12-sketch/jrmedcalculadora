// =====================================================
// ADULTO · DERMATOLÓGICAS — cat: "ad-cat-dermatologico" (12/2026, pedido do Dr. Jonas: "pegar todo o material de dose" do manual do PS).
// Doses e durações: Manual de Prescrição Pronto Socorro (Medroute, p. 29 e 32 a 47), enviado pelo Dr. Jonas. Ficha: bula via Consulta Remédios.
// Quando o manual passa do limite da bula, fica a bula e o caso vai para o Dr. Jonas decidir
// (permetrina 1% na sarna, valaciclovir de 8/8 h no herpes simples, cetoconazol creme de 12/12 h, levocetirizina de 12/12 h).
// Ciprofloxacino EV ficou de fora: a bula da apresentação injetável não foi encontrada.
// =====================================================
const AD_DRM_CR = "via Consulta Remédios, consultada em 12/2026";
const AD_DRM_PS = "Manual de Prescrição Pronto Socorro (Medroute, p. 29 e 32 a 47), enviado pelo Dr. Jonas em 12/2026";
const AD_DRM_UO = "USO ORAL\n\n";
const AD_DRM_UT = "USO TÓPICO\n\n";
const AD_DRM_EV = "VIA ENDOVENOSA\n\n";
const AD_DRM_FONTE = (bula) => `Dose e duração: ${AD_DRM_PS}. Ficha: bula ${bula}, ${AD_DRM_CR}.`;

/* Ivermectina 6 mg: tabela por peso da bula (dose única); acima de 80 kg, 200 mcg/kg arredondado para meio comprimido */
function adIvermectinaComprimidos(peso) {
    if (peso < 15) return null;
    if (peso < 25) return 0.5;
    if (peso < 36) return 1;
    if (peso < 51) return 1.5;
    if (peso < 66) return 2;
    if (peso < 80) return 2.5;
    return Math.round(peso * 0.2 / 6 * 2) / 2;
}
const adFracao = n => (n % 1 ? `${Math.floor(n) ? Math.floor(n) + " E " : ""}MEIO` : String(n));
const adCp = n => `${adFracao(n)} ${n > 1 ? "COMPRIMIDOS" : "COMPRIMIDO"}`;

registrarMedicamentosAdulto({
    // ---------- Celulite, erisipela e infecções de pele (via oral) ----------
    "ad_cefalexina_500": {
        cat: "ad-cat-dermatologico", nome: "Cefalexina 500 mg", apres: "Cápsula/comprimido 500 mg (Keflex)",
        kw: "cefalexina keflex cefalosporina antibiotico celulite erisipela furunculo impetigo pele",
        calc: () => ({ v: "1 cp 6/6h", r: `${AD_DRM_UO}1) CEFALEXINA 500 MG ------------------------ 2 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 6/6 HORAS, POR 7 DIAS.` }),
        detalhes: { indicacao: "Celulite e erisipela leves sem risco de MRSA, furúnculo, impetigo.", dose: "500 mg de 6/6 horas por 7 dias (manual do PS; bula: 1 a 4 g por dia, divididos).", atencao: "Alergia a cefalosporinas. Elevar o membro. Retornar se febre persistente, piora da vermelhidão ou abscesso." },
        ficha: {
            apresentacoes: "Cápsula/drágea 500 mg; suspensão 250 e 500 mg/5 mL; gotas 100 mg/mL.",
            indicacoes: "Infecções de pele e partes moles por estafilococo e estreptococo; vias aéreas; urinárias; ossos.",
            dose: "1 a 4 g por dia, divididos (usual 250 a 500 mg de 6/6 horas).",
            doseMaxima: "Acima de 4 g por dia, preferir cefalosporina parenteral.",
            via: "Oral.",
            intervalo: "6/6 horas.",
            contraindicacoes: "Alergia a cefalosporinas.",
            gestacao: "Categoria B; só com orientação. Amamentação: cuidado.",
            idosos: "Cautela pela função renal.",
            ajusteRenal: "Cautela na insuficiência grave (reduzir a dose).",
            efeitosAdversos: "Diarreia, náusea, vômito, dispepsia; urticária, angioedema, anafilaxia; colite pseudomembranosa.",
            interacoes: "Metformina (mais exposição); probenecida. Coombs e glicosúria falso-positivos.",
            fonteRevisao: AD_DRM_FONTE("Cefalexina")
        }
    },
    "ad_smx_tmp_800": {
        cat: "ad-cat-dermatologico", nome: "Sulfametoxazol + Trimetoprima 800/160 mg", apres: "Comprimido 800/160 mg (Bactrim F)",
        kw: "sulfametoxazol trimetoprima bactrim f bacfar sulfa antibiotico celulite mrsa pele diverticulite",
        opcoes: [{ id: "7", rotulo: "7 dias" }, { id: "10", rotulo: "10 dias (diverticulite)" }],
        calc: (pac, opcao) => ({ v: "1 cp 12/12h", r: `${AD_DRM_UO}1) SULFAMETOXAZOL 800 MG + TRIMETOPRIMA 160 MG --- ${opcao === "10" ? 2 : 1} CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, POR ${opcao === "10" ? 10 : 7} DIAS.` }),
        detalhes: { indicacao: "Diverticulite não complicada, com metronidazol (10 dias). Celulite com fator de risco para MRSA (drogas EV, esporte de contato, internação ou antibiótico recentes, infecção de pele de repetição, diabetes, asilo/presídio).", dose: "1 comprimido de 12/12 horas por 7 dias (manual do PS e bula).", atencao: "ClCr 15 a 30: metade da dose; abaixo de 15: não usar. Evitar no 3º trimestre. Hipercalemia com IECA/BRA/espironolactona." },
        ficha: {
            apresentacoes: "Comprimido 400/80 mg e 800/160 mg; suspensão.",
            indicacoes: "Infecções por germes sensíveis: pele, urinárias, respiratórias, gastrointestinais; pneumocistose.",
            dose: "1 comprimido 800/160 mg de 12/12 horas, por pelo menos 5 dias ou até 2 dias sem sintomas.",
            doseMaxima: "Casos graves: 1 e meio comprimido 800/160 mg de 12/12 horas.",
            via: "Oral.",
            intervalo: "12/12 horas.",
            contraindicacoes: "Alergia a sulfa ou trimetoprima; lesão hepática grave; ClCr < 15; uso com dofetilida; recém-nascidos até 6 semanas.",
            gestacao: "Categoria C; evitar no último trimestre (kernicterus). Passa para o leite.",
            idosos: "Mais risco de reações graves: menor duração possível.",
            ajusteRenal: "ClCr > 30: dose usual. 15 a 30: metade da dose. < 15: não usar.",
            ajusteHepatico: "Sem ajuste previsto; mais risco de reação grave.",
            efeitosAdversos: "Rash, náusea, vômito; raros: Stevens-Johnson, discrasias sanguíneas, hepatite, hipercalemia.",
            interacoes: "Dofetilida (contraindicada); varfarina, fenitoína, metotrexato, sulfonilureias, digoxina; IECA, BRA e poupadores de potássio (hipercalemia).",
            fonteRevisao: AD_DRM_FONTE("Sulfametoxazol + trimetoprima")
        }
    },
    "ad_naproxeno_500": {
        cat: "ad-cat-dermatologico", nome: "Naproxeno 500 mg", apres: "Comprimido 500 mg (Naprosyn, Flanax)",
        kw: "naproxeno naprosyn flanax aine anti-inflamatorio dor celulite erisipela herpes unha encravada",
        calc: pac => adultoAvisoIdade(pac, 12, "Naproxeno 500 mg") || { v: "1 cp/dia", r: `${AD_DRM_UO}1) NAPROXENO 500 MG ------------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, COM ALIMENTO, POR 5 DIAS.` },
        detalhes: { indicacao: "Dor e inflamação: celulite, erisipela, herpes, unha encravada.", dose: "500 mg 1 vez ao dia por 5 dias (manual do PS e bula).", atencao: "Não usar com ClCr < 30, úlcera ou sangramento digestivo, insuficiência cardíaca grave. Evitar na gestação." },
        ficha: {
            apresentacoes: "Comprimido revestido 250 mg e 500 mg.",
            indicacoes: "Dor aguda com inflamação; dor musculoesquelética.",
            dose: "500 mg 1 vez ao dia; não usar por mais de 10 dias sem orientação.",
            doseMaxima: "500 mg em 24 horas (bula do comprimido de 500 mg, sem prescrição).",
            via: "Oral, com alimento.",
            contraindicacoes: "Alergia a AINE ou AAS (asma, urticária); sangramento ou úlcera digestiva; insuficiência cardíaca grave; ClCr < 30; menores de 2 anos.",
            gestacao: "Categoria D: evitar. Evitar na amamentação.",
            idosos: "Doses menores.",
            ajusteRenal: "ClCr < 30: contraindicado.",
            ajusteHepatico: "Insuficiência grave: pode ser preciso reduzir.",
            efeitosAdversos: "Dispepsia, azia, dor abdominal; úlcera e sangramento (raros); edema, hipertensão; rash.",
            interacoes: "Varfarina, antiagregantes e ISRS (sangramento); metotrexato; lítio; diuréticos e betabloqueadores (menos efeito).",
            fonteRevisao: AD_DRM_FONTE("Naproxeno")
        }
    },

    // ---------- Celulite e erisipela: antibiótico EV (hospitalar) ----------
    "ad_oxacilina_ev": {
        cat: "ad-cat-dermatologico", nome: "Oxacilina 2 g EV", apres: "Frasco-ampola 500 mg",
        kw: "oxacilina staficilin antibiotico endovenoso celulite erisipela hospitalar",
        calc: () => ({ v: "2 g 4/4h", r: `${AD_DRM_EV}1) OXACILINA 500 MG (FRASCO-AMPOLA): 4 FRASCOS (2 G), RECONSTITUIR CADA UM EM 5 ML DE ÁGUA PARA INJEÇÃO, EV LENTO EM 10 MINUTOS, DE 4/4 HORAS.` }),
        detalhes: { indicacao: "Celulite e erisipela com indicação de antibiótico EV (Eron II a IV).", dose: "2 g EV de 4/4 horas por 7 a 14 dias (manual do PS; bula: 1 g ou mais de 4/6 h nas infecções graves).", atencao: "Alergia a penicilina: não usar. Não misturar com aminoglicosídeo." },
        ficha: {
            apresentacoes: "Frasco-ampola 500 mg.",
            indicacoes: "Infecções por estafilococo produtor de penicilinase.",
            dose: "Leves a moderadas: 250 a 500 mg de 4/6 horas. Graves: 1 g ou mais de 4/6 horas.",
            via: "EV ou IM profunda no glúteo.",
            diluicao: "EV direta: 5 mL de água para injeção ou SF 0,9% por frasco. IM: 2,7 mL de água por frasco.",
            infusao: "EV direta lenta, cerca de 10 minutos.",
            contraindicacoes: "Alergia a qualquer penicilina.",
            gestacao: "Categoria B; só se estritamente necessário. Passa para o leite.",
            ajusteRenal: "Em geral sem ajuste; dose alta EV na insuficiência renal: mais neurotoxicidade.",
            efeitosAdversos: "Urticária, anafilaxia (rara), náusea, diarreia, colite, nefrite intersticial, alteração hepática e hematológica.",
            interacoes: "Probenecida; aminoglicosídeos (incompatíveis: aplicar separado).",
            fonteRevisao: AD_DRM_FONTE("Oxacilina sódica")
        }
    },
    "ad_cefazolina_ev": {
        cat: "ad-cat-dermatologico", nome: "Cefazolina 1 g EV", apres: "Frasco-ampola 1 g (Kefazol)",
        kw: "cefazolina kefazol cefalosporina antibiotico endovenoso celulite erisipela hospitalar",
        calc: () => ({ v: "1 g 8/8h", r: `${AD_DRM_EV}1) CEFAZOLINA 1 G (FRASCO-AMPOLA): RECONSTITUIR EM 10 ML DE ÁGUA PARA INJEÇÃO + 100 ML DE SF 0,9%, EV EM 30 MINUTOS, DE 8/8 HORAS.` }),
        detalhes: { indicacao: "Celulite e erisipela com indicação de antibiótico EV.", dose: "1 a 2 g EV de 8/8 horas por 7 a 14 dias (manual do PS; bula: 0,5 a 1 g de 6/8 h, até 6 g por dia).", atencao: "Ajustar pelo ClCr (ver ficha). Alergia a cefalosporina ou penicilina: cautela." },
        ficha: {
            apresentacoes: "Frasco-ampola 1 g.",
            indicacoes: "Infecções de pele, vias aéreas, urinárias, ossos; profilaxia cirúrgica.",
            dose: "Moderadas a graves: 500 mg a 1 g de 6/8 horas.",
            doseMaxima: "6 g por dia.",
            via: "EV ou IM.",
            diluicao: "Reconstituir em 10 mL de água para injeção; diluir em 50 a 100 mL de SF 0,9% ou SG 5%.",
            infusao: "30 a 60 minutos (EV direta: 3 a 5 minutos).",
            contraindicacoes: "Alergia a cefalosporinas, penicilinas ou penicilamina.",
            gestacao: "Categoria B.",
            idosos: "Acima de 75 anos: 500 mg de 8/8 h mesmo com função renal normal (bula).",
            ajusteRenal: "ClCr 35 a 54: dose usual de 8/12 h. 11 a 34: metade de 12/12 h. ≤ 10: metade de 18/24 h.",
            efeitosAdversos: "Anafilaxia, rash, flebite, diarreia, colite por C. difficile, citopenias, elevação de enzimas hepáticas e creatinina.",
            interacoes: "Aminoglicosídeos (rim; aplicar separado); varfarina; probenecida. Não misturar com outros remédios.",
            fonteRevisao: AD_DRM_FONTE("Kefazol (cefazolina)")
        }
    },
    "ad_ceftriaxona_ev": {
        cat: "ad-cat-dermatologico", nome: "Ceftriaxona 1 g EV", apres: "Frasco-ampola 1 g",
        kw: "ceftriaxona rocefin cefalosporina antibiotico endovenoso celulite erisipela pe diabetico hospitalar",
        calc: () => ({ v: "1 g 12/12h", r: `${AD_DRM_EV}1) CEFTRIAXONA 1 G (FRASCO-AMPOLA): RECONSTITUIR EM 10 ML DE ÁGUA PARA INJEÇÃO + 100 ML DE SF 0,9%, EV EM 30 MINUTOS, DE 12/12 HORAS.` }),
        detalhes: { indicacao: "Celulite e erisipela com indicação de antibiótico EV.", dose: "1 g EV de 12/12 horas por 7 a 14 dias (manual do PS; bula: 1 a 2 g por dia, até 4 g).", atencao: "Não diluir em Ringer nem soluções com cálcio. Com úlcera de pé diabético ou de pressão, o manual associa ciprofloxacino EV (bula EV não encontrada: não entrou)." },
        ficha: {
            apresentacoes: "Frasco-ampola 500 mg e 1 g.",
            indicacoes: "Infecções graves de pele, vias aéreas, urinárias, abdome, meningite, gonorreia.",
            dose: "1 a 2 g por dia, em 1 dose ou dividido de 12/12 horas.",
            doseMaxima: "4 g por dia.",
            via: "EV ou IM (IM só com lidocaína, nunca EV).",
            diluicao: "Reconstituir 1 g em 10 mL de água para injeção; diluir em SF 0,9% ou SG 5% sem cálcio.",
            infusao: "Infusão em pelo menos 30 minutos (EV direta: 2 a 4 minutos).",
            contraindicacoes: "Alergia a cefalosporinas (cautela com alergia a penicilina).",
            gestacao: "Categoria B; evitar no 1º trimestre sem necessidade clara.",
            ajusteRenal: "Só com ClCr < 10: no máximo 2 g por dia.",
            ajusteHepatico: "Sem ajuste se o rim estiver bom.",
            efeitosAdversos: "Diarreia, eosinofilia, rash, flebite, elevação de enzimas hepáticas; graves: colite por C. difficile, anemia hemolítica, precipitado biliar, pancreatite.",
            interacoes: "Soluções com cálcio (Ringer, Hartmann, NPT): não misturar nem na mesma linha. Não misturar com vancomicina, fluconazol ou aminoglicosídeos. Varfarina.",
            fonteRevisao: AD_DRM_FONTE("Ceftriaxona")
        }
    },
    "ad_permanganato_banho": {
        cat: "ad-cat-dermatologico", nome: "Permanganato de Potássio 100 mg (Banho)", apres: "Comprimido 100 mg para solução",
        kw: "permanganato de potassio banho compressa celulite erisipela adstringente",
        calc: () => ({ v: "1 cp em 2 L", r: `${AD_DRM_UT}1) PERMANGANATO DE POTÁSSIO 100 MG ------------ 1 CX\nDISSOLVER 1 COMPRIMIDO EM 2 LITROS DE ÁGUA (1:20.000) NA HORA DO USO E FAZER BANHO OU COMPRESSA NO LOCAL, 2 VEZES AO DIA. NÃO INGERIR.` }),
        detalhes: { indicacao: "Adjuvante na celulite e erisipela exsudativas.", dose: "Solução 1:20.000, 2 vezes ao dia no banho (manual do PS; bula: diluir em 1 a 4 litros de água).", atencao: "Uso externo; solução concentrada é cáustica. Mancha a pele de marrom." },
        ficha: {
            apresentacoes: "Comprimido e pó para solução.",
            indicacoes: "Dermatoses exsudativas (adstringente e bactericida).",
            dose: "Diluir em 1 a 4 litros de água na hora do uso; banho ou compressa.",
            via: "Tópica (externa).",
            contraindicacoes: "Alergia aos componentes.",
            efeitosAdversos: "Irritação e coloração marrom da pele; solução concentrada é cáustica.",
            fonteRevisao: AD_DRM_FONTE("Permanganato de potássio")
        }
    },

    // ---------- Furúnculo, impetigo e unha encravada (tópicos) ----------
    "ad_mupirocina_2": {
        cat: "ad-cat-dermatologico", nome: "Mupirocina 2% Pomada (Bactroban)", apres: "Pomada 20 mg/g, 10 g",
        kw: "mupirocina bactroban pomada antibiotico topico furunculo impetigo foliculite",
        calc: () => ({ v: "3x/dia", r: `${AD_DRM_UT}1) MUPIROCINA 2% POMADA ---------------------- 1 BISNAGA\nAPLICAR NA LESÃO ATÉ 3 VEZES AO DIA, POR 7 DIAS OU ATÉ MELHORAR.` }),
        detalhes: { indicacao: "Furúnculo, impetigo, foliculite.", dose: "Até 3 vezes ao dia por 7 dias (manual do PS; bula: no máximo 10 dias).", atencao: "Compressa morna 20 minutos até 3 vezes ao dia ajuda a drenar. Furúnculo grande ou flutuante: drenar." },
        ficha: {
            apresentacoes: "Pomada 2%, tubo de 10 g.",
            indicacoes: "Impetigo, foliculite, furunculose.",
            dose: "Até 3 vezes ao dia, por no máximo 10 dias.",
            via: "Tópica; não usar nos olhos nem dentro do nariz.",
            contraindicacoes: "Alergia à mupirocina.",
            gestacao: "Não recomendada sem orientação.",
            ajusteRenal: "Cuidado em áreas grandes na insuficiência renal (polietilenoglicol).",
            efeitosAdversos: "Ardência; coceira, vermelhidão, ressecamento; anafilaxia muito rara.",
            fonteRevisao: AD_DRM_FONTE("Bactroban (GSK)")
        }
    },
    "ad_nebacetin": {
        cat: "ad-cat-dermatologico", nome: "Neomicina + Bacitracina Pomada (Nebacetin)", apres: "Pomada 5 mg + 250 UI/g, 15 g",
        kw: "nebacetin neomicina bacitracina pomada antibiotico topico unha encravada onicocriptose ferida",
        calc: () => ({ v: "3x/dia", r: `${AD_DRM_UT}1) NEOMICINA + BACITRACINA POMADA (NEBACETIN) --- 1 BISNAGA\nLAVAR E SECAR O LOCAL E APLICAR UMA CAMADA FINA COM GAZE, 3 VEZES AO DIA, POR 7 DIAS.` }),
        detalhes: { indicacao: "Unha encravada (onicocriptose) com infecção local, feridas infectadas.", dose: "Camada fina 3 vezes ao dia por 7 dias (manual do PS; bula: 2 a 5 vezes ao dia).", atencao: "Pus além da dobra da unha ou celulite: antibiótico oral (cefalexina). Evitar sapato apertado." },
        ficha: {
            apresentacoes: "Pomada neomicina 5 mg/g + bacitracina 250 UI/g, bisnaga de 15 g e 50 g.",
            indicacoes: "Infecções de pele e mucosas; prevenção de infecção em cortes e queimaduras pequenas.",
            dose: "Camada fina 2 a 5 vezes ao dia; manter 2 a 3 dias após melhorar. Áreas grandes: no máximo 8 a 10 dias.",
            via: "Tópica; não usar nos olhos.",
            contraindicacoes: "Alergia a neomicina ou aminoglicosídeos; insuficiência renal grave; problema auditivo ou de equilíbrio; recém-nascidos.",
            gestacao: "A bula é contraditória; usar só com orientação.",
            efeitosAdversos: "Alergia local; com absorção alta: lesão renal, auditiva e de equilíbrio.",
            interacoes: "Outros nefro e ototóxicos; relaxantes musculares (miastenia).",
            fonteRevisao: AD_DRM_FONTE("Nebacetin (Takeda)")
        }
    },

    // ---------- Herpes simples e zóster ----------
    "ad_aciclovir_400": {
        cat: "ad-cat-dermatologico", nome: "Aciclovir 400 mg (Herpes Simples)", apres: "Comprimido 400 mg",
        kw: "aciclovir zovirax antiviral herpes simples labial genital",
        calc: () => ({ v: "1 cp 8/8h", r: `${AD_DRM_UO}1) ACICLOVIR 400 MG ------------------------- 2 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 8/8 HORAS, POR 7 DIAS.` }),
        detalhes: { indicacao: "Herpes simples (labial ou genital).", dose: "400 mg de 8/8 horas por 7 dias (manual do PS, esquema do Ministério da Saúde para IST; bula: 200 mg 5 vezes ao dia por 5 dias).", atencao: "Começar até 72 horas do início das lesões. Não cura: recidivas podem acontecer. Ajustar se ClCr < 10." },
        ficha: {
            apresentacoes: "Comprimido 200 mg e 400 mg.",
            indicacoes: "Herpes simples inicial e recorrente; supressão; herpes-zóster.",
            dose: "Herpes simples: 200 mg 5 vezes ao dia por 5 dias. Supressão: 400 mg 2 vezes ao dia. Zóster: 800 mg 5 vezes ao dia por 7 dias.",
            via: "Oral.",
            contraindicacoes: "Alergia a aciclovir ou valaciclovir.",
            gestacao: "Categoria B; só com orientação.",
            idosos: "Ajustar pela função renal; manter hidratação.",
            ajusteRenal: "ClCr < 10 (herpes simples): 200 mg 2 vezes ao dia.",
            efeitosAdversos: "Cefaleia, tontura, náusea, diarreia, rash; raros: elevação de creatinina, neurotoxicidade, citopenias.",
            interacoes: "Probenecida e cimetidina (mais aciclovir); ciclosporina e tacrolimo (rim).",
            fonteRevisao: AD_DRM_FONTE("Aciclovir comprimido")
        }
    },
    "ad_valaciclovir_simples": {
        cat: "ad-cat-dermatologico", nome: "Valaciclovir 500 mg (Herpes Simples)", apres: "Comprimido 500 mg (Valtrex)",
        kw: "valaciclovir valtrex antiviral herpes simples labial genital",
        calc: pac => adultoAvisoIdade(pac, 12, "Valaciclovir") || { v: "1 cp 12/12h", r: `${AD_DRM_UO}1) VALACICLOVIR 500 MG ---------------------- 2 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, POR 7 DIAS.` },
        detalhes: { indicacao: "Herpes simples (genital: 1º episódio; labial).", dose: "500 mg de 12/12 horas por 7 dias (bula, 1º episódio genital: 5 a 10 dias). O manual do PS usa 500 mg de 8/8 horas: acima da bula, ficou a bula.", atencao: "Herpes labial, pela bula: 2 g de 12/12 h por 1 dia. ClCr < 15: 500 mg 1 vez ao dia." },
        ficha: {
            apresentacoes: "Comprimido 500 mg.",
            indicacoes: "Herpes-zóster; herpes simples genital e labial; supressão; profilaxia de CMV.",
            dose: "Herpes genital: 500 mg 2 vezes ao dia (recorrência 3 a 5 dias; 1º episódio 5 a 10 dias). Labial: 2 g 2 vezes no mesmo dia. Zóster: 1 g 3 vezes ao dia por 7 dias.",
            via: "Oral.",
            contraindicacoes: "Alergia a valaciclovir ou aciclovir.",
            gestacao: "Só se o benefício justificar.",
            idosos: "Ajustar pela função renal; manter hidratação.",
            ajusteRenal: "Herpes simples: ClCr < 15, 500 mg 1 vez ao dia. Zóster: ClCr 15 a 30, 1 g 2 vezes ao dia; < 15, 1 g 1 vez ao dia.",
            efeitosAdversos: "Cefaleia, náusea; tontura, confusão, vômito, diarreia, alteração renal.",
            interacoes: "Cimetidina, probenecida, micofenolato (mais aciclovir); ciclosporina e tacrolimo em dose alta.",
            fonteRevisao: AD_DRM_FONTE("Valtrex (GSK)")
        }
    },
    "ad_valaciclovir_zoster": {
        cat: "ad-cat-dermatologico", nome: "Valaciclovir 1 g (Herpes Zóster)", apres: "Comprimido 500 mg (Valtrex)",
        kw: "valaciclovir valtrex antiviral herpes zoster cobreiro",
        calc: pac => adultoAvisoIdade(pac, 12, "Valaciclovir") || { v: "2 cp 8/8h", r: `${AD_DRM_UO}1) VALACICLOVIR 500 MG ---------------------- 5 CX\nTOMAR 2 COMPRIMIDOS (1 G), VIA ORAL, DE 8/8 HORAS, POR 7 DIAS.` },
        detalhes: { indicacao: "Herpes-zóster.", dose: "1 g de 8/8 horas por 7 dias (manual do PS e bula).", atencao: "Começar até 72 horas. ClCr 15 a 30: 1 g de 12/12 h; < 15: 1 g 1 vez ao dia. Internar se imunodeprimido com doença disseminada, sintoma neurológico ou acometimento ocular." },
        ficha: {
            apresentacoes: "Comprimido 500 mg.",
            indicacoes: "Herpes-zóster; herpes simples; supressão; profilaxia de CMV.",
            dose: "Zóster: 1 g 3 vezes ao dia por 7 dias.",
            via: "Oral.",
            contraindicacoes: "Alergia a valaciclovir ou aciclovir.",
            gestacao: "Só se o benefício justificar.",
            idosos: "Ajustar pela função renal; manter hidratação.",
            ajusteRenal: "ClCr 15 a 30: 1 g 2 vezes ao dia. < 15: 1 g 1 vez ao dia.",
            efeitosAdversos: "Cefaleia, náusea; tontura, confusão, vômito, diarreia, alteração renal.",
            interacoes: "Cimetidina, probenecida, micofenolato; ciclosporina e tacrolimo em dose alta.",
            fonteRevisao: AD_DRM_FONTE("Valtrex (GSK)")
        }
    },

    // ---------- Sarna, piolho, bicho geográfico e bicho de pé ----------
    "ad_ivermectina_6": {
        cat: "ad-cat-dermatologico", nome: "Ivermectina 6 mg (por peso)", apres: "Comprimido 6 mg (Revectina)",
        kw: "ivermectina revectina leverctin escabiose sarna piolho pediculose larva migrans bicho geografico tungiase bicho de pe",
        opcoes: [{ id: "sarna", rotulo: "Sarna" }, { id: "larva", rotulo: "Bicho geográfico" }, { id: "tunga", rotulo: "Bicho de pé" }],
        calc: (pac, opcao) => {
            let peso = pac && pac.peso;
            if (!peso) return { v: "Informe o peso", r: "ATENÇÃO: informe o peso. A dose da ivermectina é pela tabela de peso da bula (200 mcg/kg)." };
            let n = adIvermectinaComprimidos(peso);
            if (n === null) return { v: "Contraind.", r: "ATENÇÃO: ivermectina não é indicada abaixo de 15 kg (bula)." };
            let quando = opcao === "larva" ? "DOSE ÚNICA HOJE. REPETIR A MESMA DOSE EM 7 DIAS SE AS LESÕES CONTINUAREM."
                : opcao === "tunga" ? "DOSE ÚNICA."
                : "DOSE ÚNICA HOJE E REPETIR A MESMA DOSE EM 7 DIAS.";
            return { v: `${String(n).replace(".", ",")} cp`, r: `${AD_DRM_UO}1) IVERMECTINA 6 MG ------------------------- 1 CX\nTOMAR ${adCp(n)}, VIA ORAL, ${quando}` };
        },
        detalhes: { indicacao: "Escabiose (sarna) e pediculose; larva migrans cutânea (bicho geográfico); tungíase disseminada (bicho de pé).", dose: "Tabela de peso da bula (cerca de 200 mcg/kg), dose única. O manual do PS repete em 7 dias na sarna e no bicho geográfico (se persistir) e usa 2 comprimidos fixos; aqui a dose sai pelo peso.", atencao: "Bicho geográfico e bicho de pé não estão na bula (uso do manual). Tratar no mesmo dia quem mora junto e parcerias sexuais. Prurido pode durar 2 a 4 semanas. Evitar com benzodiazepínicos e outros depressores do SNC." },
        ficha: {
            apresentacoes: "Comprimido 6 mg.",
            indicacoes: "Estrongiloidíase, filariose, ascaridíase, escabiose, pediculose.",
            dose: "Dose única por peso: 15 a 24 kg ½ comprimido; 25 a 35 kg 1; 36 a 50 kg 1 e ½; 51 a 65 kg 2; 66 a 79 kg 2 e ½; 80 kg ou mais, 200 mcg/kg. Em geral não precisa repetir; reavaliar em 1 a 2 semanas (repetir na escabiose crostosa).",
            via: "Oral.",
            contraindicacoes: "Alergia à ivermectina; meningite ou doença do SNC; menores de 15 kg ou de 5 anos; uso com depressores do SNC não recomendado.",
            gestacao: "Categoria C; só com orientação.",
            efeitosAdversos: "Diarreia, náusea, dor abdominal, tontura, sonolência, tremor, prurido, urticária, hipotensão postural.",
            interacoes: "Depressores do SNC (barbitúricos, benzodiazepínicos, ácido valproico).",
            fonteRevisao: AD_DRM_FONTE("Revectina (ivermectina 6 mg)")
        }
    },
    "ad_permetrina_5": {
        cat: "ad-cat-dermatologico", nome: "Permetrina 5% Loção (Sarna)", apres: "Loção cremosa 50 mg/g",
        kw: "permetrina 5% locao escabiose sarna",
        calc: () => ({ v: "1 aplicação", r: `${AD_DRM_UT}1) PERMETRINA 5% LOÇÃO ---------------------- 1 FR\nAPLICAR NA PELE LIMPA, SECA E FRIA, DO PESCOÇO AOS PÉS (DEDOS, UNHAS, PUNHOS, AXILAS, NÁDEGAS E GENITAIS), CERCA DE 30 ML. RETIRAR NO BANHO DEPOIS DE 8 A 14 HORAS. REPETIR EM 7 DIAS.` }),
        detalhes: { indicacao: "Escabiose (sarna).", dose: "1 aplicação, retirar após 8 a 14 horas, repetir em 7 dias (manual do PS e bula: 2ª aplicação em 7 a 10 dias se persistir). O manual cita permetrina 1% por 6 horas; a bula da 1% é só para piolho.", atencao: "Lavar roupas de cama e banho, sol e ferro; o que não puder lavar, saco plástico por 4 a 7 dias. Se lavar as mãos antes de 8 horas, reaplicar nelas." },
        ficha: {
            apresentacoes: "Loção cremosa 5% (50 mg/g).",
            indicacoes: "Escabiose.",
            dose: "Adulto: cerca de 30 mL do couro cabeludo (calvos) ou pescoço aos pés; retirar após 8 a 14 horas. Em geral 1 aplicação; 2ª em 7 a 10 dias se continuar.",
            via: "Tópica; evitar olhos, mucosas e feridas.",
            contraindicacoes: "Alergia a permetrina, piretróides ou piretrinas.",
            gestacao: "Só com prescrição.",
            idosos: "Acima de 70 anos, com orientação médica.",
            efeitosAdversos: "Queimação, coceira, dormência, vermelhidão, formigamento.",
            fonteRevisao: AD_DRM_FONTE("Permetrina loção 5%")
        }
    },
    "ad_permetrina_1": {
        cat: "ad-cat-dermatologico", nome: "Permetrina 1% Loção (Piolho)", apres: "Loção 10 mg/g, 60 mL (Kwell, Pioletal)",
        kw: "permetrina 1% kwell pioletal piolho pediculose lendea",
        calc: () => ({ v: "1 aplicação", r: `${AD_DRM_UT}1) PERMETRINA 1% LOÇÃO ---------------------- 1 FR\nLAVAR O CABELO COM XAMPU, ENXAGUAR E SECAR COM TOALHA. APLICAR EM TODO O COURO CABELUDO ÚMIDO, DEIXAR 10 MINUTOS, PASSAR O PENTE FINO E ENXAGUAR. REPETIR EM 7 DIAS SE AINDA HOUVER PIOLHO OU LÊNDEA.` }),
        detalhes: { indicacao: "Pediculose (piolho).", dose: "1 aplicação de 10 minutos no couro cabeludo; repetir em 7 dias se necessário (bula).", atencao: "Não usar secador durante o tratamento. Não aplicar em couro cabeludo ferido." },
        ficha: {
            apresentacoes: "Loção 1%, 60 mL, com pente fino.",
            indicacoes: "Pediculose.",
            dose: "1 aplicação de 10 minutos; repetir após 7 dias se houver piolho ou lêndea.",
            via: "Tópica no couro cabeludo.",
            contraindicacoes: "Alergia a permetrina, piretróides, piretrinas ou crisântemo; menores de 2 anos.",
            gestacao: "Só com orientação.",
            efeitosAdversos: "Formigamento, vermelhidão, coceira, queimação.",
            fonteRevisao: `Bula Kwell / Pioletal 1% (permetrina), ${AD_DRM_CR}. Citada no ${AD_DRM_PS}.`
        }
    },

    // ---------- Dermatite atópica ----------
    "ad_tacrolimo_01": {
        cat: "ad-cat-dermatologico", nome: "Tacrolimo 0,1% Pomada (Protopic)", apres: "Pomada 1 mg/g, 10 ou 30 g",
        kw: "tacrolimo protopic tacroz pomada dermatite atopica eczema",
        calc: pac => adultoAvisoIdade(pac, 16, "Tacrolimo 0,1%") || { v: "2x/dia", r: `${AD_DRM_UT}1) TACROLIMO 0,1% POMADA --------------------- 1 BISNAGA\nAPLICAR UMA CAMADA FINA NAS ÁREAS AFETADAS, ATÉ 2 VEZES AO DIA, ATÉ AS LESÕES SUMIREM.` },
        detalhes: { indicacao: "Dermatite atópica.", dose: "Até 2 vezes ao dia (manual do PS e bula).", atencao: "Só a partir de 16 anos (0,1%). Ardor no início é comum. Não usar em pele infectada; não cobrir; protetor solar. Encaminhar ao dermatologista." },
        ficha: {
            apresentacoes: "Pomada 0,03% e 0,1%, bisnaga de 10 g e 30 g.",
            indicacoes: "Dermatite atópica sem resposta ou intolerância ao tratamento convencional; manutenção.",
            dose: "2 vezes ao dia até sumir o eczema; sem melhora em 2 semanas, reavaliar. Manutenção: 2 vezes por semana.",
            via: "Tópica; evitar olhos, nariz e boca; hidratante só 2 horas depois.",
            contraindicacoes: "Alergia a tacrolimo ou macrolídeos.",
            gestacao: "Só com orientação; passa para o leite.",
            efeitosAdversos: "Ardência e coceira no local; vermelhidão, foliculite, herpes.",
            interacoes: "Vacinas: esperar 14 dias (inativadas) a 28 dias (atenuadas).",
            fonteRevisao: AD_DRM_FONTE("Protopic (tacrolimo)")
        }
    },
    "ad_hidrocortisona_creme": {
        cat: "ad-cat-dermatologico", nome: "Hidrocortisona 1% Creme", apres: "Creme 10 mg/g (Berlison, Cortisonal)",
        kw: "hidrocortisona creme berlison cortisonal corticoide topico dermatite atopica eczema picada",
        calc: () => ({ v: "2x/dia", r: `${AD_DRM_UT}1) HIDROCORTISONA 1% CREME ------------------- 1 BISNAGA\nAPLICAR UMA CAMADA FINA NAS ÁREAS AFETADAS, ATÉ 2 VEZES AO DIA.` }),
        detalhes: { indicacao: "Dermatite atópica e eczemas.", dose: "Até 2 vezes ao dia (manual do PS; bula: 2 a 3 vezes ao dia).", atencao: "Mais de 4 semanas: atrofia, estrias. Não usar em herpes, catapora ou rosácea." },
        ficha: {
            apresentacoes: "Creme/pomada 1%, bisnaga de 15 g e 30 g.",
            indicacoes: "Dermatites e eczemas, queimadura solar e de 1º grau, picada de inseto.",
            dose: "Camada fina 2 a 3 vezes ao dia; depois 1 vez ao dia.",
            via: "Tópica; evitar os olhos.",
            contraindicacoes: "Tuberculose ou sífilis no local; viroses de pele (catapora, zóster); rosácea; dermatite perioral; alergia.",
            gestacao: "Evitar no 1º trimestre e em áreas grandes; não aplicar nas mamas.",
            efeitosAdversos: "Ardor, coceira; uso longo ou extenso: atrofia, estrias, telangiectasia, acne.",
            fonteRevisao: AD_DRM_FONTE("Berlison (hidrocortisona)")
        }
    },
    "ad_levocetirizina_5": {
        cat: "ad-cat-dermatologico", nome: "Levocetirizina 5 mg (Zina)", apres: "Comprimido 5 mg",
        kw: "levocetirizina zina antialergico anti-histaminico prurido dermatite atopica urticaria rinite",
        calc: pac => adultoAvisoIdade(pac, 6, "Levocetirizina") || { v: "1 cp/dia", r: `${AD_DRM_UO}1) LEVOCETIRIZINA 5 MG --------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, POR 5 DIAS.` },
        detalhes: { indicacao: "Prurido da dermatite atópica; urticária; rinite.", dose: "5 mg 1 vez ao dia (bula). O manual do PS usa de 12/12 horas: acima da bula, ficou a bula.", atencao: "ClCr 30 a 49: a cada 2 dias; < 30: a cada 3 dias; < 10: contraindicada. Sonolência." },
        ficha: {
            apresentacoes: "Comprimido revestido 5 mg.",
            indicacoes: "Rinite alérgica e urticária.",
            dose: "5 mg 1 vez ao dia.",
            doseMaxima: "5 mg por dia.",
            via: "Oral.",
            contraindicacoes: "Alergia a levocetirizina, cetirizina, hidroxizina ou piperazinas; ClCr < 10 ou diálise.",
            gestacao: "Só com orientação; contraindicada na amamentação.",
            ajusteRenal: "ClCr 30 a 49: 5 mg a cada 2 dias. < 30: a cada 3 dias.",
            efeitosAdversos: "Boca seca, cefaleia, fadiga, sonolência.",
            interacoes: "Álcool e depressores do SNC; ritonavir.",
            fonteRevisao: AD_DRM_FONTE("Zina (levocetirizina)")
        }
    },

    // ---------- Outras lesões ----------
    "ad_triancinolona_orabase": {
        cat: "ad-cat-dermatologico", nome: "Triancinolona Orabase (Afta)", apres: "Pasta oral 1 mg/g, 10 g (Omcilon-A Orabase)",
        kw: "triancinolona omcilon a orabase afta estomatite aftosa lesao boca",
        calc: () => ({ v: "até 8/8h", r: `USO BUCAL\n\n1) TRIANCINOLONA ACETONIDA 1 MG/G (OMCILON-A ORABASE) --- 1 BISNAGA\nAPLICAR UMA CAMADA FINA SOBRE A AFTA, SEM ESFREGAR, DE PREFERÊNCIA À NOITE, AO DEITAR. PODE USAR ATÉ DE 8/8 HORAS, APÓS AS REFEIÇÕES, POR 7 DIAS.` }),
        detalhes: { indicacao: "Afta (estomatite aftosa).", dose: "Até 3 vezes ao dia, após as refeições, por 7 dias (manual do PS e bula).", atencao: "Não usar em herpes ou candidíase oral. Várias lesões: prednisolona 20 mg por 5 dias. Sem melhora em 7 dias, investigar." },
        ficha: {
            apresentacoes: "Pasta oral 1 mg/g, bisnaga de 10 g.",
            indicacoes: "Lesões inflamatórias e ulcerativas da boca.",
            dose: "Cerca de 6 mm sobre a lesão, sem esfregar; à noite e 2 a 3 vezes ao dia após as refeições.",
            via: "Bucal.",
            contraindicacoes: "Alergia; infecção fúngica, viral ou bacteriana na boca ou garganta (herpes, tuberculose).",
            gestacao: "Categoria C; evitar no início da gravidez.",
            efeitosAdversos: "Uso prolongado: efeitos de corticoide sistêmico (glicemia, supressão adrenal).",
            fonteRevisao: AD_DRM_FONTE("Omcilon-A Orabase")
        }
    },
    "ad_calamina_locao": {
        cat: "ad-cat-dermatologico", nome: "Calamina Loção (Calamyn)", apres: "Loção 120 mL",
        kw: "calamina calamyn locao queimadura solar insolacao brotoeja picada",
        calc: pac => adultoAvisoIdade(pac, 2, "Calamina") || { v: "3x/dia", r: `${AD_DRM_UT}1) LOÇÃO DE CALAMINA (CALAMYN) ---------------- 1 FR\nLAVAR E SECAR O LOCAL E APLICAR 3 VEZES AO DIA, POR ATÉ 5 DIAS.` },
        detalhes: { indicacao: "Queimadura solar (insolação), brotoeja, picada de inseto.", dose: "3 vezes ao dia por até 5 dias (manual do PS; bula: 3 a 4 vezes ao dia, no máximo 7 dias).", atencao: "Não usar em bolhas abertas, feridas ou catapora. Compressa de água fria; não romper as bolhas. Tem difenidramina." },
        ficha: {
            apresentacoes: "Loção 120 mL (calamina, cânfora e difenidramina).",
            indicacoes: "Ardor após sol, queimaduras leves, brotoejas, picadas.",
            dose: "3 a 4 vezes ao dia, no máximo 7 dias.",
            via: "Tópica; evitar olhos, boca e nariz.",
            contraindicacoes: "Alergia; lesões com bolha, ferida ou secreção; catapora ou sarampo; menores de 2 anos.",
            gestacao: "Só com orientação.",
            efeitosAdversos: "Queimação, rash, dermatite de contato, fotoalergia; anticolinérgicos se área extensa.",
            interacoes: "Outros produtos com difenidramina.",
            fonteRevisao: AD_DRM_FONTE("Calamyn")
        }
    },
    "ad_cetoconazol_creme": {
        cat: "ad-cat-dermatologico", nome: "Cetoconazol 2% Creme", apres: "Creme 20 mg/g, 30 g",
        kw: "cetoconazol creme antifungico micose tinea pedis pe de atleta frieira",
        calc: () => ({ v: "1x/dia", r: `${AD_DRM_UT}1) CETOCONAZOL 2% CREME ---------------------- 1 BISNAGA\nLAVAR E SECAR BEM AS LESÕES E APLICAR 1 VEZ AO DIA, NA LESÃO E AO REDOR, POR 4 SEMANAS E ALGUNS DIAS APÓS SUMIREM.` }),
        detalhes: { indicacao: "Tinea pedis (pé de atleta, frieira) e outras micoses de pele.", dose: "1 vez ao dia por cerca de 4 semanas (bula). O manual do PS usa de 12/12 horas por 30 dias: acima da bula, ficou a bula.", atencao: "Secar bem entre os dedos, meia de algodão, não andar descalço em vestiário." },
        ficha: {
            apresentacoes: "Creme 2%, bisnaga de 30 g.",
            indicacoes: "Micoses de pele, frieira, pano branco.",
            dose: "1 vez ao dia; manter alguns dias após melhorar (resultado em cerca de 4 semanas).",
            via: "Tópica; não aplicar nos olhos.",
            contraindicacoes: "Alergia ao cetoconazol.",
            gestacao: "Só com orientação.",
            efeitosAdversos: "Coceira, ardência, vermelhidão.",
            fonteRevisao: AD_DRM_FONTE("Cetonax (cetoconazol creme)")
        }
    },

    "ad_clindamicina_300": {
        cat: "ad-cat-dermatologico", nome: "Clindamicina 300 mg (Dalacin C)", apres: "Cápsula 300 mg",
        kw: "clindamicina dalacin antibiotico celulite erisipela alergia penicilina",
        calc: pac => adultoAvisoIdade(pac, 18, "Clindamicina cápsula") || { v: "2 cáps 8/8h", r: `${AD_DRM_UO}1) CLINDAMICINA 300 MG ----------------------- 42 CÁPS\nTOMAR 2 CÁPSULAS, VIA ORAL, DE 8/8 HORAS, POR 7 DIAS, COM UM COPO CHEIO DE ÁGUA (NÃO DEITAR LOGO DEPOIS).` },
        detalhes: { indicacao: "Celulite e erisipela em alérgico a betalactâmico.", dose: "600 mg de 8/8 horas por 7 dias (Guia da UPA; bula: 600 a 1.800 mg por dia em 2 a 4 tomadas).", atencao: "Dose do guia = teto da bula (1.800 mg por dia). Diarreia: pensar em colite por C. difficile e suspender. Tomar com um copo cheio de água, 30 minutos antes de deitar." },
        ficha: {
            apresentacoes: "Cápsula 150 mg e 300 mg; solução injetável.",
            indicacoes: "Infecções por germes sensíveis (anaeróbios, estreptococos, estafilococos): pele e partes moles, vias aéreas, ossos, ginecológicas.",
            dose: "Adulto: 600 a 1.800 mg por dia, em 2, 3 ou 4 tomadas iguais. Faringite estreptocócica: 300 mg 2 vezes ao dia por 10 dias.",
            doseMaxima: "1.800 mg por dia (oral).",
            via: "Oral, com um copo cheio de água, pelo menos 30 minutos antes de deitar (irritação do esôfago).",
            contraindicacoes: "Alergia à clindamicina ou à lincomicina.",
            idosos: "Sem ajuste com rim e fígado normais.",
            ajusteRenal: "Sem ajuste.",
            ajusteHepatico: "Sem ajuste.",
            efeitosAdversos: "Diarreia, colite pseudomembranosa (C. difficile), dor abdominal, náusea, exantema.",
            interacoes: "Bloqueadores neuromusculares (potencializa); eritromicina (antagonismo).",
            fonteRevisao: AD_UPA_FONTE("Dalacin C (clindamicina)", "78")
        }
    },

    // ---------- Guia da UPA 2026: pele ----------
    "ad_colagenase_pomada": {
        cat: "ad-cat-dermatologico", nome: "Colagenase Pomada (Iruxol Mono)", apres: "Pomada 1,2 U/g",
        kw: "colagenase iruxol pomada desbridamento ulcera ferida necrose curativo",
        calc: () => ({ v: "2x/dia", r: `${AD_DRM_UT}1) COLAGENASE 1,2 U/G POMADA (IRUXOL MONO) ---- 1 BISNAGA\nLAVAR A FERIDA COM SORO FISIOLÓGICO, SECAR AS BORDAS, APLICAR UMA CAMADA DE CERCA DE 2 MM SOBRE A ÁREA AFETADA E COBRIR COM GAZE, 2 VEZES AO DIA, ATÉ A FERIDA FICAR LIMPA.` }),
        detalhes: { indicacao: "Úlcera de perna e feridas com tecido morto (limpeza enzimática).", dose: "2 vezes ao dia até a ferida limpar (Guia da UPA; bula: 1 vez ao dia, 2 vezes quando precisa de mais ação).", atencao: "Não lavar com sabão ou detergente (inativam a enzima). Ferida infectada: associar antibiótico. Contraindicada em queimaduras extensas." },
        ficha: {
            apresentacoes: "Pomada 1,2 U/g, bisnagas de 15 e 30 g.",
            indicacoes: "Limpeza enzimática de úlceras e feridas com necrose ou fibrina.",
            dose: "Camada de cerca de 2 mm sobre a ferida úmida, 1 vez ao dia (2 vezes, se preciso); trocar o curativo todo dia. Parar quando a ferida estiver limpa e com granulação.",
            via: "Tópica.",
            contraindicacoes: "Alergia à colagenase; queimaduras extensas.",
            efeitosAdversos: "Ardor e vermelhidão na borda da ferida.",
            interacoes: "Sabões, detergentes, metais pesados (prata, mercúrio) e antissépticos inativam a enzima. Compatível com cloranfenicol, neomicina, gentamicina e bacitracina.",
            fonteRevisao: AD_UPA_FONTE("Iruxol Mono (colagenase)", "81")
        }
    },
    "ad_daflon_500": {
        cat: "ad-cat-dermatologico", nome: "Diosmina 450 mg + Hesperidina 50 mg (Daflon 500)", apres: "Comprimido 500 mg",
        kw: "daflon diosmina hesperidina varizes insuficiencia venosa ulcera venosa hemorroida",
        calc: () => ({ v: "1 cp 12/12h", r: `${AD_DRM_UO}1) DIOSMINA 450 MG + HESPERIDINA 50 MG (DAFLON 500) --- 14 CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, NAS REFEIÇÕES, POR 7 DIAS.` }),
        detalhes: { indicacao: "Doença venosa da perna (úlcera venosa, edema, dor).", dose: "1 comprimido de 12/12 horas por 7 dias (Guia da UPA; bula: 2 comprimidos ao dia, por pelo menos 6 meses na doença venosa crônica).", atencao: "Na crise de hemorroida a bula usa outro esquema (6 por dia nos primeiros 4 dias)." },
        ficha: {
            apresentacoes: "Comprimido 500 mg (diosmina 450 mg + hesperidina 50 mg) e 1.000 mg.",
            indicacoes: "Doença venosa crônica, crise hemorroidária, antes e depois de safenectomia e hemorroidectomia, dor pélvica crônica.",
            dose: "Doença venosa crônica: 2 comprimidos ao dia (manhã e noite). Crise hemorroidária: 6 por dia por 4 dias, 4 por dia por 3 dias e depois 2 por dia.",
            via: "Oral, de preferência nas refeições.",
            efeitosAdversos: "Náusea, dispepsia, diarreia, cefaleia, tontura.",
            fonteRevisao: AD_UPA_FONTE("Daflon (diosmina + hesperidina)", "81")
        }
    },
    "ad_betametasona_creme": {
        cat: "ad-cat-dermatologico", nome: "Betametasona 0,1% Creme (Betnovate)", apres: "Creme 1 mg/g",
        kw: "betametasona betnovate creme corticoide topico eczema dermatite contato",
        calc: () => ({ v: "2x/dia", r: `${AD_DRM_UT}1) VALERATO DE BETAMETASONA 0,1% CREME ------ 1 BISNAGA\nAPLICAR UMA CAMADA FINA NA ÁREA AFETADA 2 VEZES AO DIA, ATÉ MELHORAR (NO MÁXIMO 4 SEMANAS). NÃO USAR NO ROSTO.` }),
        detalhes: { indicacao: "Eczema (dermatite) de contato leve e outras dermatoses que respondem a corticoide.", dose: "Camada fina 2 vezes ao dia (Guia da UPA e bula: 1 a 2 vezes ao dia por até 4 semanas).", atencao: "Corticoide potente: não usar em infecção de pele, acne, rosácea, região genital ou perianal. Reduzir aos poucos." },
        ficha: {
            apresentacoes: "Creme e pomada 1 mg/g (0,1%), 30 g; loção capilar.",
            indicacoes: "Dermatoses que respondem a corticoide: eczemas, dermatite de contato, psoríase (exceto em placas disseminadas), líquen, picada de inseto.",
            dose: "1 a 2 vezes ao dia por até 4 semanas, reduzindo a frequência com a melhora.",
            via: "Tópica.",
            contraindicacoes: "Alergia; infecções de pele (bactéria, fungo, vírus); acne; rosácea; dermatite perioral; prurido sem inflamação; prurido anal ou genital; menores de 1 ano.",
            efeitosAdversos: "Atrofia e afinamento da pele, estrias, telangiectasias, hipopigmentação; uso extenso: efeitos sistêmicos.",
            fonteRevisao: AD_UPA_FONTE("Betnovate (valerato de betametasona)", "83")
        }
    },
    "ad_terbinafina_250": {
        cat: "ad-cat-dermatologico", nome: "Terbinafina 250 mg (Lamisil)", apres: "Comprimido 250 mg",
        kw: "terbinafina lamisil antifungico micose tinha corporis tinea onicomicose",
        calc: pac => adultoAvisoIdade(pac, 18, "Terbinafina comprimido") || { v: "1 cp/dia", r: `${AD_DRM_UO}1) TERBINAFINA 250 MG ----------------------- 28 CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, NO MESMO HORÁRIO, POR 28 DIAS.` },
        detalhes: { indicacao: "Tinha do corpo extensa (tinea corporis).", dose: "250 mg 1 vez ao dia por 28 dias (Guia da UPA; bula: tinha do corpo 2 a 4 semanas; unhas 6 a 12 semanas).", atencao: "Contraindicada em doença do fígado ou dos rins. Parar e procurar o médico se icterícia, urina escura ou cansaço intenso." },
        ficha: {
            apresentacoes: "Comprimido 250 mg (14 ou 28).",
            indicacoes: "Micoses de pele e unhas por dermatófitos; candidíase cutânea.",
            dose: "250 mg 1 vez ao dia. Duração: pé 2 a 6 semanas; corpo e virilha 2 a 4 semanas; candidíase de pele 2 a 4 semanas; unhas das mãos 6 semanas, dos pés 12 semanas.",
            via: "Oral, com água, com ou sem alimento.",
            contraindicacoes: "Alergia; doença do fígado atual ou passada; doença renal.",
            efeitosAdversos: "Cefaleia, náusea, diarreia, perda do paladar, exantema; lesão hepática (rara).",
            interacoes: "Antidepressivos tricíclicos, betabloqueadores, ISRS e outros metabolizados pelo CYP2D6 (aumentam o nível); rifampicina (diminui); cimetidina (aumenta).",
            fonteRevisao: AD_UPA_FONTE("Lamisil (terbinafina)", "85")
        }
    },
    "ad_terbinafina_creme": {
        cat: "ad-cat-dermatologico", nome: "Terbinafina 1% Creme (Lamisilate)", apres: "Creme 10 mg/g",
        kw: "terbinafina lamisilate creme antifungico micose tinha corporis cruris pe de atleta",
        calc: pac => adultoAvisoIdade(pac, 12, "Terbinafina creme") || { v: "1x/dia", r: `${AD_DRM_UT}1) TERBINAFINA 1% CREME ---------------------- 1 BISNAGA\nAPLICAR UMA CAMADA FINA NA LESÃO E AO REDOR, 1 VEZ AO DIA, POR 1 SEMANA, MESMO QUE MELHORE ANTES.` },
        detalhes: { indicacao: "Tinha do corpo, da virilha e do pé.", dose: "1 vez ao dia por 1 semana (bula). O Guia da UPA usa de 12/12 horas por cerca de 28 dias: acima da bula, ficou a bula.", atencao: "Micose de praia e candidíase de pele: 1 a 2 vezes ao dia por 1 a 2 semanas (bula). Não usar nos olhos." },
        ficha: {
            apresentacoes: "Creme 10 mg/g; spray.",
            indicacoes: "Micoses de pele (dermatófitos), pitiríase versicolor e candidíase cutânea.",
            dose: "Pé, virilha e corpo: 1 vez ao dia por 1 semana. Pitiríase versicolor: 1 a 2 vezes ao dia por 2 semanas. Candidíase de pele: 1 a 2 vezes ao dia por 1 a 2 semanas.",
            via: "Tópica.",
            contraindicacoes: "Alergia à terbinafina; gestação só com orientação médica; menores de 12 anos.",
            efeitosAdversos: "Ardor, vermelhidão e coceira no local.",
            fonteRevisao: AD_UPA_FONTE("Lamisilate (terbinafina creme)", "85")
        }
    },
    "ad_griseofulvina_500": {
        cat: "ad-cat-dermatologico", nome: "Griseofulvina 500 mg (Fulcin)", apres: "Comprimido 500 mg",
        kw: "griseofulvina fulcin antifungico tinha capitis couro cabeludo micose",
        calc: pac => pac && pac.gestante ? { v: "—", r: "ATENÇÃO: Griseofulvina é contraindicada na gestação e na amamentação." } : { v: "1 cp/dia", r: `${AD_DRM_UO}1) GRISEOFULVINA 500 MG --------------------- 56 CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, APÓS UMA REFEIÇÃO, POR 8 SEMANAS.` },
        detalhes: { indicacao: "Tinha do couro cabeludo (tinea capitis).", dose: "500 mg 1 vez ao dia por 8 semanas (Guia da UPA e bula: 500 mg por dia, até 1 g nos casos graves).", atencao: "Contraindicada na gestação, amamentação, lúpus, porfiria e insuficiência hepática. Evitar gravidez durante o uso. Fotossensibilidade." },
        ficha: {
            apresentacoes: "Comprimido 500 mg.",
            indicacoes: "Micoses por dermatófitos de pele, couro cabeludo e unhas.",
            dose: "Adulto: 500 mg por dia em 1 ou mais tomadas, após as refeições; casos graves: até 1.000 mg por dia.",
            doseMaxima: "1.000 mg por dia.",
            via: "Oral, após as refeições.",
            contraindicacoes: "Alergia; porfiria; insuficiência hepatocelular; lúpus eritematoso; gestação e amamentação.",
            gestacao: "Contraindicada; evitar engravidar durante o uso.",
            efeitosAdversos: "Cefaleia, náusea, diarreia, fotossensibilidade, exantema.",
            interacoes: "Anticoncepcional oral (menos eficaz); varfarina (menos efeito); álcool (efeito antabuse); fenobarbital (diminui o nível).",
            fonteRevisao: AD_UPA_FONTE("Fulcin (griseofulvina)", "84")
        }
    },
    "ad_sulfadiazina_prata": {
        cat: "ad-cat-dermatologico", nome: "Sulfadiazina de Prata 1% (Dermazine)", apres: "Creme 10 mg/g",
        kw: "sulfadiazina de prata dermazine queimadura curativo creme",
        calc: pac => pac && pac.gestante ? { v: "—", r: "ATENÇÃO: Sulfadiazina de prata é contraindicada no final da gestação; avaliar outra opção." } : { v: "2x/dia", r: `${AD_DRM_UT}1) SULFADIAZINA DE PRATA 1% CREME ----------- 1 BISNAGA\nLIMPAR A LESÃO, APLICAR UMA CAMADA DO CREME E COBRIR COM GAZE, 2 VEZES AO DIA, ATÉ MELHORAR.` },
        detalhes: { indicacao: "Queimadura (curativo).", dose: "2 vezes ao dia (Guia da UPA; bula: 1 vez ao dia, 2 vezes nas lesões muito úmidas).", atencao: "Contraindicada na alergia a sulfa, no final da gestação e na amamentação. Não aplicar nos olhos." },
        ficha: {
            apresentacoes: "Creme 10 mg/g, bisnagas de 15 a 100 g.",
            indicacoes: "Prevenção e tratamento de infecção em queimaduras e feridas.",
            dose: "1 vez ao dia, coberto com gaze; 2 vezes ao dia se a lesão for muito exsudativa.",
            via: "Tópica.",
            contraindicacoes: "Alergia a sulfas; final da gestação; prematuros e menores de 2 meses; amamentação (não recomendado).",
            efeitosAdversos: "Ardor e coceira no local; leucopenia transitória em queimaduras extensas.",
            fonteRevisao: AD_UPA_FONTE("Dermazine (sulfadiazina de prata)", "85")
        }
    },
    "ad_contractubex": {
        cat: "ad-cat-dermatologico", nome: "Contractubex Gel", apres: "Gel (extrato de cebola + heparina + alantoína)",
        kw: "contractubex gel cicatriz queloide hipertrofica estetica",
        calc: () => ({ v: "2x/dia", r: `${AD_DRM_UT}1) CONTRACTUBEX GEL ------------------------- 1 BISNAGA\nAPLICAR UMA CAMADA FINA NA CICATRIZ 2 VEZES AO DIA, MASSAGEANDO ATÉ ABSORVER, POR PELO MENOS 1 MÊS (IDEAL 3 MESES). SÓ DEPOIS QUE A FERIDA FECHAR OU OS PONTOS FOREM RETIRADOS.` }),
        detalhes: { indicacao: "Melhora estética da cicatriz depois de ferimento, cirurgia ou queimadura.", dose: "2 vezes ao dia (Guia da UPA e bula), por pelo menos 1 mês.", atencao: "Não usar em ferida aberta ou úlcera." },
        ficha: {
            apresentacoes: "Gel, bisnagas de 20 e 50 g.",
            indicacoes: "Cicatrizes hipertróficas e queloides; prevenção de cicatriz após pequenos traumas, cirurgias e queimaduras.",
            dose: "2 vezes ao dia com massagem, só com a ferida fechada; mínimo 1 mês, melhor 3 meses.",
            via: "Tópica.",
            contraindicacoes: "Alergia aos componentes; cicatriz aberta ou úlcera.",
            fonteRevisao: AD_UPA_FONTE("Contractubex Gel", "86")
        }
    },

    "ad_trok_n": {
        cat: "ad-cat-dermatologico", nome: "Cetoconazol + Betametasona + Neomicina Creme (Trok-N)", apres: "Creme",
        kw: "trok-n trok n cetoconazol betametasona neomicina creme intertrigo micose candidiase",
        calc: () => ({ v: "2x/dia", r: `${AD_DRM_UT}1) CETOCONAZOL + BETAMETASONA + NEOMICINA CREME (TROK-N) --- 1 BISNAGA\nLAVAR E SECAR BEM A REGIÃO. APLICAR UMA CAMADA FINA NAS LESÕES 2 VEZES AO DIA, POR NO MÁXIMO 2 SEMANAS.` }),
        detalhes: { indicacao: "Intertrigo e candidíase de pele com inflamação.", dose: "2 vezes ao dia até melhorar (Guia da UPA; bula: 1 vez ao dia, 2 vezes nos casos mais graves, no máximo 2 semanas).", atencao: "Tem corticoide potente: não passar de 2 semanas nem de 45 g por semana; não usar nos olhos nem no rosto por muito tempo." },
        ficha: {
            apresentacoes: "Creme cetoconazol 20 mg/g + dipropionato de betametasona 0,64 mg/g + sulfato de neomicina 2,5 mg/g; pomada.",
            indicacoes: "Dermatoses inflamatórias com infecção por fungo e bactéria.",
            dose: "Camada fina 1 vez ao dia; casos graves 2 vezes ao dia. Máximo 2 semanas e 45 g por semana.",
            via: "Tópica, só na pele.",
            contraindicacoes: "Alergia aos componentes; uso nos olhos e ao redor.",
            efeitosAdversos: "Ardor, atrofia da pele, estrias, telangiectasia, acne; absorção do corticoide em áreas grandes.",
            fonteRevisao: AD_UPA_FONTE("Trok-N (cetoconazol + betametasona + neomicina)", "69")
        }
    },
    "ad_itraconazol_100": {
        cat: "ad-cat-dermatologico", nome: "Itraconazol 100 mg (Sporanox)", apres: "Cápsula 100 mg",
        kw: "itraconazol sporanox antifungico candidiase intertrigo micose",
        calc: pac => adultoAvisoIdade(pac, 18, "Itraconazol") || (pac && pac.gestante ? { v: "—", r: "ATENÇÃO: Itraconazol não deve ser usado na gestação." } : { v: "1 cáps 12/12h", r: `${AD_DRM_UO}1) ITRACONAZOL 100 MG ----------------------- 10 CÁPS\nTOMAR 1 CÁPSULA, VIA ORAL, DE 12/12 HORAS, LOGO APÓS UMA REFEIÇÃO COMPLETA, POR 5 DIAS.` }),
        detalhes: { indicacao: "Intertrigo e candidíase de pele extensa.", dose: "100 mg de 12/12 horas por 5 dias (Guia da UPA e bula: infecção de pele 100 a 200 mg 1 a 2 vezes ao dia por 5 a 15 dias).", atencao: "Contraindicado na insuficiência cardíaca e com sinvastatina, midazolam oral e vários outros (interações graves). Tomar logo após comer." },
        ficha: {
            apresentacoes: "Cápsula 100 mg.",
            indicacoes: "Candidíase vaginal, oral e de pele; dermatofitoses; pitiríase versicolor; onicomicose; micoses sistêmicas.",
            dose: "Pele: 1 a 2 cápsulas 1 a 2 vezes ao dia por 5 a 15 dias (palmas e plantas, até 30 dias). Vaginal: 2 cápsulas 2 vezes ao dia por 1 dia, ou 2 por dia por 3 dias. Oral: 1 cápsula por dia por 15 dias.",
            via: "Oral, logo após uma refeição completa, inteira.",
            contraindicacoes: "Alergia; insuficiência cardíaca (exceto infecção grave); gestação (exceto risco de vida); uso de sinvastatina, lovastatina, midazolam oral, triazolam, ergotamínicos, cisaprida, pimozida e outros listados na bula.",
            efeitosAdversos: "Náusea, dor abdominal, cefaleia, aumento de transaminases; insuficiência cardíaca; lesão hepática (rara).",
            interacoes: "Inibidor forte do CYP3A4: estatinas, benzodiazepínicos, ergotamínicos, anticoagulantes, bloqueadores de cálcio; antiácidos reduzem a absorção.",
            fonteRevisao: AD_UPA_FONTE("Sporanox (itraconazol)", "69")
        }
    }
});
