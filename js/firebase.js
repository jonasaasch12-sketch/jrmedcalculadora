// Login (Firebase Auth) e sincronização da equipe (Firestore). Carregado como módulo.

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import {
    getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword,
    onAuthStateChanged, signOut, sendPasswordResetEmail,
    deleteUser, EmailAuthProvider, reauthenticateWithCredential,
    GoogleAuthProvider, signInWithPopup, reauthenticateWithPopup
} from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import {
    getFirestore, collection, addDoc, updateDoc, deleteDoc, setDoc, doc, onSnapshot, serverTimestamp, query, orderBy, where, limit, getDocs, getDoc, increment
} from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBefBlxbyk2-Gr48Q7uRyVrKe898y7NHtM",
    authDomain: "jrmed-calculadora.firebaseapp.com",
    projectId: "jrmed-calculadora",
    storageBucket: "jrmed-calculadora.appspot.com",
    messagingSenderId: "426237516523",
    appId: "1:426237516523:web:83d50572ee92c7fbc43cae",
    measurementId: "G-5W8ERR26HP"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
auth.languageCode = 'pt-BR'; // e-mails do Firebase (confirmação e nova senha) em português
const db = getFirestore(app);

// Dono do JR MED: a única conta que coloca e tira pessoas da equipe. Trocar aqui exige trocar também nas regras do Firestore.
// Os outros acessos (equipe e administrador) NÃO ficam no código, que é público: ficam em "acessos_equipe/{uid}" (ver "Acessos da equipe").
const EMAILS_ADMIN = ["jonasaasch12@gmail.com"];

// Coleção compartilhada: TODOS os usuários autenticados deste projeto Firebase
// (ou seja, toda a sua equipe) leem e escrevem na mesma lista de medicamentos.
const COLECAO_MEDICAMENTOS = "medicamentos_equipe";
let paradaListenerMedicamentos = null;

// Categorias/subcategorias criadas pela equipe na tela "🗂️ Categorias".
const COLECAO_CATEGORIAS = "categorias_equipe";
let paradaListenerCategorias = null;

// "Ficha completa" (contraindicações, interações, ajuste renal/hepático) de
// qualquer medicamento — fixo do app OU criado pela equipe. Uma coleção à
// parte porque precisa valer tanto pra remédio fixo (que não tem documento
// próprio no Firestore) quanto pra remédio customizado.
const COLECAO_FICHAS = "fichas_medicamentos";
let paradaListenerFichas = null;

const telaLogin = document.getElementById('tela-login');
const appPrincipal = document.getElementById('aplicativo-principal');
const emailInput = document.getElementById('emailInput');
const senhaInput = document.getElementById('senhaInput');
const btnEntrar = document.getElementById('btnEntrar');
const btnEntrarGoogle = document.getElementById('btnEntrarGoogle');
const btnCadastrar = document.getElementById('btnCadastrar');
const btnSair = document.getElementById('btnSair');
const msgErro = document.getElementById('mensagemErro');

// Criar conta: o 1º toque abre o formulário profissional; o 2º valida e cria a conta.
let modoCadastro = false;
function trocarModoCadastro(ligar) {
    modoCadastro = ligar;
    let extra = document.getElementById('cadastroExtra');
    // E-mail digitado 2 vezes: sem e-mail de confirmação, é o que garante que o "Esqueci minha senha" chegue à pessoa.
    if (ligar && !extra.innerHTML) extra.innerHTML = `<label class="login-label" for="cadEmail2">Confirme o e-mail</label>
        <div class="login-input-group"><input type="email" id="cadEmail2" class="login-input" placeholder="Digite o e-mail de novo" autocomplete="off" autocapitalize="off" spellcheck="false"></div>
        <p class="perfil-dica">É para este e-mail que enviamos o link de "Esqueci minha senha". Confira se está certo.</p>` + htmlFormPerfil('cad');
    extra.style.display = ligar ? 'block' : 'none';
    telaLogin.classList.toggle('modo-cadastro', ligar);
    btnEntrar.style.display = ligar ? 'none' : 'inline-flex';
    document.getElementById('btnEsqueciSenha').style.display = ligar ? 'none' : 'inline-block';
    document.getElementById('btnVoltarLogin').style.display = ligar ? 'inline-flex' : 'none';
    let tit = document.getElementById('loginCardTitulo');
    let sub = document.getElementById('loginCardSub');
    let gTxt = document.getElementById('btnEntrarGoogleTxt');
    let divTxt = document.getElementById('loginDivisorTxt');
    if (tit) tit.innerText = ligar ? "Criar conta profissional" : "Entrar no JR MED";
    /* com-google / sem-google: no computador compartilhado o botão do Google não aparece (index.html, googlePermitido) */
    if (sub) sub.innerHTML = ligar
        ? '<span class="com-google">Comece em 1 toque com o Google ou cadastre-se com e-mail e senha.</span><span class="sem-google">Cadastre-se com seu e-mail e uma senha.</span>'
        : '<span class="com-google">Escolha a forma mais prática para acessar a calculadora e as condutas.</span><span class="sem-google">Entre com seu e-mail e a senha do JR MED.</span>';
    if (gTxt) gTxt.innerText = ligar ? "Cadastrar com o Google" : "Continuar com o Google";
    if (divTxt) divTxt.innerText = ligar ? "ou preencha com e-mail e senha" : "ou entre com e-mail e senha";
    btnCadastrar.innerText = ligar ? "Criar minha conta" : "Criar conta profissional";
    btnCadastrar.classList.toggle('btn-login', ligar);
    btnCadastrar.classList.toggle('btn-register', !ligar);
    senhaInput.setAttribute('autocomplete', ligar ? 'new-password' : 'current-password');
    msgErro.innerText = "";
}
document.getElementById('btnVoltarLogin').addEventListener('click', () => trocarModoCadastro(false));

btnCadastrar.addEventListener('click', () => {
    if (!modoCadastro) { trocarModoCadastro(true); document.getElementById('cadNome')?.focus(); return; }
    let lido = lerFormPerfil('cad');
    if (lido.erro) {
        msgErro.style.color = "#dc2626";
        msgErro.innerText = lido.erro;
        document.getElementById('cad' + lido.campo)?.focus();
        return;
    }
    let email = emailInput.value.trim(), senha = senhaInput.value;
    let email2 = (document.getElementById('cadEmail2')?.value || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msgErro.style.color = "#dc2626"; msgErro.innerText = "Digite um e-mail válido no campo E-mail, lá em cima."; emailInput.focus(); return; }
    if (email.toLowerCase() !== email2.toLowerCase()) { msgErro.style.color = "#dc2626"; msgErro.innerText = "Os dois e-mails não estão iguais. Confira: é por ele que você recupera a senha."; document.getElementById('cadEmail2')?.focus(); return; }
    if (criandoConta) return; // evita o 2º toque (ou Enter) criar de novo e mostrar "já está em uso"
    criandoConta = true;
    btnCadastrar.disabled = true;
    perfilDoCadastro = { email: email.toLowerCase(), perfil: lido.perfil };
    entrouComSenha = true;
    msgErro.style.color = "#0f172a";
    msgErro.innerText = "Criando conta e validando acesso...";
    createUserWithEmailAndPassword(auth, email, senha)
        .then(async (cred) => {
            // Sem e-mail de confirmação (suspenso a pedido do Dr. Jonas: não chegava): a conta já entra.
            // O perfil fica guardado no aparelho também, para a entrada não pedir o cadastro de novo.
            guardarPerfilLocal(cred.user.uid, lido.perfil);
            try {
                await setDoc(doc(db, COLECAO_USUARIOS, cred.user.uid), {
                    email: cred.user.email, perfil: lido.perfil,
                    cadastroEm: cred.user.metadata?.creationTime || new Date().toUTCString()
                }, { merge: true });
            } catch (e) { console.warn("Perfil não gravado no cadastro:", e.code || e.message); }
            trocarModoCadastro(false);
            msgErro.style.color = "#16a34a";
            msgErro.innerText = "Conta criada! Entrando...";
        })
        .catch(async (error) => {
            msgErro.style.color = "#dc2626";
            if (error.code !== 'auth/email-already-in-use') perfilDoCadastro = null;
            if (error.code === 'auth/email-already-in-use') {
                await tratarEmailJaCadastrado(email, senha, lido.perfil);
            } else if (error.code === 'auth/weak-password') {
                msgErro.innerText = "A senha deve ter pelo menos 6 caracteres.";
            } else {
                msgErro.innerText = mensagemDeErro(error);
            }
        })
        .finally(() => { criandoConta = false; btnCadastrar.disabled = false; });
});
let criandoConta = false;
// Perfil recém-preenchido em "Criar conta": o app pode abrir antes de o Firebase terminar de gravar,
// então a entrada usa esta cópia em vez de pedir o cadastro de novo.
let perfilDoCadastro = null;

