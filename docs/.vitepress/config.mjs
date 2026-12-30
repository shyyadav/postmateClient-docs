import { defineConfig } from 'vitepress'
import taskLists from 'markdown-it-task-lists'


export default defineConfig({
  title: 'Postmate Client',
  description: 'Documentation for Postmate Client — the lightweight REST, GraphQL, WebSocket, and gRPC API testing extension for VS Code.',
  lang: 'en-US',
  titleTemplate: ':title',
  ignoreDeadLinks: true,
  cleanUrls: true,

  markdown: {
    config: (md) => {
      md.use(taskLists)
    }
  },
  
  sitemap: {
    hostname: 'https://www.postmateclient.com',
    // Newsletter confirmation pages are noindex, keep them out of the sitemap too
    transformItems: (items) => items.filter((i) => !/newsletter-(thanks|welcome)/.test(i.url))
  },

  head: [
    // Favicons
    ['link', { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/icon-16.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/icon-32.png' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&display=swap' }],
    // iOS home screen
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }],

    // PWA manifest
    ['link', { rel: 'manifest', href: '/site.webmanifest' }],

    // Mobile browser chrome — forest green
    ['meta', { name: 'theme-color', content: '#14532d' }],

    // Default OG image (used as fallback when a page doesn't set its own)
    // Create /public/og-image.png at 1200×630 with the envelope + wordmark
    ['meta', { property: 'og:image', content: 'https://www.postmateclient.com/og-image.png' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Postmate Client' }],

    // Twitter card
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: 'https://www.postmateclient.com/og-image.png' }],

    // Google Analytics 4
    ['script', { async: '', src: 'https://www.googletagmanager.com/gtag/js?id=G-61W8C83CGE' }],
    ['script', {}, `window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-61W8C83CGE');`]
      
  ],

  transformPageData(pageData) {
    const base = 'https://www.postmateclient.com'
    const canonicalPath = pageData.relativePath
        .replace(/index\.md$/, '')
        .replace(/\.md$/, '')
    // const canonicalUrl = `${base}/${canonicalPath}`.replace(/\/$/, '') || base
    const canonicalUrl = canonicalPath === ''
        ? `${base}/`
        : `${base}/${canonicalPath}`

    const pageTitle = pageData.frontmatter.title
        ? pageData.frontmatter.title
        : 'Postmate Client — Lightweight Postman Alternative for VS Code'

    const pageDescription =
        pageData.frontmatter.description ||
        'Fast and lightweight Postman alternative for VS Code. Test REST APIs locally with collections, environments, variables, data-driven testing & powerful scripting — 100% private, no cloud, no login.'

    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push(
        ['meta', { property: 'og:title', content: pageTitle }],
        ['meta', { property: 'og:description', content: pageDescription }],
        ['meta', { property: 'og:url', content: canonicalUrl }],
        ['meta', { name: 'twitter:title', content: pageTitle }],
        ['meta', { name: 'twitter:description', content: pageDescription }],
        ['link', { rel: 'canonical', href: canonicalUrl }],
    )

    // Add article-specific OG tags for blog posts
    if (pageData.relativePath.startsWith('blog/') && pageData.frontmatter.date) {
      pageData.frontmatter.head.push(
          ['meta', { property: 'og:type', content: 'article' }],
          ['meta', { property: 'article:published_time', content: pageData.frontmatter.date }],
      )
      if (pageData.frontmatter.author) {
        pageData.frontmatter.head.push(
            ['meta', { property: 'article:author', content: pageData.frontmatter.author }]
        )
      }
    }
  },

  themeConfig: {
    // No logo in nav — the wordmark in DM Serif Display does brand work cleanly
    // (envelope mark is used as favicon, marketplace icon, social avatar only)
    siteTitle: 'Postmate Client',

    nav: [
      { text: 'Guide', link: '/getting-started/introduction', activeMatch: '^/(getting-started|core-concepts|testing|data-driven|import-export|reference)/' },
      { text: 'pm API', link: '/testing/pm-library' },
      { text: 'CLI', link: '/ci-cd/cli-reference', activeMatch: '/ci-cd/' },
      { text: 'Blog', link: '/blog/', activeMatch: '/blog/' },
      { text: 'Newsletter', link: 'https://newsletter.postmateclient.com' },
      { text: 'Contact', link: '/contact' },
      {
        text: 'Links',
        items: [
          { text: 'Install Free ↗', link: 'https://marketplace.visualstudio.com/items?itemName=PostMate-lab.postmate&utm_source=postmateclient.com&utm_medium=website&utm_campaign=install_click&utm_content=nav_menu' },
          { text: 'Video Tutorials ↗', link: 'https://www.youtube.com/channel/UCNDd2dOwC80m_2VdGPmwKDQ' },
          { text: 'CLI on GitHub ↗', link: 'https://github.com/postmate-client/postmate-cli' },
          { text: 'Report an Issue ↗', link: 'https://github.com/shyyadav/postmateClient-docs/issues' },
        ]
      }
    ],

    sidebar: {
      '/blog/': [
        {
          text: 'Blog',
          items: [
            { text: 'All Posts', link: '/blog/' },
            { text: 'The Postmate CLI Goes Open Source', link: '/blog/postmate-cli-open-source' },
            { text: 'Best Free API Testing Tools in 2027', link: '/blog/best-free-api-testing-tools-2027' },
            { text: 'How to Build an AI QA Agent from Scratch', link: '/blog/how-to-build-ai-qa-agent-from-scratch' },
            { text: 'Recover Thunder Client Requests Without Logging In', link: '/blog/thunder-client-recover-requests' },
            {text: 'My AI QA Agent Now Runs in CI: Headless, Guarded, No Test Scripts', link:'/blog/ai-qa-agent-ci-github-actions'},
            {text: 'How I Built an AI QA Agent for API Regression and Other Testing Tasks', link:'/blog/ai-qa-agent-api-regression'},
            { text: 'OAuth 2.0 Testing is Live in Postmate Client', link: '/blog/oauth2-support-launch' },
            { text: 'HTTP QUERY Method Support (RFC 10008)', link: '/blog/http-query-method-support' },
            { text: 'Postmate Client 1.5.0: Corporate Proxy Support', link: '/blog/postmate-1-5-0-corporate-proxy-support' },
            { text: 'WebSocket Support is Live in Postmate Client', link: '/blog/websocket-support-launch' },
            { text: 'How to test api with 50 different inputs', link: '/blog/how-to-test-api-with-50-different-inputs' },
            { text: 'Postmate Client: A Privacy-First Postman Alternative for VS Code', link: '/blog/Privacy-First-Postman-Alternative' },
            { text: '7 Best Free Postman Alternatives for Developers in 2026', link: '/blog/best-free-postman-alternatives-2026' },
            { text: 'How to Compare JSON Responses: 3 Practical Methods', link: '/blog/how-to-compare-json-response' },
            { text: 'Postmate Client vs Postman vs Thunder Client: Scripting Compared', link: '/blog/pre-post-request-scripts-vs-code' },
            {text: 'Postmate Client vs Bruno: An Honest Comparison', link:'/blog/Postmate-Client-vs-bruno'}
            
          ]
        }
      ],
      '/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Introduction', link: '/getting-started/introduction' },
            { text: 'Quick Start', link: '/getting-started/quick-start' },
            { text: 'Installation', link: '/getting-started/installation' },
            { text: 'The 3-Second Workflow', link: '/getting-started/three-second-workflow' },
          ]
        },
        {
          text: 'Core Concepts',
          items: [
            { text: 'Building Requests', link: '/core-concepts/building-requests' },
            { text: 'Authentication', link: '/core-concepts/authentication' },
            { text: 'GraphQL', link: '/core-concepts/graphql' },
            { text: 'WebSocket Testing', link: '/core-concepts/websocket' },
            { text: 'gRPC Testing', link: '/core-concepts/grpc' },
            { text: 'Environments & Variables', link: '/core-concepts/environments' },
            { text: 'Collections & Folders', link: '/core-concepts/collections' },
            { text: 'Git Sync & Team Collaboration', link: '/core-concepts/team-collaboration' },
            { text: 'Headers', link: '/core-concepts/headers' },
           
          ]
        },
        {
          text: 'Testing',
          items: [
            { text: 'Tests & Assertions', link: '/testing/tests-assertions' },
            { text: 'pm Library Reference', link: '/testing/pm-library' },
            { text: 'Reporting', link: '/testing/reporting' },
            { text: 'Compare Response', link: '/testing/compare-api-response' },
            { text: 'Compare Response With Bulk Data', link: '/testing/compare-api-response-bulk-data' },
          ]
        },
        {
          text: 'AI Agents',
          items: [
            { text: 'AI Agent Access (MCP)', link: '/ai/mcp' },
            { text: 'Generate API Tests with AI', link: '/ai/generate-api-tests' },
            { text: 'Let Your AI Agent Run Requests', link: '/ai/run-api-requests' },
            { text: 'Read Docs & Run a Full Regression', link: '/ai/read-collections' },
            { text: 'Update Part of a Resource', link: '/ai/partial-updates' },
          ]
        },
        {
          text: 'Data-Driven Testing',
          items: [
            { text: 'Data Tables', link: '/data-driven/data-tables' },
            { text: 'Data Tagging', link: '/data-driven/data-tagging' },
            { text: 'Collection Runner', link: '/data-driven/collection-runner' },
            { text: 'Request Chaining', link: '/data-driven/request-chaining' },
          ]
        },
        {
          text: 'Import & Export',
          items: [
            { text: 'Import from Swagger', link: '/import-export/import-swagger' },
            { text: 'Import from Curl', link: '/import-export/Import-curl' },
            { text: 'Import from Fiddler', link: '/import-export/import-from-fiddler' },
            { text: 'Migrate from Postman', link: '/import-export/migrate-from-postman' },
            { text: 'Migrate from Bruno', link: '/import-export/migrate-from-bruno' },
            { text: 'Migrate from Thunder Client', link: '/import-export/migrate-from-thunder-client' },
          ]
        },
        {
          text: 'Security',
          items: [
            { text: 'Security Overview', link: '/security/security-overview' },
            { text: 'Data Ownership', link: '/data-ownership' },
            { text: 'Secret Variables', link: '/security/secret-variables' },
            { text: 'Client Certificates', link: '/security/client-certificates' },
            { text: 'Proxy Setup', link: '/security/corporate-proxy' },
          ]
        },
        {
          text: 'CI/CD',
          items: [
            { text: 'CLI Reference', link: '/ci-cd/cli-reference' },
            { text: 'GitHub Actions', link: '/ci-cd/github-action' },
          ]
        },
        {
          text: 'Reference',
          items: [
            { text: 'Variable Resolution', link: '/reference/variable-resolution' },
            { text: 'Extension Settings', link: '/reference/settings' },
          ]
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/shyyadav/postmateClient-docs' },
      { icon: 'youtube', link: 'https://www.youtube.com/channel/UCNDd2dOwC80m_2VdGPmwKDQ' },
    ],

    editLink: {
      pattern: 'https://github.com/shyyadav/postmateClient-docs/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },

    footer: {
      message: '<a href="/security">Security &amp; Privacy</a> · <a href="https://newsletter.postmateclient.com">Newsletter</a> · Questions? <a href="/contact">Contact</a> · <a href="mailto:help@postmateclient.com">help@postmateclient.com</a> · <a href="https://github.com/shyyadav/postmateClient-docs/issues">GitHub Issues</a>',
      // message: 'Released under the Postmate Client Proprietary License.',
      copyright: 'Copyright © 2026 Postmate Client'
    },

    search: {
      provider: 'local'
    },

    docFooter: {
      prev: '← Previous',
      next: 'Next →'
    },

    outline: {
      level: [2, 3],
      label: 'On this page'
    },
  }
})
