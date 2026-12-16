# Como contribuir

Obrigado por ajudar a melhorar o site da **Gestão do Casino**! Este guia descreve o fluxo de trabalho da equipa.

## Ramos (Git Flow)

| Ramo | Para que serve |
| :-- | :-- |
| `main` | Versão publicada do site. Só recebe *merges* de `develop`, um por cada nova versão |
| `develop` | Integração do trabalho em curso |
| `feature/<nome>` | Uma funcionalidade ou página por ramo, criado a partir de `develop` |
| `fix/<nome>` | Correção de um erro, criado a partir de `develop` |

Todos os ramos são integrados em `develop` através de *merge* e não são apagados depois. Só `develop` é integrado em `main`.

## Passo a passo

```bash
# 1. Atualizar o develop e criar um ramo para a tarefa
git switch develop
git pull
git switch -c feature/pagina-exemplo

# 2. Trabalhar com commits pequenos e descritivos
git add docs/exemplo.md
git commit -m "docs: adiciona página de exemplo"

# 3. Enviar o ramo e abrir um pull request para develop
git push -u origin feature/pagina-exemplo
```

Antes de abrir o *pull request*, confirme que o site compila:

```bash
npm run build
```

## Mensagens de commit

Seguimos a convenção [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/):

| Prefixo | Quando usar |
| :-- | :-- |
| `feat:` | Nova funcionalidade, página ou componente |
| `docs:` | Conteúdo da documentação ou do blog |
| `style:` | Alterações visuais (CSS) |
| `fix:` | Correção de um erro |
| `refactor:` | Reorganização sem mudar o comportamento |
| `build:` / `ci:` | Dependências e automação |
| `chore:` | Tarefas de manutenção |

## Issues e pull requests

- Use os modelos de *issue* (**Erro no site** ou **Sugestão de melhoria**).
- Cada *pull request* deve referir a *issue* que resolve (`Closes #12`).
- Pelo menos um colega revê o *pull request* antes do *merge*.
