// Service Worker do JR MED
// Objetivo: deixar a calculadora funcionando mesmo com internet instável/ausente
// no plantão, SEM nunca esconder uma versão nova do app enquanto você estiver
// online (rede primeiro, cache só como reforço quando faltar internet).
//
// IMPORTANTE: isso só funciona quando o app é aberto por um endereço https://
// (ex: hospedado no Netlify/Firebase Hosting). Não funciona abrindo o arquivo
// direto do computador (file://) — navegadores bloqueiam Service Worker nesse caso.

// A versão de teste (/teste/) usa um cache separado, para uma não apagar o da outra.
const PREFIXO_CACHE = self.registration.scope.includes("/teste/") ? "jrmed-teste-cache-" : "jrmed-cache-";
const CACHE_NOME = PREFIXO_CACHE + "v270"; // troque o número (v5, v6...) sempre que quiser forçar a limpeza do cache antigo

// Todo arquivo .js/.css carregado pelo index.html PRECISA estar aqui
// (o teste "node testes/verificar.js" avisa se faltar algum).
const ARQUIVOS_ESSENCIAIS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon.svg",
  "./css/estilo.css",
  "./css/visual.css",
  "./css/layout-b.css",
  "./css/inicio.css",
  "./css/padrao.css",
  "./js/base.js",
  "./js/voltar.js",
  "./js/modo-teste.js",
  "./medicamentos/registro.js",
  "./medicamentos/exame-fisico.js",
  "./medicamentos/sinais-vitais.js",
  "./medicamentos/exames.js",
  "./medicamentos/sintomaticos.js",
  "./medicamentos/vomitos.js",
  "./medicamentos/antialergicos.js",
  "./medicamentos/respiratorio.js",
  "./medicamentos/antibioticos.js",
  "./medicamentos/rsi.js",
  "./medicamentos/pals.js",
  "./medicamentos/neuro.js",
  "./medicamentos/urinario.js",
  "./medicamentos/diarreia.js",
  "./medicamentos/pele.js",
  "./medicamentos/especialidades.js",
  "./medicamentos/cad.js",
  "./medicamentos/menu.js",
  "./medicamentos/grupos.js",
  "./medicamentos/fontes.js",
  "./js/cadastro.js",
  "./privacidade.html",
  "./termos.html",
  "./js/digital.js",
  "./js/app.js",
  "./js/painel-menu.js",
  "./js/formularios.js",
  "./js/atalhos.js",
  "./js/atalhos-busca.js",
  "./js/inicio.js",
  "./js/procedimentos.js",
  "./js/pressao-arterial.js",
  "./js/calculadoras.js",
  "./js/sala-vermelha.js",
  "./js/vacinas.js",
  "./js/busca.js",
  "./js/firebase.js",
  "./condutas/condutas.css",
  "./condutas/condutas.js",
  "./condutas/ventilacao.js",
  "./condutas/bronquiolite.js",
  "./condutas/asma.js",
  "./condutas/pneumonia.js",
  "./condutas/diarreia.js",
  "./condutas/cetoacidose.js",
  "./condutas/fssl.js",
  "./condutas/parasitoses.js",
  "./condutas/crupe.js",
  "./condutas/faringoamigdalite.js",
  "./condutas/otite.js",
  "./condutas/sinusite.js",
  "./condutas/exantematicas.js",
  "./condutas/meningococcemia.js",
  "./condutas/kawasaki.js",
  "./condutas/sarampo.js",
  "./condutas/dengue.js",
  "./condutas/mao_pe_boca.js",
  "./condutas/exantemas_virais.js",
  "./condutas/anafilaxia.js",
  "./condutas/queimados.js",
  "./condutas/tce.js",
  "./condutas/ictericia.js",
  "./condutas/reanimacao_neonatal.js",
  "./condutas/mordeduras.js",
  "./condutas/intoxicacoes.js",
  "./condutas/crise_convulsiva.js",
  "./condutas/sepse.js",
  "./condutas/meningite.js",
  "./condutas/itu.js",
  "./condutas/pele_bacteriana.js",
  "./adulto/porta.js"
];

// Parte ADULTO: salva para uso sem internet só onde ela abre (no teste; no oficial, depois de liberada).
// Mesma lista de ADULTO_ARQUIVOS e mesmo valor de ADULTO_LIBERADO de adulto/porta.js (testes/verificar-adulto.js confere).
const ADULTO_LIBERADO = false;
const ARQUIVOS_ADULTO = [
  "./adulto/medicamentos/registro.js",
  "./adulto/medicamentos/exame_fisico.js",
  "./adulto/medicamentos/sintomaticos.js",
  "./adulto/medicamentos/antiemeticos.js",
  "./adulto/medicamentos/antialergicos.js",
  "./adulto/medicamentos/respiratorio.js",
  "./adulto/medicamentos/dermatologico.js",
  "./adulto/medicamentos/urologico.js",
  "./adulto/medicamentos/musculo.js",
  "./adulto/medicamentos/gastro.js",
  "./adulto/medicamentos/neuro.js",
  "./adulto/medicamentos/gineco.js",
  "./adulto/medicamentos/oftalmo_orl.js",
  "./adulto/medicamentos/miscelanea.js",
  "./adulto/medicamentos/cardio.js",
  "./adulto/medicamentos/emergencia.js",
  "./adulto/medicamentos/metabolico.js",
  "./adulto/medicamentos/antibioticos_ev.js",
  "./adulto/medicamentos/unificar.js",
  "./adulto/menu.js",
  "./adulto/adulto.js",
  "./adulto/sala-vermelha.js",
  "./adulto/atalhos.js"
];
const ARQUIVOS_OFFLINE = ADULTO_LIBERADO || self.registration.scope.includes("/teste/") ? ARQUIVOS_ESSENCIAIS.concat(ARQUIVOS_ADULTO) : ARQUIVOS_ESSENCIAIS;

