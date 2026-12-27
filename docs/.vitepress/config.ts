import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitepress'
import pkg from '../../package.json'
import type { AiArtifacts } from './ai'
import { generateAiArtifacts } from './ai'
import markdownItRebrush from './markdown/rebrush'

const basePath = (process.env.REBRUSH_BASE ?? '/rebrush/').replace(/^\/+|\/+$/g, '')
const base = basePath ? `/${basePath}/` : '/'

const aiRoutes = new Map<string, { contentType: string, content: (artifacts: AiArtifacts) => string }>([
  ['/llms.txt', {
    contentType: 'text/plain; charset=utf-8',
    content: artifacts => artifacts.llms,
  }],
  ['/llms-full.txt', {
    contentType: 'text/plain; charset=utf-8',
    content: artifacts => artifacts.llmsFull,
  }],
  ['/components.json', {
    contentType: 'application/json; charset=utf-8',
    content: artifacts => artifacts.componentsJson,
  }],
  ['/ai.json', {
    contentType: 'application/json; charset=utf-8',
    content: artifacts => artifacts.componentsJson,
  }],
])

function rebrushAiPlugin(): Plugin {
  let artifactsPromise: Promise<AiArtifacts> | undefined
  const getArtifacts = () => {
    artifactsPromise ??= generateAiArtifacts()
    return artifactsPromise
  }
  return {
    name: 'rebrush-ai-artifacts',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const rawUrl = (req.url ?? '').split('?')[0]
        const routePath = basePath && rawUrl.startsWith(`/${basePath}`)
          ? rawUrl.slice(basePath.length + 1)
          : rawUrl
        const route = aiRoutes.get(routePath)
        if (!route) {
          next()
          return
        }
        getArtifacts().then((artifacts) => {
          res.statusCode = 200
          res.setHeader('Content-Type', route.contentType)
          res.end(route.content(artifacts))
        }).catch((error: unknown) => {
          next(error)
        })
      })
    },
  }
}

