@AGENTS.md

# Instruções do projeto: portfólio

Repositório **público**: commits e PRs sem coautoria de IA.

## Como publicar em produção

- Merge na `main` **não** publica. Publique só quando a responsável pedir ("publica", "pode publicar").
- Quem publica é a própria VPS: a cada 2 minutos ela confere o ramo `producao` no GitHub e, se mudou, monta a imagem daquele commit e roda o `deploy/deploy.sh` (troca, conferência e volta sozinha para a anterior se a nova não responder). Não depende do GitHub Actions, então funciona do VS Code e do app do Claude.
- Passos:
  1. O que vai ao ar já tem que estar na `main` (PR mergeado).
  2. Rode `npm run lint` e `npm run build`. Se não der para rodar algo, diga o que ficou de fora antes de publicar.
  3. Abra um PR de `main` para `producao` e faça o merge com merge commit: `gh pr create --base producao --head main --title "Publicar: <resumo>" --body "<o que vai ao ar>"` e `gh pr merge <n> --merge`. Sem `gh`, faça o mesmo pelas ferramentas do GitHub da sessão.
  4. Avise que entra no ar em uns 5 minutos (a VPS monta a imagem).
- Nunca faça commit direto nem push forçado no `producao`. Para voltar uma versão: reverta na `main` e publique de novo.
- Não instale nada na VPS para publicar: o publicador já existe e serve a todos os sistemas.
