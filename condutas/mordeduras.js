// =====================================================
// CONDUTA: MORDEDURAS — PROFILAXIA DA RAIVA E DO TÉTANO
// Base: Ministério da Saúde. Guia de Vigilância em Saúde, 6ª ed. revisada, 2024:
//   volume 3 (Raiva: classificação do acidente e do animal, Quadro 2 e Figura 3, SAR, IGHAR, reexposição);
//   volume 1 (Tétano acidental: Quadro 2 — SAT/IGHAT; Quadro 4 — conduta pelo ferimento e pela vacinação).
// Nota Informativa nº 26/2017 (MS): esquema pós-exposição de 4 doses (dias 0, 3, 7 e 14).
// Os remédios são ids dos cards (farmaciaJR, medicamentos/especialidades.js): a dose é calculada lá.
// Só no teste até o Dr. Jonas conferir: MORDEDURAS_LIBERADA (medicamentos/menu.js).
// =====================================================

/* texto do esquema da raiva conforme a profilaxia anterior (GVS 2024, reexposição) */
function raivaComReexposicao(base, prev, imuno) {
    /* base: "nada" | "vacina" | "soro" (soro + vacina) */
    if (base === "nada") return null;
    let esquema = base === "soro" ? "SORO (SAR 40 UI/kg ou IGHAR 20 UI/kg) no dia 0 + VACINA nos dias 0, 3, 7 e 14" : "VACINA nos dias 0, 3, 7 e 14 (sem soro)";
    if (prev === 0) return esquema + ".";
    if (imuno) return "Imunodeprimido: " + (base === "soro" ? esquema : "SORO + VACINA (dias 0, 3, 7 e 14)") + ", mesmo com profilaxia anterior; sorologia a partir do 14º dia após a última dose.";
    if (prev === 1) return "Pré-exposição completa: VACINA nos dias 0 e 3. Sem soro.";
    if (prev === 2) return "Pós-exposição completa há até 90 dias: NÃO indicar profilaxia.";
    if (prev === 3) return "Pós-exposição incompleta há até 90 dias: completar as doses que faltam. Sem soro.";
    return "Pós-exposição (pelo menos 2 doses) há mais de 90 dias: VACINA nos dias 0 e 3. Sem soro.";
}

/* tipo do esquema, a partir do texto de raivaComReexposicao */
function raivaTipoEsquema(t) {
    if (!t || /NÃO indicar/.test(t)) return "nada";
    if (/completar as doses/.test(t)) return "completar";
    if (/SORO/.test(t)) return "soro";
    if (/dias 0 e 3/.test(t)) return "reexposicao";
    return "vacina";
}
/* cards que aparecem no resultado (só quando a profilaxia é indicada) */
const RAIVA_CARDS = { nada: [], completar: [], vacina: ["vacina_raiva"], reexposicao: ["vacina_raiva_reexposicao"], soro: ["vacina_raiva", "sar_raiva", "ighar_raiva"] };
/* orientações para a família, em linguagem simples (GVS 2024) */
function raivaOrientacoes(tipo, seIniciar, sorologia) {
    let o = ["Lavar o ferimento com bastante água corrente e sabão."];
    if (tipo === "nada") return o.concat(["Neste caso não é preciso tomar a vacina contra a raiva.", "Procurar atendimento se o ferimento ficar vermelho, quente, inchado ou com pus, ou se houver febre."]);
    if (tipo === "observar") return o.concat([
        "Observar o cão ou o gato por 10 dias, contando a partir do dia do acidente.",
        "Se o animal continuar vivo e saudável depois dos 10 dias, não é preciso vacina.",
        "Se o animal morrer, desaparecer ou mudar de comportamento (ficar agressivo ou muito quieto, babar muito, não conseguir beber água, arrastar as pernas), voltar IMEDIATAMENTE à unidade de saúde para iniciar " + (seIniciar === "soro" ? "a vacina e o soro." : "a vacina."),
        "Procurar atendimento se o ferimento ficar vermelho, quente, inchado ou com pus, ou se houver febre."]);
    if (tipo === "completar") return o.concat(["Completar as doses que faltaram da vacina anterior, nas datas marcadas pela equipe.", "Levar o cartão de vacina."]);
    if (tipo === "reexposicao") return o.concat(["Tomar a vacina contra a raiva hoje (dia 0) e no dia 3.", "Levar o cartão de vacina."]);
    o = o.concat(["Tomar a vacina contra a raiva nos dias 0 (hoje), 3, 7 e 14. Levar o cartão de vacina.", "Não faltar. Se perder uma data, tomar no dia em que conseguir e seguir as próximas datas sem adiantar."]);
    if (tipo === "soro") o.push("Recebeu soro hoje: procurar atendimento se aparecer febre, coceira com manchas na pele, dor nas juntas, ínguas ou dor forte no local, principalmente entre o 7º e o 12º dia.");
    if (sorologia) o.push("Fazer o exame de sangue (sorologia) a partir do 14º dia após a última dose, como a equipe orientar.");
    return o.concat(["Procurar atendimento se o ferimento ficar vermelho, quente, inchado ou com pus, ou se houver febre."]);
}

