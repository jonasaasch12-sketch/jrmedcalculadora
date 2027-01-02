---
paths:
  - "js/firebase.js"
  - "js/cadastro.js"
  - "js/digital.js"
  - "js/painel-menu.js"
  - "termos.html"
  - "privacidade.html"
---

# Login, cadastro, acessos e Menu

Regras do banco, dados pessoais e as quatro regras do login: skill `seguranca` (ler antes de mexer aqui).

## Cadastro (js/cadastro.js, js/firebase.js)

- Cadastro profissional: nome, atividade, CRM/COREN/CRF + UF, ou faculdade + formatura, e aceite dos Termos. Sem e-mail de confirmação (suspenso:
  não chegava); por isso o cadastro pede o e-mail duas vezes.
- **Ninguém entra com cadastro incompleto.** O app só abre com o cadastro completo conferido no servidor (`conferirCadastro`) ou guardado completo no
  aparelho. Servidor fora e aparelho sem cópia completa: tela "Sem conexão com o servidor". Exceção: sem internet e só faltando o aceite dos Termos novos.
- O que falta sai de um lugar só, `faltasPerfil()`/`situacaoPerfil()`: entrada (`pendenciaPerfil()`), lista de Usuários e planilha.
  **Campo obrigatório novo no formulário (`lerFormPerfil`): acrescentar em `faltasPerfil`.**
- Cada acesso é gravado em `usuarios/{uid}` (tela Usuários, só administrador). `acessos` conta só quem abriu o app; quem parou no cadastro ou foi
  barrado no teste entra na lista com 0.

## Entrar com o Google

- Celular e tablet: sempre. Computador: escondido (no hospital, a conta Google continuaria aberta no navegador depois do "Sair"); só aparece se a pessoa
  marcar "Este computador é só meu" (`localStorage` `jrmed_pc_pessoal`; `googlePermitido()` no `<head>` do index.html; classe `html.google-permitido`;
  textos `com-google`/`sem-google`). Computador não marcado não guarda o e-mail de quem entrou.
- Administrador no computador: só e-mail e senha, sempre (`recusarAdminGoogle`).
- Conta criada só com o Google: "Esqueci minha senha" cria a senha do JR MED.

## Acessos da equipe

- Menu → Usuários cadastrados → "Acesso: ... Mudar": Comum, Equipe ou Administrador (`NIVEIS_ACESSO`; Firestore `acessos_equipe/{uid}`, `{nivel, desde}`).
  Só o dono (`EMAILS_ADMIN`) dá e tira acesso.
- Administrador = tudo, menos dar acesso. Equipe = entra no /teste/ e lê as sugestões, sem editar e sem ver cadastros.
- Tela que depende do acesso: `window.usuarioEhAdmin` ou `window.usuarioVeSugestoes` (qualquer um da equipe). A trava de verdade é a regra do banco.
- **Nunca pôr e-mail de outra pessoa no código** (o repositório é público).

## Digital e saída automática (js/digital.js)

Celular: desbloqueio com digital ou rosto (WebAuthn, só no aparelho). Computador: a sessão sai depois de 1 hora sem uso (js/firebase.js).

## Menu (js/painel-menu.js)

- "Painel organizado": conta, Trocar senha, Preferências (tema, tamanho do texto, digital), Ferramentas (`#cfgFerramentas`: atalhos, instalar), Ajuda,
  Equipe (só administrador) e Sair fixo embaixo.
- HTML em `#menu-geral` (index.html), **fora** do `#aplicativo-principal`: abre por cima da tela em que a pessoa está. Item novo = botão num `.mn-grupo`
  com `data-mn`. Não repetir no Menu o que já está na tela inicial. No adulto fica verde (classe `cor-adulto`).
- **Novidades** = lista `NOVIDADES`: acrescentar a cada liberação, só o que já está no oficial.
- **Sugestões:** a pessoa sugere ou reporta erro; o administrador responde em "Sugestões recebidas" ("Adicionei" / "Em análise" / "Não vai entrar", com
  resposta e nome para a busca) e quem enviou é avisado **dentro do app** (bolinha no Menu e quadro `#inicioAviso` na tela inicial). Não há aviso por
  e-mail nem com o app fechado (precisaria de servidor). Firestore `sugestoes` (`window.JRSugestoes`). Entra em "Baixar meus dados" e some ao excluir a conta.
  Fez algo que alguém sugeriu? Lembrar o Dr. Jonas de tocar em "Adicionei".

## Termos e Privacidade

Contato: jrmedprescricao@gmail.com. Mudou o texto: subir `VERSAO_TERMOS` (js/cadastro.js) e a versão escrita no topo das duas páginas, sempre iguais
(todos aceitam de novo). "Meus dados" (ver, corrigir, baixar, excluir) fica em js/firebase.js.
