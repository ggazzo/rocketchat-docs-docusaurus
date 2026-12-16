import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Rocket.Chat Docs (Docusaurus trial)',
  tagline: 'Document360 public articles rendered with Docusaurus',
  favicon: 'img/rocketchat-logo.png',
  stylesheets: [{href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap', type: 'text/css'}],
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
      {hashed: true, docsRouteBasePath: '/', indexBlog: false, forceIgnoreNoIndex: true},
    ],
  ],
  themeConfig: {
    metadata: [{name: 'robots', content: 'noindex, nofollow'}],
    announcementBar: {id: 'trial', content: 'Unofficial Docusaurus trial. The official docs are at <a href="https://docs.rocket.chat">docs.rocket.chat</a>.', isCloseable: false},
    navbar: {
      title: 'Rocket.Chat Docs',
      logo: {alt: 'Rocket.Chat', src: 'img/rocketchat-logo.png', srcDark: 'img/rocketchat-logo.png'},
      items: [
        {type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Documentation'},
        {href: 'https://docs.rocket.chat/', label: 'Home', position: 'right'},
        {href: 'https://docs.rocket.chat/apidocs', label: 'API', position: 'right'},
        {href: 'https://rocket.chat/', label: 'Website', position: 'right'},
        {href: 'https://www.rocket.chat/pricing', label: 'Plans and pricing', position: 'right'},
        {href: 'https://www.rocket.chat/sales-contact', label: 'Contact sales', position: 'right', className: 'rc-btn'},
        {href: 'https://www.rocket.chat/demo-request', label: 'Demo request', position: 'right', className: 'rc-btn'},
      ],
    },
    footer: {style: 'light', copyright: 'Standard Rocket.Chat versions are supported for six months and LTS versions for twelve months after release. Unofficial Docusaurus trial; content from docs.rocket.chat.'},
    prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula, additionalLanguages: ['bash', 'yaml', 'json']},
  } satisfies Preset.ThemeConfig,
};
export default config;
