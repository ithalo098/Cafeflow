# Projeto acadêmico — Sistema SaaS CaféFlow

## 01. Tudo que o professor solicitou

Com base na explicação oral e no quadro: construir uma aplicação simples, conectando front-end e back-end, e realizar o deploy na internet. É possível criar um sistema novo, fazer um clone simples ou modernizar um sistema legado. O exemplo de biblioteca não é obrigatório. O quadro indica sistema SaaS, front-end HTML/CSS/JS, back-end pronto (Firebase) ou feito do zero, e deploy. Conforme a confirmação do aluno, o banco deve ser Firebase. A explicação menciona criação, atualização e exclusão; a consulta completa o CRUD. O prazo exato e eventual plataforma obrigatória de hospedagem não ficaram legíveis/claros: confirmar com o professor.

## 02. Definição do projeto

**CaféFlow** — gerenciamento de cafeteria online. Cada usuário cadastra sua conta e administra os itens do seu cardápio e do seu estoque. É um SaaS acadêmico, sem cobrança ou assinatura, que pode ser acessado pelo navegador. Login, indicadores e isolamento por usuário são escolhas do projeto, não exigências expressas do professor.

O tema cafeteria foi escolhido no lugar do estoque genérico: os produtos são itens de cafeteria, com categorias próprias (Cafés, Bebidas, Salgados, Doces e Bolos, Lanches) e visual em tons de café.

## 03. Tecnologias e arquitetura

| Camada | Tecnologia | Responsabilidade |
|---|---|---|
| Front-end | HTML5 | Estrutura das páginas |
| Front-end | CSS3 | Layout responsivo |
| Front-end | JavaScript | Eventos, validação e integração |
| Back-end gerenciado | Firebase Authentication | Cadastro, login e sessão |
| Banco | Cloud Firestore | Persistência dos itens |
| Banco local | localStorage do navegador | Persistência local quando o Firebase não está configurado (ver seção 16) |
| Segurança | Firestore Security Rules | Controle de acesso e validação |
| Deploy | Firebase Hosting | Publicação HTTPS |
| Versionamento | Git/GitHub | Histórico e código-fonte |

Fluxo: navegador → SDK Firebase → Authentication e Firestore. Firebase Hosting entrega os arquivos estáticos. Não é necessário construir API REST própria, usar Express, React ou outro banco. Node.js é necessário apenas para a ferramenta de deploy neste roteiro.

## 04. Requisitos funcionais e não funcionais

- RF01: criar conta com e-mail e senha.
- RF02: entrar e sair da conta.
- RF03: cadastrar item com nome, categoria, quantidade e preço unitário.
- RF04: listar e pesquisar itens por nome ou categoria.
- RF05: editar item existente.
- RF06: excluir item mediante confirmação.
- RF07: exibir número de itens, unidades, itens com estoque baixo (até 5 unidades) e valor total (quantidade × preço).
- RF08: manter os dados após recarregar a página.
- RF09: impedir que uma conta acesse itens de outra.

Requisitos não funcionais: interface responsiva, mensagens de erro, validação de campos, acesso HTTPS no deploy, ausência de credenciais administrativas no código e documentação de instalação.

## 05. CRUD e estrutura do banco

| Operação | SDK Firestore | Resultado |
|---|---|---|
| Create | addDoc | Cadastra item |
| Read | onSnapshot | Lista e atualiza em tempo real |
| Update | updateDoc | Edita item |
| Delete | deleteDoc | Exclui item |

Caminho: `users/{uid}/items/{itemId}`. O UID é gerado pelo Firebase Authentication e o ID do item pelo Firestore. Exemplo de documento:

```json
{"name":"Café Espresso","category":"Cafés","quantity":20,"price":8.00}
```

Nome: texto de 1 a 100 caracteres. Categoria: texto de 1 a 80. Quantidade: inteiro entre 0 e 1000000. Preço: número entre 0 e 100000000. O Firestore armazena números, e a interface apresenta valores em reais.

## 06. Organização dos arquivos

```text
cafeflow/
  public/
    index.html
    style.css
    app.js
    firebase-config.js
  comandos/
    README.md
    git.md
    local.md
    firebase.md
  firestore.rules
  firebase.json
  .gitignore
  README.md
  PROJETO-CAFETERIA.md
```

A pasta `comandos/` ensina todos os comandos do projeto: Git, execução local e Firebase. Não é necessário instalar dependências do front-end: o SDK é importado por módulos JavaScript via CDN e exige conexão à internet.

## 07. Configuração do Firebase (obrigatória para o modo nuvem)

1. Acesse https://console.firebase.google.com/ e entre com sua conta Google.
2. Crie um projeto, por exemplo `cafeflow-academico`. O ID real precisa ser único. Analytics é opcional.
3. Nas configurações do projeto, registre um aplicativo Web (`</>`).
4. Copie o objeto `firebaseConfig` apresentado pelo console para `public/firebase-config.js`, mantendo a exportação:

