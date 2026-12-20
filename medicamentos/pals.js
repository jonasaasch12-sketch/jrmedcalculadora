// =====================================================
// URGÊNCIA / PALS — cards com cat: "cat-pals"
// Cada remédio é um bloco só: card (nome, apresentação, cálculo e texto
// da receita) + "detalhes" (Indicação/Dose/Atenção abaixo do nome) +
// "ficha" (📋 Ficha completa padrão). Onde ele aparece no menu fica em
// medicamentos/menu.js.
// =====================================================
registrarMedicamentos({
    "atropina": {
        cat: "cat-pals", sub: "🚨 Parada / Arritmias (PALS)", 
        kw: "atropina bradicardia intubacao rsi pals", nome: "Atropina", apres: "Ampola 0,25 mg/mL",
        info: "<strong>Conduta (PALS):</strong> 0,02 mg/kg (Dose Máx: 0,5 mg). Tubo ET: 0,04 a 0,06 mg/kg.", badge: "Máx: 0,5 mg", recLabel: "Texto para copiar:",
        calc: (p) => { 
            // Trava de segurança: calcula 0.02 * peso, mas se passar de 0.5, ele trava em 0.5 mg
            let mgIV = Math.min((p * 0.02), 0.5); 
            
            // Converte a dose em mg para ml (usando a ampola de 0,25 mg/mL)
            let volIV = (mgIV / 0.25).toFixed(2); 

            /* Tubo endotraqueal (PALS): 0,04 a 0,06 mg/kg */
            let etA = (p * 0.04).toFixed(2), etB = (p * 0.06).toFixed(2);
            
            return { 
                v: volIV + " mL (IV/IO)", 
                r: `🚨 USO HOSPITALAR (BRADICARDIA)\n\nVIA IV / IO:\nAspirar ${volIV} mL de Atropina (0,25 mg/mL) -- equivalente a ${mgIV.toFixed(2)} mg.\nAdministrar em bolus.\n* Repetir uma vez, se necessário.\n* Dose única máxima estrita de 0,5 mg.\n\nVIA TUBO ENDOTRAQUEAL (ET):\nAdministrar ${etA} a ${etB} mg (0,04 a 0,06 mg/kg).` }; 
        },
        detalhes: {
            indicacao: "Bradicardia sintomática, incluindo a bradicardia vagal durante a intubação.",
            dose: "0,02 mg/kg IV/IO. Tubo endotraqueal: 0,04 a 0,06 mg/kg (PALS).",
            atencao: "Máximo 0,5 mg por dose."
        }
    },
    "adenosina_pals": {
        cat: "cat-pals", sub: "🚨 Parada / Arritmias (PALS)",
        kw: "adenosina taquicardia supraventricular tsv arritmia pals", nome: "Adenosina", apres: "Ampola 3 mg/mL",
        info: "<strong>Conduta:</strong> 1ª Dose: 0,1 mg/kg (Máx: 6mg). 2ª Dose: 0,2 mg/kg (Máx: 12mg).", badge: "Bolus Rápido", recLabel: "Texto para copiar:",
        calc: (p) => {
            let mg1 = Math.min((p * 0.1), 6);
            let mg2 = Math.min((p * 0.2), 12);
            return {
                v: (mg1 / 3).toFixed(1) + " mL (1ª Dose)",
                r: `🚨 USO HOSPITALAR (TAQUICARDIA SUPRAVENTRICULAR)\n\n1ª DOSE (0,1 mg/kg):\nAspirar ${(mg1 / 3).toFixed(1)} mL de Adenosina (3 mg/mL).\nAdministrar em BOLUS IV/IO RÁPIDO (sem ET), seguido imediatamente de lavagem (flush) com solução salina.\n\n2ª DOSE SE NECESSÁRIA (0,2 mg/kg):\nAspirar ${(mg2 / 3).toFixed(1)} mL de Adenosina.\nBolus IV/IO rápido + flush salino.`
            };
        },
        detalhes: {
            indicacao: "Taquicardia supraventricular (TSV).",
            dose: "1ª dose: 0,1 mg/kg (máx. 6 mg). 2ª dose: 0,2 mg/kg (máx. 12 mg).",
            atencao: "Fazer em acesso próximo ao coração, com monitor ligado. Não usar via endotraqueal."
        }
    },
    "amiodarona_pals": {
        cat: "cat-pals", sub: "🚨 Parada / Arritmias (PALS)",
        kw: "amiodarona taquiarritmia fibrilacao pals", nome: "Amiodarona", apres: "Ampola 50 mg/mL",
        info: "<strong>Conduta:</strong> 5 mg/kg em 20 a 60 min. Repetir até 15 mg/kg. (Máx: 300 mg).", badge: "Máx: 300 mg", recLabel: "Texto para copiar:",
        calc: (p) => {
            let mg = Math.min((p * 5), 300);
            return {
                v: (mg / 50).toFixed(1) + " mL",
                r: `🚨 USO HOSPITALAR (TAQUIARRITMIAS)\n\nAspirar ${(mg / 50).toFixed(1)} mL de Amiodarona (50 mg/mL) -- equivalente a ${mg.toFixed(0)} mg.\nDiluir em SG 5% e infundir durante 20 a 60 minutos.\n\nATENÇÃO: Monitorar ECG e Pressão Arterial (Meia-vida muito longa).`
            };
        },
        detalhes: {
            indicacao: "Taquiarritmias e FV/TV sem pulso.",
            dose: "5 mg/kg em 20 a 60 min. Pode repetir até 15 mg/kg.",
            atencao: "Máximo 300 mg por dose. Monitorar ECG e PA. Não associar com procainamida."
        }
    },
    "epinefrina_pals": {
        cat: "cat-pals", sub: "🚨 Parada / Arritmias (PALS)",
        kw: "epinefrina adrenalina parada cardiaca choque pals", nome: "Epinefrina (Adrenalina)", apres: "Ampola 1 mg/mL",
        info: "<strong>Conduta IV/IO:</strong> 0,01 mg/kg (Dose Máx: 1 mg). Repetir 3 a 5 min.", badge: "Diluição 1:10.000", recLabel: "Texto para copiar:",
        calc: (p) => {
            let mgIV = Math.min((p * 0.01), 1.0);
            let volDiluida = (mgIV / 0.1).toFixed(1); // 1:10.000 = 0.1 mg/mL
            let mgET = Math.min((p * 0.1), 2.5);
            return {
                v: volDiluida + " mL (Diluída)",
                r: `🚨 USO HOSPITALAR (PARADA CARDÍACA / CHOQUE)\n\nVIA IV/IO (DILUIÇÃO 1:10.000):\nDiluir 1 ampola (1 mL) em 9 mL de Água Destilada (Concentração final: 0,1 mg/mL).\nFazer ${volDiluida} mL dessa solução. Repetir a cada 3 a 5 minutos, se necessário.\n\nVIA TUBO ENDOTRAQUEAL (PURA 1:1.000):\nAspirar ${mgET.toFixed(1)} mL puros e administrar via ET.`
            };
        },
        detalhes: {
            indicacao: "Parada cardiorrespiratória e choque.",
            dose: "IV/IO: 0,01 mg/kg, de 3 a 5 min. Tubo endotraqueal: 0,1 mg/kg.",
            atencao: "Máximo IV/IO 1 mg por dose. Conferir a diluição antes de aplicar."
        }
    },
    "sepse_expansao": {
        cat: "cat-pals", sub: "🏥 Uso Hospitalar (Choque Séptico)",
        kw: "sepse choque septico expansao volemica bolus cristaloide ringer lactato soro fisiologico ressuscitacao volume",
        nome: "Expansão na Sepse / Choque Séptico (Cristaloide)", apres: "Ringer lactato (preferir) ou SF 0,9%",
        info: "<strong>Conduta (SSC 2020):</strong> bolus de 10 a 20 mL/kg com reavaliação após cada um; até 40 a 60 mL/kg na 1ª hora onde há UTI.", badge: "Máx: 1.000 mL por bolus", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* Surviving Sepsis Campaign pediátrica 2020: 10-20 mL/kg por bolus, até 40-60 mL/kg na 1ª hora (com UTI), parando se sobrecarga. Sem UTI: só se hipotensão, até 40 mL/kg na 1ª hora. Cristaloide balanceado preferido. Teto do app: 1.000 mL por bolus (adulto). */
            let b10 = Math.min(p * 10, 1000), b20 = Math.min(p * 20, 1000);
            let h40 = p * 40, h60 = p * 60;
            return { v: `${b10.toFixed(0)}–${b20.toFixed(0)} mL por bolus`, r: `VIA ENDOVENOSA (SEPSE / CHOQUE SÉPTICO - EXPANSÃO)\n\nRINGER LACTATO (OU SF 0,9%) ${b10.toFixed(0)} A ${b20.toFixed(0)} ML (10 A 20 ML/KG) EV EM BOLUS, EM 5 A 20 MINUTOS.\nREAVALIAR APÓS CADA BOLUS (PERFUSÃO, FC, PA, FÍGADO, CREPITAÇÕES, SpO2).\nREPETIR SE MÁ PERFUSÃO E SEM SINAIS DE SOBRECARGA, ATÉ ${h40.toFixed(0)} A ${h60.toFixed(0)} ML (40 A 60 ML/KG) NA 1ª HORA (ONDE HÁ UTI).\n\nPARAR SE: CREPITAÇÕES, HEPATOMEGALIA, PIORA DA SpO2 OU DO DESCONFORTO RESPIRATÓRIO.\nSEM UTI DISPONÍVEL: SÓ FAZER BOLUS SE HIPOTENSÃO (ATÉ ${h40.toFixed(0)} ML NA 1ª HORA); SEM HIPOTENSÃO, MANTER SÓ A HIDRATAÇÃO DE MANUTENÇÃO.` };
        },
        detalhes: {
            indicacao: "Sepse com má perfusão ou choque séptico.",
            dose: "10 a 20 mL/kg EV por bolus, reavaliando após cada um; até 40 a 60 mL/kg na 1ª hora onde há UTI.",
            atencao: "Preferir cristaloide balanceado (Ringer lactato). Parar se sobrecarga (crepitações, hepatomegalia). Sem UTI e sem hipotensão: não fazer bolus (SSC 2020). Teto do app: 1.000 mL por bolus."
        },
        ficha: {
            indicacoes: "Ressuscitação volêmica na sepse com má perfusão e no choque séptico.",
            dose: "Com UTI disponível: 10-20 mL/kg por bolus, até 40-60 mL/kg na 1ª hora, guiado pela perfusão e parando se sobrecarga\nSem UTI e sem hipotensão: não fazer bolus; manter hidratação de manutenção\nSem UTI e com hipotensão: até 40 mL/kg na 1ª hora (10-20 mL/kg por bolus)",
            doseMaxima: "Teto do app: 1.000 mL por bolus.",
            apresentacoes: "Ringer lactato (cristaloide balanceado, preferido) ou SF 0,9%.",
            via: "Endovenosa ou intraóssea.",
            alertasPediatricos: "Não usar albumina na ressuscitação inicial, nem amidos ou gelatinas (SSC 2020). Reavaliar após cada bolus: a hipotensão é sinal tardio na criança.",
            fonteRevisao: "Weiss SL et al. Surviving Sepsis Campaign International Guidelines for the Management of Septic Shock and Sepsis-Associated Organ Dysfunction in Children. Pediatr Crit Care Med 2020;21(2):e52-e106. doi:10.1097/PCC.0000000000002198"
        }
    },
    "cef_sepse": {
        cat: "cat-pals", sub: "🏥 Uso Hospitalar (Choque Séptico)",
        kw: "ceftriaxona rocefin sepse choque septico antibiotico empirico endovenoso",
        nome: "Ceftriaxona EV (Sepse)", apres: "FA 1 g (+ 10 mL AD = 100 mg/mL)",
        info: "<strong>Conduta (Whitebook):</strong> 100 mg/kg/dia EV de 12/12 ou 24/24h. Máx. 4 g/dia.", badge: "Máx: 4 g/dia", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* Whitebook (Sepse em Pediatria, 02/2026): 100 mg/kg/dia EV de 12/12 ou 24/24 h, máx. 4.000 mg/dia. FA 1 g em 10 mL de AD = 100 mg/mL. */
            let d12 = Math.min(p * 50, 2000), d24 = Math.min(p * 100, 4000);
            return { v: `${(d12 / 100).toFixed(1)} mL 12/12h`, r: `VIA ENDOVENOSA (SEPSE - ANTIBIÓTICO)\n\nCEFTRIAXONA 1 G (RECONSTITUIR EM 10 ML DE AD = 100 MG/ML)\nFAZER ${(d12 / 100).toFixed(1)} ML (${d12.toFixed(0)} MG) EV DE 12/12 HORAS\nOU ${(d24 / 100).toFixed(1)} ML (${d24.toFixed(0)} MG) EV DE 24/24 HORAS.\nDILUIR EM SF 0,9% OU SG 5% E CORRER EM 30 MINUTOS.\n\nDOSE MÁXIMA: 4 G POR DIA.` };
        },
        detalhes: {
            indicacao: "Sepse e choque séptico: antibiótico empírico (associado conforme idade e foco).",
            dose: "100 mg/kg/dia EV de 12/12 ou 24/24 horas.",
            atencao: "Máximo 4 g/dia. No choque séptico, fazer na 1ª hora. Não misturar com soluções com cálcio (Ringer) no mesmo acesso."
        },
        ficha: {
            indicacoes: "Antibioticoterapia empírica da sepse (crianças > 1 mês), em associação conforme o esquema.",
            dose: "100 mg/kg/dia EV de 12/12 ou 24/24 horas",
            doseMaxima: "4.000 mg/dia.",
            apresentacoes: "Frasco-ampola 1 g.",
            via: "Endovenosa.",
            reconstituicao: "1 g em 10 mL de água destilada (100 mg/mL).",
            alertasPediatricos: "Tempo de tratamento costuma variar de 7 a 10 dias, conforme o foco e a evolução.",
            fonteRevisao: "Whitebook (Afya) - Sepse em Pediatria (Prescrição Hospitalar), atualizado em 12/02/2026."
        }
    },
    "adrenalina_sepse": {
        cat: "cat-pals", sub: "🏥 Uso Hospitalar (Choque Séptico)",
        kw: "adrenalina epinefrina infusao continua droga vasoativa amina choque septico sepse vasopressor",
        nome: "Adrenalina Contínua (Choque Séptico)", apres: "Ampola 1 mg/mL · solução 10 mcg/mL",
        info: "<strong>Conduta (Whitebook):</strong> 0,05 a 0,3 mcg/kg/min (0,3 a 1,8 mL/kg/h). Máx. 1 mcg/kg/min (6 mL/kg/h).", badge: "Máx: 1 mcg/kg/min", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* Whitebook (Sepse em Pediatria, 02/2026): 1 mL de adrenalina 1 mg/mL + 99 mL SG 5% = 10 mcg/mL; 0,05-0,3 mcg/kg/min = 0,3-1,8 mL/kg/h; máx. 1 mcg/kg/min = 6 mL/kg/h. mL/h = mcg/kg/min x peso x 6. */
            let t = d => (d * p * 6).toFixed(1);
            return { v: `${t(0.05)}–${t(0.3)} mL/h`, r: `VIA ENDOVENOSA (CHOQUE SÉPTICO - INFUSÃO CONTÍNUA)\n\nSOLUÇÃO: ADRENALINA 1 MG/ML 1 ML + SG 5% 99 ML (TOTAL 100 ML = 10 MCG/ML).\nVELOCIDADES NA BIC:\n • 0,05 MCG/KG/MIN: ${t(0.05)} ML/H\n • 0,1 MCG/KG/MIN: ${t(0.1)} ML/H\n • 0,2 MCG/KG/MIN: ${t(0.2)} ML/H\n • 0,3 MCG/KG/MIN: ${t(0.3)} ML/H\n • 0,5 MCG/KG/MIN: ${t(0.5)} ML/H\n • 1 MCG/KG/MIN (MÁXIMO): ${t(1)} ML/H\n\nTITULAR PELA PERFUSÃO E PELA PA. PODE SER INICIADA EM ACESSO PERIFÉRICO.` };
        },
        detalhes: {
            indicacao: "Choque séptico que persiste após a expansão volêmica (preferida no choque frio / baixo débito).",
            dose: "0,05 a 0,3 mcg/kg/min (0,3 a 1,8 mL/kg/h da solução de 10 mcg/mL).",
            atencao: "Máximo 1 mcg/kg/min (6 mL/kg/h). Pode começar em acesso periférico ou intraósseo. Monitorar ECG, PA, glicemia e lactato."
        },
        ficha: {
            indicacoes: "Choque séptico (amina vasoativa), isolada ou associada à noradrenalina.",
            dose: "0,05-0,3 micrograma/kg/minuto EV em infusão contínua",
            doseMaxima: "1 micrograma/kg/minuto (6 mL/kg/hora na diluição padrão).",
            apresentacoes: "Ampola 1 mg/mL.",
            via: "Endovenosa (periférica ou central) ou intraóssea, em BIC.",
            diluicao: "1 mL de adrenalina + 99 mL de SG 5% (10 microgramas/mL).",
            infusao: "Contínua: 0,3-1,8 mL/kg/hora.",
            fonteRevisao: "Whitebook (Afya) - Sepse em Pediatria (Prescrição Hospitalar), atualizado em 12/02/2026."
        }
    },
    "nora_sepse": {
        cat: "cat-pals", sub: "🏥 Uso Hospitalar (Choque Séptico)",
        kw: "noradrenalina norepinefrina infusao continua droga vasoativa amina choque septico quente sepse vasopressor",
        nome: "Noradrenalina Contínua (Choque Séptico)", apres: "Ampola 2 mg/mL (= 1 mg/mL base) · solução 8 mcg/mL",
        info: "<strong>Conduta (Whitebook):</strong> 0,05 a 0,1 mcg/kg/min (0,375 a 0,75 mL/kg/h); Whitebook cita dose usual de até 2 mcg/kg/min.", badge: "Ver faixa", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* Whitebook (Sepse em Pediatria, 02/2026): 2 mL de noradrenalina (2 mg/mL = 1 mg/mL base) + 248 mL SG 5% = 8 mcg/mL; 0,05-0,1 mcg/kg/min = 0,375-0,75 mL/kg/h; "dose usual" 2 mcg/kg/min = 15 mL/kg/h. mL/h = mcg/kg/min x peso x 60 / 8. */
            let t = d => (d * p * 7.5).toFixed(1);
            return { v: `${t(0.05)}–${t(0.1)} mL/h`, r: `VIA ENDOVENOSA (CHOQUE SÉPTICO - INFUSÃO CONTÍNUA)\n\nSOLUÇÃO: NORADRENALINA 2 MG/ML (1 MG/ML BASE) 2 ML + SG 5% 248 ML (TOTAL 250 ML = 8 MCG/ML).\nVELOCIDADES NA BIC:\n • 0,05 MCG/KG/MIN: ${t(0.05)} ML/H\n • 0,1 MCG/KG/MIN: ${t(0.1)} ML/H\n • 0,2 MCG/KG/MIN: ${t(0.2)} ML/H\n • 0,5 MCG/KG/MIN: ${t(0.5)} ML/H\n • 1 MCG/KG/MIN: ${t(1)} ML/H\n • 2 MCG/KG/MIN: ${t(2)} ML/H\n\nTITULAR PELA PA E PELA PERFUSÃO. PODE SER INICIADA EM ACESSO PERIFÉRICO.` };
        },
        detalhes: {
            indicacao: "Choque séptico que persiste após a expansão volêmica (preferida no choque quente / vasodilatado).",
            dose: "0,05 a 0,1 mcg/kg/min (0,375 a 0,75 mL/kg/h da solução de 8 mcg/mL), titulando; Whitebook cita dose usual de até 2 mcg/kg/min (15 mL/kg/h).",
            atencao: "Pode começar em acesso periférico ou intraósseo. Monitorar PA, perfusão e extravasamento."
        },
        ficha: {
            indicacoes: "Choque séptico (amina vasoativa), isolada ou associada à adrenalina.",
            dose: "0,05-0,1 micrograma/kg/minuto EV em infusão contínua\nDose usual (Whitebook): 2 microgramas/kg/minuto (15 mL/kg/hora na diluição padrão)",
            apresentacoes: "Ampola 2 mg/mL de hemitartarato (= 1 mg/mL de noradrenalina base).",
            via: "Endovenosa (periférica ou central) ou intraóssea, em BIC.",
            diluicao: "2 mL de noradrenalina + 248 mL de SG 5% (8 microgramas/mL).",
            infusao: "Contínua: 0,375-0,75 mL/kg/hora.",
            fonteRevisao: "Whitebook (Afya) - Sepse em Pediatria (Prescrição Hospitalar), atualizado em 12/02/2026."
        }
    },
    "hidrocortisona_sepse": {
        cat: "cat-pals", sub: "🏥 Uso Hospitalar (Choque Séptico)",
        kw: "hidrocortisona solucortef corticoide choque septico refratario insuficiencia adrenal sepse",
        nome: "Hidrocortisona EV (Choque Séptico)", apres: "FA 100 mg (+ 2 mL AD = 50 mg/mL)",
        info: "<strong>Conduta (Whitebook):</strong> 100 mg/m²/dia EV de 6/6h.", badge: "", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* Whitebook (Sepse em Pediatria, 02/2026): 100 mg/m2/dia EV de 6/6 h. Superfície corporal estimada pelo peso: (4 x peso + 7) / (peso + 90). FA 100 mg em 2 mL de AD = 50 mg/mL. */
            let sc = (4 * p + 7) / (p + 90), dia = 100 * sc, dose = dia / 4;
            return { v: `${dose.toFixed(1)} mg 6/6h`, r: `VIA ENDOVENOSA (CHOQUE SÉPTICO)\n\nHIDROCORTISONA 100 MG (RECONSTITUIR EM 2 ML DE AD = 50 MG/ML)\nFAZER ${(dose / 50).toFixed(2)} ML (${dose.toFixed(1)} MG) EV DE 6/6 HORAS.\n\n(100 MG/M²/DIA; SUPERFÍCIE CORPORAL ESTIMADA ${sc.toFixed(2)} M² = ${dia.toFixed(0)} MG/DIA)` };
        },
        detalhes: {
            indicacao: "Choque séptico refratário a volume e vasoativo; uso crônico de corticoide ou suspeita de insuficiência adrenal.",
            dose: "100 mg/m²/dia EV de 6/6 horas (superfície corporal estimada pelo peso).",
            atencao: "A SSC 2020 não recomenda se o choque respondeu a volume e vasoativo. Se tiver a altura, conferir a superfície corporal (Mosteller)."
        },
        ficha: {
            indicacoes: "Choque séptico refratário a catecolaminas; insuficiência adrenal.",
            dose: "100 mg/m²/dia EV de 6/6 horas",
            apresentacoes: "Frasco-ampola 100 mg.",
            via: "Endovenosa.",
            reconstituicao: "100 mg em 2 mL de água destilada (50 mg/mL).",
            alertasPediatricos: "O app estima a superfície corporal pelo peso: (4 x peso + 7) / (peso + 90).",
            fonteRevisao: "Whitebook (Afya) - Sepse em Pediatria (Prescrição Hospitalar), atualizado em 12/02/2026."
        }
    },
    "amp_neo_sepse": {
        cat: "cat-pals", sub: "🏥 Uso Hospitalar (Sepse Neonatal)",
        kw: "ampicilina recem nascido neonato neonatal sepse neonatal meningite idade gestacional dias de vida",
        nome: "Ampicilina EV (Sepse Neonatal)", apres: "FA 1 g (+ 10 mL AD = 100 mg/mL)",
        info: "<strong>Conduta (Whitebook):</strong> dose pela idade gestacional, dias de vida e doença do SNC (ver receita).", badge: "Neonatal", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { /* trava de idade (faixa da fonte do card) */ if (i !== "" && parseFloat(i) > 0.0767) return { v: "> 28 dias", r: "ATENÇÃO: dose de sepse neonatal (Whitebook) só até 28 dias de vida. Acima disso, usar o card da sepse/infecção da idade." }; 
            /* Whitebook (Sepse em Pediatria, 02/2026). Sem doença do SNC: IG <= 34 sem: <= 7 d 50 mg/kg/dose 12/12h; 8-28 d 75 mg/kg/dose 12/12h; IG > 34 sem: 50 mg/kg/dose 8/8h. Com doença do SNC: <= 7 d 200-300 mg/kg/dia 8/8h; > 7 d 300 mg/kg/dia 6/6h. FA 1 g em 10 mL = 100 mg/mL. */
            let d = mg => `${mg.toFixed(0)} MG = ${(mg / 100).toFixed(2)} ML`;
            return { v: `${(p * 50 / 100).toFixed(2)} mL (50 mg/kg)`, r: `VIA ENDOVENOSA (SEPSE NEONATAL)\n\nAMPICILINA 1 G (RECONSTITUIR EM 10 ML DE AD = 100 MG/ML)\n\nSEM DOENÇA DO SNC:\n • IG ≤ 34 SEMANAS E ≤ 7 DIAS DE VIDA: ${d(p * 50)} (50 MG/KG/DOSE) EV DE 12/12 HORAS\n • IG ≤ 34 SEMANAS E 8 A 28 DIAS: ${d(p * 75)} (75 MG/KG/DOSE) EV DE 12/12 HORAS\n • IG > 34 SEMANAS: ${d(p * 50)} (50 MG/KG/DOSE) EV DE 8/8 HORAS\n\nCOM DOENÇA DO SNC (MENINGITE):\n • ≤ 7 DIAS DE VIDA: ${d(p * 200 / 3)} A ${d(p * 100)} (200 A 300 MG/KG/DIA) EV DE 8/8 HORAS\n • > 7 DIAS DE VIDA: ${d(p * 75)} (300 MG/KG/DIA) EV DE 6/6 HORAS` };
        },
        detalhes: {
            indicacao: "Sepse neonatal (com gentamicina ± cefotaxima, conforme o esquema).",
            dose: "Sem doença do SNC: IG ≤ 34 sem: ≤ 7 dias 50 mg/kg/dose 12/12h; 8–28 dias 75 mg/kg/dose 12/12h. IG > 34 sem: 50 mg/kg/dose 8/8h. Com doença do SNC: ≤ 7 dias 200–300 mg/kg/dia 8/8h; > 7 dias 300 mg/kg/dia 6/6h.",
            atencao: "Escolher a linha da receita pela idade gestacional, pelos dias de vida e pela presença de meningite."
        },
        ficha: {
            indicacoes: "Sepse neonatal (esquemas A, B e C do Whitebook).",
            dose: "Neonatos sem doença do SNC, ≤ 34 semanas de IG: ≤ 7 dias de vida 50 mg/kg/dose EV de 12/12 horas; 8-28 dias 75 mg/kg/dose EV de 12/12 horas\nNeonatos sem doença do SNC, > 34 semanas de IG: 50 mg/kg/dose EV de 8/8 horas\nNeonatos com doença do SNC: ≤ 7 dias de vida 200-300 mg/kg/dia EV de 8/8 horas; > 7 dias 300 mg/kg/dia EV de 6/6 horas",
            apresentacoes: "Frasco-ampola 1 g.",
            via: "Endovenosa.",
            reconstituicao: "1 g em 10 mL de água destilada (100 mg/mL).",
            fonteRevisao: "Whitebook (Afya) - Sepse em Pediatria (Prescrição Hospitalar, Posologia dos Antibióticos), atualizado em 12/02/2026."
        }
    },
    "genta_neo_sepse": {
        cat: "cat-pals", sub: "🏥 Uso Hospitalar (Sepse Neonatal)",
        kw: "gentamicina recem nascido neonato neonatal sepse neonatal idade gestacional dias de vida aminoglicosideo",
        nome: "Gentamicina EV (Sepse Neonatal e Lactente)", apres: "Ampola 40 mg/mL",
        info: "<strong>Conduta (Whitebook):</strong> 4 a 5 mg/kg/dose com intervalo pela idade gestacional e dias de vida; > 28 dias: 2–2,5 mg/kg/dose 8/8h.", badge: "Neonatal", recLabel: "Texto para selecionar e copiar:",
        calc: (p) => {
            /* Whitebook (Sepse em Pediatria, 02/2026). Ampola 40 mg/mL. IG < 30 sem: <= 14 d 5 mg/kg 48/48h; > 14 d 5 mg/kg 36/36h. IG 30-34: <= 14 d 5 mg/kg 36/36h; > 14 d 5 mg/kg 24/24-36/36h. IG >= 35: <= 7 d 4 mg/kg 24/24h; > 7 d 5 mg/kg 24/24h. > 28 dias: 2-2,5 mg/kg/dose 8/8h ou 4,5-7,5 mg/kg/dia 24/24h. */
            let d = mg => `${(mg / 40).toFixed(2)} ML (${mg.toFixed(1)} MG)`;
            return { v: `${(p * 5 / 40).toFixed(2)} mL (5 mg/kg)`, r: `VIA ENDOVENOSA (SEPSE NEONATAL / LACTENTE)\n\nGENTAMICINA 40 MG/ML\n\nIG < 30 SEMANAS:\n • ≤ 14 DIAS DE VIDA: ${d(p * 5)} (5 MG/KG/DOSE) EV DE 48/48 HORAS\n • > 14 DIAS: ${d(p * 5)} (5 MG/KG/DOSE) EV DE 36/36 HORAS\n\nIG 30 A 34 SEMANAS:\n • ≤ 14 DIAS DE VIDA: ${d(p * 5)} (5 MG/KG/DOSE) EV DE 36/36 HORAS\n • > 14 DIAS: ${d(p * 5)} (5 MG/KG/DOSE) EV DE 24/24 A 36/36 HORAS\n\nIG ≥ 35 SEMANAS:\n • ≤ 7 DIAS DE VIDA: ${d(p * 4)} (4 MG/KG/DOSE) EV DE 24/24 HORAS\n • > 7 DIAS: ${d(p * 5)} (5 MG/KG/DOSE) EV DE 24/24 HORAS\n\n> 28 DIAS DE VIDA:\n • ${d(p * 2)} A ${d(p * 2.5)} (2 A 2,5 MG/KG/DOSE) EV DE 8/8 HORAS\n • OU ${d(p * 4.5)} A ${d(p * 7.5)} (4,5 A 7,5 MG/KG/DIA) EV DE 24/24 HORAS` };
        },
        detalhes: {
            indicacao: "Sepse neonatal (com ampicilina) e sepse de foco abdominal ou urinário em 1 a 3 meses (com ceftriaxona).",
            dose: "IG < 30 sem: 5 mg/kg/dose 48/48h (≤ 14 dias) ou 36/36h (> 14 dias). IG 30–34 sem: 5 mg/kg/dose 36/36h (≤ 14 dias) ou 24/24–36/36h. IG ≥ 35 sem: 4 mg/kg/dose 24/24h (≤ 7 dias) ou 5 mg/kg/dose 24/24h. > 28 dias: 2–2,5 mg/kg/dose 8/8h ou 4,5–7,5 mg/kg/dia 24/24h.",
            atencao: "Escolher a linha pela idade gestacional e pelos dias de vida. Nefro e ototóxica: vigiar diurese e função renal."
        },
        ficha: {
            indicacoes: "Sepse neonatal e do lactente (esquemas A, B, C e F do Whitebook).",
            dose: "IG < 30 semanas: ≤ 14 dias de vida 0,125 mL/kg/dose (5 mg/kg/dose) EV de 48/48 horas; > 14 dias 0,125 mL/kg/dose EV de 36/36 horas\nIG 30-34 semanas: ≤ 14 dias 0,125 mL/kg/dose EV de 36/36 horas; > 14 dias 0,125 mL/kg/dose EV de 24/24-36/36 horas\nIG ≥ 35 semanas: ≤ 7 dias 0,1 mL/kg/dose (4 mg/kg/dose) EV de 24/24 horas; > 7 dias 0,125 mL/kg/dose (5 mg/kg/dose) EV de 24/24 horas\n> 28 dias de vida: 0,05-0,06 mL/kg/dose (2-2,5 mg/kg/dose) EV de 8/8 horas ou 0,11-0,19 mL/kg/dia (4,5-7,5 mg/kg/dia) EV de 24/24 horas",
            apresentacoes: "Ampola 40 mg/mL.",
            via: "Endovenosa.",
            fonteRevisao: "Whitebook (Afya) - Sepse em Pediatria (Prescrição Hospitalar, Posologia dos Antibióticos), atualizado em 12/02/2026."
        }
    },
    "cefotax_neo_sepse": {
        cat: "cat-pals", sub: "🏥 Uso Hospitalar (Sepse Neonatal)",
        kw: "cefotaxima claforan recem nascido neonato neonatal sepse neonatal meningite",
        nome: "Cefotaxima EV (Sepse Neonatal)", apres: "FA 500 mg (+ 5 mL AD = 100 mg/mL)",
        info: "<strong>Conduta (Whitebook):</strong> < 1 semana: 50–100 mg/kg/dia 12/12h; 1–4 semanas: 75–150 mg/kg/dia 8/8h.", badge: "Neonatal", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => { /* trava de idade (faixa da fonte do card) */ if (i !== "" && parseFloat(i) > 0.0767) return { v: "> 28 dias", r: "ATENÇÃO: dose de sepse neonatal (Whitebook) só até 28 dias de vida. Acima disso, usar o card da sepse/infecção da idade." }; 
            /* Whitebook (Sepse em Pediatria, 02/2026): neonatos < 1 semana 50-100 mg/kg/dia EV de 12/12h; 1-4 semanas 75-150 mg/kg/dia EV de 8/8h. FA 500 mg em 5 mL de AD = 100 mg/mL. */
            let d = mg => `${mg.toFixed(0)} MG = ${(mg / 100).toFixed(2)} ML`;
            return { v: `${(p * 25 / 100).toFixed(2)}–${(p * 50 / 100).toFixed(2)} mL 12/12h`, r: `VIA ENDOVENOSA (SEPSE NEONATAL)\n\nCEFOTAXIMA 500 MG (RECONSTITUIR EM 5 ML DE AD = 100 MG/ML)\n\n • < 1 SEMANA DE VIDA: ${d(p * 25)} A ${d(p * 50)} (50 A 100 MG/KG/DIA) EV DE 12/12 HORAS\n • 1 A 4 SEMANAS DE VIDA: ${d(p * 25)} A ${d(p * 50)} (75 A 150 MG/KG/DIA) EV DE 8/8 HORAS` };
        },
        detalhes: {
            indicacao: "Sepse neonatal com ampicilina + gentamicina (esquemas B e C), principalmente se suspeita de meningite.",
            dose: "< 1 semana de vida: 50–100 mg/kg/dia EV de 12/12h. 1–4 semanas: 75–150 mg/kg/dia EV de 8/8h.",
            atencao: "Escolher a linha pelos dias de vida. Na meningite, usar o topo da faixa."
        },
        ficha: {
            indicacoes: "Sepse neonatal (esquemas B e C do Whitebook).",
            dose: "Neonatos < 1 semana de vida: 50-100 mg/kg/dia EV de 12/12 horas\nNeonatos com 1-4 semanas de vida: 75-150 mg/kg/dia EV de 8/8 horas",
            apresentacoes: "Frasco-ampola 500 mg.",
            via: "Endovenosa.",
            reconstituicao: "500 mg em 5 mL de água destilada (100 mg/mL).",
            fonteRevisao: "Whitebook (Afya) - Sepse em Pediatria (Prescrição Hospitalar, Posologia dos Antibióticos), atualizado em 12/02/2026."
        }
    },
    "aciclovir_sepse": {
        cat: "cat-pals", sub: "🏥 Uso Hospitalar (Sepse Neonatal)",
        kw: "aciclovir encefalite herpetica herpes recem nascido neonato sepse alteracao do snc antiviral",
        nome: "Aciclovir EV (Sepse com Encefalite)", apres: "FA 250 mg (+ 10 mL AD = 25 mg/mL)",
        info: "<strong>Conduta (Whitebook):</strong> neonatos 20 mg/kg/dose 8/8h; > 28 dias 10–15 mg/kg/dose 8/8h, por 21 dias.", badge: "21 dias", recLabel: "Texto para selecionar e copiar:",
        calc: (p, i) => {
            /* Whitebook (Sepse em Pediatria, 02/2026): neonatos 20 mg/kg/dose EV de 8/8h por 21 dias; > 28 dias 10-15 mg/kg/dose EV de 8/8h por 21 dias. FA 250 mg + 10 mL de AD = 25 mg/mL; diluir em SF 0,9% a 5 mg/mL e infundir em 1 hora. */
            let d = mg => `${(mg / 25).toFixed(1)} ML (${mg.toFixed(0)} MG), DILUIR EM SF 0,9% ATÉ ${Math.ceil(mg / 5)} ML`;
            let neo = i !== "" && parseFloat(i) < 0.08;
            let v = neo ? `${(p * 20 / 25).toFixed(1)} mL (20 mg/kg)` : `${(p * 10 / 25).toFixed(1)}–${(p * 15 / 25).toFixed(1)} mL`;
            return { v: v, r: `VIA ENDOVENOSA (SEPSE COM ALTERAÇÃO DO SNC / ENCEFALITE)\n\nACICLOVIR 250 MG (RECONSTITUIR CADA FA EM 10 ML DE AD = 25 MG/ML)\n\n • NEONATOS (ATÉ 28 DIAS): ${d(p * 20)} (20 MG/KG/DOSE) EV DE 8/8 HORAS\n • > 28 DIAS DE VIDA: ${d(p * 10)} A ${d(p * 15)} (10 A 15 MG/KG/DOSE) EV DE 8/8 HORAS\n\nINFUNDIR EM 1 HORA. TRATAR POR 21 DIAS. MANTER BOA HIDRATAÇÃO.` };
        },
        detalhes: {
            indicacao: "Sepse com alteração do SNC, coma ou sinais de encefalite (esquemas C, G e J do Whitebook).",
            dose: "Neonatos: 20 mg/kg/dose EV de 8/8h. > 28 dias de vida: 10–15 mg/kg/dose EV de 8/8h. Por 21 dias.",
            atencao: "Infundir em 1 hora, diluído a 5 mg/mL. Manter boa hidratação (risco de lesão renal)."
        },
        ficha: {
            indicacoes: "Sepse com alteração do SNC, coma ou sinais de encefalite (cobertura de herpes).",
            dose: "Neonatos: 20 mg/kg/dose EV de 8/8 horas por 21 dias\n> 28 dias de vida: 10-15 mg/kg/dose EV de 8/8 horas por 21 dias",
            apresentacoes: "Frasco-ampola 250 mg.",
            via: "Endovenosa.",
            reconstituicao: "250 mg em 10 mL de água destilada (25 mg/mL).",
            diluicao: "SF 0,9% até 5 mg/mL.",
            infusao: "1 hora.",
            fonteRevisao: "Whitebook (Afya) - Sepse em Pediatria (Prescrição Hospitalar, Posologia dos Antibióticos), atualizado em 12/02/2026."
        }
    },
    "glicose_pals": {
        cat: "cat-pals", sub: "🚨 Parada / Arritmias (PALS)",
        kw: "glicose hipoglicemia d10w d25w d50w bolus pals", nome: "Glicose (Bolus Hipoglicemia)", apres: "Ampolas a 10%, 25% ou 50%",
        info: "<strong>Conduta:</strong> 0,5 a 1 g/kg. Escolher a concentração conforme a idade.", badge: "Bolus Rápido", recLabel: "Texto para copiar:",
        calc: (p) => {
            return {
                v: "Ver Receita",
                r: `🚨 USO HOSPITALAR (HIPOGLICEMIA - BOLUS DE 0,5 A 1 g/kg)\n\n• RECÉM-NASCIDOS (Glicose 10%):\nAdministrar ${(p * 5).toFixed(0)} a ${(p * 10).toFixed(0)} mL (Via IV).\n\n• LACTENTES / CRIANÇAS (Glicose 25%):\nAdministrar ${(p * 2).toFixed(0)} a ${(p * 4).toFixed(0)} mL (Via IV).\n\n• ADOLESCENTES (Glicose 50%):\nAdministrar ${(p * 1).toFixed(0)} a ${(p * 2).toFixed(0)} mL (Via IV).`
            };
        },
        detalhes: {
            indicacao: "Hipoglicemia.",
            dose: "0,5 a 1 g/kg IV.",
            atencao: "Concentrações altas lesam a veia. Repetir a glicemia após o bolus."
        }
    },
    "lidocaina_pals": {
        cat: "cat-pals", sub: "🚨 Parada / Arritmias (PALS)",
        kw: "lidocaina arritmia taquiarritmia pals", nome: "Lidocaína (Taquiarritmias)", apres: "Ampola 2% (20 mg/mL) sem vaso",
        info: "<strong>Conduta:</strong> Ataque 1 mg/kg. Manutenção 20-50 mcg/kg/min (Dose Máx: 100 mg).", badge: "Máx: 100 mg", recLabel: "Texto para copiar:",
        calc: (p) => {
            let mg = Math.min((p * 1), 100);
            return {
                v: (mg / 20).toFixed(1) + " mL (Ataque)",
                r: `🚨 USO HOSPITALAR (TAQUIARRITMIAS)\n\nDOSE DE ATAQUE INICIAL (1 mg/kg):\nAspirar ${(mg / 20).toFixed(1)} mL de Lidocaína 2% (Sem Vasoconstritor).\nAdministrar via IV/IO (Tempo de injeção: 2 a 3 min).\n\nINFUSÃO DE MANUTENÇÃO:\nInfundir de 20 a 50 mcg/kg/min.`
            };
        },
        detalhes: {
            indicacao: "Taquiarritmias ventriculares (FV/TV).",
            dose: "Ataque: 1 mg/kg IV/IO. Manutenção: 20 a 50 mcg/kg/min.",
            atencao: "Máximo 100 mg no ataque. Monitorar ECG."
        }
    },
    "magnesio_pals": {
        cat: "cat-pals", sub: "🚨 Parada / Arritmias (PALS)",
        kw: "sulfato de magnesio torsades de pointes arritmia pals ev injetavel", nome: "Sulfato de Magnésio (Torsades)", apres: "Ampola a 10% (100 mg/mL)",
        info: "<strong>Conduta (PALS):</strong> 25 a 50 mg/kg em 10 a 20 minutos. (Dose Máxima: 2 g).", badge: "Máx: 2 g", recLabel: "Texto para copiar:",
        calc: (p) => {
            let mg = Math.min((p * 50), 2000); // Usando 50mg/kg como padrão para calcular o volume, travando em 2g
            return {
                v: (mg / 100).toFixed(1) + " mL (10%)",
                r: `🚨 USO HOSPITALAR (TORSADES DE POINTES)\n\nAspirar ${(mg / 100).toFixed(1)} mL de Sulfato de Magnésio a 10%.\nAdministrar via IV/IO durante 10 a 20 minutos (Pode correr mais rápido se necessário para reverter Torsades).`
            };
        },
        detalhes: {
            indicacao: "Torsades de pointes e hipomagnesemia.",
            dose: "25 a 50 mg/kg IV/IO em 10 a 20 minutos (PALS). O app calcula 50 mg/kg.",
            atencao: "Máximo 2 g. Pode correr mais rápido em torsades. Monitorar hipotensão."
        }
    },
    "milrinone_pals": {
        cat: "cat-pals", sub: "🚨 Parada / Arritmias (PALS)",
        kw: "milrinone choque cardiogenico pals", nome: "Milrinone", apres: "Milrinone",
        info: "<strong>Conduta:</strong> Ataque 50 mcg/kg em 10 a 60 min. Manut: 0,5 a 0,75 mcg/kg/min.", badge: "Choque", recLabel: "Texto para copiar:",
        calc: (p) => {
            let mcgInicial = p * 50;
            let mgInicial = mcgInicial / 1000;
            return {
                v: mgInicial.toFixed(2) + " mg (Ataque)",
                r: `🚨 USO HOSPITALAR (CHOQUE CARDIOGÊNICO)\n\nDOSE INICIAL (ATAQUE):\nAdministrar ${mgInicial.toFixed(2)} mg (${mcgInicial.toFixed(0)} mcg) durante 10 a 60 minutos.\n\nMANUTENÇÃO:\nInfundir de 0,5 a 0,75 mcg/kg/min.\n* Tempos de infusão mais longos e euvolemia reduzem o risco de hipotensão.`
            };
        },
        detalhes: {
            indicacao: "Choque cardiogênico.",
            dose: "Ataque: 50 mcg/kg em 10 a 60 min. Manutenção: 0,5 a 0,75 mcg/kg/min.",
            atencao: "Causa hipotensão: infundir devagar e manter o paciente euvolêmico."
        }
    },
    "naloxona_pals": {
        cat: "cat-pals", sub: "🚨 Parada / Arritmias (PALS)",
        kw: "naloxona opioide reversao antidoto pals", nome: "Naloxona", apres: "Ampola 0,4 mg/mL",
        info: "<strong>Conduta:</strong> <5 anos/20kg: 0,1 mg/kg. >5 anos/20kg: 2 mg.", badge: "Antídoto Opioide", recLabel: "Texto para copiar:",
        calc: (p, i) => {
            let idAnos = i !== "" ? parseFloat(i) : null;
            let mg = (p > 20 || (idAnos !== null && idAnos > 5)) ? 2.0 : (p * 0.1);
            return {
                v: (mg / 0.4).toFixed(2) + " mL",
                r: `🚨 USO HOSPITALAR (REVERSÃO DE OPIOIDES)\n\nAspirar ${(mg / 0.4).toFixed(2)} mL de Naloxona (0,4 mg/mL).\nAdministrar via IV a cada 2 a 3 minutos, conforme necessário.\n\n* Diminuir a dose para reverter a depressão respiratória causada por uso terapêutico de opioides (1 a 5 mcg/kg, ajustar a dose conforme o efeito).`
            };
        },
        detalhes: {
            indicacao: "Intoxicação por opioide e depressão respiratória.",
            dose: "<5 anos ou ≤20 kg: 0,1 mg/kg. >5 anos ou >20 kg: 2 mg. IV a cada 2 a 3 min, se necessário.",
            atencao: "Efeito mais curto que o do opioide: observar nova depressão. Dose menor (1-5 mcg/kg) para uso terapêutico."
        }
    },
    "gluconato_calcio_pals": {
        cat: "cat-pals", sub: "🚨 Parada / Arritmias (PALS)",
        kw: "gluconato de calcio calcio hipocalcemia hipercalemia hipermagnesemia parada pals", nome: "Gluconato de Cálcio 10%", apres: "100 mg / mL",
        info: "<strong>Dose:</strong> 60 mg/kg (0,6 mL/kg). Máx. 3.000 mg/dose.", badge: "Máx: 30 mL", recLabel: "Texto para copiar:",
        calc: (p) => {
            let ml = Math.min(Math.round(p * 0.6 * 10) / 10, 30), mg = Math.round(ml * 100);
            return { v: ml.toFixed(1) + " mL", r: `VIA ENDOVENOSA (CÁLCIO)\n\n FAZER ${ml.toFixed(1)} ML DE GLUCONATO DE CÁLCIO 10% (${mg} MG) PURO IV/IO, LENTO.` };
        },
        detalhes: {
            indicacao: "Hipocalcemia, hipercalemia e hipermagnesemia na emergência.",
            dose: "60 mg/kg (0,6 mL/kg) IV/IO, puro. Máx. 3.000 mg (30 mL) por dose.",
            atencao: "Monitorar ECG. Não misturar com bicarbonato na mesma via. Dose da folha de PCR enviada pelo Dr. Jonas."
        },
        ficha: {
            apresentacoes: "Ampola de gluconato de cálcio 10% (100 mg/mL).",
            indicacoes: "Hipocalcemia sintomática, hipercalemia e hipermagnesemia na emergência.",
            dose: "60 mg/kg (0,6 mL/kg) IV/IO por dose.",
            doseMaxima: "3.000 mg (30 mL) por dose.",
            via: "IV ou IO.",
            diluicao: "Na emergência, pode ser feito puro. Fora da emergência e em acesso periférico, diluir (até 5 vezes o volume) e preferir acesso central.",
            infusao: "Lento: no máximo 100 mg/min em crianças e recém-nascidos (bula).",
            alertasPediatricos: "Monitorar ECG: a injeção rápida causa vasodilatação, hipotensão, bradicardia e arritmia. O extravasamento causa irritação e necrose de pele.",
            contraindicacoes: "Recém-nascido de até 28 dias em uso de ceftriaxona (precipitado de cálcio-ceftriaxona, com mortes descritas).",
            interacoes: "Não misturar com bicarbonato nem com fosfato na mesma via (precipita). Ceftriaxona: ver contraindicações.",
            fonteRevisao: "Folha de Parada Cardiorrespiratória — Connect Ped (dose), enviada pelo Dr. Jonas, 11/2026. Bula do gluconato de cálcio injetável (FDA, via Drugs.com) e protocolo de cálcio EV do Birmingham Women's and Children's NHS (2023)."
        }
    },
    "adrenalina_rn_iv": {
        cat: "cat-pals", sub: "👶 Reanimação Neonatal (Sala de Parto)",
        kw: "adrenalina epinefrina reanimacao neonatal sala de parto recem nascido rn bradicardia veia umbilical cateter umbilical parada",
        nome: "Adrenalina Intravascular: Reanimação Neonatal", apres: "Ampola 1 mg/mL diluída em SF (0,1 mg/mL)",
        info: "<strong>Posologia (SBP 2026):</strong> 0,02 mg/kg (0,2 mL/kg da diluída a 0,1 mg/mL), na veia umbilical, rápido + flush de 3 mL de SF. Repetir a cada 3 a 5 min.", badge: "RN ≥34 semanas", recLabel: "Texto para copiar:",
        calc: (p, i) => { /* trava de idade (faixa da fonte do card) */ if (i !== "" && parseFloat(i) > 0.0767) return { v: "> 28 dias", r: "ATENÇÃO: reanimação neonatal (PRN-SBP) vale para o recém-nascido até 28 dias. Acima disso, usar a adrenalina do PALS." }; 
            /* PRN-SBP 2026 (Quadro 8 / Anexo 7): 1 mL de adrenalina 1 mg/mL + 9 mL de SF = 0,1 mg/mL; dose 0,02 mg/kg = 0,2 mL/kg, seringa de 1 mL */
            let ml = Math.round(p * 0.2 * 100) / 100, t = String(ml).replace('.', ','), mg = String(Math.round(p * 0.02 * 1000) / 1000).replace('.', ',');
            return { v: ml + " mL", r: `VIA ENDOVENOSA (VEIA UMBILICAL) - REANIMAÇÃO NEONATAL\n\n Diluir 1 mL de adrenalina 1 mg/mL em 9 mL de SF 0,9% (0,1 mg/mL).\n Aspirar ${t} mL (${mg} mg = 0,02 mg/kg) em seringa de 1 mL e infundir rápido na veia umbilical, seguido de flush de 3 mL de SF.\n Repetir a cada 3 a 5 minutos se a FC continuar < 60 bpm.` };
        },
        detalhes: {
            indicacao: "FC < 60 bpm apesar de VPP por cânula traqueal com O₂ a 100% e massagem cardíaca adequada por pelo menos 60 segundos.",
            dose: "0,02 mg/kg (0,2 mL/kg da diluída) na veia umbilical, a cada 3 a 5 min (SBP 2026).",
            atencao: "Sempre diluída em SF, por qualquer via. Doses acima de 0,1 mg/kg não devem ser usadas no período neonatal. Intraóssea só se o cateter umbilical não for possível."
        },
        ficha: {
            apresentacoes: "Ampola 1 mg/mL. Na sala de parto: 1 mL da ampola + 9 mL de SF 0,9% = 0,1 mg/mL.",
            indicacoes: "Reanimação do RN ≥34 semanas: FC < 60 bpm apesar de VPP por cânula traqueal com O₂ a 100% e massagem cardíaca coordenada (3:1) por no mínimo 60 segundos.",
            dose: "0,02 mg/kg = 0,2 mL/kg da solução diluída (faixa da diretriz: 0,01 a 0,03 mg/kg).\n1 kg: 0,2 mL · 2 kg: 0,4 mL · 3 kg: 0,6 mL · 4 kg: 0,8 mL.",
            doseMaxima: "Não usar doses acima de 0,1 mg/kg por qualquer via no período neonatal (hipertensão grave, piora miocárdica e neurológica).",
            via: "Intravascular: veia umbilical (eleição). Intraóssea só quando o cateterismo umbilical não for possível.",
            intervalo: "A cada 3 a 5 minutos, se necessário.",
            diluicao: "1 mL da ampola de 1 mg/mL em 9 mL de SF 0,9%. Seringa de 1 mL para a dose.",
            infusao: "Rápida, seguida de flush de 3 mL de SF.",
            alertasPediatricos: "Sem resposta: conferir VPP e massagem, repetir a adrenalina a cada 3 a 5 min e considerar o expansor de volume. Bicarbonato e naloxona não são recomendados na sala de parto.",
            conservacao: "Diluída: preparar antes do uso, ou para o plantão (12 a 24 h), ou pela farmácia em ambiente estéril (cerca de 10 dias a 25 °C). Proteger da luz; descartar se rosada ou marrom; rotular concentração, dia e hora.",
            fonteRevisao: "SBP — Programa Brasileiro de Reanimação Neonatal. Reanimação do recém-nascido ≥34 semanas em sala de parto: Diretrizes 2026 (Quadro 8 e Anexo 7)."
        }
    },
    "adrenalina_rn_tot": {
        cat: "cat-pals", sub: "👶 Reanimação Neonatal (Sala de Parto)",
        kw: "adrenalina epinefrina endotraqueal canula traqueal tubo reanimacao neonatal sala de parto recem nascido rn",
        nome: "Adrenalina Endotraqueal: Reanimação Neonatal (dose única)", apres: "Ampola 1 mg/mL diluída em SF (0,1 mg/mL)",
        info: "<strong>Posologia (SBP 2026):</strong> 0,1 mg/kg (1 mL/kg da diluída a 0,1 mg/mL) dentro da cânula traqueal. Uso único, enquanto se faz o cateter umbilical.", badge: "Uso único", recLabel: "Texto para copiar:",
        calc: (p, i) => { /* trava de idade (faixa da fonte do card) */ if (i !== "" && parseFloat(i) > 0.0767) return { v: "> 28 dias", r: "ATENÇÃO: reanimação neonatal (PRN-SBP) vale para o recém-nascido até 28 dias. Acima disso, usar a adrenalina do PALS." }; 
            /* PRN-SBP 2026: via traqueal 0,1 mg/kg = 1,0 mL/kg da diluída (0,1 mg/mL), seringa de 5 mL, dose única; sem flush */
            let ml = Math.round(p * 1.0 * 10) / 10, t = String(ml).replace('.', ','), mg = String(Math.round(p * 0.1 * 100) / 100).replace('.', ',');
            return { v: ml + " mL", r: `VIA ENDOTRAQUEAL (CÂNULA TRAQUEAL) - REANIMAÇÃO NEONATAL\n\n Diluir 1 mL de adrenalina 1 mg/mL em 9 mL de SF 0,9% (0,1 mg/mL).\n Aspirar ${t} mL (${mg} mg = 0,1 mg/kg) em seringa de 5 mL e infundir no interior da cânula traqueal (não no conector). Ventilar em seguida.\n DOSE ÚNICA, enquanto o cateter venoso umbilical é obtido. Não fazer flush de SF.` };
        },
        detalhes: {
            indicacao: "Só enquanto o cateterismo venoso umbilical está sendo feito.",
            dose: "0,1 mg/kg (1 mL/kg da diluída), uma única vez (SBP 2026).",
            atencao: "Absorção lenta e imprevisível: não pode atrasar o acesso vascular. Não repetir por esta via."
        },
        ficha: {
            apresentacoes: "Ampola 1 mg/mL. Na sala de parto: 1 mL da ampola + 9 mL de SF 0,9% = 0,1 mg/mL.",
            indicacoes: "Reanimação do RN ≥34 semanas com indicação de adrenalina enquanto o cateter venoso umbilical ainda não está pronto.",
            dose: "0,1 mg/kg = 1,0 mL/kg da solução diluída (faixa da diretriz: 0,05 a 0,10 mg/kg).\n1 kg: 1,0 mL · 2 kg: 2,0 mL · 3 kg: 3,0 mL · 4 kg: 4,0 mL.",
            doseMaxima: "Uso único. Não usar doses acima de 0,1 mg/kg no período neonatal.",
            via: "Endotraqueal: diretamente dentro da cânula traqueal.",
            diluicao: "1 mL da ampola de 1 mg/mL em 9 mL de SF 0,9%. Seringa de 5 mL.",
            infusao: "Infundir no interior da cânula e ventilar. É contraindicado fazer flush com salina.",
            alertasPediatricos: "A via traqueal só serve para a adrenalina. Eficácia questionável: as doses seguintes são pela veia umbilical.",
            fonteRevisao: "SBP — Programa Brasileiro de Reanimação Neonatal. Reanimação do recém-nascido ≥34 semanas em sala de parto: Diretrizes 2026 (seção 10.2, Quadro 8 e Anexo 7)."
        }
    },
    "sf_expansao_rn": {
        cat: "cat-pals", sub: "👶 Reanimação Neonatal (Sala de Parto)",
        kw: "expansor de volume soro fisiologico sf expansao hipovolemia reanimacao neonatal sala de parto recem nascido rn choque",
        nome: "Expansor de Volume (SF 0,9%): Reanimação Neonatal", apres: "SF 0,9%",
        info: "<strong>Posologia (SBP 2026):</strong> 10 mL/kg na veia umbilical, lentamente, em 5 a 10 min. Pode repetir 10 mL/kg 1 vez, após corrigir a técnica.", badge: "10 mL/kg", recLabel: "Texto para copiar:",
        calc: (p, i) => { /* trava de idade (faixa da fonte do card) */ if (i !== "" && parseFloat(i) > 0.0767) return { v: "> 28 dias", r: "ATENÇÃO: reanimação neonatal (PRN-SBP) vale para o recém-nascido até 28 dias. Acima disso, usar a expansão de volume do PALS." }; 
            /* PRN-SBP 2026: SF 0,9% 10 mL/kg em 5-10 min; dose adicional de 10 mL/kg se sem resposta após corrigir VPP, massagem, acesso e adrenalina */
            let ml = Math.round(p * 10);
            return { v: ml + " mL", r: `VIA ENDOVENOSA (VEIA UMBILICAL) - REANIMAÇÃO NEONATAL\n\n SF 0,9% ${ml} mL (10 mL/kg), na veia umbilical, lentamente, em 5 a 10 minutos (2 seringas de 20 mL).\n Sem resposta: conferir cânula, O2 a 100%, VPP, massagem, acesso e dose da adrenalina; depois, pode repetir ${ml} mL.` };
        },
        detalhes: {
            indicacao: "Suspeita de hipovolemia: perda de sangue ou sinais de choque (palidez, má perfusão, pulsos débeis) sem resposta às outras medidas.",
            dose: "10 mL/kg em 5 a 10 min; pode repetir 1 vez (SBP 2026).",
            atencao: "Cautela sem choque ou sem perda aguda de sangue: volume no RN com lesão miocárdica da asfixia pode piorar. Suspeita de anemia fetal grave: concentrado de hemácias O negativo."
        },
        ficha: {
            apresentacoes: "Soro fisiológico (NaCl 0,9%).",
            indicacoes: "RN ≥34 semanas na reanimação avançada com suspeita de hipovolemia: sem aumento da FC com as outras medidas e/ou perda de sangue (descolamento de placenta, laceração placentária, prolapso ou nó de cordão, sangramento pelo cordão) ou sinais de choque.",
            dose: "10 mL/kg. Sem resposta, após corrigir todos os fatores: dose adicional de 10 mL/kg.\n1 kg: 10 mL · 2 kg: 20 mL · 3 kg: 30 mL · 4 kg: 40 mL.",
            via: "Veia umbilical (intraóssea se o cateter umbilical não for possível).",
            infusao: "Lentamente, em 5 a 10 minutos.",
            alertasPediatricos: "Albumina não tem vantagem sobre o SF. Ringer lactato em geral não está disponível na sala de parto. Lembrar de pneumotórax e tamponamento cardíaco se o RN não melhora.",
            fonteRevisao: "SBP — Programa Brasileiro de Reanimação Neonatal. Reanimação do recém-nascido ≥34 semanas em sala de parto: Diretrizes 2026 (seção 10.3 e Anexo 7)."
        }
    },
    "flumazenil_pals": {
        cat: "cat-pals", sub: "🚨 Parada / Arritmias (PALS)",
        kw: "flumazenil lanexat antidoto benzodiazepinico midazolam diazepam reversao pals", nome: "Flumazenil", apres: "Ampola 0,1 mg / mL",
        info: "<strong>Dose:</strong> 0,01 mg/kg. Máx. 0,2 mg/dose; total máx. 0,05 mg/kg ou 1 mg (o menor).", badge: "Antídoto Benzodiazepínico", recLabel: "Texto para copiar:",
        calc: (p) => {
            let ml = Math.min(Math.round(p * 0.1 * 10) / 10, 2);
            /* dose total máxima: 0,05 mg/kg ou 1 mg, o que for menor (0,1 mg/mL) */
            let totMl = Math.min(Math.round(p * 0.5 * 10) / 10, 10);
            return { v: ml.toFixed(1) + " mL", r: `VIA ENDOVENOSA (REVERSÃO DE BENZODIAZEPÍNICO)\n\n FAZER ${ml.toFixed(1)} ML DE FLUMAZENIL (0,1 MG/ML) PURO IV, EM 15 SEGUNDOS.\n SE NÃO HOUVER RESPOSTA EM 45 SEGUNDOS, REPETIR A MESMA DOSE A CADA 60 SEGUNDOS, ATÉ 4 VEZES, SEM PASSAR DA DOSE TOTAL MÁXIMA DE ${totMl.toFixed(1)} ML (${(totMl / 10).toFixed(2).replace(".", ",")} MG).` };
        },
        detalhes: {
            indicacao: "Reversão de sedação por benzodiazepínico (midazolam, diazepam).",
            dose: "0,01 mg/kg IV, puro, em 15 s. Máx. 0,2 mg (2 mL) por dose. Sem resposta em 45 s: repetir a cada 60 s, até 4 vezes. Dose total máx.: 0,05 mg/kg ou 1 mg (10 mL), o que for menor.",
            atencao: "Pode desencadear convulsão (evitar em quem usa benzodiazepínico por crise). Efeito curto: observar nova sedação. Dose da folha de PCR enviada pelo Dr. Jonas."
        },
        ficha: {
            apresentacoes: "Ampola 0,1 mg/mL.",
            indicacoes: "Reversão da sedação por benzodiazepínico (midazolam, diazepam).",
            dose: "0,01 mg/kg IV em 15 segundos. Sem resposta em 45 segundos: repetir a mesma dose a cada 60 segundos, até 4 vezes.",
            doseMaxima: "0,2 mg (2 mL) por dose. Dose total: 0,05 mg/kg ou 1 mg, o que for menor.",
            via: "IV, puro.",
            alertasPediatricos: "Uso pediátrico estudado acima de 1 ano. Efeito curto: observar nova sedação; a segurança de repetir a dose na ressedação não foi estabelecida em crianças.",
            contraindicacoes: "Hipersensibilidade ao flumazenil ou a benzodiazepínico. Benzodiazepínico em uso para condição grave (estado de mal epiléptico, hipertensão intracraniana). Intoxicação grave por antidepressivo tricíclico.",
            efeitosAdversos: "Convulsão (sobretudo em uso crônico de benzodiazepínico ou intoxicação mista), abstinência de benzodiazepínico, agitação, arritmia.",
            fonteRevisao: "Folha de Parada Cardiorrespiratória — Connect Ped (dose), enviada pelo Dr. Jonas, 11/2026. Bula do flumazenil (monografia Drugs.com/AHFS e PDR); Utah Poison Control Center, 2022."
        }
    },
    "procainamida_pals": {
        cat: "cat-pals", sub: "🚨 Parada / Arritmias (PALS)",
        kw: "procainamida taquiarritmia pals", nome: "Procainamida", apres: "Ampola 100 mg/mL",
        info: "<strong>Conduta:</strong> 15 mg/kg durante 30 a 60 minutos. NÃO dar com Amiodarona.", badge: "Arritmias", recLabel: "Texto para copiar:",
        calc: (p) => {
            let mg = p * 15;
            return {
                v: (mg / 100).toFixed(1) + " mL",
                r: `🚨 USO HOSPITALAR (TAQUIARRITMIAS)\n\nAspirar ${(mg / 100).toFixed(1)} mL de Procainamida (100 mg/mL).\nInfundir via IV/IO durante 30 a 60 minutos.\n\nATENÇÃO:\nNÃO administrar com Amiodarona.\nMonitorar ECG e Pressão Arterial.`
            };
        },
        detalhes: {
            indicacao: "Taquiarritmias (TSV refratária e TV com pulso).",
            dose: "15 mg/kg IV/IO em 30 a 60 minutos.",
            atencao: "Não associar com amiodarona. Monitorar ECG e PA."
        }
    },
    "bicarbonato_pals": {
        cat: "cat-pals", sub: "🚨 Parada / Arritmias (PALS)",
        kw: "bicarbonato de sodio acidose hipercalemia pals", nome: "Bicarbonato de Sódio 8,4%", apres: "Ampola 8,4% (1 mEq/mL)",
        info: "<strong>Conduta:</strong> 1 mEq/kg em bolus lento. (Dose máxima: 50 mEq).", badge: "Máx: 50 mEq", recLabel: "Texto para copiar:",
        calc: (p) => {
            let meq = Math.min((p * 1), 50);
            return {
                v: meq.toFixed(1) + " mL",
                r: `🚨 USO HOSPITALAR (ACIDOSE METABÓLICA / HIPERCALEMIA)\n\nAspirar ${meq.toFixed(1)} mL de Bicarbonato de Sódio a 8,4% (1 mEq/mL).\nAdministrar em BOLUS LENTO.\nMonitorar gasometria arterial e ECG após ventilação adequada.`
            };
        },
        detalhes: {
            indicacao: "Acidose metabólica grave e hipercalemia.",
            dose: "1 mEq/kg em bolus lento.",
            atencao: "Máximo 50 mEq. Só após ventilação adequada. Monitorar gasometria e ECG."
        }
    }
});
