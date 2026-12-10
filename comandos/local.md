# Rodar local — testar no teu PC

## Servidor local

Dentro da pasta do projeto:

```bash
python -m http.server 8000 --directory public
```

No Windows, se `python` não funcionar, tenta `py`:

```bash
py -m http.server 8000 --directory public
```

Depois abre http://localhost:8000 no navegador. Pra parar, aperta `Ctrl+C` no terminal.

Não abre o `index.html` direto com dois cliques: o projeto usa módulos JavaScript e só funciona servido por HTTP.

## Sem Firebase: modo local

Se o `public/firebase-config.js` tiver vazio, o sistema entra sozinho no modo local: sem login, os itens ficam salvos no navegador (localStorage) e só tu vê eles naquele navegador. Serve pra testar e apresentar sem configurar nada.

Pra limpar os dados do modo local, abre o console do navegador (F12) e roda:

```js
localStorage.removeItem('cafeflow-items')
```

Depois recarrega a página.

## Com Firebase: modo nuvem

Preenche o `public/firebase-config.js` com os dados do teu aplicativo Web (veja [firebase.md](firebase.md)). Aí o sistema pede login e salva tudo no Firestore — os dados aparecem em qualquer lugar que tu logar.
