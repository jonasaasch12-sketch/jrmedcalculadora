// =====================================================
// ADULTO · SINTOMÁTICOS (dor, febre, cólica e gases) — cat: "ad-cat-sintomaticos" (12/2026, pedido do Dr. Jonas).
// Fonte de cada card: bula do fabricante lida no Consulta Remédios (consultaremedios.com.br), consultada em 12/2026.
// Texto com palavras nossas; a dose e os limites são os da bula. calc(paciente) → { v, r } (formato em adulto/medicamentos/registro.js).
// Doses de casa padronizadas pelo Dr. Jonas (12/2026): 1 comprimido/drágea/cápsula, gotas = 40 gotas; a ficha mantém a faixa da bula.
// Só a idade mínima da bula trava o card (adultoAvisoIdade); gestação, rim e fígado ficam como alerta na ficha.
// =====================================================
const AD_USO_ORAL = "USO ORAL\n\n";
const AD_FONTE_CR = "via Consulta Remédios, consultada em 12/2026";

registrarMedicamentosAdulto({
    // ---------- Febre e dor (via oral) ----------
    "ad_dipirona_500_cp": {
        cat: "ad-cat-sintomaticos", nome: "Dipirona 500 mg Comprimido", apres: "Comprimido 500 mg",
        kw: "dipirona metamizol novalgina comprimido 500 mg dor febre analgesico antitermico",
        calc: pac => adultoAvisoIdade(pac, 15, "Dipirona") || { v: "1 cp", r: `${AD_USO_ORAL}1) DIPIRONA 500 MG ------------------------ 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 6/6 HORAS, SE DOR OU FEBRE.` },
        detalhes: { indicacao: "Dor e febre.", dose: "1 comprimido de 6/6 horas (padrão JR MED; bula: 1 a 2 comprimidos até 4 vezes ao dia).", atencao: "Máximo 8 comprimidos (4 g) por dia. Acima de 15 anos." },
        ficha: {
            apresentacoes: "Comprimido 500 mg.",
            indicacoes: "Analgésico e antitérmico.",
            dose: "Adultos e adolescentes acima de 15 anos: 1 a 2 comprimidos (500 mg a 1 g) por vez, até 4 vezes ao dia. Se o efeito de uma dose não bastar, pode repetir respeitando o máximo diário.",
            doseMaxima: "4 g por dia (8 comprimidos).",
            via: "Oral, sem mastigar.",
            intervalo: "Até 4 vezes ao dia (6/6 horas).",
            contraindicacoes: "Alergia a dipirona ou a outras pirazolonas/pirazolidinas (inclusive agranulocitose prévia com elas); medula óssea comprometida ou doença hematológica; broncoespasmo, urticária ou angioedema com analgésicos (AAS, paracetamol, AINEs); porfiria hepática aguda intermitente; deficiência de G6PD; gravidez e lactação.",
            gestacao: "Contraindicada na gravidez e na lactação (bula). Categoria D.",
            ajusteRenal: "Insuficiência renal: evitar doses altas; em uso curto não precisa reduzir. Sem experiência em uso prolongado.",
            ajusteHepatico: "Insuficiência hepática: evitar doses altas; em uso curto não precisa reduzir.",
            idosos: "Considerar que a função renal e hepática pode estar diminuída.",
            efeitosAdversos: "Agranulocitose (rara, potencialmente fatal), reações anafiláticas/anafilactoides, hipotensão isolada.",
            interacoes: "Ciclosporina (reduz o nível: monitorar); metotrexato (mais toxicidade hematológica, sobretudo em idosos: evitar); AAS (pode reduzir o efeito antiplaquetário).",
            fonteRevisao: `Bula Dipirona Monoidratada (comprimido 500 mg e 1 g), ${AD_FONTE_CR}.`
        }
    },
    "ad_dipirona_1g_cp": {
        cat: "ad-cat-sintomaticos", nome: "Dipirona 1 g Comprimido", apres: "Comprimido 1 g",
        kw: "dipirona metamizol novalgina comprimido 1 g 1000 mg dor febre analgesico antitermico",
        calc: pac => adultoAvisoIdade(pac, 15, "Dipirona") || { v: "1 cp", r: `${AD_USO_ORAL}1) DIPIRONA 1 G -------------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 6/6 HORAS, SE DOR OU FEBRE.` },
        detalhes: { indicacao: "Dor e febre.", dose: "1 comprimido de 6/6 horas (padrão JR MED; bula: ½ a 1 comprimido até 4 vezes ao dia).", atencao: "Máximo 4 comprimidos (4 g) por dia. Acima de 15 anos." },
        ficha: {
            apresentacoes: "Comprimido 1 g.",
            indicacoes: "Analgésico e antitérmico.",
            dose: "Adultos e adolescentes acima de 15 anos: ½ a 1 comprimido por vez, até 4 vezes ao dia.",
            doseMaxima: "4 g por dia (4 comprimidos).",
            via: "Oral, sem mastigar.",
            intervalo: "Até 4 vezes ao dia (6/6 horas).",
            contraindicacoes: "As mesmas da dipirona: alergia a pirazolonas, doença hematológica, broncoespasmo com analgésicos, porfiria, deficiência de G6PD, gravidez e lactação.",
            gestacao: "Contraindicada na gravidez e na lactação (bula). Categoria D.",
            ajusteRenal: "Evitar doses altas; uso curto sem redução.",
            ajusteHepatico: "Evitar doses altas; uso curto sem redução.",
            idosos: "Considerar função renal e hepática diminuídas.",
            efeitosAdversos: "Agranulocitose (rara), anafilaxia, hipotensão isolada.",
            interacoes: "Ciclosporina, metotrexato (evitar), AAS.",
            fonteRevisao: `Bula Dipirona Monoidratada (comprimido 1 g), ${AD_FONTE_CR}.`
        }
    },
    "ad_dipirona_gts": {
        cat: "ad-cat-sintomaticos", nome: "Dipirona Gotas", apres: "500 mg/mL (20 gotas = 1 mL)",
        kw: "dipirona metamizol novalgina gotas 500 mg/ml dor febre",
        calc: pac => adultoAvisoIdade(pac, 15, "Dipirona gotas na dose de adulto") || { v: "40 gts", r: `${AD_USO_ORAL}1) DIPIRONA 500 MG/ML GOTAS --------------- 1 FR\nTOMAR 40 GOTAS, VIA ORAL, DE 6/6 HORAS, SE DOR OU FEBRE.` },
        /* padrão do Dr. Jonas (12/2026): 40 gotas (1 g) para todo adulto; a bula permite 20 a 40 gotas */
        detalhes: { indicacao: "Dor e febre.", dose: "40 gotas de 6/6 horas (padrão JR MED; bula: 20 a 40 gotas até 4 vezes ao dia).", atencao: "Máximo 40 gotas por dose e 160 gotas por dia. 1 gota = 25 mg." },
        ficha: {
            apresentacoes: "Solução oral (gotas) 500 mg/mL; 1 mL = 20 gotas; 1 gota = 25 mg.",
            indicacoes: "Analgésico e antitérmico.",
            dose: "Adultos e adolescentes acima de 15 anos: 20 a 40 gotas por vez, até 4 vezes ao dia.",
            doseMaxima: "40 gotas por dose, 4 vezes ao dia (160 gotas = 4 g).",
            via: "Oral.",
            intervalo: "Até 4 vezes ao dia (6/6 horas).",
            contraindicacoes: "As mesmas da dipirona (ver comprimido).",
            gestacao: "Contraindicada na gravidez e na lactação (bula).",
            ajusteRenal: "Evitar doses altas; uso curto sem redução.",
            ajusteHepatico: "Evitar doses altas; uso curto sem redução.",
            efeitosAdversos: "Agranulocitose (rara), anafilaxia, hipotensão isolada.",
            interacoes: "Ciclosporina, metotrexato (evitar), AAS.",
            fonteRevisao: `Bula Dipirona Monoidratada (solução oral 500 mg/mL), ${AD_FONTE_CR}.`
        }
    },
    "ad_paracetamol_500_cp": {
        cat: "ad-cat-sintomaticos", nome: "Paracetamol 500 mg Comprimido", apres: "Comprimido 500 mg",
        kw: "paracetamol acetaminofeno tylenol comprimido 500 mg dor febre",
        calc: pac => adultoAvisoIdade(pac, 12, "Paracetamol comprimido") || { v: "1 cp", r: `${AD_USO_ORAL}1) PARACETAMOL 500 MG --------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 6/6 HORAS, SE DOR OU FEBRE. NÃO PASSAR DE 8 COMPRIMIDOS (4 G) POR DIA.` },
        detalhes: { indicacao: "Dor e febre.", dose: "1 comprimido de 6/6 horas (padrão JR MED; bula: 1 a 2 comprimidos, 3 a 4 vezes ao dia).", atencao: "Máximo 4 g por dia (8 comprimidos) e 1 g por dose. Cuidado com hepatopatia e álcool." },
        ficha: {
            apresentacoes: "Comprimido 500 mg.",
            indicacoes: "Analgésico e antitérmico.",
            dose: "Adultos e acima de 12 anos: 1 a 2 comprimidos, 3 a 4 vezes ao dia.",
            doseMaxima: "4 g por dia (8 comprimidos), no máximo 1 g por dose, com intervalo mínimo de 4 horas.",
            via: "Oral, sem partir ou mastigar.",
            intervalo: "4 a 6 horas.",
            contraindicacoes: "Alergia ao paracetamol. Não usar junto com outros remédios que contenham paracetamol.",
            gestacao: "Categoria B: usar pelo menor tempo e na menor dose necessários.",
            ajusteHepatico: "Doença hepática, uso crônico de álcool, baixo peso ou desnutrição: maior risco de toxicidade; avaliar antes de usar e não passar da dose.",
            ajusteRenal: "Doença renal: avaliar antes de usar (bula).",
            efeitosAdversos: "Raros: reações alérgicas e cutâneas graves, alterações hematológicas; acidose metabólica em pacientes graves, desnutridos ou alcoolistas.",
            interacoes: "Varfarina e outras cumarinas: o uso diário prolongado pode aumentar o efeito anticoagulante (o uso ocasional, pouco efeito).",
            fonteRevisao: `Bula Paracetamol (comprimido revestido 500 mg e 750 mg), ${AD_FONTE_CR}.`
        }
    },
    "ad_paracetamol_750_cp": {
        cat: "ad-cat-sintomaticos", nome: "Paracetamol 750 mg Comprimido", apres: "Comprimido 750 mg",
        kw: "paracetamol acetaminofeno tylenol comprimido 750 mg dor febre",
        calc: pac => adultoAvisoIdade(pac, 12, "Paracetamol comprimido") || { v: "1 cp", r: `${AD_USO_ORAL}1) PARACETAMOL 750 MG --------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 6/6 HORAS, SE DOR OU FEBRE. NÃO PASSAR DE 5 COMPRIMIDOS POR DIA.` },
        detalhes: { indicacao: "Dor e febre.", dose: "1 comprimido, 3 a 5 vezes ao dia (intervalo de 4 a 6 horas).", atencao: "Máximo 5 comprimidos (3,75 g) por dia. Cuidado com hepatopatia e álcool." },
        ficha: {
            apresentacoes: "Comprimido 750 mg.",
            indicacoes: "Analgésico e antitérmico.",
            dose: "Adultos e acima de 12 anos: 1 comprimido, 3 a 5 vezes ao dia.",
            doseMaxima: "5 comprimidos por dia (dose diária total de paracetamol até 4 g).",
            via: "Oral, sem partir ou mastigar.",
            intervalo: "4 a 6 horas.",
            contraindicacoes: "Alergia ao paracetamol. Não usar junto com outros remédios que contenham paracetamol.",
            gestacao: "Categoria B: menor tempo e menor dose necessários.",
            ajusteHepatico: "Doença hepática, álcool, baixo peso ou desnutrição: maior risco; avaliar antes de usar.",
            ajusteRenal: "Doença renal: avaliar antes de usar (bula).",
            efeitosAdversos: "Raros: alergia, reações cutâneas graves, alterações hematológicas.",
            interacoes: "Varfarina e cumarinas (uso diário prolongado).",
            fonteRevisao: `Bula Paracetamol (comprimido revestido 750 mg), ${AD_FONTE_CR}.`
        }
    },
    "ad_paracetamol_gts": {
        cat: "ad-cat-sintomaticos", nome: "Paracetamol Gotas", apres: "200 mg/mL",
        kw: "paracetamol acetaminofeno tylenol gotas 200 mg/ml dor febre",
        calc: pac => adultoAvisoIdade(pac, 12, "Paracetamol gotas na dose de adulto") || { v: "40 gts", r: `${AD_USO_ORAL}1) PARACETAMOL 200 MG/ML GOTAS ------------- 1 FR\nTOMAR 40 GOTAS, VIA ORAL, DE 6/6 HORAS, SE DOR OU FEBRE.` },
        detalhes: { indicacao: "Dor e febre.", dose: "40 gotas de 6/6 horas (padrão JR MED; bula: 35 a 55 gotas, 3 a 5 vezes ao dia).", atencao: "Máximo 55 gotas por dose e 275 gotas por dia." },
        ficha: {
            apresentacoes: "Solução oral (gotas) 200 mg/mL.",
            indicacoes: "Analgésico e antitérmico.",
            dose: "Adultos e acima de 12 anos: 35 a 55 gotas, 3 a 5 vezes ao dia.",
            doseMaxima: "55 gotas por dose; 275 gotas por dia.",
            via: "Oral.",
            intervalo: "4 a 6 horas.",
            contraindicacoes: "Alergia ao paracetamol. Não usar junto com outros remédios com paracetamol.",
            gestacao: "Categoria B: menor tempo e menor dose necessários.",
            ajusteHepatico: "Doença hepática ou álcool: maior risco; avaliar antes de usar.",
            efeitosAdversos: "Raros: alergia, reações cutâneas graves.",
            interacoes: "Varfarina e cumarinas (uso diário prolongado).",
            fonteRevisao: `Bula Paracetamol (gotas 200 mg/mL), ${AD_FONTE_CR}.`
        }
    },
    "ad_ibuprofeno_600_cp": {
        cat: "ad-cat-sintomaticos", nome: "Ibuprofeno 600 mg Comprimido", apres: "Comprimido revestido 600 mg",
        kw: "ibuprofeno advil alivium comprimido 600 mg dor febre inflamacao aine antiinflamatorio",
        calc: pac => adultoAvisoIdade(pac, 18, "Ibuprofeno 600 mg") || { v: "1 cp", r: `${AD_USO_ORAL}1) IBUPROFENO 600 MG ---------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 8/8 HORAS, APÓS AS REFEIÇÕES, SE DOR OU FEBRE.` },
        detalhes: { indicacao: "Dor, febre e inflamação.", dose: "600 mg, 3 a 4 vezes ao dia.", atencao: "Máximo 3.200 mg por dia. Menor dose pelo menor tempo. Evitar na gravidez." },
        ficha: {
            apresentacoes: "Comprimido revestido 600 mg.",
            indicacoes: "Anti-inflamatório não esteroidal: dor, febre e inflamação.",
            dose: "600 mg, 3 ou 4 vezes ao dia, ajustando à resposta. Com refeições ou leite se houver desconforto gástrico.",
            doseMaxima: "3.200 mg por dia.",
            via: "Oral, sem partir ou mastigar.",
            intervalo: "6/6 a 8/8 horas.",
            contraindicacoes: "Alergia ao ibuprofeno; asma, rinite ou urticária com AAS/AINEs (tríade do AAS); dor perioperatória de revascularização miocárdica; insuficiência renal, hepática ou cardíaca grave; úlcera ou sangramento gastrintestinal ativo.",
            gestacao: "Não recomendado na gravidez e na lactação; no 3º trimestre, risco de fechamento precoce do ducto arterioso (categoria D).",
            ajusteRenal: "Contraindicado na insuficiência renal grave.",
            ajusteHepatico: "Contraindicado na insuficiência hepática grave.",
            idosos: "Maior risco de efeitos gastrintestinais: menor dose e acompanhamento.",
            efeitosAdversos: "Dor e sangramento gastrintestinal, piora da função renal, eventos cardiovasculares.",
            interacoes: "Corticoides (mais úlcera); diuréticos (furosemida e tiazídicos, menos efeito); probenecida; anticoagulantes; outros AINEs.",
            fonteRevisao: `Bula Ibuprofeno (comprimido revestido 600 mg), ${AD_FONTE_CR}.`
        }
    },
    "ad_cetoprofeno_100_cp": {
        cat: "ad-cat-sintomaticos", nome: "Cetoprofeno 100 mg Comprimido", apres: "Comprimido de liberação retardada 100 mg (Profenid Entérico)",
        kw: "cetoprofeno profenid enterico comprimido 100 mg dor inflamacao aine antiinflamatorio",
        calc: pac => adultoAvisoIdade(pac, 18, "Cetoprofeno comprimido") || { v: "1 cp", r: `${AD_USO_ORAL}1) CETOPROFENO 100 MG (LIBERAÇÃO RETARDADA) -- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, DURANTE 5 DIAS. TOMAR COM AS REFEIÇÕES OU LOGO APÓS.` },
        detalhes: { indicacao: "Dor e inflamação.", dose: "200 mg por dia, em 2 tomadas.", atencao: "Máximo 300 mg por dia. Contraindicado no 3º trimestre da gravidez." },
        ficha: {
            apresentacoes: "Comprimido revestido de liberação retardada 100 mg.",
            indicacoes: "Anti-inflamatório não esteroidal: dor e inflamação.",
            dose: "200 mg por dia, divididos em 2 doses; manter a menor dose eficaz.",
            doseMaxima: "300 mg por dia.",
            via: "Oral, sem mastigar, com ½ a 1 copo de líquido, durante ou logo após as refeições.",
            intervalo: "12/12 horas.",
            contraindicacoes: "Alergia ao cetoprofeno, AAS ou outros AINEs (inclusive asma); úlcera péptica ou sangramento/perfuração por AINE, atual ou prévio; insuficiência grave cardíaca, hepática ou renal; 3º trimestre da gravidez.",
            gestacao: "Contraindicado no 3º trimestre.",
            ajusteRenal: "Insuficiência renal e idosos: reduzir a dose inicial e manter a menor dose eficaz.",
            ajusteHepatico: "Monitorar e manter a menor dose eficaz.",
            efeitosAdversos: "Gastrintestinais (úlcera, sangramento), cardiovasculares e cutâneos.",
            interacoes: "Outros AINEs e salicilatos em dose alta (mais úlcera e sangramento); álcool; anticoagulantes e heparina (mais sangramento).",
            fonteRevisao: `Bula Profenid (cetoprofeno), ${AD_FONTE_CR}.`
        }
    },
    "ad_nimesulida_100_cp": {
        cat: "ad-cat-sintomaticos", nome: "Nimesulida 100 mg Comprimido", apres: "Comprimido 100 mg",
        kw: "nimesulida nisulid comprimido 100 mg dor inflamacao febre aine antiinflamatorio",
        calc: pac => adultoAvisoIdade(pac, 12, "Nimesulida") || { v: "1 cp", r: `${AD_USO_ORAL}1) NIMESULIDA 100 MG ---------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, APÓS AS REFEIÇÕES, SE DOR.` },
        detalhes: { indicacao: "Dor, inflamação e febre.", dose: "50 a 100 mg de 12/12 horas.", atencao: "Menor dose pelo menor tempo. Contraindicada na insuficiência renal ou hepática." },
        ficha: {
            apresentacoes: "Comprimido 100 mg.",
            indicacoes: "Anti-inflamatório não esteroidal: dor, inflamação e febre.",
            dose: "Adultos e acima de 12 anos: 50 a 100 mg (½ a 1 comprimido) 2 vezes ao dia; em casos excepcionais até 200 mg 2 vezes ao dia, pelo menor tempo possível.",
            doseMaxima: "200 mg por dose, 2 vezes ao dia (casos excepcionais).",
            via: "Oral, com meio copo de água, após as refeições.",
            intervalo: "12/12 horas.",
            contraindicacoes: "Alergia à nimesulida; broncoespasmo, rinite, urticária ou angioedema com AAS/AINEs; reação hepática prévia ao produto; úlcera ativa ou sangramento gastrintestinal; distúrbio grave da coagulação; insuficiência cardíaca grave; insuficiência renal e/ou hepática; menores de 12 anos.",
            ajusteRenal: "Contraindicada na insuficiência renal.",
            ajusteHepatico: "Contraindicada na insuficiência hepática; não associar a outras drogas hepatotóxicas.",
            efeitosAdversos: "Hepatotoxicidade, efeitos gastrintestinais.",
            interacoes: "Drogas hepatotóxicas (evitar); outros AINEs (somam efeitos adversos).",
            fonteRevisao: `Bula Nimesulida (comprimido), ${AD_FONTE_CR}.`
        }
    },

    // ---------- Cólica e gases ----------
    "ad_escopolamina_10_cp": {
        cat: "ad-cat-sintomaticos", nome: "Escopolamina 10 mg Drágea (Buscopan)", apres: "Drágea 10 mg (butilbrometo de escopolamina)",
        kw: "buscopan escopolamina hioscina drágea 10 mg colica dor abdominal antiespasmodico",
        calc: pac => adultoAvisoIdade(pac, 6, "Escopolamina drágea") || { v: "1 drg", r: `${AD_USO_ORAL}1) BUTILBROMETO DE ESCOPOLAMINA 10 MG ------ 1 CX\nTOMAR 1 DRÁGEA, VIA ORAL, DE 8/8 HORAS, SE CÓLICA.` },
        detalhes: { indicacao: "Cólica e espasmo abdominal.", dose: "1 drágea de 8/8 horas (padrão JR MED; bula: 1 a 2 drágeas, 3 a 5 vezes ao dia).", atencao: "Não usar de forma contínua sem investigar a causa da dor. Cuidado em idosos (boca seca, retenção urinária)." },
        ficha: {
            apresentacoes: "Drágea 10 mg.",
            indicacoes: "Antiespasmódico: cólicas e espasmos do trato gastrintestinal, biliar e urinário.",
            dose: "Adultos e acima de 6 anos: 1 a 2 drágeas (10 a 20 mg), 3 a 5 vezes ao dia.",
            doseMaxima: "10 drágeas (100 mg) por dia (2 drágeas, 5 vezes ao dia).",
            via: "Oral, inteira, com líquido.",
            intervalo: "3 a 5 vezes ao dia.",
            contraindicacoes: "Miastenia gravis; estenose mecânica do trato gastrintestinal; íleo paralítico ou obstrutivo; megacólon; alergia aos componentes; intolerância à frutose (drágea); idosos muito sensíveis a antimuscarínicos.",
            idosos: "Contraindicado em idosos especialmente sensíveis a efeitos antimuscarínicos (boca seca, retenção urinária).",
            efeitosAdversos: "Efeitos anticolinérgicos: boca seca, taquicardia, retenção urinária.",
            interacoes: "Aumenta o efeito anticolinérgico de tricíclicos, tetracíclicos, anti-histamínicos, antipsicóticos, quinidina, amantadina, disopiramida e outros anticolinérgicos; antagonistas da dopamina (metoclopramida) se opõem ao efeito.",
            fonteRevisao: `Bula Buscopan (butilbrometo de escopolamina), ${AD_FONTE_CR}.`
        }
    },
    "ad_escopolamina_dipirona_cp": {
        cat: "ad-cat-sintomaticos", nome: "Escopolamina + Dipirona Comprimido (Buscopan Composto)", apres: "Comprimido 10 mg + 250 mg",
        kw: "buscopan composto escopolamina hioscina dipirona comprimido colica dor abdominal",
        calc: pac => adultoAvisoIdade(pac, 15, "Buscopan Composto comprimido") || { v: "1 cp", r: `${AD_USO_ORAL}1) BUTILBROMETO DE ESCOPOLAMINA 10 MG + DIPIRONA 250 MG -- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 6/6 HORAS, SE CÓLICA.` },
        detalhes: { indicacao: "Cólica com dor.", dose: "1 comprimido de 6/6 horas (padrão JR MED; bula: 1 a 2 comprimidos, 3 a 4 vezes ao dia).", atencao: "Tem dipirona: as mesmas contraindicações dela. Idosos e função renal reduzida: diminuir a dose." },
        ficha: {
            apresentacoes: "Comprimido revestido 10 mg de butilbrometo de escopolamina + 250 mg de dipirona.",
            indicacoes: "Cólicas e dor do trato gastrintestinal, biliar e urinário.",
            dose: "1 a 2 comprimidos, 3 a 4 vezes ao dia; usar a menor dose que controle a dor.",
            doseMaxima: "8 comprimidos por dia (2 comprimidos, 4 vezes ao dia).",
            via: "Oral, inteiro, com água.",
            intervalo: "6/6 a 8/8 horas.",
            contraindicacoes: "Alergia à dipirona ou pirazolonas, à escopolamina ou aos componentes (inclusive agranulocitose prévia); asma ou anafilaxia com analgésicos; medula óssea comprometida; deficiência de G6PD; porfiria; glaucoma; hipertrofia prostática com retenção; estenoses e íleo do trato gastrintestinal; megacólon; miastenia gravis.",
            ajusteRenal: "Idosos ou com depuração de creatinina reduzida: reduzir a dose. Rim ou fígado comprometidos: evitar doses altas repetidas (uso curto sem redução).",
            efeitosAdversos: "Agranulocitose (rara), anafilaxia, hipotensão, efeitos anticolinérgicos. Em uso prolongado, acompanhar o hemograma.",
            interacoes: "Metotrexato (evitar); clorpromazina (hipotermia grave); AAS (menos efeito antiplaquetário); anticolinérgicos.",
            fonteRevisao: `Bula Buscopan Composto (comprimido), ${AD_FONTE_CR}.`
        }
    },
    "ad_simeticona_40_cp": {
        cat: "ad-cat-sintomaticos", nome: "Simeticona (Luftal)", apres: "Comprimido 40 mg, cápsula 125 mg ou gotas 75 mg/mL",
        kw: "simeticona luftal luftal gel luftal max dimeftal flatol comprimido 40 mg capsula 125 mg gotas gases distensao abdominal flatulencia meteorismo",
        opcoes: [{ id: "cp40", rotulo: "Comprimido 40 mg" }, { id: "cap125", rotulo: "Cápsula 125 mg" }, { id: "gts", rotulo: "Gotas 75 mg/mL" }],
        calc: (pac, opcao) => {
            if (opcao === "cap125") return { v: "1 cáps", r: `${AD_USO_ORAL}1) SIMETICONA 125 MG (CÁPSULA) -------------- 1 CX\nTOMAR 1 CÁPSULA, VIA ORAL, APÓS AS REFEIÇÕES E AO DEITAR (ATÉ 4 VEZES AO DIA), SE GASES.` };
            if (opcao === "gts") return { v: "13 gts", r: `${AD_USO_ORAL}1) SIMETICONA 75 MG/ML GOTAS (LUFTAL) -------- 1 FR\nTOMAR 13 GOTAS (40 MG), VIA ORAL, 3 VEZES AO DIA, JUNTO DAS REFEIÇÕES, SE GASES.` };
            return { v: "1 cp", r: `${AD_USO_ORAL}1) SIMETICONA 40 MG ----------------------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 8/8 HORAS, JUNTO DAS REFEIÇÕES, SE GASES.` };
        },
        detalhes: { indicacao: "Gases, distensão abdominal e desconforto na diarreia e na dispepsia.", dose: "Escolha no card: comprimido 40 mg 3 vezes ao dia; cápsula 125 mg após as refeições e ao deitar, até 4 vezes ao dia (o manual do PS usa 125 mg 1 vez ao dia por 5 dias); gotas 75 mg/mL: 13 gotas (40 mg) 3 vezes ao dia.", atencao: "Máximo 500 mg por dia. Gotas: o número de gotas muda com a marca (genéricos EMS e Medley 75 mg/mL: 16 gotas = 40 mg; Luftal Max 150 mg/mL: 7 gotas = 40 mg). Cápsula não pode ser triturada para sonda." },
        ficha: {
            apresentacoes: "Comprimido 40 mg; comprimido mastigável 125 mg; cápsula 125 mg (Luftal Gel, Luftal Max) e 250 mg; gotas 75 mg/mL (Luftal) e 150 mg/mL (Luftal Max).",
            indicacoes: "Excesso de gases no trato gastrintestinal (meteorismo, flatulência, distensão, aerofagia).",
            dose: "40 a 125 mg por dose, 1 a 4 vezes ao dia. Comprimido 40 mg: 1, 3 a 4 vezes ao dia. Cápsula 125 mg: 1 após as refeições e ao deitar. Gotas 75 mg/mL (Luftal): 13 gotas = 40 mg, 3 vezes ao dia.",
            doseMaxima: "500 mg por dia.",
            via: "Oral.",
            intervalo: "Às refeições e ao deitar, se necessário.",
            contraindicacoes: "Alergia aos componentes; suspeita ou diagnóstico de perfuração ou obstrução intestinal; distensão ou cólica grave, dor persistente (mais de 36 horas) ou massa abdominal palpável.",
            gestacao: "Categoria C; liberada na amamentação.",
            idosos: "Sem restrição.",
            interacoes: "Levotiroxina: a simeticona pode reduzir a absorção.",
            fonteRevisao: `Bula Luftal e Simeticona (comprimido 40 mg), ${AD_FONTE_CR}. Cápsula 125 mg e gotas: Whitebook, telas enviadas pelo Dr. Jonas em 12/2026.`
        }
    },

    // ---------- Dor moderada a intensa (via oral) ----------
    "ad_tramadol_50_cp": {
        cat: "ad-cat-sintomaticos", nome: "Tramadol 50 mg Cápsula", apres: "Cápsula 50 mg (cloridrato de tramadol)",
        kw: "tramadol tramal capsula 50 mg dor moderada intensa opioide",
        calc: pac => adultoAvisoIdade(pac, 12, "Tramadol cápsula") || { v: "1 cáps", r: `${AD_USO_ORAL}1) CLORIDRATO DE TRAMADOL 50 MG ----------- 1 CX\nTOMAR 1 CÁPSULA, VIA ORAL, DE 6/6 HORAS, SE DOR. NÃO PASSAR DE 8 CÁPSULAS (400 MG) POR DIA.` },
        detalhes: { indicacao: "Dor moderada a intensa.", dose: "1 cápsula de 6/6 horas (padrão JR MED; bula: 1 a 2 cápsulas por vez, efeito de 4 a 8 horas).", atencao: "Máximo 400 mg por dia. Não usar com IMAO. Acima de 75 anos, rim ou fígado: intervalo maior." },
        ficha: {
            apresentacoes: "Cápsula 50 mg.",
            indicacoes: "Dor moderada a intensa.",
            dose: "Adultos e a partir de 12 anos: 1 a 2 cápsulas (50 a 100 mg) por vez, conforme a dor; usar a menor dose que alivie.",
            doseMaxima: "400 mg por dia (8 cápsulas).",
            via: "Oral, inteira, com líquido.",
            intervalo: "Efeito de 4 a 8 horas (o app prescreve de 6/6 horas, se dor).",
            contraindicacoes: "Alergia ao tramadol; intoxicação aguda por álcool, hipnóticos, analgésicos ou psicotrópicos; uso de IMAO atual ou nos últimos 14 dias; epilepsia não controlada; substituto na abstinência de narcóticos.",
            gestacao: "Não usar na gravidez (pouca informação de segurança); uso crônico pode causar abstinência no recém-nascido.",
            idosos: "Acima de 75 anos a eliminação pode ser mais lenta: considerar intervalo maior.",
            ajusteRenal: "Insuficiência renal ou diálise: intervalo maior entre as doses.",
            ajusteHepatico: "Insuficiência hepática: intervalo maior entre as doses.",
            interacoes: "IMAO (não usar junto); carbamazepina e ondansetrona podem reduzir o efeito.",
            fonteRevisao: `Bula Tramal (cloridrato de tramadol, cápsula), ${AD_FONTE_CR}.`
        }
    },

    // ---------- Analgesia e antitérmico hospitalar ----------
    "ad_dipirona_ev": {
        cat: "ad-cat-sintomaticos", nome: "Dipirona Injetável", apres: "Ampola 500 mg/mL (2 mL = 1 g)",
        kw: "dipirona metamizol injetavel endovenoso ev intramuscular im ampola 1 g dor febre hospitalar",
        // EV ou IM: escolha no card (pedido do Dr. Jonas, 12/2026). EV diluída em 9 mL de água destilada (conduta dele).
        opcoes: [{ id: "ev", rotulo: "EV" }, { id: "im", rotulo: "IM" }],
        calc: (pac, opcao) => adultoAvisoIdade(pac, 15, "Dipirona injetável na dose de adulto") || (opcao === "im"
            ? { v: "2 mL IM", r: `VIA INTRAMUSCULAR\n\n1) DIPIRONA 500 MG/ML: 2 ML (1 G), IM PROFUNDO, DE 6/6 HORAS, SE DOR OU FEBRE.` }
            : { v: "2 mL EV", r: `VIA ENDOVENOSA\n\n1) DIPIRONA 500 MG/ML: 2 ML (1 G) + 9 ML DE ÁGUA DESTILADA, EV LENTO, DE 6/6 HORAS, SE DOR OU FEBRE.` }),
        detalhes: { indicacao: "Dor e febre quando a via oral não serve ou é preciso efeito rápido.", dose: "2 a 5 mL (1 a 2,5 g) por dose, IV ou IM.", atencao: "Máximo 10 mL (5 g) por dia. IV muito lento (até 1 mL/min). Não usar se hipotensão ou instabilidade hemodinâmica." },
        ficha: {
            apresentacoes: "Solução injetável 500 mg/mL (ampola de 2 mL = 1 g).",
            indicacoes: "Analgésico e antitérmico, quando é preciso efeito rápido ou a via oral é contraindicada.",
            dose: "Adultos e acima de 15 anos: 2 a 5 mL (1 a 2,5 g) por dose, IV ou IM. Doses únicas acima de 1 g por via parenteral devem ser bem pensadas (hipotensão dose-dependente).",
            doseMaxima: "10 mL (5 g) por dia.",
            via: "Intravenosa ou intramuscular (escolha no card).",
            diluicao: "EV: 1 ampola (2 mL = 1 g) + 9 mL de água destilada (conduta do Dr. Jonas). IM: sem diluir, IM profundo.",
            infusao: "IV muito lenta, no máximo 1 mL (500 mg) por minuto, com o paciente deitado e sob supervisão, para evitar hipotensão.",
            intervalo: "Repetir conforme a dor ou a febre, respeitando o máximo diário (o app prescreve de 6/6 horas).",
            contraindicacoes: "As da dipirona (ver comprimido) e, por via parenteral: hipotensão ou instabilidade hemodinâmica.",
            gestacao: "Contraindicada na gravidez e na lactação (bula).",
            efeitosAdversos: "Reações anafiláticas/anafilactoides (mais com a via parenteral), hipotensão isolada, agranulocitose (rara).",
            interacoes: "Ciclosporina, metotrexato (evitar), AAS.",
            fonteRevisao: `Bula Dipirona Monoidratada (solução injetável), ${AD_FONTE_CR}.`
        }
    },
    "ad_escopolamina_dipirona_ev": {
        cat: "ad-cat-sintomaticos", nome: "Escopolamina + Dipirona Injetável (Buscopan Composto)", apres: "Ampola 5 mL (4 mg + 500 mg por mL)",
        kw: "buscopan composto injetavel escopolamina hioscina dipirona endovenoso ev im colica dor abdominal hospitalar",
        calc: pac => adultoAvisoIdade(pac, 18, "Buscopan Composto injetável") || { v: "1 amp", r: `VIA ENDOVENOSA\n\n1) BUTILBROMETO DE ESCOPOLAMINA 4 MG/ML + DIPIRONA 500 MG/ML: 1 AMPOLA (5 ML), EV LENTO EM NO MÍNIMO 5 MINUTOS (ATÉ 1 ML POR MINUTO), COM O PACIENTE DEITADO, DE 8/8 HORAS, SE DOR.` },
        detalhes: { indicacao: "Cólica com dor intensa.", dose: "1 ampola (5 mL) até 2 a 3 vezes ao dia, com intervalo de 6 a 8 horas.", atencao: "EV lento (≥ 5 min), paciente deitado, monitorar PA e FC. Pode diluir em SG 5%, SF 0,9% ou Ringer lactato (usar na hora). Nunca subcutâneo." },
        ficha: {
            apresentacoes: "Solução injetável: cada mL tem 4 mg de butilbrometo de escopolamina + 500 mg de dipirona; ampola de 5 mL (20 mg + 2,5 g). Uso adulto.",
            indicacoes: "Cólicas e dor intensa do trato gastrintestinal, biliar e urinário.",
            dose: "1 ampola de 5 mL, até 2 a 3 vezes ao dia; usar a menor dose que controle a dor.",
            doseMaxima: "3 ampolas por dia.",
            via: "Intravenosa ou intramuscular profunda (glúteo, quadrante súpero-lateral). Nunca subcutânea.",
            diluicao: "Pode ser misturada ou diluída em glicose 5%, soro fisiológico 0,9% ou Ringer lactato; a mistura é estável por pouco tempo: aplicar logo. Aquecer à temperatura do corpo antes. Não misturar com outros remédios na mesma seringa.",
            infusao: "IV lenta, em pelo menos 5 minutos (até 1 mL por minuto), paciente deitado, com monitorização de PA, FC e FR. Ter material para tratar choque.",
            intervalo: "6 a 8 horas.",
            contraindicacoes: "As do Buscopan Composto comprimido (alergia a pirazolonas ou escopolamina, asma com analgésicos, medula óssea comprometida, G6PD, porfiria, glaucoma, próstata com retenção, estenose ou íleo, megacólon, miastenia).",
            ajusteRenal: "Idosos ou depuração de creatinina reduzida: reduzir a dose. Evitar doses altas repetidas com rim ou fígado comprometidos.",
            efeitosAdversos: "Anafilaxia, hipotensão, agranulocitose (rara), efeitos anticolinérgicos.",
            interacoes: "Metotrexato (evitar); clorpromazina (hipotermia grave); AAS.",
            fonteRevisao: `Bula Buscopan Composto Injetável, ${AD_FONTE_CR}.`
        }
    },
    "ad_escopolamina_ev": {
        cat: "ad-cat-sintomaticos", nome: "Escopolamina Injetável (Buscopan)", apres: "Ampola 20 mg/mL (1 mL)",
        kw: "buscopan simples injetavel escopolamina hioscina endovenoso ev im colica espasmo hospitalar",
        calc: pac => adultoAvisoIdade(pac, 12, "Escopolamina injetável na dose de adulto") || { v: "1 amp (20 mg)", r: `VIA ENDOVENOSA\n\n1) BUTILBROMETO DE ESCOPOLAMINA 20 MG/ML: 1 AMPOLA (20 MG), EV LENTO, DE 8/8 HORAS, SE CÓLICA.` },
        detalhes: { indicacao: "Cólica e espasmo.", dose: "1 a 2 ampolas (20 a 40 mg) por vez, várias vezes ao dia.", atencao: "Máximo 5 ampolas (100 mg) por dia. IV, IM ou SC lento. Em uso de anticoagulante, não aplicar IM." },
        ficha: {
            apresentacoes: "Solução injetável 20 mg/mL (ampola de 1 mL).",
            indicacoes: "Espasmos e cólicas do trato gastrintestinal, biliar e urinário; auxiliar em endoscopia e radiologia.",
            dose: "Adultos e acima de 12 anos: 1 a 2 ampolas (20 a 40 mg), que podem ser repetidas várias vezes ao dia.",
            doseMaxima: "5 ampolas (100 mg) por dia.",
            via: "Intravenosa, intramuscular ou subcutânea, sempre lenta.",
            intervalo: "Conforme a dor, respeitando o máximo diário (o app prescreve de 8/8 horas).",
            contraindicacoes: "Alergia aos componentes; glaucoma de ângulo fechado não tratado; hipertrofia prostática com retenção urinária; estenose mecânica do trato gastrintestinal; íleo paralítico; megacólon; taquicardia; miastenia gravis. Via IM contraindicada em uso de anticoagulante (usar IV ou SC).",
            efeitosAdversos: "Efeitos anticolinérgicos: taquicardia, boca seca, retenção urinária, distúrbio de acomodação visual.",
            interacoes: "Aumenta o efeito de outros anticolinérgicos (tricíclicos, anti-histamínicos, antipsicóticos, amantadina); metoclopramida se opõe ao efeito.",
            fonteRevisao: `Bula Butilbrometo de Escopolamina (solução injetável), ${AD_FONTE_CR}.`
        }
    },
    "ad_cetoprofeno_ev": {
        cat: "ad-cat-sintomaticos", nome: "Cetoprofeno 100 mg EV", apres: "Frasco-ampola 100 mg (pó liofilizado)",
        kw: "cetoprofeno profenid endovenoso ev intravenoso 100 mg dor colica renal aine hospitalar",
        calc: pac => adultoAvisoIdade(pac, 18, "Cetoprofeno EV") || { v: "100 mg", r: `VIA ENDOVENOSA\n\n1) CETOPROFENO 100 MG: DILUIR 1 FRASCO EM 100 ML DE SF 0,9%, EV EM 20 MINUTOS, DE 12/12 HORAS, SE DOR.` },
        detalhes: { indicacao: "Dor (inclusive cólica renal).", dose: "100 a 300 mg por dia.", atencao: "Máximo 300 mg por dia. Na cólica renal, no máximo 48 horas. Diluir em 100 a 150 mL e infundir em cerca de 20 min." },
        ficha: {
            apresentacoes: "Pó liofilizado para solução injetável, frasco-ampola 100 mg (uso intravenoso).",
            indicacoes: "Anti-inflamatório não esteroidal: dor aguda, inclusive cólica renal.",
            dose: "100 a 300 mg por dia.",
            doseMaxima: "300 mg por dia. Cólica renal: tratamento de no máximo 48 horas.",
            via: "Somente intravenosa.",
            diluicao: "Dissolver 100 mg em 100 a 150 mL de solução isotônica, imediatamente antes do uso. Não misturar com outros medicamentos.",
            infusao: "Infusão intravenosa lenta, cerca de 20 minutos.",
            intervalo: "Conforme a dose diária (o app prescreve 100 mg de 12/12 horas = 200 mg/dia).",
            contraindicacoes: "Alergia ao cetoprofeno, AAS ou AINEs; úlcera, sangramento ou perfuração gastrintestinal (atual ou prévia por AINE); insuficiência grave cardíaca, hepática ou renal; 3º trimestre da gravidez; sangramento ativo (gastrintestinal, cerebrovascular ou outro).",
            gestacao: "Contraindicado no 3º trimestre.",
            ajusteRenal: "Insuficiência renal e idosos: reduzir a dose inicial.",
            ajusteHepatico: "Monitorar; menor dose eficaz.",
            efeitosAdversos: "Gastrintestinais (úlcera, sangramento), renais e cardiovasculares.",
            interacoes: "Outros AINEs e salicilatos em dose alta; álcool; anticoagulantes e heparina.",
            fonteRevisao: `Bula Cetoprofeno (pó liofilizado IV 100 mg) e Profenid, ${AD_FONTE_CR}.`
        }
    },
    "ad_tramadol_ev": {
        cat: "ad-cat-sintomaticos", nome: "Tramadol Injetável", apres: "Ampola 50 mg/mL (1 mL = 50 mg; 2 mL = 100 mg)",
        kw: "tramadol tramal injetavel endovenoso ev im 50 mg 100 mg dor intensa opioide hospitalar",
        opcoes: [{ id: "100", rotulo: "100 mg" }, { id: "50", rotulo: "50 mg" }],
        calc: (pac, opcao) => adultoAvisoIdade(pac, 12, "Tramadol injetável na dose de adulto") || { v: `${opcao === "50" ? 50 : 100} mg`, r: `VIA ENDOVENOSA\n\n1) CLORIDRATO DE TRAMADOL 50 MG/ML: ${opcao === "50" ? 1 : 2} ML (${opcao === "50" ? 50 : 100} MG) + 100 ML DE SF 0,9%, EV LENTO, DE 6/6 HORAS, SE DOR. NÃO PASSAR DE 400 MG POR DIA.` },
        detalhes: { indicacao: "Dor moderada a intensa.", dose: "50 mg (1 mL) ou 100 mg (2 mL) por dose (escolha no card), sempre em 100 mL de SF 0,9% (padrão JR MED).", atencao: "Máximo 400 mg por dia. Sem diluir: IV lento, 1 mL por minuto. Não usar com IMAO." },
        ficha: {
            apresentacoes: "Solução injetável 50 mg/mL (ampolas de 1 mL = 50 mg e 2 mL = 100 mg).",
            indicacoes: "Dor moderada a intensa.",
            dose: "Adultos e acima de 12 anos: 50 a 100 mg (1 a 2 mL) por dose. Dor moderada: 50 mg, podendo repetir 50 mg após 30 a 60 minutos se não houver efeito.",
            doseMaxima: "400 mg por dia (8 mL); excepcionalmente mais, a critério médico.",
            via: "Intravenosa, intramuscular ou subcutânea.",
            diluicao: "Pode ser diluído em SF 0,9% ou glicose 5% para infusão IV.",
            infusao: "Sem diluir: IV lenta, 1 mL (50 mg) por minuto.",
            intervalo: "Efeito de 4 a 8 horas (o app prescreve de 6/6 horas, se dor).",
            contraindicacoes: "Alergia ao tramadol; intoxicação aguda por álcool, hipnóticos, analgésicos ou psicotrópicos; uso de IMAO atual ou nos últimos 14 dias; epilepsia não controlada; substituto na abstinência de narcóticos.",
            gestacao: "Não usar na gravidez.",
            idosos: "Acima de 75 anos: considerar intervalo maior.",
            ajusteRenal: "Insuficiência renal ou diálise: intervalo maior.",
            ajusteHepatico: "Insuficiência hepática: intervalo maior.",
            interacoes: "IMAO (não usar junto); carbamazepina e ondansetrona podem reduzir o efeito. Incompatível na mesma solução com diclofenaco, indometacina, fenilbutazona, diazepam, flunitrazepam, midazolam e nitroglicerina.",
            fonteRevisao: `Bula Tramal (solução injetável), ${AD_FONTE_CR}.`
        }
    },

    // ---------- Guia da UPA 2026: dor moderada a intensa e anti-inflamatórios (via oral) ----------
    "ad_paracetamol_codeina": {
        cat: "ad-cat-sintomaticos", nome: "Paracetamol 500 mg + Codeína 30 mg (Tylex 30)", apres: "Comprimido 500 mg + 30 mg",
        kw: "paracetamol codeina tylex 30 opioide dor intensa trauma",
        calc: pac => adultoAvisoIdade(pac, 12, "Paracetamol + codeína") || { v: "1 cp", r: `${AD_USO_ORAL}1) PARACETAMOL 500 MG + CODEÍNA 30 MG -------- 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 6/6 HORAS, SE DOR INTENSA. USAR O MENOR TEMPO POSSÍVEL.` },
        detalhes: { indicacao: "Dor moderada a intensa (trauma, cólica, pós-procedimento).", dose: "1 comprimido de 6/6 horas, se dor intensa (Guia da UPA; bula: 1 comprimido a cada 4 horas, ou 2 a cada 6 horas na dor intensa).", atencao: "Máximo 8 comprimidos por dia (codeína 240 mg e paracetamol 4 g). Sonolência e constipação. Não usar com álcool. Contraindicada em metabolizador ultrarrápido do CYP2D6 e na amamentação." },
        ficha: {
            apresentacoes: "Comprimido paracetamol 500 mg + fosfato de codeína 7,5 mg ou 30 mg.",
            indicacoes: "Dor moderada a intensa.",
            dose: "1 comprimido a cada 4 horas; dor mais intensa: 2 comprimidos a cada 6 horas.",
            doseMaxima: "8 comprimidos por dia (codeína 240 mg; paracetamol 4 g).",
            via: "Oral; não partir nem mastigar.",
            contraindicacoes: "Alergia aos componentes; menores de 12 anos; menores de 18 após amigdalectomia ou adenoidectomia; metabolizador ultrarrápido do CYP2D6; amamentação.",
            efeitosAdversos: "Sonolência, tontura, náusea, vômito, constipação; depressão respiratória em dose alta.",
            interacoes: "Álcool, benzodiazepínicos e outros depressores do SNC (sedação e depressão respiratória); outros remédios com paracetamol.",
            fonteRevisao: AD_UPA_FONTE("Tylex (paracetamol + codeína)", "10, 11 e 67")
        }
    },
    "ad_codeina_30": {
        cat: "ad-cat-sintomaticos", nome: "Codeína 30 mg (Codein)", apres: "Comprimido 30 mg",
        kw: "codeina codein opioide dor moderada intensa",
        calc: pac => adultoAvisoIdade(pac, 18, "Codeína comprimido") || { v: "1 cp", r: `${AD_USO_ORAL}1) FOSFATO DE CODEÍNA 30 MG ------------------ 1 CX\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 8/8 HORAS, SE DOR INTENSA. USAR O MENOR TEMPO POSSÍVEL (RISCO DE DEPENDÊNCIA).` },
        detalhes: { indicacao: "Dor moderada (junto com anti-inflamatório).", dose: "30 mg de 8/8 horas, se dor intensa (Guia da UPA; bula: 30 mg, de 15 a 60 mg, a cada 4 a 6 horas).", atencao: "Máximo 360 mg por dia. Na bula a indicação é dor; o guia também usa na tosse seca (fora da bula, não entrou). Sonolência, constipação; não usar com álcool." },
        ficha: {
            apresentacoes: "Comprimido 30 mg e 60 mg; solução oral; solução injetável.",
            indicacoes: "Alívio da dor moderada.",
            dose: "30 mg (15 a 60 mg) a cada 4 a 6 horas.",
            doseMaxima: "360 mg por dia.",
            via: "Oral.",
            contraindicacoes: "Alergia a opioides; dependência de álcool ou drogas; insuficiência respiratória; hipertensão intracraniana ou convulsões; diarreia por intoxicação ou colite pseudomembranosa; metabolizador ultrarrápido do CYP2D6; comprimido: só adulto.",
            efeitosAdversos: "Sonolência, tontura, náusea, vômito, constipação; depressão respiratória.",
            interacoes: "Álcool, benzodiazepínicos e depressores do SNC; IMAO.",
            fonteRevisao: AD_UPA_FONTE("Codein (fosfato de codeína)", "100")
        }
    },
    "ad_cetorolaco_sl": {
        cat: "ad-cat-sintomaticos", nome: "Cetorolaco 10 mg Sublingual (Toragesic)", apres: "Comprimido sublingual 10 mg",
        kw: "cetorolaco toragesic sublingual aine dor aguda intensa colica renal trauma",
        opcoes: [{ id: "6h", rotulo: "6/6h até 5 dias" }, { id: "8h", rotulo: "8/8h até 3 dias" }],
        calc: (pac, op) => adultoAvisoIdade(pac, 18, "Cetorolaco sublingual") || (op === "8h"
            ? { v: "1 cp SL 8/8h", r: `USO SUBLINGUAL\n\n1) CETOROLACO DE TROMETAMOL 10 MG ------------ 1 CX\nCOLOCAR 1 COMPRIMIDO EMBAIXO DA LÍNGUA E DEIXAR DISSOLVER, DE 8/8 HORAS, POR ATÉ 3 DIAS.` }
            : { v: "1 cp SL 6/6h", r: `USO SUBLINGUAL\n\n1) CETOROLACO DE TROMETAMOL 10 MG ------------ 1 CX\nCOLOCAR 1 COMPRIMIDO EMBAIXO DA LÍNGUA E DEIXAR DISSOLVER, DE 6/6 HORAS, SE DOR, POR ATÉ 5 DIAS.` }),
        detalhes: { indicacao: "Dor aguda moderada a intensa (cólica renal, trauma, lombalgia).", dose: "10 mg sublingual de 6/6 horas por até 5 dias ou de 8/8 horas por até 3 dias (Guia da UPA; bula: 10 mg a cada 6 a 8 horas, no máximo 5 dias).", atencao: "Máximo 60 mg por dia (acima de 65 anos, menos de 50 kg ou rim ruim: 40 mg). Contraindicado com úlcera ou sangramento, anticoagulante, insuficiência renal, suspeita de dengue, gestação e amamentação." },
        ficha: {
            apresentacoes: "Comprimido sublingual 10 mg.",
            indicacoes: "Dor aguda moderada a intensa, por curto prazo.",
            dose: "10 a 20 mg em dose única ou 10 mg a cada 6 a 8 horas.",
            doseMaxima: "60 mg por dia; acima de 65 anos, menos de 50 kg ou insuficiência renal: 40 mg. Máximo 5 dias.",
            via: "Sublingual: deixar dissolver embaixo da língua; não partir nem mastigar.",
            contraindicacoes: "Úlcera ou sangramento digestivo; sangramento cerebral; distúrbio de coagulação; uso de anticoagulante (inclusive heparina profilática); pós-operatório de revascularização; risco alto de sangramento; alergia a AINE ou AAS; insuficiência renal; gestação, parto e amamentação; menores de 16 anos.",
            idosos: "No máximo 40 mg por dia.",
            efeitosAdversos: "Dispepsia, dor abdominal, náusea, cefaleia, sonolência; sangramento digestivo e lesão renal.",
            interacoes: "AAS e outros AINEs, anticoagulantes, probenecida, pentoxifilina (contraindicados); lítio, metotrexato, diuréticos, IECA.",
            fonteRevisao: AD_UPA_FONTE("Toragesic (cetorolaco de trometamol sublingual)", "73 e 101")
        }
    },
    "ad_diclofenaco_50_vo": {
        cat: "ad-cat-sintomaticos", nome: "Diclofenaco Sódico 50 mg Comprimido", apres: "Comprimido 50 mg",
        kw: "diclofenaco sodico voltaren comprimido 50 mg aine anti-inflamatorio dor trauma lombalgia otite",
        calc: pac => adultoAvisoIdade(pac, 14, "Diclofenaco 50 mg") || { v: "1 cp 8/8h", r: `${AD_USO_ORAL}1) DICLOFENACO SÓDICO 50 MG ------------------ 15 CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 8/8 HORAS, POR 5 DIAS.` },
        detalhes: { indicacao: "Dor e inflamação (trauma, lombalgia, otite, faringite, herpes zóster).", dose: "50 mg de 8/8 horas por 5 dias (Guia da UPA; bula: 100 a 150 mg por dia em 2 a 3 tomadas).", atencao: "Máximo 150 mg por dia. Não usar com úlcera, sangramento, insuficiência renal, hepática ou cardíaca grave, suspeita de dengue ou no 3º trimestre." },
        ficha: {
            apresentacoes: "Comprimido revestido 50 mg (sódico, liberação retardada).",
            indicacoes: "Dor e inflamação: reumáticas, pós-trauma, pós-operatório, dismenorreia.",
            dose: "100 a 150 mg por dia em 2 ou 3 tomadas; casos leves 75 a 100 mg por dia.",
            doseMaxima: "150 mg por dia (dismenorreia: até 200 mg).",
            via: "Oral, inteiro, com água, de preferência antes das refeições.",
            contraindicacoes: "Úlcera ou sangramento digestivo; asma, urticária ou rinite com AAS ou AINE; insuficiência renal, hepática ou cardíaca grave; doença arterial; 3º trimestre.",
            idosos: "Menor dose eficaz.",
            efeitosAdversos: "Dor abdominal, náusea, diarreia, cefaleia, tontura, aumento de transaminases; sangramento digestivo; risco cardiovascular.",
            interacoes: "Anticoagulantes e antiagregantes; outros AINEs; lítio, digoxina, metotrexato; diuréticos e anti-hipertensivos; ciclosporina.",
            fonteRevisao: AD_UPA_FONTE("Voltaren (diclofenaco sódico)", "10, 68, 81, 87, 98 a 101")
        }
    },
    "ad_celecoxibe_100": {
        cat: "ad-cat-sintomaticos", nome: "Celecoxibe 100 mg", apres: "Cápsula 100 mg",
        kw: "celecoxibe celebra cox-2 aine anti-inflamatorio dor bursite",
        calc: pac => adultoAvisoIdade(pac, 18, "Celecoxibe") || { v: "1 cáps 12/12h", r: `${AD_USO_ORAL}1) CELECOXIBE 100 MG ------------------------ 10 CÁPS\nTOMAR 1 CÁPSULA, VIA ORAL, DE 12/12 HORAS, POR 5 DIAS.` },
        detalhes: { indicacao: "Dor e inflamação musculoesquelética (bursite, tendinite).", dose: "100 mg de 12/12 horas por 5 dias (Guia da UPA; bula: dor aguda 400 mg no 1º dia e depois 200 mg de 12/12 horas; artrose 100 mg de 12/12 horas).", atencao: "Contraindicado na alergia a sulfa, a AAS ou AINE, após cirurgia de revascularização e na doença cardiovascular grave." },
        ficha: {
            apresentacoes: "Cápsula 100 mg e 200 mg.",
            indicacoes: "Artrose, artrite reumatoide, espondilite, dor aguda, dismenorreia.",
            dose: "Dor aguda: 400 mg no 1º dia (+200 mg em 12 horas, se preciso) e depois 200 mg de 12/12 horas. Artrose: 200 mg por dia ou 100 mg de 12/12 horas.",
            via: "Oral, com ou sem alimento.",
            contraindicacoes: "Alergia ao celecoxibe ou a sulfonamidas; asma, urticária ou alergia com AAS ou AINE; pós-operatório de revascularização miocárdica; úlcera ativa ou sangramento; insuficiência cardíaca, hepática ou renal grave.",
            efeitosAdversos: "Dispepsia, dor abdominal, edema, hipertensão; risco cardiovascular aumentado com dose e tempo.",
            interacoes: "Anticoagulantes (sangramento); lítio; fluconazol (aumenta o nível); anti-hipertensivos e diuréticos.",
            fonteRevisao: AD_UPA_FONTE("Celecoxibe (genérico, referência Celebra)", "99")
        }
    },
    "ad_meloxicam_75": {
        cat: "ad-cat-sintomaticos", nome: "Meloxicam 7,5 mg", apres: "Comprimido 7,5 mg",
        kw: "meloxicam movatec aine anti-inflamatorio dismenorreia colica menstrual dor",
        calc: pac => adultoAvisoIdade(pac, 12, "Meloxicam comprimido") || { v: "1 cp/dia", r: `${AD_USO_ORAL}1) MELOXICAM 7,5 MG ------------------------- 5 CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA, COM ALIMENTO, SE DOR, POR ATÉ 5 DIAS.` },
        detalhes: { indicacao: "Dismenorreia e dor inflamatória.", dose: "7,5 mg 1 vez ao dia por até 5 dias (Guia da UPA e bula: 7,5 a 15 mg por dia em dose única).", atencao: "Máximo 15 mg por dia. Não usar com úlcera, doença inflamatória intestinal ativa, insuficiência hepática ou renal grave, ou asma com AAS." },
        ficha: {
            apresentacoes: "Comprimido 7,5 mg e 15 mg.",
            indicacoes: "Artrite reumatoide, artrose e dor inflamatória.",
            dose: "7,5 a 15 mg por dia, em dose única, com alimento.",
            doseMaxima: "15 mg por dia.",
            via: "Oral, com água e alimento.",
            contraindicacoes: "Alergia; asma, pólipos, angioedema ou urticária com AAS ou AINE; úlcera ou perfuração; doença inflamatória intestinal ativa; insuficiência hepática grave; insuficiência renal grave sem diálise; sangramento; insuficiência cardíaca grave; menores de 12 anos.",
            efeitosAdversos: "Dispepsia, náusea, dor abdominal, diarreia, cefaleia.",
            interacoes: "Outros AINEs e AAS; anticoagulantes; lítio; metotrexato; diuréticos e anti-hipertensivos.",
            fonteRevisao: AD_UPA_FONTE("Meloxicam (genérico, referência Movatec)", "103")
        }
    },
    "ad_piroxicam_20": {
        cat: "ad-cat-sintomaticos", nome: "Piroxicam 20 mg", apres: "Cápsula 20 mg",
        kw: "piroxicam feldene aine anti-inflamatorio dismenorreia colica menstrual",
        calc: pac => adultoAvisoIdade(pac, 18, "Piroxicam") || { v: "1 cáps 12/12h", r: `${AD_USO_ORAL}1) PIROXICAM 20 MG -------------------------- 10 CÁPS\nTOMAR 1 CÁPSULA, VIA ORAL, DE 12/12 HORAS, POR 5 DIAS, APÓS AS REFEIÇÕES.` },
        detalhes: { indicacao: "Dismenorreia e dor inflamatória.", dose: "20 mg de 12/12 horas por 5 dias (Guia da UPA, confirmado pelo Dr. Jonas em 12/2026). A bula traz 20 mg por dia em dose única: este esquema fica acima da bula.", atencao: "Não usar mais de 14 dias em quadro agudo. Contraindicado com úlcera, sangramento, asma com AAS e insuficiência renal, hepática ou cardíaca grave." },
        ficha: {
            apresentacoes: "Cápsula 20 mg.",
            indicacoes: "Artrite reumatoide, artrose, espondilite; dor aguda musculoesquelética; dismenorreia.",
            dose: "20 mg por dia em dose única.",
            via: "Oral, inteira, com água.",
            contraindicacoes: "Úlcera, sangramento ou perfuração (atual ou passada); alergia ao piroxicam; asma, pólipos, angioedema ou urticária com AAS ou AINE; insuficiência renal, hepática ou cardíaca grave; 3º trimestre.",
            efeitosAdversos: "Dispepsia, dor abdominal, náusea; sangramento digestivo; reações de pele graves (raras).",
            interacoes: "Outros AINEs, AAS, anticoagulantes, corticoides, ISRS; lítio; diuréticos e anti-hipertensivos.",
            fonteRevisao: AD_UPA_FONTE("Piroxicam (genérico, referência Feldene)", "103")
        }
    },
    "ad_nimesulida_bcd_400": {
        cat: "ad-cat-sintomaticos", nome: "Nimesulida Betaciclodextrina 400 mg (Maxsulid)", apres: "Comprimido 400 mg",
        kw: "nimesulida betaciclodextrina maxsulid aine anti-inflamatorio dor lombalgia gota",
        calc: pac => adultoAvisoIdade(pac, 12, "Nimesulida") || { v: "1 cp 12/12h", r: `${AD_USO_ORAL}1) NIMESULIDA BETACICLODEXTRINA 400 MG ------ 6 CP\nTOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12 HORAS, POR ATÉ 3 DIAS.` },
        detalhes: { indicacao: "Dor inflamatória aguda (lombalgia, gota).", dose: "400 mg de 12/12 horas por até 3 dias (Guia da UPA e bula: 1 comprimido 2 vezes ao dia).", atencao: "Máximo 2 comprimidos (800 mg) por dia. Contraindicada no 1º trimestre, na lesão hepática grave, na úlcera e em menores de 12 anos." },
        ficha: {
            apresentacoes: "Comprimido 400 mg (equivale a 100 mg de nimesulida).",
            indicacoes: "Dor e inflamação.",
            dose: "1 comprimido 2 vezes ao dia.",
            doseMaxima: "2 comprimidos (800 mg) por dia.",
            via: "Oral, sem mastigar.",
            contraindicacoes: "Lesão ou sensibilidade gástrica; intolerância ao AAS; lesão hepática grave; hemofilia; menores de 12 anos; 1º trimestre da gestação.",
            efeitosAdversos: "Dispepsia, náusea, diarreia; lesão hepática (rara).",
            interacoes: "Anticoagulantes; outros AINEs; diuréticos; lítio; metotrexato.",
            fonteRevisao: AD_UPA_FONTE("Maxsulid (nimesulida betaciclodextrina)", "100 e 101")
        }
    }
});
