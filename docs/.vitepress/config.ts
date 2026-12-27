import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitepress'
import pkg from '../../package.json'
import type { AiArtifacts } from './ai'
import { generateAiArtifacts } from './ai'
import { createNav, createSidebar } from './catalog'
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

const sharedThemeConfig = {
  socialLinks: [
    { icon: 'github', link: 'https://github.com/herouu/rebrush' },
  ],
  search: {
    provider: 'local' as const,
  },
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
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: 'Rebrush',
      description: pkg.description,
      themeConfig: {
        ...sharedThemeConfig,
        nav: createNav('zh'),
        sidebar: createSidebar('zh'),
        outline: {
          level: [2, 3],
          label: '本页导航',
        },
        docFooter: {
          prev: '上一页',
          next: '下一页',
        },
        footer: {
          message: '基于 MIT 许可证发布。',
          copyright: 'Copyright © 2026 Rebrush contributors',
        },
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'Rebrush',
      description: pkg.description,
      themeConfig: {
        ...sharedThemeConfig,
        nav: createNav('en'),
        sidebar: createSidebar('en'),
        outline: {
          level: [2, 3],
          label: 'On this page',
        },
        docFooter: {
          prev: 'Previous page',
          next: 'Next page',
        },
        footer: {
          message: 'Released under the MIT License.',
          copyright: 'Copyright © 2026 Rebrush contributors',
        },
      },
    },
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
