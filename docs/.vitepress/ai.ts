import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { EmitLike, PropLike, Result } from './parsers/vue'
import { parse } from './parsers/vue'
import pkg from '../../package.json'

const ROOT = fileURLToPath(new URL('../../', import.meta.url))
export const DOCS_BASE = (process.env.REBRUSH_DOCS_URL ?? 'https://herouu.dpdns.org/rebrush').replace(/\/$/, '')

export interface AiProp {
  name: string,
  type?: string,
  required?: boolean,
  default?: string,
  description?: string,
}

export interface AiEvent {
  name: string,
  type?: string,
  description?: string,
}

export interface AiSlot {
  name: string,
  type?: string,
  description?: string,
}

export interface AiCssVar {
  name: string,
  default?: string,
  description?: string,
}

export interface AiGraphicsSelector {
  name: string,
  description?: string,
}

export interface AiComponent {
  name: string,
  source: string,
  docs?: string,
  category?: string,
  description?: string,
  rootComponent?: string,
  props: AiProp[],
  events: AiEvent[],
  slots: AiSlot[],
  cssVars: AiCssVar[],
  graphicsSelectors: AiGraphicsSelector[],
  example?: string,
}

export interface AiDirective {
  name: string,
  source: string,
  description: string,
}

export interface AiTheme {
  name: string,
  exportName: string,
}

export interface AiManifest {
  schemaVersion: number,
  name: string,
  version: string,
  description: string,
  framework: string,
  homepage: string,
  docs: string,
  llms: string,
  llmsFull: string,
  conventions: Record<string, string>,
  themes: AiTheme[],
  directives: AiDirective[],
  composables: string[],
  components: AiComponent[],
}

export interface AiArtifacts {
  llms: string,
  llmsFull: string,
  manifest: AiManifest,
  componentsJson: string,
}

interface DocInfo {
  slug: string,
  title: string,
  description: string,
  category?: string,
  examples: string[],
}

function joinText(value: string[] | string | undefined) {
  if (Array.isArray(value)) return value.filter(Boolean).join('\n').trim()
  return value?.trim()
}

function hasTag(item: { tags?: { tag: string }[] }, tag: string) {
  return item.tags?.some(itemTag => itemTag.tag === tag) ?? false
}

function tagDescription(item: { tags?: { tag: string, description: string }[] }, tag: string) {
  return item.tags?.find(itemTag => itemTag.tag === tag)?.description.trim()
}

function cleanDescription(value: string[] | string | undefined) {
  const text = joinText(value)
  if (!text) return undefined
  return text
    .replace(/\[([^\]]+)]\{@link\s+([^}]+)\}/g, '[$1]($2)')
    .replace(/\s+/g, ' ')
    .trim()
}

function cell(value: string | number | boolean | undefined | null) {
  if (value === undefined || value === null || value === '') return ''
  return String(value).replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ').trim()
}

function mapProp(prop: PropLike): AiProp {
  return {
    name: prop.name,
    type: joinText(prop.type),
    required: prop.required || undefined,
    default: joinText(prop.defaultValue) ?? tagDescription(prop, 'default'),
    description: cleanDescription(prop.description),
  }
}

function mapEvent(event: EmitLike): AiEvent {
  return {
    name: event.name,
    type: joinText(event.type),
    description: cleanDescription(event.description),
  }
}

function mapSlot(slot: PropLike): AiSlot {
  return {
    name: slot.name,
    type: joinText(slot.type),
    description: cleanDescription(slot.description),
  }
}

async function fileExists(file: string) {
  try {
    await fs.access(file)
    return true
  } catch {
    return false
  }
}

async function resolveSource(relativePath: string) {
  const candidates = [
    relativePath,
    `${relativePath}.vue`,
    `${relativePath}.ts`,
    `${relativePath}/index.vue`,
    `${relativePath}/index.ts`,
  ]
  for (const candidate of candidates) {
    const absolute = path.join(ROOT, 'src', candidate)
    if (await fileExists(absolute)) {
      return {
        relative: `src/${candidate.replaceAll('\\', '/')}`,
        absolute,
      }
    }
  }
  return {
    relative: `src/${relativePath.replaceAll('\\', '/')}`,
    absolute: path.join(ROOT, 'src', relativePath),
  }
}

