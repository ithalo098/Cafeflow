# CaféFlow

Sistema pra cuidar de uma cafeteria. Cardápio, estoque, login. Tudo no navegador.

HTML, CSS, JavaScript e Firebase. Antes era o StockFlow, de estoque genérico. Mudei pra cafeteria.

## O que faz

- Cria conta, entra e sai.
- Cadastra item com nome, categoria, quantidade e preço.
- Pesquisa por nome ou categoria.
- Edita e exclui.
- Mostra quantos itens tem, quantas unidades, o que tá com estoque baixo (5 ou menos) e o valor total.
- Uma conta não vê os itens da outra.

## Como roda

```bash
git clone https://github.com/ithalo098/Cafeflow.git
cd Cafeflow
python -m http.server 8000 --directory public
```

Abre http://localhost:8000. Não abre o `index.html` direto, não funciona. Pra parar: `Ctrl+C`.

## Banco

Tem dois jeitos.

**Firebase (nuvem):** preenche o `public/firebase-config.js` com os dados do teu app Web. Aí tem login e os dados ficam na nuvem. É o jeito certo pro trabalho.

**Local:** se o config tiver vazio, abre direto sem login e salva no navegador. Serve pra testar. Os dados ficam só nesse navegador, não vai pra nuvem.

O banco fica em `users/{uid}/items/{itemId}`. Cada usuário só vê os seus itens. As regras tão em `firestore.rules`.

Exemplo de item:

```json
{"name":"Café Espresso","category":"Cafés","quantity":20,"price":8.00}
```

## Fotos de exemplo

| Item | Foto | Preço |
|---|---|---|
| CHARPI Café 500g | <img src="https://date-time-magic-09.lovable.app/charpi/charpi-pacote.png" width="120" alt="Pacote CHARPI Café 500g"> | R$ 45,00* |
| Café Espresso | <img src="https://api.rajrestro.com/media/dishes/espresso.webp" width="160" alt="Café Espresso"> | R$ 8,00 |
| Cappuccino | <img src="https://cdn.prod.website-files.com/681494e33ae5ace0e69c94f8/6874fe0a0d6113e5314cf0ba_capuccino.jpg" width="160" alt="Cappuccino"> | R$ 12,00 |
| Café Latte | <img src="https://vdc01-cdnv2.akinsoft.com.tr/qrmenu-storage/b9e3fec8-b322-4016-9abc-bf0cb447d692.jpg" width="160" alt="Café Latte"> | R$ 12,00 |
| Café Coado | <img src="https://images.squarespace-cdn.com/content/v1/63b6137df8b2930293ac10c0/205cc48e-aab2-48c5-9c08-6e55ae3afc73/front-view-cup-coffee-wooden-table.jpg?format=2500w" width="160" alt="Café Coado"> | R$ 7,00 |

\* O preço do pacote CHARPI é só exemplo. O site não mostra preço.

A foto do pacote é a foto real da CHARPI Café (https://date-time-magic-09.lovable.app/). As outras são só exemplos. No modo local o sistema já abre com esses 5 itens. As cópias das fotos ficam na pasta `public/img/`.

## Arquivos

```text
cafeflow/
  public/
    index.html
    style.css
    app.js
    firebase-config.js
    img/
  comandos/
  firestore.rules
  firebase.json
  README.md
  PROJETO-CAFETERIA.md
  APRESENTACAO.md
```

O documento completo do trabalho tá em `PROJETO-CAFETERIA.md`. Os passos e o que falar na apresentação tão em `APRESENTACAO.md`.

## Comandos

Tudo explicado na pasta [`comandos/`](comandos/): git, rodar local e Firebase.

## Firebase (pra configurar)

1. Cria o projeto em https://console.firebase.google.com/ e registra um app Web.
2. Copia o `firebaseConfig` pra `public/firebase-config.js`. Não bota senha nem chave privada no GitHub.
3. Em Authentication, habilita E-mail/senha.
4. Em Firestore Database, cria o banco em modo produção.
5. Em Firestore > Rules, cola o que tá em `firestore.rules` e publica.
6. Pra publicar o site:

```bash
npm install -g firebase-tools
firebase login
firebase use --add
firebase deploy --only firestore:rules,hosting
```

A URL sai no final, normalmente `https://ID-DO-PROJETO.web.app`.

## Testes

Cria duas contas, cadastra um item (Café Espresso, 20 unidades, R$ 8,00), pesquisa, muda a quantidade pra 3 (tem que entrar em estoque baixo), recarrega a página, exclui e confere que a segunda conta não vê os itens da primeira. Testa no celular também.

## Pra falar na apresentação

> Desenvolvemos o CaféFlow, um sistema de gerenciamento de cafeteria. O front-end foi feito com HTML, CSS e JavaScript. Usamos Firebase Authentication pro login, Cloud Firestore pra guardar os dados e regras de segurança pra cada usuário ver só os seus itens. O sistema tem CRUD de itens do cardápio com foto e indicadores de estoque. Sem Firebase, ele funciona no modo local, salvando no navegador. O código tá versionado no GitHub e a publicação é feita pelo Firebase Hosting.