// Tempo máximo esperando a rede antes de entregar a cópia salva (Wi-Fi ruim de hospital).
const ESPERA_REDE_MS = 2500;
// Depois que a rede estourou o tempo uma vez, por REDE_LENTA_MS os arquivos que já estão salvos saem direto da cópia
// (sem esperar 2,5 s cada um, um atrás do outro); a rede continua atualizando a cópia por trás.
// Uma resposta rápida da rede desliga esse modo.
const REDE_LENTA_MS = 30000;
let redeLentaAte = 0;
// O que pode ir para o cache: resposta válida (ok, sem redirecionamento para outro lugar) do próprio site,
// ou da biblioteca do Firebase (endereço com versão, que não muda), para o login abrir offline como antes.
function respostaBoa(pedido, resposta) {
  if (!resposta || !resposta.ok || resposta.type === "opaque" || resposta.redirected) return false;
  // Portal de Wi-Fi costuma responder "200" com uma página no lugar do arquivo: confere o tipo do que chegou.
  let tipo = (resposta.headers.get("content-type") || "").toLowerCase();
  if (pedido.destination === "script") return tipo.includes("javascript") || tipo.includes("ecmascript");
  if (pedido.destination === "style") return tipo.includes("css");
  return true;
}
function podeGuardar(pedido, url, mesmoSite, resposta) {
  if (!respostaBoa(pedido, resposta)) return false;
  return mesmoSite || (url.hostname === "www.gstatic.com" && url.pathname.startsWith("/firebasejs/"));
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NOME).then((cache) => cache.addAll(ARQUIVOS_OFFLINE))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((nomes) =>
      Promise.all(nomes.filter((n) => n.startsWith(PREFIXO_CACHE) && n !== CACHE_NOME).map((n) => caches.delete(n)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  // Trechos de vídeo (cabeçalho "Range", ex.: o vídeo da página inicial) vão direto para a internet.
  // O cache não guarda respostas parciais (206) e o vídeo tem de tocar em qualquer aparelho.
  if (event.request.headers.has("range")) return;

  // REDE PRIMEIRO, COM TEMPO LIMITE (Wi-Fi de hospital lento ou travado; 12/2026):
  // tenta a rede; se ela não responder em ESPERA_REDE_MS e houver cópia salva, entrega a cópia na hora
  // e deixa a rede terminar em segundo plano, atualizando o cache para a próxima vez.
  // Sem cópia salva, espera a rede normalmente. Rede caiu de vez: usa a cópia (ou o aviso de sem conexão).
  // Arquivos do próprio site: "no-cache" faz o navegador confirmar com o servidor
  // se há versão nova (evita misturar um index.html novo com um .js antigo).
  let url = new URL(event.request.url);
  let mesmoSite = url.origin === self.location.origin;
  let redePromessa = fetch(event.request, mesmoSite ? { cache: "no-cache" } : undefined)
    .then((respostaRede) => {
      // Só guarda o que é válido: nunca página de erro nem portal de Wi-Fi.
      if (podeGuardar(event.request, url, mesmoSite, respostaRede)) {
        let copia = respostaRede.clone();
        return caches.open(CACHE_NOME).then((cache) => cache.put(event.request, copia)).catch(() => { }).then(() => respostaRede);
      }
      return respostaRede;
    });
  event.waitUntil(redePromessa.catch(() => { }));   /* a atualização do cache continua mesmo se a cópia já foi entregue */
  let semConexao = () => new Response("Sem conexão e este item ainda não foi salvo offline.", { status: 503 });
  event.respondWith(new Promise((entregar) => {
    let entregue = false, inicio = Date.now();
    let dar = (r) => { if (!entregue && r) { entregue = true; entregar(r); } };
    let espera = Date.now() < redeLentaAte ? 0 : ESPERA_REDE_MS;
    let relogio = setTimeout(() => {
      if (espera) redeLentaAte = Date.now() + REDE_LENTA_MS;
      caches.match(event.request).then((respostaCache) => { if (respostaCache) dar(respostaCache); });
    }, espera);
    redePromessa
      .then((respostaRede) => {
        clearTimeout(relogio);
        if (Date.now() - inicio < ESPERA_REDE_MS) redeLentaAte = 0;   /* a rede voltou a responder rápido */
        if (respostaBoa(event.request, respostaRede) || entregue) { dar(respostaRede); return; }
        // Resposta ruim (erro do servidor, portal de Wi-Fi): prefere a cópia boa, se houver.
        return caches.match(event.request).then((respostaCache) => dar(respostaCache || respostaRede));
      })
      .catch(() => {
        clearTimeout(relogio);
        return caches.match(event.request).then((respostaCache) => dar(respostaCache || semConexao()));
      });
  }));
});
