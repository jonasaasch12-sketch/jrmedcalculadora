// =====================================================
// ADULTO · OLHOS, OUVIDO E BOCA — cat: "ad-cat-oftalmo-orl" (12/2026, pedido do Dr. Jonas: "pegar todo o material de dose" do manual do PS).
// Doses e durações: Manual de Prescrição Pronto Socorro (Medroute, p. 92 a 99), enviado pelo Dr. Jonas. Ficha: bula via Consulta Remédios.
// =====================================================
const AD_ORL_CR = "via Consulta Remédios, consultada em 12/2026";
const AD_ORL_PS = "Manual de Prescrição Pronto Socorro (Medroute, p. 92 a 99), enviado pelo Dr. Jonas em 12/2026";
const AD_ORL_OFT = "USO OFTÁLMICO\n\n";
const AD_ORL_OTO = "USO OTOLÓGICO\n\n";
const AD_ORL_FONTE = (bula) => `Dose e duração: ${AD_ORL_PS}. Ficha: bula ${bula}, ${AD_ORL_CR}.`;

registrarMedicamentosAdulto({
    // ---------- Olhos ----------
    "ad_moxifloxacino_colirio": {
        cat: "ad-cat-oftalmo-orl", nome: "Moxifloxacino 0,5% Colírio (Vigamox)", apres: "Colírio 5 mL",
        kw: "moxifloxacino vigamox oftalmox colirio antibiotico conjuntivite bacteriana",
        calc: () => ({ v: "1 gt 3x/dia", r: `${AD_ORL_OFT}1) MOXIFLOXACINO 0,5% COLÍRIO ---------------- 1 FR\nPINGAR 1 GOTA NO OLHO AFETADO, 3 VEZES AO DIA, POR 7 DIAS.` }),
        detalhes: { indicacao: "Conjuntivite bacteriana.", dose: "1 gota 3 vezes ao dia por 7 dias (bula). O manual do PS usa de 6/6 horas: acima da bula, ficou a bula.", atencao: "Lavar com soro, compressa fria, colírio lubrificante. Atestado de 5 a 7 dias. Celulite orbitária ou dano de córnea: oftalmologista." },
        ficha: {
            apresentacoes: "Colírio 5,45 mg/mL (0,5%), 5 mL.",
            indicacoes: "Conjuntivite bacteriana.",
            dose: "1 gota 3 vezes ao dia por 7 dias.",
            via: "Oftálmica.",
            contraindicacoes: "Alergia a quinolonas.",
            gestacao: "Só com orientação.",
            efeitosAdversos: "Dor e irritação ocular; cefaleia, olho seco, alteração do paladar.",
            fonteRevisao: AD_ORL_FONTE("Vigamox (moxifloxacino)")
        }
    },
    "ad_carmelose_colirio": {
        cat: "ad-cat-oftalmo-orl", nome: "Carmelose 0,5% Colírio Lubrificante (Lacrifilm)", apres: "Colírio 5 a 15 mL",
        kw: "carmelose lacrifilm fresh tears ecofilm colirio lubrificante conjuntivite olho seco",
        calc: () => ({ v: "1-2 gts 4x/dia", r: `${AD_ORL_OFT}1) CARMELOSE SÓDICA 0,5% COLÍRIO ------------- 1 FR\nPINGAR 1 A 2 GOTAS NO OLHO AFETADO, ATÉ 4 VEZES AO DIA.` }),
        detalhes: { indicacao: "Conjuntivite viral e bacteriana (alívio), olho seco.", dose: "1 a 2 gotas até 4 vezes ao dia (manual do PS; bula: quantas vezes precisar).", atencao: "Esperar 5 minutos entre colírios diferentes. Lavar os olhos com SF 0,9% até 3 vezes ao dia se secreção; compressa fria 10 minutos 3 vezes ao dia." },
        ficha: {
            apresentacoes: "Colírio 5 mg/mL.",
            indicacoes: "Lubrificação ocular.",
            dose: "1 a 2 gotas quantas vezes necessário.",
            via: "Oftálmica.",
            contraindicacoes: "Alergia.",
            efeitosAdversos: "Ardor, irritação, visão turva passageira.",
            fonteRevisao: AD_ORL_FONTE("Lacrifilm (carmelose)")
        }
    },
    "ad_maxiflox_d_pomada": {
        cat: "ad-cat-oftalmo-orl", nome: "Ciprofloxacino + Dexametasona Pomada (Maxiflox-D)", apres: "Pomada oftálmica 3,5 g",
        kw: "maxiflox d pomada oftalmica ciprofloxacino dexametasona hordeolo terçol calazio blefarite",
        calc: () => ({ v: "3x/dia", r: `${AD_ORL_OFT}1) CIPROFLOXACINO + DEXAMETASONA POMADA OFTÁLMICA (MAXIFLOX-D) --- 1 BISNAGA\nAPLICAR UMA CAMADA FINA DENTRO DA PÁLPEBRA AFETADA, 3 VEZES AO DIA. COMPRESSA MORNA COM MASSAGEM 10 MINUTOS, 4 VEZES AO DIA.` }),
        detalhes: { indicacao: "Hordéolo (terçol) e calázio.", dose: "3 vezes ao dia (manual do PS; bula: 3 a 4 vezes ao dia).", atencao: "Não usar em herpes ocular, micose ou glaucoma. Ensinar a aplicar. Sem melhora em 3 a 4 semanas: reavaliar." },
        ficha: {
            apresentacoes: "Pomada oftálmica ciprofloxacino 3,5 mg/g + dexametasona 1 mg/g, 3,5 g.",
            indicacoes: "Infecções e inflamações oculares; blefarite.",
            dose: "Pequena quantidade (1 cm) 3 a 4 vezes ao dia.",
            via: "Oftálmica.",
            contraindicacoes: "Alergia a quinolonas; herpes, varicela e outras viroses da córnea; micose; tuberculose ocular; glaucoma; córnea fina.",
            gestacao: "Só se o benefício justificar.",
            efeitosAdversos: "Ardor, crostas na pálpebra, coceira, vermelhidão; uso longo: aumento da pressão do olho, catarata.",
            fonteRevisao: AD_ORL_FONTE("Maxiflox-D pomada oftálmica")
        }
    },

    // ---------- Ouvido ----------
    "ad_cerumin": {
        cat: "ad-cat-oftalmo-orl", nome: "Hidroxiquinolina + Trolamina (Cerumin)", apres: "Solução otológica 8 mL",
        kw: "cerumin ceruminolitico cerume rolha de cera ouvido",
        calc: () => ({ v: "5 gts 8/8h", r: `${AD_ORL_OTO}1) HIDROXIQUINOLINA + TROLAMINA (CERUMIN) ------ 1 FR\nPINGAR 5 GOTAS NO OUVIDO AFETADO DE 8/8 HORAS, POR 5 A 7 DIAS. FICAR DEITADO COM O OUVIDO PARA CIMA POR 5 MINUTOS.` }),
        detalhes: { indicacao: "Cerume impactado.", dose: "5 gotas de 8/8 horas por 5 a 7 dias (bula: 5 gotas 3 vezes ao dia; duração do manual do PS, que usa 3 gotas).", atencao: "Lavagem com água morna se cerume solto. Não lavar com perfuração da membrana ou tubo de ventilação. Contém sulfito (asmáticos)." },
        ficha: {
            apresentacoes: "Solução otológica 0,4 + 140 mg/mL, 8 mL.",
            indicacoes: "Remoção de cerume.",
            dose: "5 gotas 3 vezes ao dia.",
            via: "Otológica.",
            contraindicacoes: "Alergia.",
            gestacao: "Só com orientação.",
            efeitosAdversos: "Dermatite (incomum).",
            fonteRevisao: AD_ORL_FONTE("Cerumin")
        }
    },
    "ad_otociriax": {
        cat: "ad-cat-oftalmo-orl", nome: "Ciprofloxacino + Hidrocortisona Otológico (Otociriax)", apres: "Suspensão otológica 5 mL",
        kw: "otociriax ciprofloxacino hidrocortisona gotas ouvido otite externa",
        calc: () => ({ v: "3 gts 12/12h", r: `${AD_ORL_OTO}1) CIPROFLOXACINO + HIDROCORTISONA OTOLÓGICO (OTOCIRIAX) --- 1 FR\nPINGAR 3 GOTAS NA ORELHA AFETADA DE 12/12 HORAS, POR 7 DIAS.` }),
        detalhes: { indicacao: "Otite externa aguda bacteriana.", dose: "3 gotas de 12/12 horas por 7 dias (manual do PS e bula).", atencao: "Contraindicado com perfuração timpânica, otite média, micose e herpes local. Analgesia (cetoprofeno). Imunodeprimido: pensar em otite externa necrosante." },
        ficha: {
            apresentacoes: "Suspensão otológica ciprofloxacino 2 mg/mL + hidrocortisona 10 mg/mL, 5 mL.",
            indicacoes: "Otite externa bacteriana.",
            dose: "3 gotas 2 vezes ao dia por 7 dias.",
            via: "Otológica.",
            contraindicacoes: "Perfuração timpânica; otite média; micose, herpes ou tuberculose do ouvido; alergia a quinolonas.",
            gestacao: "Só se o benefício superar o risco.",
            efeitosAdversos: "Prurido, parestesia, rash.",
            fonteRevisao: AD_ORL_FONTE("Otociriax")
        }
    },
    "ad_cetoprofeno_150_lp": {
        cat: "ad-cat-oftalmo-orl", nome: "Cetoprofeno 150 mg LP (Bi-Profenid)", apres: "Comprimido de liberação prolongada 150 mg",
        kw: "cetoprofeno bi profenid aine anti-inflamatorio otite dor de ouvido",
        calc: pac => adultoAvisoIdade(pac, 18, "Cetoprofeno 150 mg") || { v: "1 cp/dia", r: `USO ORAL\n\n1) CETOPROFENO 150 MG (LIBERAÇÃO PROLONGADA) ----- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, PELA MANHÃ, COM ALIMENTO, 1 VEZ AO DIA, POR 5 DIAS. NÃO MASTIGAR.` },
        detalhes: { indicacao: "Dor da otite externa e da otite média.", dose: "150 mg 1 vez ao dia por 5 dias (manual do PS e bula: manutenção 150 mg por dia; máximo 300 mg).", atencao: "Não usar com úlcera, sangramento, insuficiência renal, hepática ou cardíaca grave, suspeita de dengue, 3º trimestre." },
        ficha: {
            apresentacoes: "Comprimido de liberação prolongada 150 mg.",
            indicacoes: "Dor e inflamação.",
            dose: "Ataque: 300 mg por dia em 2 tomadas. Manutenção: 150 mg 1 vez ao dia.",
            doseMaxima: "300 mg por dia.",
            via: "Oral, com alimento; não mastigar.",
            contraindicacoes: "Alergia a AINE ou AAS; úlcera ou sangramento; insuficiência cardíaca, hepática ou renal grave; suspeita de dengue; 3º trimestre; amamentação.",
            idosos: "Dose menor.",
            efeitosAdversos: "Dispepsia, náusea, dor abdominal; sangramento digestivo, lesão renal (raros).",
            interacoes: "Anticoagulantes, antiagregantes, corticoides, outros AINEs; lítio; metotrexato.",
            fonteRevisao: AD_ORL_FONTE("Bi-Profenid (cetoprofeno)")
        }
    },

    // ---------- Guia da UPA 2026: olhos e ouvido ----------
    "ad_tobramicina_colirio": {
        cat: "ad-cat-oftalmo-orl", nome: "Tobramicina 0,3% Colírio (Tobrex)", apres: "Solução oftálmica 3 mg/mL",
        kw: "tobramicina tobrex colirio antibiotico conjuntivite bacteriana",
        calc: () => ({ v: "1 gota 6/6h", r: `${AD_ORL_OFT}1) TOBRAMICINA 3 MG/ML COLÍRIO ---------------- 1 FR\nPINGAR 1 GOTA EM CADA OLHO AFETADO, DE 6/6 HORAS, POR 7 DIAS.` }),
        detalhes: { indicacao: "Conjuntivite bacteriana.", dose: "1 gota de 6/6 horas por 7 dias (Guia da UPA; bula: 1 a 2 gotas a cada 4 horas nos casos leves a moderados; nos graves, 2 gotas de hora em hora).", atencao: "Não encostar o bico no olho. Lente de contato: tirar durante o tratamento." },
        ficha: {
            apresentacoes: "Solução oftálmica 3 mg/mL (frasco 5 mL); pomada oftálmica 3 mg/g.",
            indicacoes: "Infecções externas do olho por bactérias sensíveis (conjuntivite, blefarite).",
            dose: "Colírio: casos leves a moderados 1 a 2 gotas a cada 4 horas; graves 2 gotas de hora em hora até melhorar, depois reduzir. Pomada: 1 cm 2 a 3 vezes ao dia.",
            via: "Oftálmica.",
            contraindicacoes: "Alergia à tobramicina ou aos componentes.",
            efeitosAdversos: "Ardor, coceira e vermelhidão no olho; alergia a aminoglicosídeo.",
            fonteRevisao: AD_UPA_FONTE("Tobrex (tobramicina)", "25")
        }
    },
    "ad_tobradex_colirio": {
        cat: "ad-cat-oftalmo-orl", nome: "Tobramicina + Dexametasona Colírio (Tobradex)", apres: "Suspensão oftálmica 3 + 1 mg/mL",
        kw: "tobradex tobramicina dexametasona colirio corticoide conjuntivite",
        calc: () => ({ v: "1 gota 6/6h", r: `${AD_ORL_OFT}1) TOBRAMICINA 3 MG/ML + DEXAMETASONA 1 MG/ML COLÍRIO --- 1 FR\nAGITAR. PINGAR 1 GOTA EM CADA OLHO AFETADO, DE 6/6 HORAS, POR 7 DIAS.` }),
        detalhes: { indicacao: "Conjuntivite bacteriana com muita inflamação (após afastar herpes e glaucoma).", dose: "1 gota de 6/6 horas por 7 dias (Guia da UPA; bula: 1 a 2 gotas a cada 4 a 6 horas).", atencao: "Tem corticoide: contraindicado na ceratite por herpes, varicela, fungo e micobactéria; uso longo sobe a pressão do olho (glaucoma) e causa catarata. Reavaliar antes de repetir a receita." },
        ficha: {
            apresentacoes: "Suspensão oftálmica tobramicina 3 mg/mL + dexametasona 1 mg/mL (5 mL); pomada oftálmica.",
            indicacoes: "Inflamação ocular que responde a corticoide, com infecção bacteriana ou risco dela.",
            dose: "Suspensão: 1 a 2 gotas a cada 4 a 6 horas (nas primeiras 24 a 48 horas pode ser a cada 2 horas). Pomada: 1,5 cm até 3 a 4 vezes ao dia.",
            via: "Oftálmica; agitar antes de usar.",
            contraindicacoes: "Alergia; ceratite por herpes simples, varíola, varicela/zóster e outras viroses da córnea e conjuntiva; micobactérias; fungos; parasitas oculares não tratados.",
            efeitosAdversos: "Aumento da pressão intraocular, catarata com uso longo, ardor, infecção secundária por fungo.",
            fonteRevisao: AD_UPA_FONTE("Tobradex (tobramicina + dexametasona)", "26")
        }
    },
    "ad_otosporin": {
        cat: "ad-cat-oftalmo-orl", nome: "Neomicina + Polimixina B + Hidrocortisona (Otosporin)", apres: "Suspensão otológica",
        kw: "otosporin neomicina polimixina hidrocortisona gotas ouvido otite externa",
        calc: () => ({ v: "3 gotas 6/6h", r: `${AD_ORL_OTO}1) NEOMICINA + POLIMIXINA B + HIDROCORTISONA (OTOSPORIN) --- 1 FR\nAGITAR. DEITADO DE LADO, PINGAR 3 GOTAS NO OUVIDO AFETADO, DE 6/6 HORAS, POR 10 DIAS. FICAR DEITADO 30 SEGUNDOS.` }),
        detalhes: { indicacao: "Otite externa.", dose: "3 gotas de 6/6 horas por 10 dias (bula: 3 gotas 3 a 4 vezes ao dia por 7 a 10 dias). O Guia da UPA usa 4 gotas: acima da bula, ficou a bula.", atencao: "Contraindicado com perfuração do tímpano (suspeita ou certeza), otite média, fungo ou herpes no ouvido e alergia a aminoglicosídeo." },
        ficha: {
            apresentacoes: "Suspensão otológica neomicina 5 mg/mL + polimixina B 10.000 UI/mL + hidrocortisona 10 mg/mL, frasco 10 mL.",
            indicacoes: "Otite externa bacteriana com inflamação.",
            dose: "Adulto e maior de 12 anos: 3 gotas 3 a 4 vezes ao dia por 7 a 10 dias.",
            via: "Otológica; limpar e secar o canal antes; deitar com o ouvido para cima por 30 segundos.",
            contraindicacoes: "Otite externa por fungo; herpes simples ou zóster no ouvido; perfuração da membrana timpânica; otite média; alergia a canamicina, gentamicina ou outro aminoglicosídeo; alergia aos componentes.",
            efeitosAdversos: "Ardor, coceira, dermatite de contato; ototoxicidade se houver perfuração.",
            fonteRevisao: AD_UPA_FONTE("Otosporin (neomicina + polimixina B + hidrocortisona)", "67")
        }
    }
});