// E-mail já cadastrado: em geral é um cadastro começado antes e não confirmado.
// Tenta entrar com a mesma senha: se a conta não foi confirmada, completa o cadastro e reenvia o e-mail.
async function tratarEmailJaCadastrado(email, senha, perfil) {
    try {
        entrouComSenha = true;
        let cred = await signInWithEmailAndPassword(auth, email, senha);
        // Senha certa: cadastro começado antes (quando o e-mail de confirmação não chegava). Grava os dados e entra.
        guardarPerfilLocal(cred.user.uid, perfil);
        try { await setDoc(doc(db, COLECAO_USUARIOS, cred.user.uid), { email: cred.user.email, perfil }, { merge: true }); } catch (e) { }
        trocarModoCadastro(false);
        msgErro.style.color = "#16a34a";
        msgErro.innerText = "Você já tinha cadastro com este e-mail. Entrando...";
    } catch (e) {
        perfilDoCadastro = null;
        trocarModoCadastro(false);
        emailInput.value = email;
        senhaInput.value = "";
        msgErro.style.color = "#dc2626";
        msgErro.innerText = e.code === 'auth/too-many-requests'
            ? mensagemDeErro(e)
            : "Este e-mail já tem cadastro no JR MED. Entre com a sua senha. Se não lembrar, toque em \"Esqueci minha senha\" para criar uma nova.";
    }
}

function mensagemDeErro(error) {
    switch (error.code) {
        case 'auth/too-many-requests':
            return "O Firebase bloqueou temporariamente por excesso de tentativas seguidas. Aguarde 5-10 minutos e tente de novo (isso NÃO significa que a senha está errada).";
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
            return "E-mail ou senha incorretos." + (googlePermitido() ? "" : " Se você criou a conta com o Google, digite o e-mail e toque em \"Esqueci minha senha\" para criar uma senha do JR MED.");
        case 'auth/user-not-found':
            return "Não existe conta com esse e-mail. Toque em \"Criar conta profissional\".";
        case 'auth/network-request-failed':
            return "Falha de conexão com a internet. Verifique o wifi/dados e tente de novo.";
        case 'auth/invalid-email':
            return "Esse e-mail não parece válido. Confira se digitou certo.";
        case 'auth/popup-closed-by-user':
            return "A janela do Google foi fechada antes de concluir o acesso.";
        case 'auth/cancelled-popup-request':
            return "";
        case 'auth/popup-blocked':
            return "O navegador bloqueou a janela do Google. Permita pop-ups para este site e tente de novo (ou entre com e-mail e senha).";
        case 'auth/operation-not-allowed':
            return "O acesso com Google ainda precisa ser ativado no painel do Firebase (Authentication → Sign-in method → Google).";
        case 'auth/unauthorized-domain':
            return "Este endereço ainda não está autorizado para login com Google no Firebase.";
        case 'auth/account-exists-with-different-credential':
            return "Já existe uma conta com este e-mail usando senha. Entre com e-mail e senha ou toque em \"Esqueci minha senha\".";
        default:
            return `Erro (${error.code || 'desconhecido'}): ${error.message}`;
    }
}

const CHAVE_GOOGLE_HINT = 'jrmed_google_hint';
const btnTrocarGoogle = document.getElementById('btnTrocarGoogle');
function lerGoogleHint() { try { return (localStorage.getItem(CHAVE_GOOGLE_HINT) || '').trim(); } catch (e) { return ''; } }
function atualizarBotaoTrocarGoogle() { if (btnTrocarGoogle) btnTrocarGoogle.style.display = lerGoogleHint() ? 'block' : 'none'; }
function guardarGoogleHint(email) { try { if (email) localStorage.setItem(CHAVE_GOOGLE_HINT, email.trim().toLowerCase()); } catch (e) { } atualizarBotaoTrocarGoogle(); }
function limparGoogleHint() { try { localStorage.removeItem(CHAVE_GOOGLE_HINT); } catch (e) { } atualizarBotaoTrocarGoogle(); }
if (googlePermitido()) atualizarBotaoTrocarGoogle(); else limparGoogleHint(); // computador compartilhado: não guarda o e-mail de ninguém

// Administrador no computador entra só com e-mail e senha, mesmo em computador pessoal: a conta dele altera os remédios de toda a equipe.
const AVISO_ADMIN_GOOGLE = "Conta de administrador: no computador, entre com e-mail e senha. Se não lembrar a senha, digite o e-mail e toque em \"Esqueci minha senha\".";
let entradaGoogle = false; // esta entrada veio agora do botão do Google (e não de uma sessão guardada)
let avisoLogin = "";       // aviso que a tela de login mostra depois de recusar uma entrada
async function sessaoVeioDoGoogle(user) {
    try { return (await user.getIdTokenResult()).signInProvider === 'google.com'; } catch (e) { return false; }
}
function recusarAdminGoogle() {
    avisoLogin = AVISO_ADMIN_GOOGLE;
    limparGoogleHint();
    limparAtividade();
    signOut(auth);
}

// Sessão guardada de administrador que veio do Google: confere sem segurar a abertura do app
function conferirGoogleAdmin(user) {
    if (ehAdminTotal() && ehComputador()) sessaoVeioDoGoogle(user).then(sim => { if (sim && auth.currentUser?.uid === user.uid) recusarAdminGoogle(); });
}

let entrouComSenha = false; // acabou de digitar a senha ou entrou via Google: não pede a digital logo em seguida
let entrandoGoogle = false;
async function entrarComGoogle(trocarConta) {
    if (entrandoGoogle || !googlePermitido()) return;
    entrandoGoogle = true;
    entradaGoogle = true;
    avisoLogin = "";
    if (btnEntrarGoogle) btnEntrarGoogle.disabled = true;
    if (btnTrocarGoogle) btnTrocarGoogle.disabled = true;
    marcarAtividade();
    entrouComSenha = true;
    msgErro.style.color = "#0f172a";
    msgErro.innerText = "Abrindo sua conta Google...";
    try {
        const provider = new GoogleAuthProvider();
        if (trocarConta) {
            provider.setCustomParameters({ prompt: 'select_account' });
        } else {
            const hint = lerGoogleHint();
            if (hint) provider.setCustomParameters({ login_hint: hint });
        }
        const cred = await signInWithPopup(auth, provider);
        if (modoCadastro) trocarModoCadastro(false);
        if (!avisoLogin) {
            if (cred?.user?.email) guardarGoogleHint(cred.user.email);
            msgErro.innerText = "";
        }
    } catch (error) {
        entrouComSenha = false;
        entradaGoogle = false;
        const txt = mensagemDeErro(error);
        msgErro.style.color = "#dc2626";
        msgErro.innerText = txt;
    } finally {
        entrandoGoogle = false;
        if (btnEntrarGoogle) btnEntrarGoogle.disabled = false;
        if (btnTrocarGoogle) btnTrocarGoogle.disabled = false;
    }
}
if (btnEntrarGoogle) btnEntrarGoogle.addEventListener('click', () => entrarComGoogle(false));
if (btnTrocarGoogle) btnTrocarGoogle.addEventListener('click', () => entrarComGoogle(true));
btnEntrar.addEventListener('click', () => {
    marcarAtividade();
    entradaGoogle = false;
    avisoLogin = "";
    entrouComSenha = true;
    msgErro.style.color = "#0f172a";
    msgErro.innerText = "Verificando credenciais...";
    signInWithEmailAndPassword(auth, emailInput.value, senhaInput.value)
        .catch((error) => {
            msgErro.style.color = "#dc2626";
            msgErro.innerText = mensagemDeErro(error);
        });
});

// "Esqueci minha senha": o Firebase envia um link para a pessoa criar uma senha nova.
document.getElementById('btnEsqueciSenha').addEventListener('click', () => {
    let email = emailInput.value.trim();
    if (!email) {
        msgErro.style.color = "#dc2626";
        msgErro.innerText = "Digite seu e-mail no campo acima e toque de novo em \"Esqueci minha senha\".";
        emailInput.focus();
        return;
    }
    msgErro.style.color = "#0f172a";
    msgErro.innerText = "Enviando o link para criar uma nova senha...";
    enviarNovaSenha(email)
        .then(() => {
            msgErro.style.color = "#16a34a";
            msgErro.innerText = `Enviamos o link para criar uma nova senha para ${email} (se esse e-mail tiver conta no JR MED). Procure na caixa de entrada e no spam o e-mail de noreply@jrmed-calculadora.firebaseapp.com. O link vale por 1 hora.`;
        })
        .catch((error) => {
            msgErro.style.color = "#dc2626";
            msgErro.innerText = mensagemDeErro(error);
        });
});

