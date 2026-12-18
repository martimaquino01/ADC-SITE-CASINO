// @ts-check
// Configuração do site Docusaurus da aplicação Gestão do Casino.
// Referência: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

const SITE_TITLE = 'Gestão do Casino';
const COPYRIGHT = `© ${new Date().getFullYear()} ${SITE_TITLE}`;

// Repositório do site no GitHub (usado na publicação e nos links)
const GITHUB_USER = 'martimaquino01';
const SITE_REPO = 'ADC-SITE-CASINO';
const SITE_REPO_URL = `https://github.com/${GITHUB_USER}/${SITE_REPO}`;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: SITE_TITLE,
  tagline: 'Todo o casino, numa só consola.',
  favicon: 'img/logo.svg',

  future: {
    v4: true, // ativa já as mudanças previstas para o Docusaurus v4
  },

  // Publicação no GitHub Pages: https://<utilizador>.github.io/<repositório>/
  url: `https://${GITHUB_USER}.github.io`,
  baseUrl: `/${SITE_REPO}/`,
  organizationName: GITHUB_USER,
  projectName: SITE_REPO,
  trailingSlash: false,

  // Falha a compilação se existirem links partidos
  onBrokenLinks: 'throw',

  // Interface e metadados em português de Portugal
  i18n: {
    defaultLocale: 'pt-PT',
    locales: ['pt-PT'],
  },

  // Markdown: diagramas Mermaid e verificação dos links entre ficheiros .md
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  themes: ['@docusaurus/theme-mermaid'],

  plugins: [
    // O Mermaid usa .transition() do d3, que só existe depois de carregado o
    // d3-transition. Como o d3 se declara sem efeitos secundários, o Rspack
    // deixava esse módulo de fora e passar o rato nos diagramas dava erro.
    function d3SideEffects() {
      return {
        name: 'd3-side-effects',
        configureWebpack: () => ({
          module: {
            rules: [{test: /[\\/]node_modules[\\/]d3[\\/]/, sideEffects: true}],
          },
        }),
      };
    },
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: `${SITE_REPO_URL}/tree/main/`,
          showLastUpdateTime: true, // data da última alteração, lida do Git
        },
        blog: {
          blogTitle: 'Blog',
          blogDescription: 'Novidades e bastidores da aplicação Gestão do Casino.',
          blogSidebarTitle: 'Artigos recentes',
          blogSidebarCount: 'ALL',
          showReadingTime: true,
          editUrl: `${SITE_REPO_URL}/tree/main/`,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true, // feeds legíveis também no browser
            title: `Blog da ${SITE_TITLE}`,
            copyright: COPYRIGHT,
          },
          // regras que mantêm o blog consistente: etiquetas e autores só
          // dos ficheiros tags.yml e authors.yml, e resumo em todos os artigos
          onInlineTags: 'throw',
          onInlineAuthors: 'throw',
          onUntruncatedBlogPosts: 'throw',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // imagem mostrada ao partilhar o site nas redes sociais
      image: 'img/social-card.png',
      metadata: [
        {name: 'keywords', content: 'casino, gestão, python, consola, sqlite, crud'},
      ],
      // começa sempre no modo claro; o escuro fica disponível no botão da navbar
      colorMode: {
        defaultMode: 'light',
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: SITE_TITLE,
        logo: {
          alt: `Logótipo da ${SITE_TITLE}`,
          src: 'img/logo.svg',
          width: 28,
          height: 28,
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'docs',
            position: 'left',
            label: 'Documentação',
          },
          {to: '/blog', label: 'Blog', position: 'left'},
          {to: '/sobre', label: 'Sobre', position: 'left'},
          {
            href: SITE_REPO_URL,
            position: 'right',
            className: 'header-github-link',
            'aria-label': 'Repositório no GitHub',
          },
        ],
      },
      // rodapé simples: uma linha de links e o copyright
      footer: {
        style: 'light',
        links: [
          {label: 'Documentação', to: '/docs/intro'},
          {label: 'Blog', to: '/blog'},
          {label: 'Sobre', to: '/sobre'},
          {label: 'GitHub', href: SITE_REPO_URL},
        ],
        copyright: `${COPYRIGHT} · Projeto académico ISE / UAlg`,
      },
      docs: {
        sidebar: {
          hideable: true, // permite esconder a barra lateral
        },
      },
      mermaid: {
        theme: {light: 'neutral', dark: 'dark'},
      },
      prism: {
        theme: prismThemes.github,
        // tema escuro neutro, com o mesmo fundo das superfícies do site
        darkTheme: {
          ...prismThemes.vsDark,
          plain: {color: '#d4d4d4', backgroundColor: '#131917'},
        },
        additionalLanguages: ['bash', 'powershell', 'sql'],
      },
    }),
};

export default config;