async function loadDocFiles() {
  const docsDir = path.join(ROOT, 'docs/components')
  const entries = await fs.readdir(docsDir, { withFileTypes: true })
  const files = entries
    .filter(entry => entry.isFile() && entry.name.endsWith('.md'))
    .map(entry => entry.name)
    .sort()
  const configSource = await fs.readFile(path.join(ROOT, 'docs/.vitepress/config.ts'), 'utf8')
  const categoryBySlug = new Map<string, string>()
  let currentCategory: string | undefined
  for (const line of configSource.split(/\r?\n/)) {
    const group = line.match(/^\s+text: '([^']+)',\s*$/)
    if (group) currentCategory = group[1]
    const link = line.match(/link: '\/components\/([^']+)'/)
    if (link && currentCategory) {
      categoryBySlug.set(link[1], currentCategory)
    }
    const guideLink = line.match(/link: '\/guide\//)
    if (guideLink) currentCategory = undefined
  }
  const docs = new Map<string, DocInfo>()
  for (const file of files) {
    const slug = file.replace(/\.md$/, '')
    const content = await fs.readFile(path.join(docsDir, file), 'utf8')
    const title = content.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? slug
    const body = content.replace(/<script[\s\S]*?<\/script>/g, '')
    const lines = body.split(/\r?\n/)
    const titleIndex = lines.findIndex(line => /^#\s+/.test(line))
    let description = ''
    const candidateLines = titleIndex >= 0 ? lines.slice(titleIndex + 1) : lines
    const paragraph: string[] = []
    for (const rawLine of candidateLines) {
      const line = rawLine.trim()
      if (!line) {
        if (paragraph.length) break
        continue
      }
      if (line.startsWith('<') || line.startsWith('#') || line.startsWith('::') || line.startsWith('```') || line.startsWith('|') || line.startsWith('---') || line.startsWith('- ') || line.startsWith('>')) {
        if (paragraph.length) break
        continue
      }
      paragraph.push(line)
    }
    description = paragraph.join(' ').replace(/\s+/g, ' ').trim()
    const examples = [...content.matchAll(/```vue\r?\n([\s\S]*?)```/g)].map(match => match[1].trim())
    docs.set(slug, {
      slug,
      title,
      description,
      category: categoryBySlug.get(slug),
      examples,
    })
  }
  return docs
}

async function loadSourceToDoc() {
  const map = new Map<string, string>()
  const docsDir = path.join(ROOT, 'docs/components')
  const entries = await fs.readdir(docsDir, { withFileTypes: true })
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith('.md')) continue
    const slug = entry.name.replace(/\.md$/, '')
    const content = await fs.readFile(path.join(docsDir, entry.name), 'utf8')
    for (const match of content.matchAll(/<RUsage\s+file="([^"]+)"/g)) {
      map.set(match[1].replaceAll('\\', '/'), slug)
    }
  }
  return map
}

