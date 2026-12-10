# Git — versionar e subir pro GitHub

Tudo dentro da pasta do projeto, no terminal.

## Primeira vez

```bash
git init -b main
```

Cria o repositório local. Só precisa uma vez.

```bash
git config user.name "Seu nome"
git config user.email "seu@email.com"
```

Diz quem tá commitando. Sem isso o commit não vai.

## Todo dia

```bash
git status
```

Mostra o que mudou e o que ainda não foi salvo.

```bash
git add .
```

Prepara tudo que mudou pra ir pro commit.

```bash
git commit -m "O que eu mudei"
```

Salva as mudanças com uma mensagem curta dizendo o que foi. Exemplo: `git commit -m "Adiciona modo local"`.

```bash
git log --oneline
```

Mostra o histórico de commits, um por linha.

## Subir pro GitHub

```bash
git remote add origin https://github.com/SEU-USUARIO/cafeflow.git
```

Liga tua pasta com o repositório do GitHub. Só precisa uma vez. Troca SEU-USUARIO pelo teu usuário.

```bash
git remote -v
```

Confere se o endereço tá certo.

```bash
git push -u origin main
```

Sobe tudo. Da segunda vez em diante é só `git push`.

## Baixar / atualizar

```bash
git clone https://github.com/SEU-USUARIO/cafeflow.git
```

Baixa o projeto inteiro num PC novo.

```bash
git pull
```

Puxa as mudanças que já tão no GitHub pra tua pasta.

## Se der ruim

- `push rejeitado`: roda `git pull` primeiro, resolve o que conflitar, depois `git push` de novo. Não usa `--force` sem saber o que tá fazendo.
- `remote origin already exists`: o endereço já tá ligado. Confere com `git remote -v` e, se tiver errado, troca com `git remote set-url origin URL_CERTA`.
