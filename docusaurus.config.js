// @ts-check
// Configuração do site Docusaurus da aplicação Gestão do Casino.
// Referência: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// Repositório do site no GitHub (usado na publicação e nos links)
const GITHUB_USER = 'martimaquino01';
const SITE_REPO = 'ADC-SITE-CASINO';
const SITE_REPO_URL = `https://github.com/${GITHUB_USER}/${SITE_REPO}`;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Gestão do Casino',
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

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        respectPrefersColorScheme: true, // segue o tema claro/escuro do sistema
      },
      navbar: {
        title: 'Gestão do Casino',
        logo: {
          alt: 'Logótipo da Gestão do Casino',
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
          {
            href: SITE_REPO_URL,
            position: 'right',
            className: 'header-github-link',
            'aria-label': 'Repositório no GitHub',
          },
        ],
      },
      footer: {
        copyright: `© ${new Date().getFullYear()} Gestão do Casino`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