async function loadComponents(docs: Map<string, DocInfo>) {
  const sourceToDoc = await loadSourceToDoc()
  const componentsSource = await fs.readFile(path.join(ROOT, 'src/components.ts'), 'utf8')
  const exports = [...componentsSource.matchAll(/export \{ default as (\w+) \} from '\.\/([^']+)'/g)]
  const components: AiComponent[] = []
  for (const [, name, relativePath] of exports) {
    const source = await resolveSource(relativePath)
    let docSlug = sourceToDoc.get(source.relative)
    if (!docSlug) {
      const firstSegment = source.relative.split('/')[1]
      if (docs.has(firstSegment)) docSlug = firstSegment
    }
    const doc = docSlug ? docs.get(docSlug) : undefined
    let result: Result | undefined
    let rootComponent: string | undefined
    if (source.relative.endsWith('.vue')) {
      try {
        const code = await fs.readFile(source.absolute, 'utf8')
        const template = code.match(/<template>([\s\S]*?)<\/template>/)?.[1]?.trimStart()
        const rootTag = template?.match(/^<([A-Z]\w*)/)?.[1]
        if (rootTag && rootTag !== name) rootComponent = rootTag
        result = await parse(code, source.absolute)
      } catch {
        result = undefined
      }
    }
    const props = (result?.props ?? [])
      .filter(prop => !hasTag(prop, 'ignore'))
      .map(mapProp)
    const events = (result?.emits ?? []).map(event => mapEvent(event))
    const slots = (result?.slots ?? []).map(mapSlot)
    const cssVars: AiCssVar[] = []
    const seenCssVars = new Set<string>()
    for (const cssVar of result?.cssVars ?? []) {
      if (!cssVar.name.startsWith('--R-')) continue
      const publicMatch = cssVar.defaultValue.match(/^var\((--r-[a-z0-9-]+)\s*,/)
      const publicName = publicMatch?.[1] ?? cssVar.name.replace(/^--R-[A-Z]/, match => match.toLowerCase())
      if (seenCssVars.has(publicName)) continue
      seenCssVars.add(publicName)
      const fallbackMatch = cssVar.defaultValue.match(/^var\([^,]+,\s*(.+)\)$/)
      cssVars.push({
        name: publicName,
        default: fallbackMatch?.[1],
        description: cleanDescription(cssVar.description),
      })
    }
    const graphicsSelectors = (result?.defs?.graphicsSelectors ?? []).map(selector => ({
      name: selector.name,
      description: selector.description,
    }))
    components.push({
      name,
      source: source.relative,
      docs: doc ? `${DOCS_BASE}/components/${doc.slug}` : undefined,
      category: doc?.category,
      description: doc?.description || undefined,
      rootComponent,
      props,
      events,
      slots,
      cssVars,
      graphicsSelectors,
      example: doc?.examples[0],
    })
  }
  return components
}

async function loadThemes(): Promise<AiTheme[]> {
  const source = await fs.readFile(path.join(ROOT, 'src/common/theme.ts'), 'utf8')
  return [...source.matchAll(/export const (\w+Theme): ThemeDefinition = \{\s*name: '([^']+)'/g)].map(match => ({
    name: match[2],
    exportName: match[1],
  }))
}