if (MORDEDURAS_LIBERADA || (typeof MODO_TESTE !== 'undefined' && MODO_TESTE)) registrarConduta({
    id: "mordeduras",
    nome: "Mordeduras: raiva e tétano",
    categoria: "Trauma e Emergência",
    cor: "#b45309",
    kw: "mordedura mordida cachorro cao gato morcego macaco sagui arranhadura lambedura raiva antirrabica profilaxia pos exposicao soro antirrabico sar ighar vacina tetano antitetanico sat ighat ferimento acidente animal",
    resumo: "Classificação do acidente e do animal, profilaxia da raiva (clicável), soro, vacina, reexposição e profilaxia do tétano pelo ferimento (clicável).",
    legenda: "Conduta conforme o Guia de Vigilância em Saúde do Ministério da Saúde (6ª ed. revisada, 2024): raiva (volume 3) e tétano acidental (volume 1).",
    padraoTexto: true,

    blocos: [
        {
            titulo: "Diagnóstico e apresentação clínica",
            icone: "🔎",
            cor: "#0284c7",
            secoes: [
                {
                    titulo: "Classificar o acidente (exposição)",
                    icone: "🔎",
                    resumo: "Contato indireto, acidente leve ou acidente grave: é o que define a profilaxia da raiva.",
                    itens: [
                        { texto: "<strong>Contato indireto:</strong> não é acidente de risco e não exige profilaxia (GVS 2024).", sub: [
                            "tocar ou dar de comer para animais;",
                            "lambedura em pele íntegra;",
                            "contato em pele íntegra com secreções ou excreções de animal, ainda que raivoso, ou de caso humano;",
                            "acidente com agulha durante a vacinação do animal."
                        ] },
                        { texto: "<strong>Acidente leve:</strong>", sub: [
                            "mordedura ou arranhadura superficial no tronco ou nos membros, exceto mãos e pés;",
                            "lambedura de lesões superficiais."
                        ] },
                        { texto: "<strong>Acidente grave:</strong>", sub: [
                            "mordedura ou arranhadura nas mucosas, no segmento cefálico, nas mãos ou nos pés;",
                            "mordedura ou arranhadura múltipla ou extensa, em qualquer região do corpo;",
                            "mordedura ou arranhadura profunda, mesmo que puntiforme;",
                            "lambedura de lesões profundas ou de mucosas, mesmo que intactas;",
                            "mordedura ou arranhadura por mamífero silvestre."
                        ] },
                        "<strong>Profundidade:</strong> superficial = sem sangramento; profundo = sangra (ultrapassa a derme). Ferimento puntiforme conta como profundo. Cada perfuração é uma porta de entrada (Normas Técnicas 2014).",
                        { alerta: "qualquer acidente com morcego é grave, inclusive o contato indireto: soro e vacina sempre (GVS 2024)." }
                    ]
                },
                {
                    titulo: "Classificar o animal agressor",
                    icone: "🐕",
                    resumo: "Cão ou gato observável por 10 dias, ou não; silvestre, morcego, animal de produção ou de baixo risco.",
                    itens: [
                        "<strong>Cão ou gato observável:</strong> sem sinais sugestivos de raiva, domiciliado ou não, em que seja possível verificar por 10 dias o comportamento normal (comer e beber água normalmente). Se ficar vivo e saudável nos 10 dias, não há risco de transmissão (GVS 2024).",
                        { texto: "<strong>Sinais sugestivos de raiva no animal:</strong>", sub: [
                            "dificuldade para ingerir ou recusa de água, engasgos, salivação excessiva;",
                            "paralisia de cabeça, pescoço ou de algum membro, arrastar as pernas;",
                            "esconder-se, inquietação ou quietude anormal;",
                            "agressão espontânea, sem causa aparente (a agressão provocada costuma ser reação normal)."
                        ] },
                        "<strong>Mamíferos silvestres:</strong> morcego de qualquer espécie, sagui (mico, soim), macaco, raposa, guaxinim, quati, gambá, roedores silvestres, cachorro-do-mato, felídeos selvagens. São de risco mesmo domiciliados ou domesticados, e o acidente é sempre grave.",
                        "<strong>Animais domésticos de interesse econômico:</strong> bovinos, bubalinos, equídeos, caprinos, ovinos, suínos. São animais de risco.",
                        "<strong>Baixo risco (não indicar profilaxia):</strong> ratazana de esgoto, rato de telhado, camundongo, cobaia (porquinho-da-índia), hamster e coelho.",
                        "<strong>Procedência e hábitos:</strong> perguntar se a região é de raiva controlada e se o cão ou gato vive só dentro de casa, sem contato com animais desconhecidos e só sai acompanhado."
                    ]
                },
                {
                    titulo: "Risco de tétano do ferimento",
                    icone: "🩹",
                    resumo: "Toda mordedura é ferimento de alto risco para tétano.",
                    itens: [
                        "<strong>Risco mínimo:</strong> ferimento superficial, limpo, sem corpo estranho nem tecido desvitalizado (GVS 2024).",
                        "<strong>Alto risco:</strong> ferimento profundo ou superficial sujo, com corpo estranho ou tecido desvitalizado, queimadura, ferida puntiforme, por arma branca ou de fogo, mordedura, politraumatismo e fratura exposta.",
                        "A conduta do tétano depende também da história de vacinação: fluxograma clicável no passo 5 (aba Emergência)."
                    ]
                }
            ]
        },
        {
            titulo: "Condução na emergência / hospitalar (passo a passo)",
            icone: "🚨",
            cor: "#dc2626",
            subtitulo: "Siga na ordem.",
            secoes: [
                {
                    titulo: "Linha do tempo (resumo)",
                    icone: "⏱️",
                    resumo: "Internar? → lavar a ferida → raiva (clicável) → soro, se indicado → tétano (clicável) → notificar e orientar.",
                    itens: [
                        "<span class=\"cond-passo\">1</span> <strong>Internar?</strong> Critérios clicáveis: UTI · enfermaria · casa",
                        "<span class=\"cond-passo\">2</span> <strong>Lavar a ferida:</strong> água corrente e sabão, depois antisséptico. Evitar sutura",
                        "<span class=\"cond-passo\">3</span> <strong>Raiva:</strong> animal + tipo de acidente + profilaxia anterior → nada, observar, vacina ou soro + vacina",
                        "<span class=\"cond-passo\">4</span> <strong>Soro, se indicado:</strong> SAR 40 UI/kg ou IGHAR 20 UI/kg, infiltrado na lesão, no dia 0",
                        "<span class=\"cond-passo\">5</span> <strong>Tétano:</strong> ferimento + vacinação → vacina, SAT/IGHAT ou nada",
                        "<span class=\"cond-passo\">6</span> <strong>Notificar e orientar:</strong> ficha de atendimento antirrábico, observação do animal, datas das vacinas"
                    ],
                    lista: "passos"
                },
                {
                    passo: 1,
                    titulo: "🏥 Critérios de internação",
                    resumo: "A maioria trata na unidade e vai para casa. Não atrasar a limpeza da ferida nem a profilaxia.",
                    itens: [
                        "A profilaxia da raiva e do tétano é feita na unidade de saúde; o paciente vai para casa com as datas das próximas doses.",
                        "<strong>Internar pela lesão ou pela reação:</strong> ferimento que precisa de abordagem cirúrgica, infecção com sinais sistêmicos, ou reação ao soro heterólogo."
                    ],
                    escore: {
                        id: "internacao_mordeduras",
                        unidade: " ",
                        checklist: true,
                        instrucao: "Toque em tudo o que o paciente apresenta. Vale o critério mais grave. Sem nenhum, toque em \"Nenhum\".",
                        itens: [
                            { nome: "🔴 UTI pediátrica", opcoes: [[2, "Choque, sangramento importante ou lesão grave de face e pescoço com risco à via aérea", "🔴"]] },
                            { nome: "", opcoes: [[2, "Anafilaxia após o soro heterólogo (SAR ou SAT)", "🔴"]] },
                            { nome: "🟠 Internar (enfermaria)", opcoes: [[1, "Lesões extensas ou múltiplas que precisam de desbridamento ou cirurgia", "🟠"]] },
                            { nome: "", opcoes: [[1, "Suspeita de acometimento de osso, articulação ou tendão", "🟠"]] },
                            { nome: "", opcoes: [[1, "Infecção da ferida com sinais sistêmicos", "🟠"]] },
                            { nome: "", opcoes: [[1, "Reação ao soro heterólogo que precisa de observação prolongada", "🟠"]] },
                            { nome: "🟢 Nenhum dos acima", opcoes: [[0, "Nenhum critério", "🟢"]] }
                        ],
                        classificar: (v) => {
                            let g = Math.max(...v);
                            if (g === 2) return { num: "UTI", rotulo: "UTI pediátrica", cor: "#dc2626", texto: "Estabilizar (ABC). A limpeza da ferida e a profilaxia da raiva e do tétano não esperam: fazer assim que possível." };
                            if (g === 1) return { num: "🏥", rotulo: "Internar", cor: "#d97706", texto: "Avaliação cirúrgica da lesão. Manter as datas da vacina da raiva durante a internação." };
                            return { num: "🏠", rotulo: "Alta com retorno", cor: "#16a34a", texto: "Após a limpeza e a profilaxia indicada. Se recebeu soro, observar 2 horas antes da alta. Sair com as datas das próximas doses." };
                        },
                        nota: "O Guia de Vigilância em Saúde não traz lista formal de internação para mordeduras. Estes critérios reúnem a gravidade da lesão e as reações ao soro heterólogo descritas no GVS 2024 (observação após o soro; reação: manter em observação hospitalar)."
                    }
                },
                {
                    passo: 2,
                    titulo: "Lavar a ferida",
                    resumo: "Água corrente abundante e sabão, o mais rápido possível, mesmo que já tenha passado muito tempo.",
                    itens: [
                        "<strong>Limpeza:</strong> lavar com água corrente abundante e sabão ou outro detergente. Diminui comprovadamente o risco de infecção. Repetir na unidade de saúde, independentemente do tempo transcorrido (GVS 2024).",
                        "<strong>Antisséptico:</strong> PVP-I, clorexidina ou álcool iodado, só na primeira consulta. Depois, lavar com soro fisiológico.",
                        "<strong>Sutura:</strong> não recomendada. Se absolutamente necessária, aproximar as bordas com pontos isolados; se houver indicação de soro antirrábico, infiltrar o soro 1 hora antes da sutura.",
                        "<strong>Ferimento sujo:</strong> remover corpos estranhos e tecidos desvitalizados (profilaxia do tétano).",
                        "<strong>Antibiótico:</strong> nos casos indicados, após avaliação médica (GVS 2024)."
                    ]
                },
                {
                    passo: 3,
                    titulo: "Raiva: decidir a profilaxia",
                    resumo: "Toque no animal, no tipo de acidente e na profilaxia anterior. O esquema sai sozinho.",
                    itens: [
                        "<strong>Vacina:</strong> 4 doses IM nos dias 0, 3, 7 e 14 (deltoide; menor de 2 anos: vasto lateral da coxa; nunca no glúteo).",
                        "<strong>Cão ou gato observável:</strong> não iniciar; observar o animal por 10 dias. Se morrer, desaparecer ou apresentar sinais de raiva, iniciar o esquema do tipo de acidente.",
                        "<strong>Resultado do laboratório do animal:</strong> se a imunofluorescência do animal agressor vier negativa, o esquema pode ser suspenso a critério médico, aguardando a prova biológica (exceto equídeos, salvo envio de tronco encefálico e medula).",
                        { alerta: "a raiva é fatal: profilaxia indicada não deve ser interrompida. SAR e IGHAR não são usados em reexposição (GVS 2024)." }
                    ],
                    escore: {
                        id: "raiva_pep",
                        unidade: " ",
                        instrucao: "Toque em uma opção de cada item. O esquema aparece no fim (GVS 2024).",
                        itens: [
                            { nome: "Animal agressor", opcoes: [
                                [1, "Cão ou gato observável por 10 dias, sem sinais de raiva", "•"],
                                [2, "Cão ou gato não observável, desaparecido, morto ou com sinais de raiva", "•"],
                                [3, "Mamífero silvestre (sagui, macaco, raposa...) ou de produção (boi, cavalo, porco...)", "•"],
                                [4, "Morcego", "•"],
                                [0, "Rato, camundongo, hamster, porquinho-da-índia ou coelho", "•"]
                            ] },
                            { nome: "Tipo de acidente", opcoes: [
                                [0, "Contato indireto (tocar, alimentar, lambedura em pele íntegra)", "•"],
                                [1, "Leve (superficial no tronco ou membros, exceto mãos e pés)", "•"],
                                [2, "Grave (cabeça, mãos, pés, mucosa, profundo, múltiplo ou extenso)", "•"]
                            ] },
                            { nome: "Profilaxia da raiva anterior", opcoes: [
                                [0, "Nenhuma (ou só 1 dose)", "•"],
                                [1, "Pré-exposição completa", "•"],
                                [2, "Pós-exposição completa há até 90 dias", "•"],
                                [3, "Pós-exposição incompleta há até 90 dias", "•"],
                                [4, "Pós-exposição (pelo menos 2 doses) há mais de 90 dias", "•"]
                            ] },
                            { nome: "Imunodeprimido", opcoes: [[1, "Sim", "✓"], [0, "Não", "—"]] }
                        ],
                        classificar: (v, m, n) => {
                            let cinza = { num: "?", rotulo: "", cor: "#64748b", texto: "" };
                            if (m[0] === 0) return { num: "✓", rotulo: "Não indicar profilaxia", cor: "#16a34a", texto: "Roedores urbanos e coelho são de baixo risco. Lavar a ferida com água e sabão e avaliar o tétano (passo 5).", final: true, orientacoes: raivaOrientacoes("nada") };
                            if (Object.keys(m).length < n) return cinza;
                            let animal = m[0], exp = m[1], prev = m[2], imuno = m[3] === 1;
                            if (exp === 0 && animal !== 4) return { num: "✓", rotulo: "Não indicar profilaxia", cor: "#16a34a", texto: "Contato indireto não é acidente de risco. Lavar com água e sabão.", orientacoes: raivaOrientacoes("nada") };
                            let base = (exp === 2 || animal === 4) ? "soro" : "vacina";
                            if (animal === 1) {
                                let se = raivaComReexposicao(base, prev, imuno);
                                /* não inicia: nenhum card; só as orientações de observação do animal (pedido do Dr. Jonas, 12/2026) */
                                return { num: "👁️", rotulo: "Não iniciar: observar o animal 10 dias", cor: "#d97706", texto: "Lavar com água e sabão. Se o animal ficar vivo e saudável, encerrar o caso no 10º dia. Se morrer, desaparecer ou apresentar sinais de raiva: " + se, orientacoes: raivaOrientacoes("observar", raivaTipoEsquema(se)) };
                            }
                            let t = raivaComReexposicao(base, prev, imuno);
                            let tipo = raivaTipoEsquema(t);
                            let rot = tipo === "nada" ? "Não indicar profilaxia" : tipo === "soro" ? "Soro + vacina" : "Vacina";
                            return { num: tipo === "nada" ? "✓" : "💉", rotulo: rot, cor: tipo === "soro" ? "#dc2626" : tipo === "nada" ? "#16a34a" : "#d97706", texto: (animal === 4 ? "Morcego: acidente sempre grave, mesmo contato indireto. " : animal === 3 ? "Silvestre ou de produção: não é observável. " : "") + t,
                                remedios: RAIVA_CARDS[tipo], orientacoes: raivaOrientacoes(tipo, null, imuno && tipo === "soro") };
                        },
                        nota: "Quadro 2 e Figura 3 da Raiva, Guia de Vigilância em Saúde 2024 (MS). Reexposição: o soro não é indicado; imunodeprimido recebe soro e vacina e faz sorologia a partir do 14º dia após a última dose."
                    }
                },
                {
                    passo: 4,
                    titulo: "Soro antirrábico, se indicado",
                    resumo: "SAR 40 UI/kg (ou IGHAR 20 UI/kg) no dia 0, infiltrado dentro e ao redor da lesão.",
                    itens: [
                        "<strong>Quando:</strong> no dia 0. Sem soro disponível, aplicar o mais rápido possível até o 7º dia após a 1ª dose da vacina; depois disso é contraindicado (GVS 2024).",
                        "<strong>Como:</strong> infiltrar o volume total, ou o máximo possível, dentro ou ao redor das lesões, recentes ou cicatrizadas. O restante, o menor possível, IM no grupo muscular mais próximo da lesão, nunca no mesmo da vacina. Menor de 2 anos: coxa.",
                        "<strong>Lesões extensas ou múltiplas:</strong> diluir em soro fisiológico, de preferência até 2 vezes o volume (máximo 3 vezes no SAR).",
                        { texto: "<strong>IGHAR no lugar do SAR:</strong>", sub: [
                            "hipersensibilidade ao SAR;",
                            "uso prévio de soro de origem equina (antipeçonhentos, por exemplo);",
                            "contato frequente com equinos (profissional ou lazer)."
                        ] },
                        "<strong>Antes do SAR:</strong> teste de sensibilidade não é indicado. Acesso venoso com SF 0,9% em gotejamento lento; laringoscópio, cânulas, SF ou Ringer e adrenalina 1:1.000 preparados.",
                        { alerta: "observar 2 horas após o soro. Orientar retorno se cefaleia, febre, urticária, dor muscular ou ínguas entre o 7º e o 12º dia." }
                    ],
                    remedios: ["sar_raiva", "ighar_raiva", "adrenalina_im"]
                },
                {
                    passo: 5,
                    titulo: "Tétano: profilaxia pelo ferimento",
                    resumo: "Toque na vacinação e no tipo de ferimento. Toda mordedura é alto risco.",
                    itens: [
                        "<strong>Vacina:</strong> com toxoide tetânico, adequada à idade (calendário: penta e DTP na criança; a partir de 7 anos, dT).",
                        "<strong>Vacina e soro juntos:</strong> aplicar em locais diferentes.",
                        "<strong>IGHAT no lugar do SAT:</strong> imunodeprimidos (sempre), reação prévia a soro heterólogo, recém-nascido de mãe não vacinada ou desconhecida, prematuro com lesão de risco (GVS 2024)."
                    ],
                    escore: {
                        id: "tetano_ferimento",
                        unidade: " ",
                        instrucao: "Toque em uma opção de cada item. A conduta aparece no fim (Quadro 4, GVS 2024).",
                        itens: [
                            { nome: "Vacinação prévia contra tétano", opcoes: [
                                [0, "Incerta ou menos de 3 doses", "•"],
                                [1, "3 doses ou mais, última há menos de 5 anos", "•"],
                                [2, "3 doses ou mais, última há 5 a 10 anos", "•"],
                                [3, "3 doses ou mais, última há 10 anos ou mais", "•"]
                            ] },
                            { nome: "Ferimento", opcoes: [
                                [0, "Risco mínimo: superficial, limpo, sem corpo estranho", "•"],
                                [1, "Alto risco: mordedura, profundo, sujo, puntiforme, corpo estranho, queimadura, fratura exposta", "•"]
                            ] },
                            { nome: "Imunodeprimido ou desnutrido grave", opcoes: [[1, "Sim", "✓"], [0, "Não", "—"]] }
                        ],
                        classificar: (v, m, n) => {
                            if (Object.keys(m).length < n) return { num: "?", rotulo: "", cor: "#64748b", texto: "" };
                            let vac = m[0], alto = m[1] === 1, esp = m[2] === 1;
                            let soro = esp ? "IGHAT 250 UI" : "SAT 5.000 UI (ou IGHAT 250 UI)";
                            let limpar = alto ? " Limpar, remover corpos estranhos e tecidos desvitalizados." : " Limpar e desinfetar.";
                            if (vac === 0 && alto) return { num: "💉", rotulo: "Vacina + soro", cor: "#dc2626", texto: "Vacinar e agendar as doses para completar o esquema + " + soro + ", em locais diferentes." + limpar };
                            if (vac === 0) return { num: "💉", rotulo: "Vacina", cor: "#d97706", texto: "Vacinar e agendar as doses para completar o esquema. Sem soro; considerar " + soro + " se os cuidados com a ferida não forem adequados." + limpar };
                            if (vac === 1) return { num: "✓", rotulo: "Sem vacina e sem soro", cor: "#16a34a", texto: "Esquema completo há menos de 5 anos." + limpar };
                            if (vac === 2 && !alto) return { num: "✓", rotulo: "Sem vacina e sem soro", cor: "#16a34a", texto: "Ferimento de risco mínimo." + limpar };
                            if (alto && esp) return { num: "💉", rotulo: "Reforço + soro", cor: "#dc2626", texto: "Um reforço da vacina + " + soro + " (imunodeprimido ou desnutrido grave), em locais diferentes." + limpar };
                            return { num: "💉", rotulo: "Reforço da vacina", cor: "#d97706", texto: "Um reforço da vacina. Sem soro" + (alto && vac === 3 ? "; considerar " + soro + " se os cuidados com a ferida não forem adequados." : ".") + limpar };
                        },
                        nota: "Quadro 4 do Tétano acidental, Guia de Vigilância em Saúde 2024 (MS). Doses: SAT profilático 5.000 UI IM ou EV; IGHAT profilática 250 UI IM (Quadro 2)."
                    },
                    remedios: ["sat_tetano", "ighat_tetano"]
                },
                {
                    passo: 6,
                    titulo: "Notificar e orientar",
                    resumo: "Ficha de atendimento antirrábico humano, observação do animal e datas das vacinas.",
                    itens: [
                        "<strong>Notificação:</strong> preencher a Ficha de Investigação de Atendimento Antirrábico Humano (Sinan), que também guia a anamnese (GVS 2024).",
                        "<strong>Animal:</strong> orientar a família a avisar a unidade imediatamente se o animal morrer, desaparecer ou mudar de comportamento nos 10 dias.",
                        "<strong>Animal de risco morto:</strong> sempre que possível, enviar material do sistema nervoso central para o laboratório de referência.",
                        "<strong>Datas:</strong> entregar as datas das doses (dias 0, 3, 7 e 14). Faltou: aplicar no dia em que vier e manter os intervalos; nunca adiantar."
                    ]
                }
            ]
        },
        {
            titulo: "Ambulatório: casa e manutenção",
            icone: "🏠",
            cor: "#16a34a",
            secoes: [
                {
                    titulo: "Orientações e retorno",
                    icone: "🏠",
                    resumo: "Cuidar da ferida, voltar nas datas da vacina e avisar se o animal adoecer.",
                    itens: [
                        "<strong>Ferida:</strong> manter limpa, lavar com água e sabão ou soro fisiológico; cuidados orientados pela equipe a cada visita.",
                        "<strong>Vacinas:</strong> voltar nos dias marcados (3, 7 e 14). Esquema indicado não deve ser interrompido.",
                        "<strong>Observação do animal:</strong> cão ou gato por 10 dias; avisar se morrer, desaparecer ou apresentar sinais de raiva.",
                        { texto: "<strong>Retornar se:</strong>", sub: [
                            "vermelhidão, calor, pus ou febre (infecção da ferida);",
                            "após o soro: cefaleia, febre, urticária, dores musculares, ínguas ou dor intensa no local, sobretudo entre o 7º e o 12º dia."
                        ] }
                    ]
                },
                {
                    titulo: "Reexposição (novo acidente)",
                    icone: "🔁",
                    resumo: "Quem já fez profilaxia: soro não é indicado; a vacina depende do esquema anterior e do tempo.",
                    itens: [
                        "<strong>Pré-exposição completa:</strong> vacina nos dias 0 e 3, independentemente do tempo (GVS 2024).",
                        "<strong>Pós-exposição completa há até 90 dias:</strong> não indicar profilaxia. Incompleta: completar as doses que faltam.",
                        "<strong>Pós-exposição há mais de 90 dias, com pelo menos 2 doses:</strong> vacina nos dias 0 e 3.",
                        "<strong>Só 1 dose antes:</strong> desconsiderar e iniciar o esquema indicado para o caso.",
                        "<strong>Imunodeprimido:</strong> soro e vacina sempre, com sorologia a partir do 14º dia após a última dose.",
                        "Muitas doses anteriores: se possível, pedir sorologia; título ≥ 0,5 UI/mL dispensa a profilaxia."
                    ]
                }
            ]
        }
    ],

    citacoes: { "GVS 2024": 0, "Normas Técnicas 2014": 1, "Quadro 4": 0 },
    fontes: [
        "Brasil. Ministério da Saúde. Secretaria de Vigilância em Saúde e Ambiente. Guia de Vigilância em Saúde, 6ª ed. revisada. Brasília: Ministério da Saúde, 2024. Volume 3: Raiva (profilaxia pós-exposição, Quadro 2 e Figura 3, SAR, IGHAR, reexposição); Volume 1: Tétano acidental (Quadros 2 e 4).",
        "Brasil. Ministério da Saúde. Normas Técnicas de Profilaxia da Raiva Humana. Brasília: Ministério da Saúde, 2014; com a Nota Informativa nº 26-SEI/2017-CGPNI/DEVIT/SVS/MS (esquema pós-exposição de 4 doses: dias 0, 3, 7 e 14)."
    ],
    revisao: "12/2026"
});
