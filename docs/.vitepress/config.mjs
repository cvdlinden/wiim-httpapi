import { defineConfig } from 'vitepress'
import { pagefindPlugin } from 'vitepress-plugin-pagefind'
import pdfMeta from './pdf-meta.json' with { type: 'json' };
import { execSync } from 'node:child_process'
import { resolve } from 'node:path'

export default defineConfig({
  title: "WiiM HTTP API Docs",
  description: "Exploring the HTTP API for WiiM products",

  ignoreDeadLinks: true,
  base: '/wiim-httpapi/',
  lastUpdated: true,

  head: [
    [
      'meta',
      { name: 'google-site-verification', content: 'yPm8E8x36ekuDpChm-70rwUF5w-_-XcmH72Lf_OuXQM' }
    ],
    [
      'script',
      { async: '', src: 'https://www.googletagmanager.com/gtag/js?id=G-Q2V26LJJ2D' }
    ],
    [
      'script',
      {},
      `window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-Q2V26LJJ2D');`
    ]
  ],

  sitemap: {
    hostname: 'https://cvdlinden.github.io/wiim-httpapi/'
  },

  vite: {
    plugins: [
      pagefindPlugin(),
      {
        name: 'watch-openapi-yaml',
        configureServer(server) {
          const yamlPath = resolve('openapi.yaml')
          const specDir = resolve('spec')
          server.watcher.add([yamlPath, specDir])

          server.watcher.on('change', (file) => {
            if (file === yamlPath || (file.startsWith(specDir) && file.endsWith('.yaml'))) {
              console.log('\n[OpenAPI YAML changed] Regenerating JSON & PDF...')
              execSync('npm run generate', { stdio: 'inherit' })
            }
          })
        }
      }
    ],
  },

  themeConfig: {

    // search: {
    //   provider: 'local'
    // },

    nav: [
      { text: 'Home', link: '/' },
      { text: 'API Reference', link: '/api-reference' },
      {
        text: `Download PDF (v${pdfMeta.version})`,
        link: `/wiim-httpapi/${pdfMeta.fileName}`,
        target: '_blank'
      }
    ],

    footer: {
      message: 'Released under the <a href="https://github.com/cvdlinden/wiim-httpapi/blob/main/LICENSE">GNU General Public License v3.0</a>.',
      copyright: 'Copyright © 2026-present, <a href="https://github.com/cvdlinden/wiim-httpapi">WiiM HTTP API</a>'
    },

    sidebar: [
      {
        text: 'Getting Started',
        items: [
          { text: 'Introduction', link: '/' }
        ]
      },
      {
        text: 'API Reference',
        items: [
          { text: 'Introduction', link: '/api-reference' },
          { text: 'Generic', link: '/tags/Generic' },
          { text: 'Device information', link: '/tags/Device information' },
          { text: 'Track metadata', link: '/tags/Track metadata' },
          { text: 'Playback control', link: '/tags/Playback control' },
          { text: 'Alarm clock', link: '/tags/Alarm clock' },
          { text: 'Alexa', link: '/tags/Alexa' },
          { text: 'Amazon Music', link: '/tags/Amazon Music' },
          { text: 'Audio output control', link: '/tags/Audio output control' },
          { text: 'Bluetooth', link: '/tags/Bluetooth' },
          { text: 'Device control', link: '/tags/Device control' },
          { text: 'Equalizer', link: '/tags/Equalizer' },
          { text: 'Firmware & OTA', link: '/tags/Firmware & OTA' },
          { text: 'Google Cast', link: '/tags/Google Cast' },
          { text: 'Linkplay & TVS', link: '/tags/Linkplay & TVS' },
          { text: 'Media server & USB', link: '/tags/Media server & USB' },
          { text: 'Multiroom', link: '/tags/Multiroom' },
          { text: 'Network', link: '/tags/Network' },
          { text: 'Presets', link: '/tags/Presets' },
          { text: 'Room correction', link: '/tags/Room correction' },
          { text: 'Source input control', link: '/tags/Source input control' },
          { text: 'Squeezelite', link: '/tags/Squeezelite' },
          { text: 'Tidal', link: '/tags/Tidal' },
          { text: 'TuneIn', link: '/tags/TuneIn' },
          { text: 'Unknown or Other', link: '/tags/Unknown or Other' },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/cvdlinden/wiim-httpapi' }
    ]
  },

  /** Give each dynamic page its own <title> */
  transformPageData(pageData) {
    // params returned from [*].paths.js|ts are available here
    const pageTitle = pageData.params?.pageTitle;

    if (pageTitle) {
      pageData.title = pageTitle;
      pageData.frontmatter ??= {};
      pageData.frontmatter.title = pageTitle;
    }
  },
})