async function loadComposables() {
  const source = await fs.readFile(path.join(ROOT, 'src/composables.ts'), 'utf8')
  const names = new Set<string>()
  for (const match of source.matchAll(/^export(?! type)[^{]*\{([\s\S]*?)\}\s+from/gm)) {
    for (const rawName of match[1].split(',')) {
      const name = rawName.trim().split(/\s+as\s+/).pop()?.trim()
      if (name) names.add(name)
    }
  }
  for (const match of source.matchAll(/^export function (\w+)/gm)) {
    names.add(match[1])
  }
  return [...names].sort()
}

function renderPropTable(props: AiProp[]) {
  if (!props.length) return ''
  const lines = [
    '| Name | Type | Default | Description |',
    '| --- | --- | --- | --- |',
    ...props.map(prop => `| ${cell(prop.name)} | ${cell(prop.type ?? '')} | ${cell(prop.default ?? '')} | ${cell(prop.description ?? '')} |`),
  ]
  return lines.join('\n')
}

function renderEventTable(events: AiEvent[]) {
  if (!events.length) return ''
  return [
    '| Event | Payload | Description |',
    '| --- | --- | --- |',
    ...events.map(event => `| ${cell(event.name)} | ${cell(event.type ?? '')} | ${cell(event.description ?? '')} |`),
  ].join('\n')
}

function renderSlotTable(slots: AiSlot[]) {
  if (!slots.length) return ''
  return [
    '| Slot | Props | Description |',
    '| --- | --- | --- |',
    ...slots.map(slot => `| ${cell(slot.name)} | ${cell(slot.type ?? '')} | ${cell(slot.description ?? '')} |`),
  ].join('\n')
}

function renderComponentFullText(component: AiComponent) {
  const lines: string[] = [`## ${component.name}`]
  if (component.description) lines.push('', component.description)
  lines.push('', `- Import: \`import { ${component.name} } from '@herouu/rebrush'\``)
  lines.push(`- Source: \`${component.source}\``)
  if (component.docs) lines.push(`- Docs: ${component.docs}`)
  if (component.category) lines.push(`- Category: ${component.category}`)
  if (component.rootComponent) lines.push(`- Renders root \`${component.rootComponent}\` (its props are forwarded to the root component)`)
  if (component.props.length) lines.push('', '### Props', '', renderPropTable(component.props))
  if (component.events.length) lines.push('', '### Events', '', renderEventTable(component.events))
  if (component.slots.length) lines.push('', '### Slots', '', renderSlotTable(component.slots))
  if (component.cssVars.length) {
    lines.push('', '### CSS Variables', '')
    for (const cssVar of component.cssVars) {
      const details = [cssVar.default ? `default: \`${cssVar.default}\`` : undefined, cssVar.description].filter(Boolean).join(' — ')
      lines.push(`- \`${cssVar.name}\`${details ? `: ${details}` : ''}`)
    }
  }
  if (component.graphicsSelectors.length) {
    lines.push('', '### Graphics Selectors', '')
    for (const selector of component.graphicsSelectors) {
      lines.push(`- \`${selector.name}\`${selector.description ? `: ${selector.description}` : ''}`)
    }
  }
  if (component.example) {
    lines.push('', '### Example', '', '```vue', component.example, '```')
  }
  return lines.join('\n')
}

function categoryOrder(components: AiComponent[]) {
  const order = ['Basic', 'Configuration', 'Form', 'Data', 'Navigation', 'Feedback']
  const groups = new Map<string, AiComponent[]>()
  for (const component of components) {
    const category = component.category ?? 'Other'
    if (!groups.has(category)) groups.set(category, [])
    groups.get(category)?.push(component)
  }
  return [...groups.entries()].sort(([left], [right]) => {
    const leftIndex = order.indexOf(left)
    const rightIndex = order.indexOf(right)
    if (leftIndex === -1 && rightIndex === -1) return left.localeCompare(right)
    if (leftIndex === -1) return 1
    if (rightIndex === -1) return -1
    return leftIndex - rightIndex
  })
}

function renderLlms(manifest: AiManifest) {
  const lines: string[] = [
    '# Rebrush',
    '',
    `> ${pkg.description}`,
    '',
    `Rebrush is a Vue 3 component library with ${manifest.components.length} components, a multi-theme system and hand-drawn Rough.js graphics. Use this file to find the right docs and machine-readable APIs, or read [llms-full.txt](${DOCS_BASE}/llms-full.txt) for the complete API reference.`,
    '',
    '## Key facts',
    '',
    '- Package: `@herouu/rebrush`',
    '- Framework: Vue 3 (`vue >= 3.3`)',
    `- Components: ${manifest.components.length}`,
    `- Themes: ${manifest.themes.map(theme => `\`${theme.name}\``).join(', ')}`,
    '- Import styles once: `import \'@herouu/rebrush/dist/style.css\'`',
    '- Prefer on-demand component imports from `@herouu/rebrush`; use the default plugin only when global registration is desired.',
    '- Every component is exported with an `R` prefix (`RButton`, `RInput`, `RThemeProvider`, ...).',
    '- Events use kebab-case (`update:modelValue`, `node-click`, `visible-change`).',
    '- Rebrush renders `data-r-component="R..."` on component roots when installed with the plugin or `installRebrushMetadata(app)`. `RThemeProvider` adds `data-r-theme` and `data-r-skin`.',
    '',
    '## Machine-readable endpoints',
    '',
    `- [LLM index (this file)](${DOCS_BASE}/llms.txt)`,
    `- [Full API reference](${DOCS_BASE}/llms-full.txt)`,
    `- [Component manifest JSON](${DOCS_BASE}/components.json)`,
    `- [AI guide](${DOCS_BASE}/guide/ai)`,
    '',
    '## Guide',
    '',
    `- [Installation](${DOCS_BASE}/guide/installation)`,
    `- [Usage](${DOCS_BASE}/guide/usage)`,
    `- [Theme](${DOCS_BASE}/guide/theme)`,
    `- [Specs](${DOCS_BASE}/guide/specs)`,
    `- [Diagram](${DOCS_BASE}/guide/diagram)`,
    `- [AI Friendly](${DOCS_BASE}/guide/ai)`,
    '',
    '## Components',
    '',
  ]
  for (const [category, components] of categoryOrder(manifest.components)) {
    lines.push(`### ${category}`, '')
    for (const component of components) {
      const description = component.description ? `: ${component.description}` : ''
      lines.push(`- [${component.name}](${DOCS_BASE}/components/${component.docs?.split('/').pop() ?? ''})${description}`)
    }
    lines.push('')
  }
  lines.push('## Optional', '', `- [GitHub repository](${manifest.homepage})`, `- [THIRD_PARTY_NOTICES](${manifest.homepage}/blob/main/THIRD_PARTY_NOTICES.md)`, '')
  return lines.join('\n')
}