// Tecla Enter no login: no e-mail passa para a senha (ou entra, se já preenchida); na senha, entra.
emailInput.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    if (senhaInput.value && !modoCadastro) btnEntrar.click(); else senhaInput.focus();
});
senhaInput.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    (modoCadastro ? btnCadastrar : btnEntrar).click();
});

// ===== Sessão: sai sozinho depois de um tempo sem uso =====
// Computador (muitas vezes compartilhado no hospital): 1 h. Celular: sem limite (pedido do Dr. Jonas);
// no celular a proteção é a digital (js/digital.js). null = sem limite.
// A última atividade fica no aparelho (localStorage) e vale para todas as abas abertas.
const LIMITE_INATIVIDADE_COMPUTADOR_H = 1;
const LIMITE_INATIVIDADE_CELULAR_H = null;
const CHAVE_ATIVIDADE = 'jrmed_ultimaAtividade';
const EH_CELULAR = window.matchMedia('(pointer: coarse)').matches;
const LIMITE_HORAS = EH_CELULAR ? LIMITE_INATIVIDADE_CELULAR_H : LIMITE_INATIVIDADE_COMPUTADOR_H;
const LIMITE_MS = LIMITE_HORAS ? LIMITE_HORAS * 3600 * 1000 : null;
let sessaoExpirada = false, ultimaGravacao = 0;

function lerAtividade() { try { return +localStorage.getItem(CHAVE_ATIVIDADE) || 0; } catch (e) { return 0; } }
function marcarAtividade() { try { localStorage.setItem(CHAVE_ATIVIDADE, String(Date.now())); } catch (e) { } }
function limparAtividade() { try { localStorage.removeItem(CHAVE_ATIVIDADE); } catch (e) { } }