```js
export const firebaseConfig = {
  apiKey: 'VALOR_REAL_DO_CONSOLE',
  authDomain: 'VALOR_REAL_DO_CONSOLE',
  projectId: 'VALOR_REAL_DO_CONSOLE',
  appId: 'VALOR_REAL_DO_CONSOLE'
};
```

Substitua os exemplos pelos valores reais e mantenha os demais campos fornecidos pelo console, se houver. A configuração Web identifica o projeto; não substitui regras de segurança. Nunca coloque senha, token de acesso ou chave privada de conta de serviço no GitHub.

5. Em Authentication, clique em começar e habilite o provedor E-mail/senha.
6. Em Firestore Database, crie o banco padrão em modo produção, escolhendo a região disponível adequada. Não abra o banco publicamente.
7. Em Firestore > Rules, cole as regras do arquivo `firestore.rules` entregue e publique. Alternativamente, publique com a CLI na etapa 10. As regras permitem apenas ao usuário autenticado acessar seu próprio caminho e validam os quatro campos.
8. Em Authentication > Settings > Authorized domains, confira os domínios utilizados; adicione `localhost` se necessário para desenvolvimento.

O plano gratuito Spark pode atender a um projeto acadêmico pequeno dentro das cotas aplicáveis; verifique as condições exibidas no console. Não é necessário ativar cobrança para este roteiro básico.

## 08. Execução local

Instale Python 3 ou use uma extensão de servidor local do VS Code. No terminal, dentro da pasta do projeto:

```bash
python -m http.server 8000 --directory public
```

No Windows, se `python` não funcionar, tente `py -m http.server 8000 --directory public`. Acesse http://localhost:8000. Não abra o HTML diretamente via file://, pois o projeto utiliza módulos. Sem Firebase configurado, o sistema entra no modo local (ver seção 16). Com Firebase configurado, crie uma conta com senha de pelo menos seis caracteres e teste o cadastro de itens. Encerre o servidor com Ctrl+C.

## 09. Publicação no GitHub

O repositório do projeto é https://github.com/ithalo098/Cafeflow. Para clonar em outro PC:

```bash
git clone https://github.com/ithalo098/Cafeflow.git
```

Para enviar mudanças:

```bash
git add .
git commit -m "O que mudou"
git push
```

Se Git solicitar identificação, configure `git config user.name "Seu nome"` e `git config user.email "Seu email"`, depois repita o commit. Todos os comandos de Git estão explicados na pasta `comandos/`.

## 10. Deploy na internet

Instale Node.js LTS em https://nodejs.org/. Na pasta do projeto:

```bash
npm install -g firebase-tools
firebase login
firebase use --add
firebase deploy --only firestore:rules,hosting
```

Escolha o projeto criado na etapa 07 e um alias, por exemplo `default`. Confira se é o projeto correto antes de publicar. Os arquivos `firebase.json` e `firestore.rules` já estão preparados; não é necessário executar `firebase init` novamente. A CLI mostrará a URL real do Hosting, normalmente `https://ID-DO-PROJETO.web.app`. Abra a URL em uma janela anônima e faça os testes. Se precisar, adicione o domínio real à lista de domínios autorizados do Authentication. A publicação no GitHub por si só não realiza esse deploy.

## 11. Testes de funcionamento

Execute e registre o resultado real de cada teste. Não marque como aprovado antes de verificar.

| Teste | Ação | Resultado esperado | Resultado real |
|---|---|---|---|
| T01 | Criar conta A | Dashboard abre | Pendente |
| T02 | Sair e entrar novamente | Sessão funciona | Pendente |
| T03 | Cadastrar Café Espresso, 20 unidades, R$ 8,00 | Item listado e total R$ 160,00 (estoque inicialmente vazio) | Pendente |
| T04 | Pesquisar Espresso | Item encontrado | Pendente |
| T05 | Alterar quantidade para 3 | Total R$ 24,00 e estoque baixo aumenta | Pendente |
| T06 | Recarregar página | Item permanece | Pendente |
| T07 | Criar conta B | Item da conta A não aparece | Pendente |
| T08 | Voltar à conta A e excluir item | Item removido | Pendente |
| T09 | Tentar quantidade negativa | Cadastro inválido é bloqueado | Pendente |
| T10 | Acessar URL publicada no celular | Interface e CRUD funcionam | Pendente |
| T11 | Simular acesso não autenticado ou de outro UID nas regras do Firestore | Acesso negado | Pendente |
| T12 | Abrir sem Firebase configurado | Modo local abre sem login e salva no navegador | Pendente |
| T13 | Cadastrar item no modo local e recarregar | Item permanece no mesmo navegador | Pendente |