function renderLlmsFull(manifest: AiManifest) {
  const lines: string[] = [
    '# Rebrush — Full API Reference',
    '',
    `> ${pkg.description}`,
    '',
    'This file is generated from Rebrush source files. It contains installation and usage rules, themes, and every exported component with props, events, slots, CSS variables, graphics selectors and an example.',
    '',
    '## Installation and usage',
    '',
    '```shell',
    'npm i @herouu/rebrush',
    '```',
    '',
    '```ts',
    'import \'@herouu/rebrush/dist/style.css\'',
    'import { RButton, RSpace, RThemeProvider } from \'@herouu/rebrush\'',
    '```',
    '',
    'Global registration:',
    '',
    '```ts',
    'import \'@herouu/rebrush/dist/style.css\'',
    'import Rebrush from \'@herouu/rebrush\'',
    'import { createApp } from \'vue\'',
    '',
    'createApp(App).use(Rebrush).mount(\'#app\')',
    '```',
    '',
    'Using themed components:',
    '',
    '```vue',
    '<script lang="ts" setup>',
    'import { RButton, RSpace, RThemeProvider } from \'@herouu/rebrush\'',
    '</script>',
    '',
    '<template>',
    '  <RThemeProvider theme="paper">',
    '    <RSpace>',
    '      <RButton filled color="primary">Save</RButton>',
    '      <RButton>Cancel</RButton>',
    '    </RSpace>',
    '  </RThemeProvider>',
    '</template>',
    '```',
    '',
    '## Conventions',
    '',
    '- Component exports use the `R` prefix.',
    '- `v-model` uses `modelValue` / `update:modelValue`; pass `model-value` in templates or `v-model` in Vue.',
    '- Events use kebab-case in templates and `onXxx` props (for example `@node-click`).',
    '- Styles are imported once globally from `@herouu/rebrush/dist/style.css`.',
    '- Theme presets can be applied with `useTheme().setTheme(name)` or scoped with `<RThemeProvider theme="...">`.',
    '- `RThemeProvider` sets `data-r-theme="<name>"` and `data-r-skin="token"`; plugin installation adds `data-r-component="R..."` to component roots.',
    '',
    '## Themes',
    '',
    ...manifest.themes.map(theme => `- \`${theme.name}\` (exported as \`${theme.exportName}\`)`),
    '',
    '## Directives',
    '',
    ...manifest.directives.map(directive => `- \`${directive.name}\`: ${directive.description}`),
    '',
    '## Composables and utilities',
    '',
    ...manifest.composables.map(name => `- \`${name}\``),
    '',
    '## Components',
    '',
  ]
  for (const [category, components] of categoryOrder(manifest.components)) {
    lines.push(`# ${category}`, '')
    for (const component of components) {
      lines.push(renderComponentFullText(component), '')
    }
  }
  return lines.join('\n')
}

export async function generateAiArtifacts(): Promise<AiArtifacts> {
  const docs = await loadDocFiles()
  const components = await loadComponents(docs)
  const themes = await loadThemes()
  const composables = await loadComposables()
  const directives: AiDirective[] = [
    {
      name: 'vInfiniteScroll',
      source: 'src/infinite-scroll/index.ts',
      description: 'Load more data when the scroll container reaches the bottom. Options are passed with infinite-scroll-disabled, infinite-scroll-delay, infinite-scroll-distance and infinite-scroll-immediate attributes.',
    },
  ]
  const manifest: AiManifest = {
    schemaVersion: 1,
    name: pkg.name,
    version: pkg.version,
    description: pkg.description,
    framework: 'vue3',
    homepage: pkg.homepage,
    docs: DOCS_BASE,
    llms: `${DOCS_BASE}/llms.txt`,
    llmsFull: `${DOCS_BASE}/llms-full.txt`,
    conventions: {
      componentPrefix: 'R',
      modelEvent: 'update:modelValue',
      eventNaming: 'kebab-case',
      styleImport: '@herouu/rebrush/dist/style.css',
      componentAttribute: 'data-r-component',
      themeAttribute: 'data-r-theme',
      skinAttribute: 'data-r-skin',
      cssVariablePrefix: '--r-',
    },
    themes,
    directives,
    composables,
    components,
  }
  return {
    llms: renderLlms(manifest),
    llmsFull: renderLlmsFull(manifest),
    manifest,
    componentsJson: `${JSON.stringify(manifest, null, 2)}\n`,
  }
}
