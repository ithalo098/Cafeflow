# CaféFlow — Passos e apresentação

Sistema de cafeteria de exemplo, usando a CHARPI Café como referência: https://date-time-magic-09.lovable.app/

## O que é

O CaféFlow gerencia o cardápio e o estoque de uma cafeteria: cadastro de itens com foto, busca, edição, exclusão e indicadores de estoque. Feito com HTML, CSS, JavaScript e Firebase.

Um aviso honesto: a CHARPI não é uma cafeteria com mesas — ela vende o café em pacote de 500 g pra levar pra casa. A foto do pacote é a foto real do site deles. As fotos das bebidas são só exemplos. O preço do pacote no site tá como "A CONFIRMAR", então o R$ 45,00 que aparece no sistema é só um valor de exemplo: troca pelo preço real. As fotos aparecem pelos links na web, e as cópias locais ficam na pasta `public/img/`.

## Passos pra rodar

```bash
git clone https://github.com/ithalo098/Cafeflow.git
cd Cafeflow
python -m http.server 8000 --directory public
```

Abre http://localhost:8000 no navegador.

Sem Firebase configurado, o sistema abre direto no modo local, já com 5 itens de exemplo com foto: CHARPI Café 500g, Espresso, Cappuccino, Latte e Coado. Pra testar com login e banco na nuvem, preenche o `public/firebase-config.js` — o passo a passo tá em `PROJETO-CAFETERIA.md`, seção 07.

## O que mostrar na apresentação

1. **Entrar no sistema** — no modo local abre direto; com Firebase, cria a conta e entra.
2. **Itens com foto** — mostra o CHARPI Café 500g com a foto do pacote e as bebidas de exemplo.
3. **Cadastrar** — bota um item novo, ex.: Pão de Queijo, Salgados, 30 unidades, R$ 6,50.
4. **Pesquisar** — digita "espresso" e mostra só ele.
5. **Editar** — muda a quantidade do Espresso pra 3 e mostra que ele entra em estoque baixo.
6. **Indicadores** — mostra itens, unidades, estoque baixo e valor total mudando.
7. **Excluir** — apaga um item com confirmação.
8. **Recarregar a página** — mostra que nada some.
9. **GitHub** — abre https://github.com/ithalo098/Cafeflow e mostra o código.
10. **Deploy** — abre a URL do Firebase Hosting, se já tiver publicado.

## Roteiro pra falar

> Desenvolvemos o CaféFlow, um sistema de gerenciamento de cafeteria. O front-end foi feito com HTML, CSS e JavaScript. Usamos Firebase Authentication pro login, Cloud Firestore pra guardar os dados e regras de segurança pra cada usuário ver só os seus itens. O sistema tem CRUD de itens do cardápio com foto e indicadores de estoque. Sem Firebase, ele funciona no modo local, salvando no navegador. O código tá versionado no GitHub e a publicação é feita pelo Firebase Hosting.

## Links

- Sistema de referência: https://date-time-magic-09.lovable.app/
- Repositório: https://github.com/ithalo098/Cafeflow
- Sistema publicado: ____________________
