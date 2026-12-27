# AI Friendly

Rebrush is designed to be easy for AI coding assistants and browser agents to understand, generate and operate.

## Machine-readable resources

The documentation site publishes the following resources for LLMs and agents:

| Resource | URL | Description |
| --- | --- | --- |
| LLM index | `/llms.txt` | Concise overview, usage rules and links to every component following the [llms.txt](https://llmstxt.org/) convention. |
| Full API reference | `/llms-full.txt` | Complete plain-text reference with props, events, slots, CSS variables, graphics selectors and examples for every component. |
| Component manifest | `/components.json` (alias `/ai.json`) | JSON catalog generated from source files with structured component metadata. |
| AI guide | `/guide/ai` | This page. |

All machine-readable artifacts are generated from the Rebrush source code during `docs:build` and are also served by the docs dev server, so they stay in sync with the implementation. The npm package also ships `dist/ai.json`, `dist/llms.txt` and `dist/llms-full.txt`.

## Using Rebrush with coding agents

Give your agent the links above in its system prompt or project instructions. A typical workflow is:

1. Read `/llms.txt` for an overview and the component index.
2. Read `/llms-full.txt` or query `/components.json` for the exact component API.
3. Import only the components you need from `@herouu/rebrush` and import the stylesheet once.

```vue
<script lang="ts" setup>
import { RButton, RSpace, RThemeProvider } from '@herouu/rebrush'
</script>

<template>
  <RThemeProvider theme="admin">
    <RSpace>
      <RButton filled color="primary">Submit</RButton>
      <RButton>Cancel</RButton>
    </RSpace>
  </RThemeProvider>
</template>
```

A compact prompt that works well with Rebrush:

```text
You are building a Vue 3 interface with @herouu/rebrush.
Read https://herouu.dpdns.org/rebrush/llms.txt and use /components.json for exact props and events.
Always import '@herouu/rebrush/dist/style.css' once, use R-prefixed components and wrap themed
sections with RThemeProvider instead of overriding global styles.
```

## Stable DOM hooks for browser agents

When Rebrush is installed with the default plugin (`app.use(Rebrush)`), every Rebrush component root receives a stable component attribute:

```html
<div data-r-component="RButton">Submit</div>
```

When importing components on demand, you can enable the same attribute behavior with the exported helper:

```ts
import { createApp } from 'vue'
import { installRebrushMetadata } from '@herouu/rebrush'
import App from './App.vue'

const app = createApp(App)
installRebrushMetadata(app)
app.mount('#app')
```

Theme and skin information is exposed with data attributes as well:

- `data-r-component="RButton"` identifies the component type on its root element.
- `data-r-theme="paper"` is set by `RThemeProvider` with the active theme name.
- `data-r-skin="token"` is set by themed providers.

In addition to these hooks, components use semantic HTML elements, native form controls and ARIA attributes where applicable. Browser agents can combine them with roles and accessible names, for example:

```ts
await page.getByRole('button', { name: 'Submit' }).click()
await page.locator('[data-r-component="RInput"] input').fill('hello')
await page.locator('[data-r-component="RSelect"]').click()
```

## Manifest schema

`/components.json` contains:

- `conventions`: component prefix, event naming, style import path and data attribute names.
- `themes`: built-in theme presets and their exported names.
- `directives`: available Vue directives such as `vInfiniteScroll`.
- `composables`: exported composables and utilities.
- `components`: one entry per exported component with `name`, `source`, `docs`, `category`, `description`, `props`, `events`, `slots`, `cssVars`, `graphicsSelectors` and an `example`.

Each prop records its name, type, required flag, default value and description. Events and slots include their payload or slot props types.

## Themes for AI-generated UIs

Use the built-in themes instead of writing custom palettes:

- `default`: One Light / One Dark colors.
- `paper`: warm ruled notebook paper.
- `ghibli`: soft animated countryside palette.
- `pencil`: graphite sketch with grid paper texture.
- `metal`: industrial metal surfaces.
- `cel`: cel-shaded anime outlines and flat colors.
- `admin`: crisp enterprise admin interface.

Apply a theme globally with `useTheme().setTheme(name)` or scope it with `<RThemeProvider theme="...">`.
