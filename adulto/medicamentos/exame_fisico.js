// =====================================================
// ADULTO · EXAME FÍSICO — cat: "ad-cat-exame-fisico" (12/2026, pedido do Dr. Jonas: "adicione esse exame físico... cria um masculino e feminino").
// Texto = modelo do próprio Dr. Jonas (foto enviada em 12/2026), em MAIÚSCULAS como ele usa no prontuário; a parte de ouvidos ficou de fora (pedido dele).
// Não é remédio: o card só tem o texto para copiar (mesmo formato do exame_masculino/exame_feminino da pediatria, medicamentos/exame-fisico.js).
// =====================================================
const AD_EXAME_FONTE = "Modelo de exame físico do Dr. Jonas (enviado em 12/2026).";

registrarMedicamentosAdulto({
    "ad_exame_masculino": {
        cat: "ad-cat-exame-fisico", nome: "Exame Físico — Masculino", apres: "Exame normal, pronto para o prontuário",
        kw: "exame fisico masculino homem normal prontuario modelo egb consciente orientado acv ar abd ext neuro glasgow",
        calc: () => ({ v: "Padrão", r: "EXAME FÍSICO:\n"
            + "EGB, CONSCIENTE E ORIENTADO, ACIANÓTICO, ANICTÉRICO, AFEBRIL, HIDRATADO, NORMOCORADO, EUPNEICO.\n"
            + "ACV: RCR EM 2T BNF S/S.\n"
            + "AR: MV+ EM AHT S/RA.\n"
            + "ABD: RHA +, DEPRESSÍVEL, INDOLOR À PALPAÇÃO, SEM SINAIS DE IRRITAÇÃO PERITONEAL. NÃO PALPO VMG. BLUMBERG NEGATIVO. MURPHY NEGATIVO.\n"
            + "EXT: QUENTES, BEM PERFUNDIDAS, SEM EDEMAS, PULSOS SIMÉTRICOS, PANTURRILHAS LIVRES.\n"
            + "NEURO: GLASGOW 15, PIFR, SEM DÉFICIT MOTOR OU SENSITIVO, NUCA LIVRE." }),
        detalhes: { indicacao: "Exame físico normal do homem adulto para colar no prontuário. Corrigir o que estiver alterado." },
        ficha: { fonteRevisao: AD_EXAME_FONTE }
    },
    "ad_exame_feminino": {
        cat: "ad-cat-exame-fisico", nome: "Exame Físico — Feminino", apres: "Exame normal, pronto para o prontuário",
        kw: "exame fisico feminino mulher normal prontuario modelo egb consciente orientada acv ar abd ext neuro glasgow",
        calc: () => ({ v: "Padrão", r: "EXAME FÍSICO:\n"
            + "EGB, CONSCIENTE E ORIENTADA, ACIANÓTICA, ANICTÉRICA, AFEBRIL, HIDRATADA, NORMOCORADA, EUPNEICA.\n"
            + "ACV: RCR EM 2T BNF S/S.\n"
            + "AR: MV+ EM AHT S/RA.\n"
            + "ABD: RHA +, DEPRESSÍVEL, INDOLOR À PALPAÇÃO, SEM SINAIS DE IRRITAÇÃO PERITONEAL. NÃO PALPO VMG. BLUMBERG NEGATIVO. MURPHY NEGATIVO.\n"
            + "EXT: QUENTES, BEM PERFUNDIDAS, SEM EDEMAS, PULSOS SIMÉTRICOS, PANTURRILHAS LIVRES.\n"
            + "NEURO: GLASGOW 15, PIFR, SEM DÉFICIT MOTOR OU SENSITIVO, NUCA LIVRE." }),
        detalhes: { indicacao: "Exame físico normal da mulher adulta para colar no prontuário. Corrigir o que estiver alterado." },
        ficha: { fonteRevisao: AD_EXAME_FONTE }
    }
});
