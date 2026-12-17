![Logótipo da Gestão do Casino](static/img/logo.svg)

# Gestão do Casino — Site

Site de apresentação e documentação do **Casino Management System**, uma aplicação de consola em Python para gerir um casino: funcionários, clientes, jogos, mesas e finanças.

Projeto da unidade curricular *Ambientes de Desenvolvimento Colaborativo* (ISE — Universidade do Algarve), construído com [Docusaurus](https://docusaurus.io/).

## Requisitos

- [Node.js](https://nodejs.org/) 20 ou superior (a versão usada está em `.nvmrc`)
- npm

## Comandos

```bash
npm install      # instalar as dependências
npm start        # servidor de desenvolvimento em http://localhost:3000
npm run build    # gerar o site estático na pasta build/
npm run serve    # servir localmente o site gerado
```

## Estrutura

```text
├── blog/                  # artigos, autores (authors.yml) e etiquetas (tags.yml)
├── docs/                  # documentação da aplicação
│   ├── modulos/           # um guia por módulo
│   └── tecnico/           # arquitetura, base de dados e segurança
├── i18n/pt-PT/            # traduções da interface em falta no Docusaurus
├── src/
│   ├── components/        # componentes React da página inicial
│   ├── css/custom.css     # tema global (cores, tipografia)
│   ├── pages/             # página inicial e página "Sobre"
│   └── theme/             # componentes do tema personalizados (página 404)
├── static/img/            # logótipo e imagem de partilha social
├── docusaurus.config.js   # configuração do site
└── sidebars.js            # barra lateral da documentação
```

## Publicação

O site é publicado no **GitHub Pages** pelo workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) sempre que há um *push* para `main`. Nos *pull requests* o site é apenas compilado, para detetar erros.

Para configurar num repositório novo:

1. Em `docusaurus.config.js`, altere `GITHUB_USER` (e `SITE_REPO`, se o repositório tiver outro nome).
2. No GitHub, em **Settings → Pages**, escolha **GitHub Actions** como origem.

## Contribuir

O fluxo de trabalho (Git Flow, mensagens de *commit*, *issues* e *pull requests*) está descrito em [CONTRIBUTING.md](CONTRIBUTING.md).
