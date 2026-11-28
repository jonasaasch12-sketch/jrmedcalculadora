// =====================================================
// CONDUTA: REANIMAÇÃO NEONATAL (RN ≥34 SEMANAS NA SALA DE PARTO)
// Base: SBP — Programa Brasileiro de Reanimação Neonatal. Reanimação do recém-nascido ≥34 semanas em sala de parto:
// Diretrizes 2026 (Quadros 1 a 9, Anexos 1, 2 e 7). Pedido do Dr. Jonas, 11/2026.
// Os remédios são ids dos cards (farmaciaJR, medicamentos/pals.js): a dose é calculada lá.
// Só no teste até o Dr. Jonas conferir: REANIMACAO_NEONATAL_LIBERADA (medicamentos/menu.js).
// =====================================================
if (REANIMACAO_NEONATAL_LIBERADA || (typeof MODO_TESTE !== 'undefined' && MODO_TESTE)) registrarConduta({
    id: "reanimacao_neonatal",
    nome: "Reanimação Neonatal (≥34 semanas)",
    categoria: "Neonatologia",
    cor: "#0e7490",
    kw: "reanimacao neonatal sala de parto recem nascido rn nascimento minuto de ouro vpp ventilacao com pressao positiva massagem cardiaca adrenalina umbilical apgar prn sbp asfixia bradicardia",
    resumo: "RN ≥34 semanas na sala de parto: vitalidade ao nascer, passos iniciais, VPP no minuto de ouro, intubação, massagem 3:1, adrenalina e volume.",
    legenda: "Conduta conforme as Diretrizes 2026 do Programa Brasileiro de Reanimação Neonatal da SBP (RN ≥34 semanas em sala de parto).",
    padraoTexto: true,

    blocos: [
        {
            titulo: "Diagnóstico e apresentação clínica",
            icone: "🔎",
            cor: "#0284c7",
            secoes: [
                {
                    titulo: "Avaliação ao nascer: boa vitalidade?",
                    icone: "🔎",
                    resumo: "3 perguntas logo ao nascer decidem: junto à mãe ou estímulo tátil e mesa de reanimação.",
                    itens: [
                        "<strong>Boa vitalidade:</strong> RN ≥34 semanas respirando ou chorando e com tônus muscular em flexão, independentemente do aspecto do líquido amniótico (SBP 2026).",
                        "<strong>Sem boa vitalidade:</strong> não respira ou não chora, não inicia movimentos respiratórios regulares e/ou tônus flácido. Ocorre em cerca de 2 em cada 100 nascimentos.",
                        "<strong>Frequência cardíaca:</strong> é o principal parâmetro para decidir a conduta. A 1ª avaliação, após os passos iniciais, é pela ausculta do precórdio: 6 segundos × 10. Adequada: FC ≥ 100 bpm.",
                        "<strong>Apgar:</strong> no 1º e no 5º minuto; não indica procedimentos. Se < 7 no 5º minuto, repetir a cada 5 minutos até 20 minutos."
                    ],
                    escore: {
                        id: "vitalidade_rn",
                        instrucao: "Toque na resposta de cada pergunta, logo ao nascer.",
                        itens: [
                            { nome: "Gestação ≥34 semanas?", opcoes: [[1, "Sim", "✓"], [0, "Não", "—"]] },
                            { nome: "Respirando ou chorando?", opcoes: [[1, "Sim", "✓"], [0, "Não", "—"]] },
                            { nome: "Tônus muscular em flexão?", opcoes: [[1, "Sim", "✓"], [0, "Não", "—"]] }
                        ],
                        classificar: (v, m, n) => {
                            if (Object.keys(m).length < n) return { num: "?", rotulo: "", cor: "#64748b", texto: "" };
                            if (m[0] === 0) return { num: "<34", rotulo: "Menor de 34 semanas", cor: "#64748b", texto: "Esta conduta é para RN ≥34 semanas. O prematuro <34 semanas segue a diretriz própria do PRN-SBP." };
                            if (m[1] && m[2]) return { num: "✓", rotulo: "Boa vitalidade", cor: "#16a34a", texto: "Clampear o cordão ≥60 segundos, pele a pele com a mãe, normotermia, vias aéreas pérvias, avaliar a vitalidade continuamente e iniciar a amamentação." };
                            return { num: "!", rotulo: "Sem boa vitalidade", cor: "#dc2626", texto: "Estímulo tátil no dorso por cerca de 15 s antes de clampear (passo 2 da aba Emergência). Se não respirar: clampear, mesa de reanimação e passos iniciais." };
                        },
                        nota: "Fluxograma da reanimação do RN ≥34 semanas, Diretrizes SBP 2026 (Anexo 2)."
                    }
                },
                {
                    titulo: "Antecipação: quem pode precisar de reanimação",
                    icone: "🧭",
                    resumo: "Anamnese materna detalhada antes de todo parto (Quadro 1 da diretriz).",
                    itens: [
                        { texto: "<strong>Fatores antenatais:</strong>", sub: [
                            "idade materna < 16 ou > 35 anos, obesidade, diabetes, síndromes hipertensivas, doenças e infecções maternas, uso de drogas ilícitas;",
                            "óbito fetal ou neonatal anterior, ausência de pré-natal, IG < 39 ou ≥ 41 semanas, gestação múltipla;",
                            "discrepância entre IG e peso, polidrâmnio ou oligoâmnio, rotura prematura de membranas, aloimunização ou anemia fetal;",
                            "sangramento no 2º ou 3º trimestre, diminuição da atividade fetal, malformação fetal, hidropsia fetal."
                        ] },
                        { texto: "<strong>Fatores relacionados ao parto:</strong>", sub: [
                            "cesárea, fórcipe ou vácuo, apresentação não cefálica, trabalho de parto prematuro, parto taquitócico;",
                            "corioamnionite, rotura de membranas > 18 h, trabalho de parto > 24 h, 2º estágio > 2 h;",
                            "padrão anormal da FC fetal, anestesia geral, hipertonia uterina, líquido amniótico meconial;",
                            "prolapso, rotura ou nó verdadeiro de cordão, sulfato de magnésio materno, opioide nas 4 h anteriores ao parto;",
                            "descolamento prematuro da placenta, placenta prévia, sangramento intraparto significante."
                        ] }
                    ]
                },
                {
                    titulo: "Equipe, material e briefing",
                    icone: "🧰",
                    resumo: "Antes de cada nascimento: equipe definida, material testado, sala a 23–25 °C.",
                    itens: [
                        "<strong>Equipe mínima:</strong> em todo parto, pelo menos 1 profissional capaz de fazer os passos iniciais e a VPP com máscara, cuja única responsabilidade seja o RN.",
                        "<strong>Líquido meconial:</strong> pelo menos 2 profissionais aptos a iniciar a reanimação, sendo 1 médico habilitado a intubar e indicar massagem e medicações.",
                        "<strong>Reanimação avançada:</strong> no mínimo 3 profissionais: VPP por cânula, massagem cardíaca e cateterismo umbilical com as medicações.",
                        "<strong>Ambiente:</strong> sala de parto a 23–25 °C, portas fechadas; ligar a fonte de calor radiante antes do nascimento.",
                        "<strong>Material:</strong> preparado, testado e disponível, com lista de verificação antes de cada nascimento.",
                        "<strong>Briefing:</strong> reunião rápida antes do parto para planejar as ações, dividir as funções e definir o líder."
                    ]
                },
                {
                    titulo: "Monitorização: FC e SpO₂ alvo",
                    icone: "📈",
                    resumo: "Monitor cardíaco e oxímetro obrigatórios quando há VPP; SpO₂ pré-ductal pelos minutos de vida.",
                    itens: [
                        "<strong>Monitor cardíaco:</strong> obrigatório assim que se indica a VPP, para medir a FC de modo rápido e contínuo. Eletrodos neonatais: perto de cada mamilo e na lateral direita do abdome; sem eles, um em cada braço perto do ombro e o 3º na coxa.",
                        "<strong>Oxímetro:</strong> obrigatório com VPP ou O₂ suplementar. Sensor neonatal no pulso radial direito (pré-ductal): ligar o oxímetro, aplicar o sensor e só depois conectar ao cabo.",
                        "<strong>Transição normal:</strong> a SpO₂ fica ao redor de 60–65% com 1 minuto e só chega a ≥ 90% entre 5 e 10 minutos de vida."
                    ],
                    tabela: {
                        titulo: "SpO₂ alvo pré-ductal (Quadro 2)",
                        colunas: ["Minutos de vida", "SpO₂ alvo"],
                        linhas: [["2", "65–70%"], ["3", "70–75%"], ["4", "75–80%"], ["5", "80–85%"], ["10", "85–95%"]],
                        nota: "Fora do alvo: aumentar ou diminuir o O₂ em 20% a cada 30 segundos, sempre com blender."
                    }
                }
            ]
        },
        {
            titulo: "Condução na sala de parto: passo a passo",
            icone: "🚨",
            cor: "#dc2626",
            subtitulo: "Siga na ordem. A ventilação é o passo mais importante.",
            secoes: [
                {
                    titulo: "Linha do tempo (resumo)",
                    icone: "⏱️",
                    resumo: "Nascer → estímulo → passos iniciais (30 s) → VPP no minuto de ouro → cânula → massagem → adrenalina.",
                    lista: "passos",
                    itens: [
                        "<span class=\"cond-passo\">1</span> <strong>Destino:</strong> critérios clicáveis (UTI neonatal, unidade neonatal ou junto à mãe), marcados depois de estabilizar",
                        "<span class=\"cond-passo\">2</span> <strong>Sem boa vitalidade:</strong> estímulo tátil no dorso ~15 s antes de clampear; não respirou → clampear",
                        "<span class=\"cond-passo\">3</span> <strong>Passos iniciais (até 30 s):</strong> calor radiante, secar, touca, pescoço em leve extensão",
                        "<span class=\"cond-passo\">4</span> <strong>Avaliar FC e respiração:</strong> apneia, respiração irregular e/ou FC < 100 → VPP",
                        "<span class=\"cond-passo\">5</span> <strong>VPP com máscara (minuto de ouro):</strong> ar ambiente, 30–60 mpm, 20–30 cmH₂O; monitor e oxímetro",
                        "<span class=\"cond-passo\">6</span> <strong>Máscara laríngea ou cânula traqueal:</strong> VPP não efetiva, prolongada ou massagem",
                        "<span class=\"cond-passo\">7</span> <strong>Massagem cardíaca:</strong> FC < 60 após 30 s de VPP por cânula; 3:1 com O₂ a 100%",
                        "<span class=\"cond-passo\">8</span> <strong>Cateter umbilical e adrenalina:</strong> FC < 60 após 60 s de massagem com VPP",
                        "<span class=\"cond-passo\">9</span> <strong>Expansor de volume:</strong> suspeita de hipovolemia"
                    ]
                },
                {
                    passo: 1,
                    titulo: "🏥 Critérios de internação: destino após a estabilização",
                    icone: "🏥",
                    resumo: "Não atrasa a reanimação: marque depois de estabilizar o RN. Nunca transportar com FC < 100 bpm.",
                    alerta: true,
                    itens: [
                        "Transportar para a unidade neonatal só depois da estabilização cardiorrespiratória, em incubadora pré-aquecida (35–37 °C), com touca e oximetria de pulso (SBP 2026)."
                    ],
                    escore: {
                        id: "internacao_reanimacao_neonatal",
                        unidade: " ",
                        checklist: true,
                        instrucao: "Toque em tudo o que o RN recebeu ou apresenta. Vale o critério mais grave. Sem nenhum, toque em \"Nenhum\".",
                        itens: [
                            { nome: "🔴 UTI neonatal", opcoes: [[3, "Recebeu massagem cardíaca e/ou medicações (reanimação avançada)", "🔴"]] },
                            { nome: "", opcoes: [[3, "Intubado ou com máscara laríngea, ou VPP prolongada", "🔴"]] },
                            { nome: "", opcoes: [[3, "FC ≥ 100 bpm, mas respiração irregular ou ausente (precisa de ventilador ou VMM-Peça-T)", "🔴"]] },
                            { nome: "🟠 Unidade neonatal", opcoes: [[2, "Respiração espontânea com desconforto respiratório e/ou O₂ suplementar para manter a SpO₂ alvo (CPAP com cautela)", "🟠"]] },
                            { nome: "", opcoes: [[2, "Recebeu VPP com máscara, mesmo que breve, e já respira bem", "🟠"]] },
                            { nome: "🟢 Nenhum dos acima", opcoes: [[0, "Nenhum critério: FC ≥ 100, respiração regular, ar ambiente com SpO₂ no alvo", "🟢"]] }
                        ],
                        classificar: (v) => {
                            let g = Math.max(...v);
                            if (g === 3) return { num: "UTI", rotulo: "UTI neonatal", cor: "#dc2626", texto: "Transporte após estabilizar: incubadora 35–37 °C, coxim sob as espáduas, cânula fixa no terço médio da traqueia, ventilador ou VMM-Peça-T com blender, oximetria e balão autoinflável à mão. Retirar o cateter umbilical antes do transporte, se possível." };
                            if (g === 2) return { num: "🏥", rotulo: "Unidade neonatal / observação", cor: "#d97706", texto: "Observação com oximetria. Se transportar em CPAP: sonda orogástrica aberta e atenção ao risco de pneumotórax." };
                            return { num: "🤱", rotulo: "Junto à mãe", cor: "#16a34a", texto: "Pele a pele, normotermia, vias aéreas pérvias, observação continuada e amamentação na 1ª hora." };
                        },
                        nota: "A diretriz não traz uma lista formal de internação: os critérios foram montados a partir das situações de suporte respiratório e do transporte descritos na seção 12 (Diretrizes SBP 2026). Confira com o protocolo do seu serviço."
                    }
                },
                {
                    passo: 2,
                    titulo: "Sem boa vitalidade: estímulo tátil e cordão",
                    icone: "✋",
                    resumo: "Estímulo tátil no dorso ~15 s com o cordão intacto; não respirou → clampear e levar à mesa.",
                    itens: [
                        "<strong>Estímulo tátil:</strong> no dorso, delicado, com movimentos circulares, por cerca de 15 segundos, antes de clampear o cordão. Nunca chacoalhar; estímulo prolongado atrasa a VPP.",
                        "<strong>Começou a respirar:</strong> clampear o cordão no mínimo 60 segundos após o nascimento.",
                        "<strong>Continua em apneia, respiração irregular ou hipotônico:</strong> clampear o cordão e levar à mesa de reanimação sob fonte de calor radiante.",
                        "<strong>Opção:</strong> ordenha do cordão intacto (cerca de 20 cm, da placenta para o RN, em 2 segundos, 3 vezes) e depois clampear.",
                        "<strong>Clampeamento imediato:</strong> se a circulação placentária foi interrompida (descolamento prematuro, placenta prévia com sangramento, nó verdadeiro de cordão).",
                        { alerta: "o manejo do cordão não pode atrasar o início da ventilação." }
                    ]
                },
                {
                    passo: 3,
                    titulo: "Passos iniciais (em até 30 segundos)",
                    icone: "🔥",
                    resumo: "Calor, secar, touca, pescoço em leve extensão; aspirar só se houver obstrução.",
                    itens: [
                        "<strong>Normotermia:</strong> fonte de calor radiante, decúbito dorsal; secar a cabeça e o corpo, desprezar os campos úmidos e colocar a touca. Alvo axilar 36,5–37,5 °C; evitar > 38 °C.",
                        "<strong>Vias aéreas:</strong> pescoço em leve extensão, sem hiperextensão nem flexão; coxim sob os ombros se necessário.",
                        "<strong>Aspiração:</strong> não é de rotina, mesmo com mecônio. Só se houver obstrução por secreções: boca e depois narinas, sonda traqueal nº 8–10, pressão máxima de 80–100 mmHg.",
                        "<strong>Líquido meconial:</strong> não aspirar no desprendimento do polo cefálico. Sem boa vitalidade: passos iniciais e VPP no minuto de ouro; laringoscopia e aspiração traqueal de rotina não devem ser feitas.",
                        { alerta: "não iniciar hipotermia terapêutica na sala de parto: a decisão é na unidade neonatal, nas primeiras 6 horas." }
                    ]
                },
                {
                    passo: 4,
                    titulo: "Avaliar FC e respiração",
                    icone: "🩺",
                    resumo: "FC pela ausculta (6 s × 10) e respiração decidem o próximo passo.",
                    itens: [
                        "<strong>FC ≥ 100 bpm e respiração regular:</strong> pele a pele com a mãe, coberto e aquecido; observação continuada e amamentação.",
                        "<strong>Apneia, respiração irregular e/ou FC < 100 bpm:</strong> iniciar a VPP nos primeiros 60 segundos de vida (minuto de ouro). Enquanto um inicia a VPP, outro coloca os 3 eletrodos do monitor e o oxímetro.",
                        "<strong>FC ≥ 100 com desconforto respiratório ou SpO₂ abaixo do alvo:</strong> oxímetro no pulso direito. SpO₂ no alvo: só observar. SpO₂ baixa: considerar CPAP com VMM-Peça-T e máscara, fluxo ~10 L/min e pressão de 5–6 cmH₂O, com cautela pelo risco de pneumotórax."
                    ]
                },
                {
                    passo: 5,
                    titulo: "VPP com máscara facial (minuto de ouro)",
                    icone: "🫁",
                    resumo: "Ar ambiente, 30–60 mpm, 20–30 cmH₂O; a FC deve subir em 15–30 s.",
                    itens: [
                        "<strong>Concentração de O₂:</strong> iniciar com ar ambiente (21%). Nunca iniciar com O₂ a 100% no RN ≥34 semanas.",
                        "<strong>Máscara:</strong> tamanho adequado, aplicada do queixo para o nariz, com os dedos em \"C\" e \"E\"; pescoço em leve extensão.",
                        "<strong>Balão autoinflável:</strong> 30–60 mpm (\"aperta, solta, solta\"), pressão inicial de 20–30 cmH₂O (manômetro), válvula de escape funcionando; balão ligado ao O₂ com o fluxômetro desligado.",
                        "<strong>VMM-Peça-T (preferível):</strong> fluxo 10 L/min, pressão máxima do circuito 40 cmH₂O, pressão inspiratória 20–30 cmH₂O, PEEP 5 cmH₂O, 30–60 mpm (\"ocluuui, solta, solta\").",
                        "<strong>Ajuste:</strong> após as primeiras 3–5 ventilações, ajustar a pressão para ver leve movimento do tórax e ouvir a entrada de ar. Insuflação sustentada não é recomendada.",
                        "<strong>Efetividade:</strong> o melhor sinal é a subida da FC, em geral nos primeiros 15–30 segundos. VPP prolongada: sonda orogástrica.",
                        { texto: "<strong>Não melhora? Corrigir a técnica antes de dar O₂ (Quadro 5):</strong>", sub: [
                            "readaptar a máscara à face;",
                            "reposicionar a cabeça (leve extensão), aspirar boca e nariz se houver secreção, ventilar com a boca levemente aberta;",
                            "aumentar a pressão em cerca de 5 cmH₂O, até o máximo de 40 cmH₂O."
                        ] },
                        "<strong>O₂ suplementar:</strong> excepcional se a técnica está correta. Se a SpO₂ ficar abaixo do alvo, aumentar o O₂ em 20% a cada 30 segundos, com blender (tabela da aba Diagnóstico)."
                    ]
                },
                {
                    passo: 6,
                    titulo: "Máscara laríngea ou cânula traqueal",
                    icone: "🔧",
                    resumo: "VPP com máscara não efetiva, prolongada, ou indicação de massagem cardíaca.",
                    itens: [
                        "<strong>Máscara laríngea:</strong> se a VPP com máscara facial não é efetiva após as correções (FC < 100 e/ou tórax sem movimento), em RN ≥34 semanas e ≥ 2.000 g; também se a intubação for difícil. Mesmos parâmetros da VPP com máscara.",
                        { texto: "<strong>Cânula traqueal, indicações:</strong>", sub: [
                            "VPP com máscara não efetiva (FC < 100 após corrigir a técnica);",
                            "VPP com máscara prolongada (o RN não retoma a respiração);",
                            "indicação de massagem cardíaca;",
                            "hérnia diafragmática que precisa de VPP (intubar e passar sonda gástrica logo)."
                        ] },
                        "<strong>Técnica:</strong> via oral, lâmina reta, elevar a lâmina (nunca alavanca). Cânula sem balonete; deixar à mão uma maior e outra menor. Cada tentativa dura no máximo 30 segundos; se falhar, voltar à VPP com máscara e tentar de novo após estabilizar.",
                        "<strong>Confirmar a posição:</strong> subida da FC, tórax expandindo, ausculta nas axilas e no estômago; o detector colorimétrico de CO₂ exalado confirma em menos de 10 segundos.",
                        "<strong>Após intubar:</strong> mesma frequência e pressão; iniciar a VPP com O₂ a 60% e ajustar pela SpO₂ (20% a cada 30 s). Reavaliar em 30 s: FC ≥ 100 e respiração regular → extubar."
                    ],
                    tabela: {
                        titulo: "Material e profundidade da cânula (Quadros 3 e 4)",
                        colunas: ["IG (semanas)", "Peso (g)", "Cânula (mm)", "Lâmina reta", "Marca no lábio (cm)"],
                        linhas: [
                            ["33 e 34", "1.500–1.800", "3,0", "0", "7,5"],
                            ["35 a 37", "1.900–2.400", "3,5", "1", "8,0"],
                            ["38 a 40", "2.500–3.100", "3,5", "1", "8,5"],
                            ["40 a 43", "3.200–4.200", "3,5 ou 4,0", "1", "9,0"]
                        ],
                        nota: "Cânula: 3,0 mm de 28 a 34 semanas (1.000–2.000 g); 3,5 mm de 35 a 38 semanas (2.000–3.000 g); 3,5 ou 4,0 mm acima de 38 semanas (> 3.000 g). Sonda traqueal 8 F (6 ou 8 F no menor). A ponta da cânula fica no terço médio da traqueia."
                    }
                },
                {
                    passo: 7,
                    titulo: "Massagem cardíaca",
                    icone: "❤️",
                    resumo: "FC < 60 bpm após 30 s de VPP por cânula com técnica adequada: 3:1 com O₂ a 100%.",
                    itens: [
                        "<strong>Indicação:</strong> FC < 60 bpm após 30 segundos de VPP por cânula traqueal com técnica adequada. Aumentar o O₂ para 100%.",
                        "<strong>Técnica:</strong> 2 polegares (sobrepostos ou justapostos) no terço inferior do esterno, logo abaixo da linha intermamilar, poupando o apêndice xifoide; os outros dedos envolvem o tórax.",
                        "<strong>Profundidade:</strong> 1/3 do diâmetro anteroposterior do tórax, deixando o tórax reexpandir por completo sem tirar os polegares.",
                        "<strong>Ritmo:</strong> 3 compressões para 1 ventilação: 90 compressões e 30 ventilações por minuto (120 eventos). Quem comprime fica atrás da cabeça do RN.",
                        "<strong>Reavaliar após 60 segundos:</strong> FC > 60 bpm → parar as compressões e manter a ventilação. FC < 60 → conferir cânula, vias aéreas, O₂ e técnica (Quadro 7) e indicar a adrenalina."
                    ]
                },
                {
                    passo: 8,
                    titulo: "Cateter umbilical e adrenalina",
                    icone: "💉",
                    resumo: "FC < 60 bpm apesar de VPP por cânula com O₂ a 100% e massagem por ≥ 60 s.",
                    itens: [
                        "<strong>Indicação:</strong> FC < 60 bpm apesar de VPP efetiva por cânula traqueal com O₂ a 100% e massagem cardíaca sincronizada por no mínimo 60 segundos.",
                        "<strong>Cateter venoso umbilical (eleição):</strong> cateter de lúmen único 3,5 ou 5,0 F, preenchido com SF, com torneira de 3 vias e seringa de 10 mL. Antissepsia, cadarço na base, cortar o cordão ~2 cm acima da base; a veia é a maior, de parede fina (perto de 12 h). Introduzir 3–4 cm após o ânulo, até refluir sangue; manter em posição periférica e cuidar da embolia gasosa.",
                        "<strong>Intraóssea:</strong> só se o cateter umbilical não for possível: face anteromedial da tíbia, 1–2 cm abaixo e medial à tuberosidade.",
                        "<strong>Adrenalina:</strong> sempre diluída em SF (1 mL da ampola + 9 mL de SF = 0,1 mg/mL). Pela veia, repetir a cada 3–5 minutos. Pela cânula, uma única vez, enquanto o cateter é passado.",
                        { alerta: "bicarbonato de sódio e naloxona não são recomendados na sala de parto." }
                    ],
                    remedios: ["adrenalina_rn_iv", "adrenalina_rn_tot"]
                },
                {
                    passo: 9,
                    titulo: "Expansor de volume",
                    icone: "🩸",
                    resumo: "Suspeita de hipovolemia: SF 0,9% 10 mL/kg em 5–10 min.",
                    itens: [
                        "<strong>Suspeitar de hipovolemia:</strong> FC não sobe com as outras medidas e/ou há perda de sangue ou sinais de choque (palidez, má perfusão, pulsos débeis): descolamento de placenta, laceração placentária, prolapso ou nó de cordão, sangramento pelo cordão.",
                        "<strong>Resposta esperada:</strong> aumento da FC e melhora dos pulsos e da palidez. Sem resposta: conferir tudo (seção abaixo) e então pode repetir 10 mL/kg.",
                        "<strong>Anemia fetal grave:</strong> concentrado de hemácias O negativo.",
                        { alerta: "cautela sem choque ou sem perda aguda de sangue: volume no RN com lesão miocárdica da asfixia pode piorar o quadro." }
                    ],
                    remedios: ["sf_expansao_rn"]
                },
                {
                    titulo: "Não melhora: o que conferir (a qualquer momento)",
                    icone: "⚠️",
                    resumo: "Cânula, obstrução, pressão, O₂, massagem, acesso, medicações, pneumotórax e tamponamento (Quadro 9).",
                    itens: [
                        "<strong>Cânula mal posicionada:</strong> marca em cm no lábio superior; expansão do tórax e ausculta bilateral.",
                        "<strong>Cânula obstruída:</strong> dobrada, posição da cabeça, excesso de secreção.",
                        "<strong>Pressão insuficiente:</strong> conexões entre interface, equipamento e gás; aumentar a pressão inspiratória.",
                        "<strong>O₂ insuficiente:</strong> fonte de O₂ e conexões com a Peça-T.",
                        "<strong>Massagem inadequada:</strong> local, frequência, ritmo e profundidade; liberação do tórax; sincronia com a VPP; posição da equipe.",
                        "<strong>Acesso e medicações:</strong> cateter umbilical com refluxo; adrenalina na dose certa e repetida a cada 3–5 min; SF se houve perda de volume.",
                        "<strong>Intercorrências:</strong> pneumotórax e tamponamento cardíaco."
                    ]
                },
                {
                    titulo: "Quando não iniciar e quando interromper",
                    icone: "⚖️",
                    resumo: "Na dúvida, reanimar. Sem resposta à reanimação avançada: discutir a interrupção aos 20 minutos.",
                    itens: [
                        "<strong>Não iniciar:</strong> no RN ≥34 semanas, só se coloca diante de anomalias congênitas letais ou potencialmente letais, com diagnóstico antenatal e decisão discutida com a família. Sem certeza ou sem chance de discutir com a família: reanimar conforme a diretriz.",
                        "<strong>Interromper:</strong> sem resposta às manobras avançadas (VPP com massagem e medicações), sugere-se discutir a interrupção 20 minutos após o nascimento. Nenhuma duração isolada prediz de forma consistente o óbito ou as sequelas.",
                        "<strong>Conforto:</strong> se a decisão for não reanimar, oferecer cuidado de conforto, com acolhimento e respeito aos aspectos culturais e religiosos da família."
                    ]
                }
            ]
        },
        {
            titulo: "Depois da reanimação: transporte e manutenção dos cuidados",
            icone: "🏠",
            cor: "#16a34a",
            secoes: [
                {
                    titulo: "Transporte para a unidade neonatal",
                    icone: "🚑",
                    resumo: "Só após estabilizar; nunca com FC < 100 bpm.",
                    itens: [
                        "<strong>Incubadora:</strong> pré-aquecida (35–37 °C), com touca; decúbito dorsal, sem inclinação, coxim sob as espáduas.",
                        "<strong>Cânula:</strong> se mantida, fixar com fitas longas até a região malar, no terço médio da traqueia; ventilador ou VMM-Peça-T com blender e cilindros de O₂ e ar.",
                        "<strong>CPAP no transporte:</strong> sonda orogástrica aberta; atenção ao pneumotórax.",
                        "<strong>Cateter umbilical:</strong> de preferência retirar antes do transporte, devagar; se mantido, fixar com curativo transparente.",
                        "<strong>Sempre:</strong> oximetria de pulso no trajeto e balão autoinflável disponível."
                    ]
                },
                {
                    titulo: "Família e debriefing",
                    icone: "🗣️",
                    resumo: "Conversar com a família e revisar o atendimento em equipe.",
                    itens: [
                        "<strong>Família:</strong> comunicação clara e respeitosa; a presença dos pais na reanimação é possível se houver condições e desejo da família.",
                        "<strong>Debriefing:</strong> após o atendimento, análise crítica estruturada do processo pela equipe.",
                        "<strong>Registro:</strong> anotar a temperatura à admissão na unidade neonatal ou no alojamento conjunto (indicador de qualidade) e o Apgar junto com os procedimentos feitos."
                    ]
                }
            ]
        }
    ],

    citacoes: { "SBP 2026": 0, "PRN-SBP": 0 },
    fontes: [
        "Almeida MFB, Guinsburg R; Coordenadores Estaduais e Grupo Executivo do PRN-SBP; Departamento de Neonatologia da SBP. Reanimação do recém-nascido ≥34 semanas em sala de parto: Diretrizes 2026 da Sociedade Brasileira de Pediatria. Rio de Janeiro: SBP, 2026. doi:10.25060/PRN-SBP-2026-1."
    ],
    revisao: "11/2026"
});
