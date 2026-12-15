import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Rocket.Chat Docs (Docusaurus trial)',
  tagline: 'Document360 public articles rendered with Docusaurus',
  favicon: 'img/favicon.ico',
  future: {v4: true},
  url: 'https://ggazzo.github.io',
  baseUrl: '/rocketchat-docs-docusaurus/',
  organizationName: 'ggazzo',
  projectName: 'rocketchat-docs-docusaurus',
  trailingSlash: false,
  onBrokenLinks: 'warn',
  onBrokenAnchors: 'warn',
  markdown: {
    format: 'detect', // .md = CommonMark, .mdx = MDX
    hooks: {onBrokenMarkdownLinks: 'warn', onBrokenMarkdownImages: 'warn'},
  },
  i18n: {defaultLocale: 'en', locales: ['en']},
  presets: [
    [
      'classic',
      {
        docs: {routeBasePath: '/', sidebarPath: './sidebars.ts'},
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      } satisfies Preset.Options,
    ],
  ],
  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {hashed: true, docsRouteBasePath: '/', indexBlog: false},
    ],
  ],
  themeConfig: {
    metadata: [{name: 'robots', content: 'noindex, nofollow'}],
    announcementBar: {id: 'trial', content: 'Unofficial Docusaurus trial. The official docs are at <a href="https://docs.rocket.chat">docs.rocket.chat</a>.', isCloseable: false},
    navbar: {
      title: 'Rocket.Chat Docs (trial)',
      items: [{type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs'}],
    },
    footer: {style: 'dark', copyright: 'Unofficial Docusaurus trial. Content from docs.rocket.chat'},
    prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula, additionalLanguages: ['bash', 'yaml', 'json']},
  } satisfies Preset.ThemeConfig,
};
export default config;