## 12. Soluções para erros comuns

- `auth/operation-not-allowed`: habilite E-mail/senha no Authentication.
- `auth/invalid-api-key`: confira a configuração Web.
- `permission-denied`: confira a publicação das regras, a sessão e o projeto selecionado.
- Tela sem dados: confira o console do navegador, conexão, banco criado e configuração.
- `firebase` não reconhecido: confira a instalação da CLI e reabra o terminal.
- Deploy no projeto errado: confira `firebase use` antes de publicar.
- Push rejeitado: confira URL, autenticação e histórico remoto; não force push para resolver sem entender a causa.
- Sistema abre sem pedir login: o `firebase-config.js` está vazio e o modo local está ativo (ver seção 16). Preencha a configuração para usar o modo nuvem.

## 13. Checklist de entrega

- [ ] Front-end HTML/CSS/JS pronto.
- [ ] Firebase configurado com dados reais.
- [ ] Authentication habilitado.
- [ ] Firestore criado e regras publicadas.
- [ ] CRUD validado com dados reais.
- [ ] Isolamento entre usuários validado.
- [ ] Modo local testado sem Firebase.
- [ ] Código no GitHub com README.
- [ ] Deploy realizado e URL testada.
- [ ] Capturas de tela do sistema e banco, sem expor dados pessoais.
- [ ] Links do GitHub e sistema online entregues ao professor.
- [ ] Prazo e formato de entrega confirmados.

## 14. Roteiro de apresentação

“Desenvolvemos o CaféFlow, um SaaS de gerenciamento de cafeteria. O front-end foi construído com HTML, CSS e JavaScript. Utilizamos Firebase Authentication para login, Cloud Firestore para persistência dos dados e regras de segurança para separar os usuários. O sistema implementa CRUD de itens do cardápio e indicadores de estoque. Sem Firebase configurado, ele funciona no modo local, salvando no navegador. O código é versionado no GitHub e a publicação é realizada pelo Firebase Hosting.”

Demonstre login, cadastro, consulta, edição, exclusão e persistência. Mostre o modo local sem login, o repositório e a URL pública. Use o texto acima somente após concluir as etapas correspondentes.

## 15. Situação e limitações do projeto

O projeto entregue contém código-fonte, configuração de Hosting e regras de banco. Ainda precisa de um projeto Firebase real, configuração Web válida, publicação das regras, testes de integração e deploy. Este documento não comprova funcionamento em produção nem publicação no GitHub. O objetivo é atingir funcionamento completo após os testes, sem prometer 100% antes da validação. O tema cafeteria, autenticação, dashboard e Firebase Hosting são decisões de implementação; o professor não exigiu essas funcionalidades específicas na explicação disponível.

O modo local (seção 16) funciona sem nenhuma configuração, mas os dados ficam só no navegador onde foram criados.

Links para preencher na entrega:

- GitHub: https://github.com/ithalo098/Cafeflow
- Sistema publicado: ____________________
- Aluno/equipe: ____________________
- Data de entrega confirmada: ____________________

## 16. Banco de dados: local e Firebase

O CaféFlow tem dois bancos, e o sistema escolhe sozinho qual usar.

### Modo nuvem — Firebase (o banco oficial do trabalho)

É o banco que o professor pediu. Quando o `public/firebase-config.js` está preenchido, o sistema usa Firebase Authentication para login e Cloud Firestore para guardar os itens. Cada usuário só vê os seus itens, no caminho `users/{uid}/items/{itemId}`, e as regras de `firestore.rules` bloqueiam qualquer acesso fora desse caminho. Os dados ficam na nuvem e aparecem em qualquer aparelho depois do login. É o modo que vale para a entrega.

### Modo local — banco no navegador

Quando o `public/firebase-config.js` está vazio, o sistema entra sozinho no modo local: sem login, sem nuvem. Os itens são salvos no `localStorage` do navegador, na chave `cafeflow-items`, no mesmo formato do Firestore (`name`, `category`, `quantity`, `price`). O CRUD é o mesmo — criar, listar, pesquisar, editar e excluir — e os indicadores funcionam igual. A diferença é que os dados ficam só naquele navegador: trocar de PC ou de navegador esvazia o estoque, e limpar os dados do navegador apaga tudo.

O modo local existe para três coisas: testar o sistema sem configurar nada, apresentar o projeto mesmo sem internet no Firebase e não travar a demonstração se a configuração da nuvem falhar. Ele não substitui o Firebase na entrega — é um apoio, não o banco oficial.

Para sair do modo local, basta preencher o `public/firebase-config.js` com os dados do aplicativo Web e recarregar a página. Os itens do modo local não migram sozinhos para o Firebase; cadastre-os de novo depois de entrar com a conta.
