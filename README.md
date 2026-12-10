# CaféFlow — Sistema de Cafeteria (SaaS acadêmico)

Sistema web para gerenciar o cardápio e o estoque de uma cafeteria. Cada usuário cria sua conta e administra seus próprios itens. Front-end em HTML, CSS e JavaScript; Firebase Authentication para login; Cloud Firestore para os dados; Firebase Hosting para o deploy.

Adaptado do projeto StockFlow (gerenciamento de estoque genérico) para o tema cafeteria: itens do cardápio, categorias de cafeteria (Cafés, Bebidas, Salgados, Doces e Bolos, Lanches) e visual em tons de café.

## Banco de dados: Firebase e modo local

- **Com Firebase configurado** (`public/firebase-config.js` preenchido): login por e-mail/senha e dados no Cloud Firestore, isolados por usuário. É o modo oficial do trabalho.
- **Sem Firebase configurado**: o sistema entra sozinho no **modo local** — sem login, os itens ficam salvos no navegador (localStorage, chave `cafeflow-items`). Serve pra testar e apresentar sem configurar nada; os dados ficam só naquele navegador e não migram sozinhos pra nuvem depois.

## Fotos de exemplo

| Item | Foto | Preço |
|---|---|---|
| CHARPI Café 500g | <img src="https://date-time-magic-09.lovable.app/charpi/charpi-pacote.png" width="120" alt="Pacote CHARPI Café 500g"> | R$ 45,00* |
| Café Espresso | <img src="https://api.rajrestro.com/media/dishes/espresso.webp" width="160" alt="Café Espresso"> | R$ 8,00 |
| Cappuccino | <img src="https://cdn.prod.website-files.com/681494e33ae5ace0e69c94f8/6874fe0a0d6113e5314cf0ba_capuccino.jpg" width="160" alt="Cappuccino"> | R$ 12,00 |
| Café Latte | <img src="https://vdc01-cdnv2.akinsoft.com.tr/qrmenu-storage/b9e3fec8-b322-4016-9abc-bf0cb447d692.jpg" width="160" alt="Café Latte"> | R$ 12,00 |
| Café Coado | <img src="https://images.squarespace-cdn.com/content/v1/63b6137df8b2930293ac10c0/205cc48e-aab2-48c5-9c08-6e55ae3afc73/front-view-cup-coffee-wooden-table.jpg?format=2500w" width="160" alt="Café Coado"> | R$ 7,00 |

\* O preço do pacote CHARPI é só um exemplo: o site não publica preço ("A CONFIRMAR").

A pasta `public/img/` tem as cópias locais das fotos dos itens de exemplo. A foto do pacote é a foto real da CHARPI Café (https://date-time-magic-09.lovable.app/); as fotos das bebidas são exemplos. No modo local, o sistema já abre com esses 5 itens com foto. Como a conexão com o GitHub por aqui não aceita subir arquivo de imagem, o sistema usa os links das fotos na web — as cópias em `public/img/` servem de reserva e pro deploy no Firebase Hosting. Pra colocar as imagens dentro do repositório, dá pra subir pela página do GitHub (Add file > Upload files) ou com `git push` no teu PC. O guia simples de passos e apresentação está em [`APRESENTACAO.md`](APRESENTACAO.md).

## Comandos

A pasta [`comandos/`](comandos/) ensina todos os comandos do projeto: Git, execução local e Firebase.

## O que o sistema faz

- Criar conta com e-mail e senha, entrar e sair.
- Cadastrar item com nome, categoria, quantidade e preço unitário.
- Listar e pesquisar itens por nome ou categoria.
- Editar item existente.
- Excluir item mediante confirmação.
- Mostrar indicadores: itens no cardápio, unidades em estoque, itens com estoque baixo (até 5 unidades) e valor total (quantidade × preço).
- Manter os dados após recarregar a página.
- Impedir que uma conta acesse os itens de outra (isolamento por usuário, garantido pelas regras do Firestore).

Exemplos de itens: Café Espresso (Cafés, R$ 8,00), Pão de Queijo (Salgados, R$ 6,50), Bolo de Cenoura (Doces e Bolos, R$ 12,00), Suco Natural (Bebidas, R$ 10,00).

## Estrutura

```text
cafeflow/
  public/
    index.html
    style.css
    app.js
    firebase-config.js
  firestore.rules
  firebase.json
  .gitignore
  README.md
```

Banco: `users/{uid}/items/{itemId}`. Exemplo de documento:

```json
{"name":"Café Espresso","category":"Cafés","quantity":20,"price":8.00}
```

## Configuração (obrigatória)

1. Crie um projeto em https://console.firebase.google.com/ e registre um aplicativo Web.
2. Copie o objeto de configuração Web para `public/firebase-config.js`. Não use chaves privadas de contas de serviço.
3. Em Authentication, habilite E-mail/senha. Em Firestore Database, crie o banco em modo produção.
4. Em Firestore > Rules, cole as regras de `firestore.rules` e publique (ou publique com a CLI na etapa de deploy).
5. Instale Node.js LTS e execute `npm install -g firebase-tools`, `firebase login` e `firebase use --add` na pasta do projeto.
6. Execute `firebase deploy --only firestore:rules,hosting`. Abra a URL de Hosting retornada. Se necessário, adicione o domínio em Authentication > Settings > Authorized domains.
7. Para rodar localmente, execute `python -m http.server 8000 --directory public` e acesse http://localhost:8000. Não abra o HTML direto via file://, pois o projeto usa módulos JavaScript. Autorize localhost no Firebase se necessário.

## GitHub

```bash
git remote add origin https://github.com/SEU-USUARIO/cafeflow.git
git push -u origin main
```

## Testes manuais após configuração

Crie duas contas, cadastre um item (ex.: Café Espresso, 20 unidades, R$ 8,00), pesquise, edite a quantidade para 3 (deve entrar em estoque baixo), recarregue a página, exclua e confirme que a segunda conta não vê os itens da primeira. Confira os totais e teste no celular. O projeto não foi testado contra uma instância Firebase real — o Firebase ainda precisa ser configurado com dados reais.

## Apresentação sugerida

“Desenvolvemos o CaféFlow, um SaaS de gerenciamento de cafeteria. O front-end foi construído com HTML, CSS e JavaScript. Utilizamos Firebase Authentication para login, Cloud Firestore para persistência dos dados e regras de segurança para separar os usuários. O sistema implementa CRUD de itens do cardápio e indicadores de estoque. O código é versionado no GitHub e a publicação é realizada pelo Firebase Hosting.”
