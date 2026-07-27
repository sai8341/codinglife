// @ts-check
import { themes as prismThemes } from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Coding Life - Java Course',
  tagline: 'From Zero to Professional Java Developer. One Lesson at a Time.',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  markdown: {
    mermaid: true,
  },
  themes: [
    '@docusaurus/theme-mermaid',
    [
      '@easyops-cn/docusaurus-search-local',
      /** @type {import("@easyops-cn/docusaurus-search-local").PluginOptions} */
      ({
        hashed: true,
        language: ["en"],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      }),
    ],
  ],

  url: "https://codinglife.in",
  baseUrl: "/",

  organizationName: 'codinglife-docs',
  projectName: 'codinglife',
  trailingSlash: false,

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // Remove editUrl to hide "Edit this page" links
        },
        // Blog disabled - this site is focused on the Java course
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        gtag: {
          trackingID: 'G-W5TRKG731E',
          anonymizeIP: true,
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ['/tags/**'],
          filename: 'sitemap.xml',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/codinglife-social-card.jpg',
      metadata: [
        {name: 'keywords', content: 'java course, learn java, java programming, java tutorial, spring boot, coding life'},
        {name: 'twitter:card', content: 'summary_large_image'},
      ],
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Coding Life',
        logo: {
          alt: 'Coding Life Logo',
          src: 'img/logo.jpg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'part1Sidebar',
            position: 'left',
            label: ' Java Course',
          },
          {
            to: '/docs/java/design-practice-prep/interview/java-interview-guide',
            label: ' Interview Prep',
            position: 'left',
          },
          {
            to: '/java-online-compiler-by-coding-life',
            label: ' Java Playground',
            position: 'left',
          },
          {
            href: 'https://instagram.com/codinglife.1',
            label: ' Instagram',
            position: 'right',
          },
        ],
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['java', 'bash', 'json'],
      },
    }),
};

export default config;
