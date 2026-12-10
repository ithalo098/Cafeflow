# Firebase — login, deploy e banco

Precisa do Node.js LTS instalado: https://nodejs.org/

## Instalar a ferramenta

```bash
npm install -g firebase-tools
```

Instala o comando `firebase` no PC. Só precisa uma vez.

## Entrar e escolher o projeto

```bash
firebase login
```

Abre o navegador pra entrar com tua conta Google.

```bash
firebase use --add
```

Escolhe o projeto que tu criou no console. Dá um apelido, por exemplo `default`.

```bash
firebase use
```

Mostra qual projeto tá selecionado agora. Confere antes de publicar — publicar no projeto errado dá dor de cabeça.

## Publicar

```bash
firebase deploy --only firestore:rules,hosting
```

Sobe as regras do banco e o site. No final ele mostra a URL, normalmente `https://ID-DO-PROJETO.web.app`.

## O que configurar no console

Console: https://console.firebase.google.com/

1. Cria o projeto e registra um aplicativo Web (`</>`).
2. Copia o objeto `firebaseConfig` pra `public/firebase-config.js`.
3. Em Authentication, habilita E-mail/senha.
4. Em Firestore Database, cria o banco em modo produção.
5. Em Firestore > Rules, cola o conteúdo de `firestore.rules` e publica.
6. Em Authentication > Settings > Authorized domains, adiciona o domínio do Hosting e `localhost` se for testar local.

## Se der ruim

- `auth/operation-not-allowed`: o login por e-mail/senha não tá habilitado no Authentication.
- `auth/invalid-api-key`: a configuração em `firebase-config.js` tá errada ou vazia.
- `permission-denied`: as regras não foram publicadas, a sessão caiu ou o projeto selecionado tá errado. Confere com `firebase use`.
- `firebase` não reconhecido: fecha e reabre o terminal depois de instalar, ou reinstala o `firebase-tools`.