export default defineConfig({
  title: 'Rebrush',
  description: pkg.description,
  base,
  cleanUrls: true,
  head: [
    ['link', { rel: 'icon', href: `${base}rebrush-icon.svg` }],
    ['link', { rel: 'icon', href: `${base}rebrush-icon-dark.svg`, media: '(prefers-color-scheme: dark)' }],
    ['link', { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/@chinese-fonts/xiaolai/dist/Xiaolai/result.css' }],
  ],
  markdown: {
    theme: {
      light: 'github-light',
      dark: 'github-dark',
    },
    config: md => {
      md.use(markdownItRebrush)
    },
  },
  transformPageData(pageData) {
    if (base === '/') return
    const hero = pageData.frontmatter.hero as { actions?: { link?: string }[] } | undefined
    if (!hero?.actions) return
    for (const action of hero.actions) {
      if (action.link?.startsWith('/') && !action.link.startsWith(base)) {
        action.link = `${base.slice(0, -1)}${action.link}`
      }
    }
  },
  themeConfig: {
    nav: [
      { text: 'Guide', link: '/guide/installation', activeMatch: '^/guide/' },
      { text: 'Components', link: '/components/button', activeMatch: '^/components/' },
    ],
    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Installation', link: '/guide/installation' },
          { text: 'Usage', link: '/guide/usage' },
          { text: 'AI Friendly', link: '/guide/ai' },
          { text: 'Theme', link: '/guide/theme' },
          { text: 'Specs', link: '/guide/specs' },
          { text: 'Diagram', link: '/guide/diagram' },
        ],
      },
      {
        text: 'Components',
        items: [
          {
            text: 'Basic',
            items: [
              { text: 'Box', link: '/components/box' },
              { text: 'Button', link: '/components/button' },
              { text: 'Col', link: '/components/col' },
              { text: 'Layout Container', link: '/components/container' },
              { text: 'Details', link: '/components/details' },
              { text: 'Divider', link: '/components/divider' },
              { text: 'Graphics', link: '/components/graphics' },
              { text: 'Grid Guide', link: '/components/grid-guide' },
              { text: 'Icon', link: '/components/icon' },
              { text: 'Link', link: '/components/link' },
              { text: 'Picture', link: '/components/picture' },
              { text: 'Row', link: '/components/row' },
              { text: 'Scope', link: '/components/scope' },
              { text: 'Scrollbar', link: '/components/scrollbar' },
              { text: 'Space', link: '/components/space' },
              { text: 'Splitter', link: '/components/splitter' },
              { text: 'Text', link: '/components/text' },
              { text: 'Typography', link: '/components/typography' },
            ],
          },
          {
            text: 'Configuration',
            items: [
              { text: 'Config Provider', link: '/components/config-provider' },
              { text: 'Theme Provider', link: '/components/theme-provider' },
            ],
          },
          {
            text: 'Form',
            items: [
              { text: 'Autocomplete', link: '/components/autocomplete' },
              { text: 'Cascader', link: '/components/cascader' },
              { text: 'Checkbox', link: '/components/checkbox' },
              { text: 'Checkbox Button', link: '/components/checkbox-button' },
              { text: 'Color Picker', link: '/components/color-picker' },
              { text: 'Color Picker Panel', link: '/components/color-picker-panel' },
              { text: 'Date Picker', link: '/components/date-picker' },
              { text: 'Date Picker Panel', link: '/components/date-picker-panel' },
              { text: 'Date Time Picker', link: '/components/date-time-picker' },
              { text: 'Form', link: '/components/form' },
              { text: 'Input', link: '/components/input' },
              { text: 'Input Number', link: '/components/input-number' },
              { text: 'Input OTP', link: '/components/input-otp' },
              { text: 'Input Tag', link: '/components/input-tag' },
              { text: 'Mention', link: '/components/mention' },
              { text: 'Radio', link: '/components/radio' },
              { text: 'Radio Button', link: '/components/radio-button' },
              { text: 'Rate', link: '/components/rate' },
              { text: 'Segmented', link: '/components/segmented' },
              { text: 'Select', link: '/components/select' },
              { text: 'Select Option', link: '/components/select-option' },
              { text: 'Select Option Group', link: '/components/select-option-group' },
              { text: 'Virtualized Select', link: '/components/select-v2' },
              { text: 'Slider', link: '/components/slider' },
              { text: 'Switch', link: '/components/switch' },
              { text: 'Time Picker', link: '/components/time-picker' },
              { text: 'Time Select', link: '/components/time-select' },
              { text: 'Transfer', link: '/components/transfer' },
              { text: 'Tree Select', link: '/components/tree-select' },
              { text: 'Upload', link: '/components/upload' },
            ],
          },
          {
            text: 'Data',
            items: [
              { text: 'Avatar', link: '/components/avatar' },
              { text: 'Badge', link: '/components/badge' },
              { text: 'Calendar', link: '/components/calendar' },
              { text: 'Card', link: '/components/card' },
              { text: 'Carousel', link: '/components/carousel' },
              { text: 'Check Tag', link: '/components/check-tag' },
              { text: 'Collapse', link: '/components/collapse' },
              { text: 'Descriptions', link: '/components/descriptions' },
              { text: 'Empty', link: '/components/empty' },
              { text: 'Image', link: '/components/image' },
              { text: 'Infinite Scroll', link: '/components/infinite-scroll' },
              { text: 'Keyboard', link: '/components/keyboard' },
              { text: 'List', link: '/components/list' },
              { text: 'Pagination', link: '/components/pagination' },
              { text: 'Progress', link: '/components/progress' },
              { text: 'QR Code', link: '/components/qr-code' },
              { text: 'Result', link: '/components/result' },
              { text: 'Skeleton', link: '/components/skeleton' },
              { text: 'Statistic', link: '/components/statistic' },
              { text: 'Countdown', link: '/components/countdown' },
              { text: 'Table', link: '/components/table' },
              { text: 'Virtualized Table', link: '/components/table-v2' },
              { text: 'Tag', link: '/components/tag' },
              { text: 'Timeline', link: '/components/timeline' },
              { text: 'Tree', link: '/components/tree' },
              { text: 'Virtualized Tree', link: '/components/tree-v2' },
              { text: 'Watermark', link: '/components/watermark' },
            ],
          },
          {
            text: 'Navigation',
            items: [
              { text: 'Affix', link: '/components/affix' },
              { text: 'Anchor', link: '/components/anchor' },
              { text: 'Backtop', link: '/components/backtop' },
              { text: 'Breadcrumb', link: '/components/breadcrumb' },
              { text: 'Dropdown', link: '/components/dropdown' },
              { text: 'Menu', link: '/components/menu' },
              { text: 'Page Header', link: '/components/page-header' },
              { text: 'Steps', link: '/components/steps' },
              { text: 'Tabs', link: '/components/tabs' },
            ],
          },
          {
            text: 'Feedback',
            items: [
              { text: 'Alert', link: '/components/alert' },
              { text: 'Confirm', link: '/components/confirm' },
              { text: 'Dialog', link: '/components/dialog' },
              { text: 'Drawer', link: '/components/drawer' },
              { text: 'Loading', link: '/components/loading' },
              { text: 'Mark', link: '/components/mark' },
              { text: 'Notification', link: '/components/notification' },
              { text: 'Popconfirm', link: '/components/popconfirm' },
              { text: 'Popover', link: '/components/popover' },
              { text: 'Toast', link: '/components/toast' },
              { text: 'Tooltip', link: '/components/tooltip' },
              { text: 'Tour', link: '/components/tour' },
            ],
          },
        ],
      },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/herouu/rebrush' },
    ],
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026 Rebrush contributors',
    },
    search: {
      provider: 'local',
    },
    outline: [2, 3],
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler',
        },
      },
    },
    resolve: {
      alias: [
        {
          find: '@herouu/rebrush',
          replacement: fileURLToPath(
            new URL('../../src', import.meta.url),
          ),
        },
        {
          find: 'rebrush',
          replacement: fileURLToPath(
            new URL('../../src', import.meta.url),
          ),
        },
        {
          find: /^.*\/VPButton\.vue$/,
          replacement: fileURLToPath(
            new URL('./components/VPButton.vue', import.meta.url),
          ),
        },
      ],
    },
    plugins: [
      rebrushAiPlugin(),
    ],
  },
  async buildEnd(siteConfig) {
    const artifacts = await generateAiArtifacts()
    await Promise.all([...aiRoutes.entries()].map(async ([route, { content }]) => {
      const file = path.join(siteConfig.outDir, route.slice(1))
      await fs.mkdir(path.dirname(file), { recursive: true })
      await fs.writeFile(file, content(artifacts), 'utf8')
    }))
  },
})