function aoUsarApp() {
    if (!auth.currentUser) return;
    let agora = Date.now();
    if (agora - ultimaGravacao > 30000) { ultimaGravacao = agora; marcarAtividade(); }
}
['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => window.addEventListener(ev, aoUsarApp, { passive: true, capture: true }));

// true = passou do limite e a sessão foi encerrada.
function conferirInatividade() {
    if (!auth.currentUser || !LIMITE_MS) return false;
    let ultima = lerAtividade();
    if (ultima && Date.now() - ultima > LIMITE_MS) {
        sessaoExpirada = true;
        limparAtividade();
        signOut(auth);
        return true;
    }
    return false;
}
setInterval(conferirInatividade, 60 * 1000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') conferirInatividade(); });
const infoSessao = document.getElementById('infoSessao');
if (infoSessao) infoSessao.innerText = LIMITE_MS
    ? `Por segurança, a sessão se encerra após ${LIMITE_HORAS} h sem uso neste computador.`
    : "No celular a sessão fica aberta. Para proteger, ative a digital acima.";
window.sairDaConta = () => { limparAtividade(); signOut(auth); };

btnSair.addEventListener('click', async () => {
    let u = window.__usuarioAtual;
    if (u && window.digitalAtivadaPara && digitalAtivadaPara(u.uid)) {
        if (window.fecharConfig) fecharConfig();
        if (!(await exigirDigital())) window.sairDaConta();
        return;
    }
    limparAtividade();
    signOut(auth);
});

function iniciarListenerMedicamentos() {
    if (paradaListenerMedicamentos) return; // já está ouvindo
    const q = query(collection(db, COLECAO_MEDICAMENTOS), orderBy("criadoEm", "desc"));
    paradaListenerMedicamentos = onSnapshot(q, (snapshot) => {
        let lista = snapshot.docs.map(d => ({ id: d.id, dados: d.data() }));
        if (window.atualizarMedicamentosCustomizados) {
            window.atualizarMedicamentosCustomizados(lista);
        }
    }, (erro) => {
        console.error("[JR MED] Não foi possível carregar os medicamentos da equipe:", erro);
    });
}

function pararListenerMedicamentos() {
    if (paradaListenerMedicamentos) { paradaListenerMedicamentos(); paradaListenerMedicamentos = null; }
}

function iniciarListenerCategorias() {
    if (paradaListenerCategorias) return;
    paradaListenerCategorias = onSnapshot(collection(db, COLECAO_CATEGORIAS), (snapshot) => {
        let lista = snapshot.docs.map(d => ({ id: d.id, dados: d.data() }));
        if (window.atualizarCategoriasCustomizadas) {
            window.atualizarCategoriasCustomizadas(lista);
        }
    }, (erro) => {
        console.error("[JR MED] Não foi possível carregar as categorias da equipe:", erro);
    });
}

function pararListenerCategorias() {
    if (paradaListenerCategorias) { paradaListenerCategorias(); paradaListenerCategorias = null; }
}

function iniciarListenerFichas() {
    if (paradaListenerFichas) return;
    paradaListenerFichas = onSnapshot(collection(db, COLECAO_FICHAS), (snapshot) => {
        let lista = snapshot.docs.map(d => ({ id: d.id, dados: d.data() }));
        if (window.atualizarFichasMedicamentos) {
            window.atualizarFichasMedicamentos(lista);
        }
    }, (erro) => {
        console.error("[JR MED] Não foi possível carregar as fichas completas:", erro);
    });
}

function pararListenerFichas() {
    if (paradaListenerFichas) { paradaListenerFichas(); paradaListenerFichas = null; }
}

// ⚡ Atalhos do usuário (js/atalhos.js): um documento por conta em "atalhos_usuarios/{uid}",
// que só o próprio usuário lê e grava (regra no Firestore). Nada de paciente: só modelos e ids de cards.
const COLECAO_ATALHOS = "atalhos_usuarios";
window.JRAtalhos = {
    ler: async () => {
        let u = auth.currentUser; if (!u) throw new Error("sem-login");
        let snap = await getDoc(doc(db, COLECAO_ATALHOS, u.uid));
        return snap.exists() && Array.isArray(snap.data().itens) ? snap.data().itens : [];
    },
    salvar: async (itens) => {
        let u = auth.currentUser; if (!u) throw new Error("sem-login");
        await setDoc(doc(db, COLECAO_ATALHOS, u.uid), { itens, atualizadoEm: serverTimestamp() });
    }
};

// Sugestões e erros reportados (js/painel-menu.js): cada pessoa lê e apaga só as dela; a equipe lê todas e só o administrador responde
// (regra no Firestore). O aviso para quem sugeriu é o campo "visto": a resposta grava false, a leitura grava true.
const COLECAO_SUGESTOES = "sugestoes";
let paradasSugestoes = [];
function iniciarListenerSugestoes(user) {
    if (paradasSugestoes.length || !sugestoesAtivo()) return;
    let ouvir = (consulta, avisar) => onSnapshot(consulta, s => avisar(s.docs.map(d => ({ ...d.data(), id: d.id }))), e => { console.warn("Sugestões não lidas:", e.code || e.message); avisar([], e); });
    paradasSugestoes.push(ouvir(query(collection(db, COLECAO_SUGESTOES), where("uid", "==", user.uid)), window.aoReceberMinhasSugestoes));
    if (window.usuarioVeSugestoes) paradasSugestoes.push(ouvir(query(collection(db, COLECAO_SUGESTOES), orderBy("criadoEm", "desc"), limit(300)), window.aoReceberTodasSugestoes));
}
function pararListenerSugestoes() { paradasSugestoes.forEach(p => p()); paradasSugestoes = []; }
const sugestoesDe = uid => getDocs(query(collection(db, COLECAO_SUGESTOES), where("uid", "==", uid)));
async function apagarSugestoesDe(uid) { let s = await sugestoesDe(uid); await Promise.all(s.docs.map(d => deleteDoc(d.ref))); }
window.JRSugestoes = {
    enviar: async ({ tipo, area, texto }) => {
        let u = auth.currentUser; if (!u) throw new Error("sem-login");
        await addDoc(collection(db, COLECAO_SUGESTOES), { uid: u.uid, nome: String(window.__perfilAtual?.nome || "").slice(0, 120), tipo, area, texto, status: "nova", visto: true, criadoEm: serverTimestamp() });
    },
    responder: async (id, { status, resposta, busca }) => updateDoc(doc(db, COLECAO_SUGESTOES, id), { status, resposta, busca, visto: false, respondidoEm: serverTimestamp() }),
    marcarVista: async id => updateDoc(doc(db, COLECAO_SUGESTOES, id), { visto: true }),
    apagar: async id => deleteDoc(doc(db, COLECAO_SUGESTOES, id))
};
// ===== Acessos da equipe (pedido do Dr. Jonas, 12/2026) =====
// Dono (EMAILS_ADMIN): pode tudo e é o único que dá ou tira acesso, em Usuários cadastrados.
// Administrador: tudo, menos dar ou tirar acesso. Equipe: entra na versão de teste e lê as sugestões, sem editar nada nem ver cadastros.
// O nível guardado no aparelho só adianta a tela: quem decide o que cada um lê e grava são as regras do Firestore.
const COLECAO_ACESSOS = "acessos_equipe";
const NIVEIS_ACESSO = {
    equipe: { nome: "Equipe", pode: "Entra na versão de teste e lê as sugestões recebidas. Não edita remédios e não vê os cadastros." },
    admin: { nome: "Administrador", pode: "Faz tudo o que você faz: edita remédios, categorias e fichas (vale na hora no site oficial), responde sugestões, vê e exclui os cadastros dos médicos. Só não coloca nem tira pessoas da equipe." }
};
let nivelAcesso = "", paradaAcesso = null;
const ehDono = () => EMAILS_ADMIN.includes(auth.currentUser?.email);
const ehAdminTotal = () => ehDono() || nivelAcesso === "admin";
const nivelValido = n => Object.hasOwn(NIVEIS_ACESSO, n) ? n : "";
function lerNivelLocal(uid) { try { let d = JSON.parse(localStorage.getItem('jrmed_acesso') || 'null'); return d && d.uid === uid ? nivelValido(d.nivel) : ""; } catch (e) { return ""; } }
function guardarNivelLocal(uid, nivel) { try { if (nivel) localStorage.setItem('jrmed_acesso', JSON.stringify({ uid, nivel })); else localStorage.removeItem('jrmed_acesso'); } catch (e) { } }
async function buscarNivel(uid) {
    try { let s = await getDoc(doc(db, COLECAO_ACESSOS, uid)); return nivelValido(s.data()?.nivel); }
    catch (e) { console.warn("Acesso da equipe não lido:", e.code || e.message); return ""; }
}
// O que aparece na tela para cada nível
function aplicarAcesso(user) {
    let adm = ehAdminTotal(), daEquipe = adm || !!nivelAcesso;
    window.usuarioEhAdmin = adm;
    window.usuarioVeSugestoes = daEquipe;
    let mostrar = (id, sim, como) => { let el = document.getElementById(id); if (el) el.style.display = sim ? como : "none"; };
    ['btnAddMed', 'btnCategorias', 'btnUsuarios'].forEach(id => mostrar(id, adm, "inline-flex"));
    mostrar('cfgEquipe', adm || (daEquipe && sugestoesAtivo()), "block");
    pararListenerSugestoes();
    iniciarListenerSugestoes(user);
    if (window.atualizarVisibilidadeAdmin) window.atualizarVisibilidadeAdmin();
}
// Acesso dado aparece na hora; acesso trocado ou tirado recarrega a página, para não sobrar nada do nível antigo na tela.
function iniciarListenerAcesso(user) {
    if (paradaAcesso || ehDono()) return;
    let mudou = nivel => {
        if (nivel === nivelAcesso) return;
        let tinha = nivelAcesso;
        nivelAcesso = nivel;
        guardarNivelLocal(user.uid, nivel);
        if (tinha) { location.reload(); return; }
        aplicarAcesso(user);
        conferirGoogleAdmin(user);
    };
    paradaAcesso = onSnapshot(doc(db, COLECAO_ACESSOS, user.uid), s => {
        if (s.metadata?.fromCache && !s.exists()) return; /* sem internet: não dá para saber */
        mudou(nivelValido(s.data()?.nivel));
    }, e => { if (e.code === 'permission-denied') mudou(""); });
}
function pararListenerAcesso() { if (paradaAcesso) { paradaAcesso(); paradaAcesso = null; } }

window.JRConta = { trocarSenha: async () => { let u = auth.currentUser; if (!u) throw new Error("sem-login"); await enviarNovaSenha(u.email); } };

// Exposto para o script principal do app (não-módulo) poder salvar/excluir.
window.JRFirestore = {
    salvarMedicamento: async (regra) => {
        if (!auth.currentUser) throw new Error("Sessão expirada. Faça login novamente.");
        if (!ehAdminTotal()) throw new Error("Apenas o administrador pode adicionar medicamentos.");
        regra.criadoPor = auth.currentUser.email;
        regra.criadoEm = serverTimestamp();
        await addDoc(collection(db, COLECAO_MEDICAMENTOS), regra);
    },
    editarMedicamento: async (idDocumento, regra) => {
        if (!auth.currentUser) throw new Error("Sessão expirada. Faça login novamente.");
        if (!ehAdminTotal()) throw new Error("Apenas o administrador pode editar medicamentos.");
        regra.editadoPor = auth.currentUser.email;
        regra.editadoEm = serverTimestamp();
        await updateDoc(doc(db, COLECAO_MEDICAMENTOS, idDocumento), regra);
    },
    excluirMedicamento: async (idDocumento) => {
        if (!auth.currentUser) throw new Error("Sessão expirada. Faça login novamente.");
        if (!ehAdminTotal()) throw new Error("Apenas o administrador pode remover medicamentos.");
        await deleteDoc(doc(db, COLECAO_MEDICAMENTOS, idDocumento));
    },
    salvarCategoria: async (dados) => {
        if (!auth.currentUser) throw new Error("Sessão expirada. Faça login novamente.");
        if (!ehAdminTotal()) throw new Error("Apenas o administrador pode criar categorias.");
        dados.criadoPor = auth.currentUser.email;
        dados.criadoEm = serverTimestamp();
        await addDoc(collection(db, COLECAO_CATEGORIAS), dados);
    },
    editarCategoria: async (idDocumento, dados) => {
        if (!auth.currentUser) throw new Error("Sessão expirada. Faça login novamente.");
        if (!ehAdminTotal()) throw new Error("Apenas o administrador pode editar categorias.");
        dados.editadoPor = auth.currentUser.email;
        dados.editadoEm = serverTimestamp();
        await updateDoc(doc(db, COLECAO_CATEGORIAS, idDocumento), dados);
    },
    excluirCategoria: async (idDocumento) => {
        if (!auth.currentUser) throw new Error("Sessão expirada. Faça login novamente.");
        if (!ehAdminTotal()) throw new Error("Apenas o administrador pode remover categorias.");
        await deleteDoc(doc(db, COLECAO_CATEGORIAS, idDocumento));
    },
    salvarFicha: async (idMedicamento, dados) => {
        if (!auth.currentUser) throw new Error("Sessão expirada. Faça login novamente.");
        if (!ehAdminTotal()) throw new Error("Apenas o administrador pode editar a ficha completa.");
        dados.atualizadoPor = auth.currentUser.email;
        dados.atualizadoEm = serverTimestamp();
        // Documento com ID = o próprio ID do medicamento, pra funcionar tanto com
        // remédio fixo do app quanto com remédio criado pela equipe.
        await setDoc(doc(db, COLECAO_FICHAS, idMedicamento), dados, { merge: true });
    }
};

// ===== Usuários cadastrados (tela só do administrador) =====
// O navegador não consegue listar as contas do Firebase Authentication. Por isso,
// a cada acesso com e-mail confirmado, o app grava/atualiza um documento do próprio
// usuário em "usuarios" (id = uid). Só o administrador lê a coleção (regra no Firestore).
const COLECAO_USUARIOS = "usuarios";
let usuariosCarregados = [];

// entrou = false: a pessoa fez o login, mas ficou na porta (cadastro por completar ou versão de teste).
// Ela aparece na lista de usuários, mas não conta como acesso: "acessos" é só quem abriu o app de verdade.
async function registrarAcesso(user, entrou) {
    try {
        await setDoc(doc(db, COLECAO_USUARIOS, user.uid), {
            email: user.email,
            cadastroEm: user.metadata?.creationTime || null,
            ultimoAcesso: serverTimestamp(),
            acessos: increment(entrou ? 1 : 0),
            versao: MODO_TESTE ? "teste" : "oficial"
        }, { merge: true });
    } catch (e) {
        // A regra do banco não aceitou gravar 0: grava como antes, para a pessoa não sumir da lista de usuários.
        if (!entrou && e.code === 'permission-denied') return registrarAcesso(user, true);
        // Sem a regra do Firestore, o registro é recusado: o app segue normalmente.
        console.warn("Registro de acesso não gravado:", e.code || e.message);
    }
}

function dataBR(d, comHora) {
    if (!d || isNaN(d)) return "—";
    let txt = d.toLocaleDateString('pt-BR');
    return comHora ? txt + " " + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : txt;
}

// Situação do cadastro na lista (situacaoPerfil, js/cadastro.js). "Falta aceitar os Termos" não é cadastro incompleto:
// os dados estão certos e o app pede o aceite na próxima entrada.
const SITUACOES_USUARIO = {
    completo: { nome: "Completo" },
    termos: { nome: "Falta aceitar os Termos", tag: "falta aceitar os Termos", classe: "usu-tag-termos" },
    incompleto: { nome: "Cadastro incompleto", tag: "cadastro incompleto", classe: "usu-tag-pend" },
    vazio: { nome: "Sem cadastro", tag: "sem cadastro", classe: "usu-tag-pend" }
};
const FILTROS_USUARIOS = [["todos", "Todos"], ["equipe", "Equipe"], ["incompletos", "Incompletos"], ["termos", "Falta aceitar os Termos"]];
let filtroUsuarios = "todos";
window.filtrarUsuarios = f => { filtroUsuarios = f; window.renderizarUsuarios(); };
function usuarioNoFiltro(u, filtro) {
    if (filtro === "equipe") return !!u.nivel || EMAILS_ADMIN.includes(u.email);
    let s = situacaoPerfil(u.perfil);
    return filtro === "todos" || (filtro === "termos" ? s === "termos" : s === "incompleto" || s === "vazio");
}
function textoFaltas(perfil) {
    return situacaoPerfil(perfil) === "vazio" ? "todo o cadastro (não preencheu nada)" : faltasPerfil(perfil).map(f => f.texto).join(", ");
}

// Só o dono vê: escolher o acesso de cada pessoa
let avisoAcesso = null; // { uid, texto, ruim } da última troca
function htmlAcesso(u, esc) {
    if (!ehDono() || EMAILS_ADMIN.includes(u.email)) return '';
    let aviso = avisoAcesso && avisoAcesso.uid === u.uid ? avisoAcesso : null;
    let opcao = (nivel, nome, pode) => `<button type="button" class="usu-nivel" aria-pressed="${(u.nivel || "") === nivel}" data-acesso="${nivel}" data-uid="${esc(u.uid)}"><strong>${nome}</strong><span>${pode}</span></button>`;
    return `<details class="usu-acesso"${aviso ? ' open' : ''}><summary>Acesso: ${NIVEIS_ACESSO[u.nivel]?.nome || "comum"} <span>Mudar</span></summary>
        ${opcao("", "Comum", "Usa o JR MED como qualquer profissional.")}${Object.entries(NIVEIS_ACESSO).map(([id, n]) => opcao(id, n.nome, n.pode)).join('')}
        <p class="mn-msg${aviso ? (aviso.ruim ? ' ruim' : ' bom') : ''}" role="status">${aviso ? esc(aviso.texto) : ''}</p></details>`;
}
async function mudarAcesso(uid, nivel) {
    let u = usuariosCarregados.find(x => x.uid === uid);
    if (!u || !ehDono() || (u.nivel || "") === nivel) return;
    let quem = `${u.perfil?.nome || "Sem nome"}\n${u.email}`;
    if (!confirm(nivel ? `Dar acesso de ${NIVEIS_ACESSO[nivel].nome.toUpperCase()} para:\n\n${quem}\n\n${NIVEIS_ACESSO[nivel].pode}\n\nConfirme antes, com a própria pessoa, que esta conta é dela.` : `Tirar o acesso de:\n\n${quem}\n\nA pessoa volta a usar o JR MED como qualquer profissional.`)) return;
    avisoAcesso = { uid, texto: "Salvando..." };
    window.renderizarUsuarios();
    try {
        let ref = doc(db, COLECAO_ACESSOS, uid);
        if (nivel) await setDoc(ref, { nivel, desde: serverTimestamp() }); else await deleteDoc(ref);
        u.nivel = nivel;
        avisoAcesso = { uid, texto: nivel ? "Acesso liberado." : "Acesso retirado." };
    } catch (e) {
        avisoAcesso = { uid, ruim: true, texto: e.code === 'permission-denied' ? "O Firebase não aceitou. Falta publicar as regras novas (acessos da equipe)." : "Não foi possível salvar. Confira a internet e tente de novo." };
    }
    window.renderizarUsuarios();
}
document.getElementById('listaUsuarios').addEventListener('click', ev => {
    let b = ev.target.closest('[data-acesso]');
    if (b) mudarAcesso(b.dataset.uid, b.dataset.acesso);
});

window.renderizarUsuarios = function () {
    let caixa = document.getElementById('listaUsuarios');
    if (!caixa) return;
    let termo = (document.getElementById('buscaUsuarios')?.value || "").trim().toLowerCase();
    let lista = usuariosCarregados.filter(u => usuarioNoFiltro(u, filtroUsuarios) && [u.email, u.perfil?.nome, u.perfil?.registro, resumoPerfil(u.perfil)].join(' ').toLowerCase().includes(termo));
    let seteDias = Date.now() - 7 * 864e5;
    let recentes = usuariosCarregados.filter(u => u.ultimo && u.ultimo.getTime() >= seteDias).length;
    let esc = t => String(t).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
    let limiteInativo = Date.now() - PRAZO_INATIVO_MS;
    let nInativos = usuariosCarregados.filter(u => u.ultimo && u.ultimo.getTime() < limiteInativo && !usuarioNoFiltro(u, "equipe")).length;
    let filtros = FILTROS_USUARIOS.map(([id, nome]) => `<button type="button" class="usu-filtro" aria-pressed="${filtroUsuarios === id}" onclick="filtrarUsuarios('${id}')">${nome} (${usuariosCarregados.filter(u => usuarioNoFiltro(u, id)).length})</button>`).join('');
    // No filtro "Incompletos": quantas pessoas deixaram cada item em branco, do mais comum para o menos comum
    let contagem = {};
    if (filtroUsuarios === "incompletos") usuariosCarregados.filter(u => usuarioNoFiltro(u, "incompletos")).forEach(u =>
        (situacaoPerfil(u.perfil) === "vazio" ? ["não preencheram nada"] : faltasPerfil(u.perfil).map(f => f.tipo === "formatura" ? "CRM depois da formatura" : f.texto)).forEach(t => contagem[t] = (contagem[t] || 0) + 1));
    let resumoFaltas = Object.entries(contagem).sort((a, b) => b[1] - a[1]).map(([t, n]) => `${esc(t)}: ${n}`).join(' · ');
    let item = u => {
        let s = situacaoPerfil(u.perfil), sit = SITUACOES_USUARIO[s], naPorta = s === "incompleto" || s === "vazio", n = +u.acessos || 0;
        return `<div class="usu-item">
            <div class="usu-avatar">${esc((u.email || "?").charAt(0).toUpperCase())}</div>
            <div class="usu-dados">
                <div class="usu-email">${esc(u.perfil?.nome || u.email || "(sem e-mail)")}${EMAILS_ADMIN.includes(u.email) ? ' <span class="usu-tag">dono</span>' : u.nivel ? ` <span class="usu-tag">${NIVEIS_ACESSO[u.nivel].nome.toLowerCase()}</span>` : ''}${sit.tag ? ` <span class="usu-tag ${sit.classe}">${sit.tag}</span>` : ''}</div>
                ${u.perfil?.nome ? `<div class="usu-info">${esc(u.email)}</div>` : ''}
                ${u.perfil ? `<div class="usu-perfil">${esc(resumoPerfil(u.perfil))}${u.perfil.celular ? ' · ' + esc(u.perfil.celular) : ''}</div>` : ''}
                ${naPorta ? `<div class="usu-falta"><strong>Falta:</strong> ${esc(textoFaltas(u.perfil))}</div>` : ''}
                <div class="usu-info">Cadastro: ${dataBR(u.cadastro)} · ${naPorta ? 'Último login' : 'Último acesso'}: ${dataBR(u.ultimo, true)}${u.versao === 'teste' ? ' (teste)' : ''} · ${n ? `${n} acesso(s)` : 'nunca abriu o app'}</div>
                ${htmlAcesso(u, esc)}
            </div>
        </div>`;
    };
    caixa.innerHTML = `<div class="usu-resumo"><strong>${usuariosCarregados.length}</strong> usuário(s) no total · ${recentes} fizeram login nos últimos 7 dias</div>
        <div class="usu-filtros">${filtros}</div>` +
        (resumoFaltas ? `<div class="usu-resumo"><strong>O que mais falta:</strong> ${resumoFaltas}</div>` : '') +
        (nInativos ? `<div class="usu-erro">${nInativos} cadastro(s) sem acesso há mais de 5 anos devem ser excluídos (Política de Privacidade). <button type="button" class="usu-csv" onclick="excluirInativos()">Excluir agora</button></div>` : '') +
        (lista.length ? lista.map(u => item(u)).join('') : '<p class="form-hint">Nenhum usuário encontrado.</p>');
};

// ===== Meus dados (LGPD, art. 18): ver, corrigir, baixar e excluir a própria conta =====
const PRAZO_INATIVO_MS = 5 * 365.25 * 864e5; // contas sem acesso por 5 anos são excluídas (Política de Privacidade)
function baixarArquivo(nome, conteudo, tipo) {
    let a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
    a.download = nome;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function msgMeusDados(txt, cor) { let m = document.getElementById('mdMsg'); m.style.color = cor || "#0f172a"; m.innerText = txt; }

document.getElementById('btnMeusDados').addEventListener('click', () => {
    if (window.fecharConfig) fecharConfig();
    let u = auth.currentUser;
    if (!u) return;
    document.getElementById('mdEmail').innerText = u.email;
    document.getElementById('meusDadosForm').innerHTML = htmlFormPerfil('md', window.__perfilAtual || lerPerfilLocal(u.uid) || {});
    document.getElementById('mdSenhaExcluir').value = "";
    msgMeusDados("");
    abrirModal('modalMeusDados');
});

document.getElementById('btnSalvarMeusDados').addEventListener('click', async () => {
    let u = auth.currentUser, lido = lerFormPerfil('md');
    if (!u) return;
    if (lido.erro) { msgMeusDados(lido.erro, "#dc2626"); document.getElementById('md' + lido.campo)?.focus(); return; }
    msgMeusDados("Salvando...");
    try {
        await setDoc(doc(db, COLECAO_USUARIOS, u.uid), { email: u.email, perfil: lido.perfil }, { merge: true });
        guardarPerfilLocal(u.uid, lido.perfil);
        window.__perfilAtual = lido.perfil;
        msgMeusDados("✅ Dados atualizados.", "#16a34a");
    } catch (e) { msgMeusDados("Não foi possível salvar (" + (e.code || e.message) + ").", "#dc2626"); }
});

document.getElementById('btnBaixarMeusDados').addEventListener('click', async () => {
    let u = auth.currentUser;
    if (!u) return;
    let dados = { email: u.email, cadastroEm: u.metadata?.creationTime || null, ultimoLogin: u.metadata?.lastSignInTime || null };
    try {
        let snap = await getDoc(doc(db, COLECAO_USUARIOS, u.uid));
        if (snap.exists()) {
            let x = snap.data();
            Object.assign(dados, { perfil: x.perfil || null, acessos: x.acessos || null, ultimoAcesso: x.ultimoAcesso?.toDate ? x.ultimoAcesso.toDate().toISOString() : null });
        }
    } catch (e) { dados.perfil = window.__perfilAtual || null; }
    if (nivelAcesso) dados.acessoNaEquipe = NIVEIS_ACESSO[nivelAcesso].nome;
    try { dados.atalhos = await window.JRAtalhos.ler(); } catch (e) { }
    try { dados.sugestoes = (await sugestoesDe(u.uid)).docs.map(d => { let { uid, visto, criadoEm, respondidoEm, ...s } = d.data(); return { ...s, enviadaEm: criadoEm?.toDate?.().toISOString() || null, respondidaEm: respondidoEm?.toDate?.().toISOString() || null }; }); } catch (e) { }
    baixarArquivo("meus-dados-jrmed.json", JSON.stringify(dados, null, 2), "application/json");
    msgMeusDados("Arquivo \"meus-dados-jrmed.json\" baixado.", "#16a34a");
});

document.getElementById('btnExcluirConta').addEventListener('click', async () => {
    let u = auth.currentUser, senha = document.getElementById('mdSenhaExcluir').value;
    if (!u) return;
    let provedores = (u.providerData || []).map(p => p.providerId);
    let usaSenha = provedores.includes('password');
    let usaGoogle = provedores.includes('google.com');
    if (usaSenha && !senha) { msgMeusDados("Digite a sua senha para confirmar a exclusão.", "#dc2626"); return; }
    if (!confirm("Excluir a sua conta do JR MED? O login e o cadastro serão apagados e isso não pode ser desfeito.")) return;
    msgMeusDados("Excluindo...");
    try {
        if (usaSenha) await reauthenticateWithCredential(u, EmailAuthProvider.credential(u.email, senha));
        else if (usaGoogle) await reauthenticateWithPopup(u, new GoogleAuthProvider());
        try { await deleteDoc(doc(db, COLECAO_ATALHOS, u.uid)); } catch (e) { }
        pararListenerAcesso(); /* sem isto, apagar o acesso recarregava a página no meio da exclusão */
        if (nivelAcesso) await deleteDoc(doc(db, COLECAO_ACESSOS, u.uid));
        try { pararListenerSugestoes(); await apagarSugestoesDe(u.uid); } catch (e) { }
        await deleteDoc(doc(db, COLECAO_USUARIOS, u.uid));
        ['jrmed_perfil', 'jrmed_acesso', 'jrmed_atalhos_meus', 'jrmed_digital', CHAVE_ATIVIDADE].forEach(k => { try { localStorage.removeItem(k); } catch (e) { } });
        limparGoogleHint();
        await deleteUser(u);
        fecharModal('modalMeusDados');
        msgErro.style.color = "#16a34a";
        msgErro.innerText = "Sua conta foi excluída. Obrigado por ter usado o JR MED.";
    } catch (e) {
        msgMeusDados(e.code === 'auth/wrong-password' || e.code === 'auth/invalid-credential' ? "Senha incorreta." : mensagemDeErro(e), "#dc2626");
    }
});

// Administrador: excluir os cadastros sem acesso há mais de 5 anos.
window.excluirInativos = async function () {
    let limite = Date.now() - PRAZO_INATIVO_MS;
    let inativos = usuariosCarregados.filter(u => u.ultimo && u.ultimo.getTime() < limite && !usuarioNoFiltro(u, "equipe"));
    if (!inativos.length) return;
    if (!confirm(`Excluir ${inativos.length} cadastro(s) sem acesso há mais de 5 anos?\n\nO login (e-mail) dessas pessoas também deve ser apagado no console do Firebase → Authentication → Usuários.`)) return;
    for (let u of inativos) { try { await apagarSugestoesDe(u.uid); } catch (e) { console.warn(e); } try { await deleteDoc(doc(db, COLECAO_USUARIOS, u.uid)); } catch (e) { console.warn(e); } }
    alert("Cadastros excluídos:\n" + inativos.map(u => u.email).join("\n"));
    window.carregarUsuarios();
};

// Planilha (CSV com ";" e acentos, abre direto no Excel).
window.baixarUsuariosCSV = function () {
    let cab = ["Nome", "E-mail", "Atividade", "Conselho", "Registro", "UF", "Especialidade", "Faculdade", "Formatura", "Celular", "Cadastro", "Último acesso", "Acessos", "Situação", "O que falta"];
    let cel = v => {
        let s = String(v ?? "");
        if (/^[=@\-\t\r]|^\+(?!\d)/.test(s)) s = "'" + s; // fórmula de planilha: texto que começa com = @ - ou + (sem número depois) ganha apóstrofo
        return '"' + s.replace(/"/g, '""') + '"';
    };
    let linhas = usuariosCarregados.map(u => {
        let p = u.perfil || {};
        return [p.nome, u.email, ATIVIDADES_PERFIL[p.atividade]?.nome, p.conselho, p.registro, p.uf, p.especialidade, p.instituicao,
            p.formaturaMes ? String(p.formaturaMes).padStart(2, '0') + "/" + p.formaturaAno : "", p.celular,
            dataBR(u.cadastro), dataBR(u.ultimo, true), u.acessos || "", SITUACOES_USUARIO[situacaoPerfil(u.perfil)].nome, textoFaltas(u.perfil)].map(cel).join(';');
    });
    let blob = new Blob(["\uFEFF" + [cab.map(cel).join(';'), ...linhas].join('\r\n')], { type: "text/csv;charset=utf-8" });
    let a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = "usuarios-jrmed-" + new Date().toISOString().slice(0, 10) + ".csv";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};

window.carregarUsuarios = async function () {
    let caixa = document.getElementById('listaUsuarios');
    if (!caixa) return;
    caixa.innerHTML = '<p class="form-hint">Carregando…</p>';
    try {
        if (!ehAdminTotal()) throw new Error("Apenas o administrador pode ver os usuários.");
        let snap = await getDocs(query(collection(db, COLECAO_USUARIOS), orderBy("ultimoAcesso", "desc")));
        let niveis = {};
        try { (await getDocs(collection(db, COLECAO_ACESSOS))).docs.forEach(d => niveis[d.id] = nivelValido(d.data().nivel)); } catch (e) { console.warn("Acessos não lidos:", e.code || e.message); }
        avisoAcesso = null;
        usuariosCarregados = snap.docs.map(d => {
            let x = d.data();
            return { uid: d.id, nivel: niveis[d.id] || "", email: x.email, perfil: x.perfil || null, cadastro: x.cadastroEm ? new Date(x.cadastroEm) : null, ultimo: x.ultimoAcesso?.toDate ? x.ultimoAcesso.toDate() : null, acessos: x.acessos, versao: x.versao };
        });
        window.renderizarUsuarios();
    } catch (e) {
        let semPermissao = (e.code || "").includes("permission");
        caixa.innerHTML = semPermissao
            ? '<div class="usu-erro"><strong>Falta liberar a coleção "usuarios" no Firebase.</strong> No console do Firebase → Firestore Database → Regras, acrescente o bloco de regras que o Claude enviou e clique em Publicar.</div>'
            : `<div class="usu-erro">Não foi possível carregar: ${escaparHtml(String(e.message || e.code || "erro desconhecido"))}</div>`;   /* texto do erro escapado antes de ir para a tela */
    }
};

// E-mails do Firebase (o texto do modelo não pode ser editado neste projeto): ao terminar
// no link do e-mail, a página do Firebase mostra "Continuar", que volta ao JR MED com um aviso.
function urlDeVolta(param) { return location.origin + location.pathname + '?' + param + '=1'; }
async function enviarNovaSenha(email) {
    try { await sendPasswordResetEmail(auth, email, { url: urlDeVolta('senhaRedefinida') }); }
    catch (e) { if (String(e.code || '').includes('continue-uri') || String(e.code || '').includes('unauthorized')) await sendPasswordResetEmail(auth, email); else throw e; }
}
(function avisoDeVolta() {
    let q = new URLSearchParams(location.search), txt = null;
    if (q.has('emailConfirmado')) txt = "✅ E-mail confirmado! Agora entre com o seu e-mail e senha.";
    if (q.has('senhaRedefinida')) txt = "✅ Senha alterada! Entre com a nova senha.";
    if (!txt) return;
    msgErro.style.color = "#16a34a";
    msgErro.innerText = txt;
    history.replaceState(null, '', location.pathname);
})();

const telaPerfil = document.getElementById('tela-perfil');
function lerPerfilLocal(uid) { try { let d = JSON.parse(localStorage.getItem('jrmed_perfil') || 'null'); return d && d.uid === uid ? d.perfil : null; } catch (e) { return null; } }
function guardarPerfilLocal(uid, perfil) { try { localStorage.setItem('jrmed_perfil', JSON.stringify({ uid, perfil })); } catch (e) { } }

// Teste: tira a tela "Verificando acesso…" (css/inicio.css). No site oficial a classe nunca é colocada.
function sairDaVerificacao() { document.documentElement.classList.remove('verificando-acesso', 'login-aberto', 'com-sessao'); } // 'login-aberto': o login volta a ficar escondido até o botão "Entrar" da página inicial

// Teste: atualiza o nome e o e-mail na tela quando o cadastro no servidor for diferente da cópia do aparelho.
function atualizarPerfilNaTela(user, perfil) {
    window.__perfilAtual = perfil || null;
    window.__usuarioAtual = { uid: user.uid, email: user.email, nome: perfil?.nome || "" };
}

// Teste: depois de abrir o app com a cópia do aparelho, confere o cadastro no servidor sem travar a tela.
async function conferirPerfilDepois(user, copia) {
    try {
        let snap = await getDoc(doc(db, COLECAO_USUARIOS, user.uid));
        let doServidor = snap.exists() ? (snap.data().perfil || null) : null;
        if (pendenciaPerfil(doServidor)) {
            // Servidor sem cadastro completo: grava a cópia que está completa (igual à entrada de antes)
            gravarCopiaDoCadastro(user, copia);
        } else if (JSON.stringify(doServidor) !== JSON.stringify(copia)) {
            // Cadastro mudou em outro aparelho: atualiza a cópia e o nome na tela
            guardarPerfilLocal(user.uid, doServidor);
            atualizarPerfilNaTela(user, doServidor);
        }
    } catch (e) {
        // Sem internet agora: segue com a cópia do aparelho
        console.warn("Perfil não conferido agora:", e.code || e.message);
    }
    registrarAcesso(user, true); /* depois da leitura: com a gravação pendente, o Firebase devolvia a cópia local sem o perfil */
}

// Manda para o servidor o cadastro completo que está só neste aparelho. Se o servidor recusar, o cadastro continuaria
// incompleto na lista com a pessoa usando o app: abre a tela do cadastro para ela conferir e salvar de novo.
function gravarCopiaDoCadastro(user, copia) {
    setDoc(doc(db, COLECAO_USUARIOS, user.uid), { email: user.email, perfil: copia }, { merge: true }).catch(e => {
        console.warn("Cadastro não gravado:", e.code || e.message);
        if (e.code === 'permission-denied' && auth.currentUser?.uid === user.uid)
            pedirPerfil(user, copia, "O seu cadastro não ficou gravado no servidor. Confira os dados e salve de novo.");
    });
}

function mostrarApp(user, perfil) {
    sairDaVerificacao();
    document.documentElement.classList.add('com-sessao'); // esconde a página inicial pública (teste)
    telaLogin.style.display = "none";
    telaPerfil.style.display = "none";
    appPrincipal.style.display = "block";
    window.__usuarioAtual = { uid: user.uid, email: user.email, nome: perfil?.nome || "" };
    window.__perfilAtual = perfil || null;
    if (window.atualizarBotaoDigital) atualizarBotaoDigital();
    iniciarListenerMedicamentos();
    iniciarListenerCategorias();
    iniciarListenerFichas();
    aplicarAcesso(user);
    iniciarListenerAcesso(user);
    if (window.aoEntrarNoApp) aoEntrarNoApp(); /* tela inicial (js/inicio.js), só no teste */
}

// Pede o cadastro profissional (bloqueia o app até salvar).
function pedirPerfil(user, perfil, motivo) {
    sairDaVerificacao();
    document.documentElement.classList.add('com-sessao');
    telaLogin.style.display = "none";
    appPrincipal.style.display = "none";
    if (window.aoSairDoApp) aoSairDoApp(); /* esconde também a tela inicial, se o app já estava aberto */
    telaPerfil.style.display = "flex";
    document.getElementById('perfilTitulo').innerText = "Complete seu cadastro";
    document.getElementById('perfilMotivo').innerText = motivo;
    document.getElementById('perfilForm').innerHTML = htmlFormPerfil('pf', perfil);
    document.getElementById('perfilErro').innerText = "";
    let btnSalvar = document.getElementById('btnSalvarPerfil');
    btnSalvar.innerText = "Salvar e entrar";
    btnSalvar.disabled = false;
    btnSalvar.onclick = async () => {
        let erroEl = document.getElementById('perfilErro');
        let lido = lerFormPerfil('pf');
        if (lido.erro) { erroEl.style.color = "#dc2626"; erroEl.innerText = lido.erro; document.getElementById('pf' + lido.campo)?.focus(); return; }
        erroEl.style.color = "#0f172a"; erroEl.innerText = "Salvando...";
        btnSalvar.disabled = true;
        /* sem internet, o Firebase não responde: ele espera a conexão voltar. Avisa em vez de ficar parado em "Salvando..." */
        let demora = setTimeout(() => { erroEl.innerText = "Está demorando. Confira a internet: assim que a conexão voltar, o cadastro é salvo e o app abre sozinho."; }, 10000);
        try {
            await setDoc(doc(db, COLECAO_USUARIOS, user.uid), { email: user.email, perfil: lido.perfil }, { merge: true });
            guardarPerfilLocal(user.uid, lido.perfil);
            if (auth.currentUser?.uid !== user.uid) return; /* saiu enquanto salvava */
            mostrarApp(user, lido.perfil);
            registrarAcesso(user, true);
        } catch (e) {
            erroEl.style.color = "#dc2626";
            erroEl.innerText = e.code === 'permission-denied'
                ? "O servidor não aceitou o cadastro. Confira os dados e salve de novo; se continuar, escreva para jrmedprescricao@gmail.com."
                : "Não foi possível salvar (" + (e.code || e.message) + "). Verifique a internet e tente de novo.";
        } finally { clearTimeout(demora); btnSalvar.disabled = false; }
    };
}

// O servidor não respondeu e este aparelho não tem o cadastro completo guardado: o app NÃO abre sem conferir
// (pedido do Dr. Jonas, 12/2026: ninguém entra com cadastro incompleto). Tenta de novo no botão e quando a internet volta.
let esperandoConferencia = null;
function pedirNovaConferencia(user) {
    sairDaVerificacao();
    document.documentElement.classList.add('com-sessao');
    telaLogin.style.display = "none";
    appPrincipal.style.display = "none";
    if (window.aoSairDoApp) aoSairDoApp(); /* esconde também a tela inicial, se o app já estava aberto */
    telaPerfil.style.display = "flex";
    document.getElementById('perfilTitulo').innerText = "Sem conexão com o servidor";
    document.getElementById('perfilMotivo').innerText = "Não conseguimos conferir o seu cadastro agora. Verifique a internet e tente de novo. Depois da primeira entrada neste aparelho, o app abre mesmo sem internet.";
    document.getElementById('perfilForm').innerHTML = "";
    document.getElementById('perfilErro').innerText = "";
    let btn = document.getElementById('btnSalvarPerfil');
    btn.innerText = "Tentar de novo";
    btn.disabled = false;
    esperandoConferencia = user;
    btn.onclick = () => {
        if (!esperandoConferencia) return;
        esperandoConferencia = null;
        btn.disabled = true;
        btn.innerText = "Conferindo...";
        conferirCadastro(user);
    };
}
window.addEventListener('online', () => { if (esperandoConferencia && auth.currentUser?.uid === esperandoConferencia.uid) document.getElementById('btnSalvarPerfil').click(); });

// Entrada sem cópia completa no aparelho: só o servidor diz se o cadastro está completo.
async function conferirCadastro(user) {
    // Lê o perfil ANTES de gravar o acesso: com uma gravação pendente, o Firebase devolvia a cópia
    // local (só com os dados do acesso, sem o perfil) e o app pedia o cadastro de novo a cada entrada.
    let perfil = null, lido = false;
    for (let vez = 1; vez <= 2 && !lido; vez++) {
        try {
            let snap = await getDoc(doc(db, COLECAO_USUARIOS, user.uid));
            perfil = snap.exists() ? (snap.data().perfil || null) : null;
            lido = true;
        } catch (e) {
            console.warn("Perfil não lido:", e.code || e.message);
            if (vez === 1) await new Promise(r => setTimeout(r, 1500));
        }
    }
    if (auth.currentUser?.uid !== user.uid) return; /* saiu (ou a entrada foi recusada) enquanto conferia */
    // Cópia do perfil salva neste aparelho: se o servidor não trouxer, usa e regrava.
    let copia = lerPerfilLocal(user.uid);
    if (perfilDoCadastro && perfilDoCadastro.email === (user.email || '').toLowerCase()) { copia = perfilDoCadastro.perfil; perfilDoCadastro = null; }
    if (!lido) {
        // Dados completos e só o aceite dos Termos novos pendente: sem internet, usa o app hoje e aceita na próxima entrada.
        if (copia && ["completo", "termos"].includes(situacaoPerfil(copia))) { mostrarApp(user, copia); registrarAcesso(user, true); }
        else pedirNovaConferencia(user);
        return;
    }
    if (pendenciaPerfil(perfil) && copia && !pendenciaPerfil(copia)) {
        perfil = copia;
        gravarCopiaDoCadastro(user, copia);
    }
    let motivo = pendenciaPerfil(perfil);
    registrarAcesso(user, !motivo);
    if (motivo) { pedirPerfil(user, perfil || (user.displayName ? { nome: user.displayName } : null), motivo); return; }
    guardarPerfilLocal(user.uid, perfil);
    mostrarApp(user, perfil);
}
document.getElementById('btnSairPerfil').addEventListener('click', () => signOut(auth));

onAuthStateChanged(auth, async (user) => {
    const primeiraResposta = !window.__authResolvido; // a primeira resposta do Firebase nesta página
    window.__authResolvido = true; // o Firebase já respondeu (usado pelo fallback de 8 s no index.html)
    // Marca apenas que este aparelho já teve uma sessão autenticada. Não autentica ninguém:
    // a validade da sessão continua sendo decidida exclusivamente pelo Firebase.
    try {
        if (user) localStorage.setItem('jrmed_sessao_conhecida', '1');
        else localStorage.removeItem('jrmed_sessao_conhecida');
    } catch (e) { }
    if (user) { // e-mail de confirmação suspenso: qualquer conta logada entra
        avisoLogin = "";
        if (conferirInatividade()) return;
        if (!lerAtividade()) marcarAtividade();
        nivelAcesso = ehDono() ? "" : lerNivelLocal(user.uid);
        if (MODO_TESTE && !ehDono() && !nivelAcesso) { /* no teste, o acesso decide se a pessoa entra: espera a resposta */
            nivelAcesso = await buscarNivel(user.uid);
            if (auth.currentUser?.uid !== user.uid) return;
            guardarNivelLocal(user.uid, nivelAcesso);
        }
        let ehAdmin = ehAdminTotal();
        let veioDoGoogleAgora = entradaGoogle; entradaGoogle = false;
        if (ehAdmin && ehComputador()) {
            if (veioDoGoogleAgora) { recusarAdminGoogle(); return; }
            conferirGoogleAdmin(user);
        }
        // Versão de teste (/teste/): só o dono e quem ele colocou na equipe entram.
        if (MODO_TESTE && !ehAdmin && !nivelAcesso) { limparGoogleHint(); registrarAcesso(user, false); sairDaVerificacao(); document.documentElement.classList.add('login-aberto'); telaLogin.style.display = "none"; appPrincipal.style.display = "block"; mostrarBloqueioTeste(user.email); return; }
        // Celular com digital ativada: pede a digital antes de mostrar o app.
        if (!entrouComSenha && window.digitalAtivadaPara && digitalAtivadaPara(user.uid)) {
            sairDaVerificacao();
            document.documentElement.classList.add('com-sessao');
            telaLogin.style.display = "none";
            if (!(await exigirDigital())) { window.sairDaConta(); return; }
        }
        entrouComSenha = false;
        // Se o aparelho já guarda um cadastro completo desta conta, abre o app na hora
        // e confere com o servidor depois (sem deixar a tela esperando a internet).
        {
            let copiaRapida = lerPerfilLocal(user.uid);
            if (perfilDoCadastro && perfilDoCadastro.email === (user.email || '').toLowerCase()) { copiaRapida = perfilDoCadastro.perfil; perfilDoCadastro = null; }
            if (copiaRapida && !pendenciaPerfil(copiaRapida)) {
                sairDaVerificacao();
                mostrarApp(user, copiaRapida);
                conferirPerfilDepois(user, copiaRapida);
                return;
            }
        }
        await conferirCadastro(user);
    } else {
        esperandoConferencia = null;
        // Visitante (teste): aparece a apresentação; o login abre pelo botão "Entrar" (ou se a sessão expirou, com o aviso).
        // Se a pessoa já tocou em "Entrar" antes da primeira resposta do Firebase, o login continua aberto.
        document.documentElement.classList.remove('verificando-acesso', 'com-sessao');
        if (!googlePermitido()) limparGoogleHint(); /* computador compartilhado: esquece quem entrou */
        if (sessaoExpirada || avisoLogin) document.documentElement.classList.add('login-aberto');
        else if (!primeiraResposta) document.documentElement.classList.remove('login-aberto');
        telaLogin.style.display = "flex";
        telaPerfil.style.display = "none";
        appPrincipal.style.display = "none";
        if (window.aoSairDoApp) aoSairDoApp();
        if (!modoCadastro) { emailInput.value = ""; senhaInput.value = ""; }
        if (sessaoExpirada) {
            sessaoExpirada = false;
            msgErro.style.color = "#0f172a";
            msgErro.innerText = `Por segurança, sua sessão foi encerrada após ${LIMITE_HORAS} h sem uso. Entre novamente.`;
        }
        if (avisoLogin) {
            msgErro.style.color = "#dc2626";
            msgErro.innerText = avisoLogin;
        }
        window.usuarioEhAdmin = window.usuarioVeSugestoes = false;
        pararListenerAcesso();
        nivelAcesso = ""; guardarNivelLocal("", "");
        usuariosCarregados = [];
        window.__usuarioAtual = null;
        pararListenerMedicamentos();
        pararListenerCategorias();
        pararListenerFichas();
        pararListenerSugestoes();
        limparMenuDaConta();
        if (window.atualizarMedicamentosCustomizados) window.atualizarMedicamentosCustomizados([]);
        if (window.atualizarCategoriasCustomizadas) window.atualizarCategoriasCustomizadas([]);
        if (window.atualizarFichasMedicamentos) window.atualizarFichasMedicamentos([]);
    }
});
