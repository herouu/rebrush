# AI 友好

Rebrush 专为便于 AI 编程助手和浏览器智能体理解、生成和操作而设计。

## 机器可读资源

文档站为 LLM 和智能体提供以下资源：

| Resource | URL | Description |
| --- | --- | --- |
| LLM index | `/llms.txt` | Concise overview, usage rules and links to every component following the [llms.txt](https://llmstxt.org/) convention. |
| Full API reference | `/llms-full.txt` | Complete plain-text reference with props, events, slots, CSS variables, graphics selectors and examples for every component. |
| Component manifest | `/components.json` (alias `/ai.json`) | JSON catalog generated from source files with structured component metadata. |
| AI guide | `/guide/ai` | This page. |

所有机器可读产物都会在 `docs:build` 时由 Rebrush 源码自动生成，并由文档开发服务器提供，因此始终与实现保持同步。npm 包内也会包含 `dist/ai.json`、`dist/llms.txt` 和 `dist/llms-full.txt`。

## 在编码智能体中使用 Rebrush

将上面的链接放入智能体的系统提示词或项目说明中，典型工作流程如下：

1. 阅读 `/llms.txt` 获取概览和组件索引。
2. 阅读 `/llms-full.txt` 或查询 `/components.json` 获取准确的组件 API。
3. 只从 `@herouu/rebrush` 按需导入需要的组件，并全局引入一次样式表。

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

一段适用于 Rebrush 的精简提示词：

```text
You are building a Vue 3 interface with @herouu/rebrush.
Read https://herouu.dpdns.org/rebrush/llms.txt and use /components.json for exact props and events.
Always import '@herouu/rebrush/dist/style.css' once, use R-prefixed components and wrap themed
sections with RThemeProvider instead of overriding global styles.
```

## 供浏览器智能体使用的稳定 DOM 钩子

使用默认插件（`app.use(Rebrush)`）安装 Rebrush 时，每个 Rebrush 组件根元素都会带有稳定的组件属性：

```html
<div data-r-component="RButton">Submit</div>
```

按需导入组件时，可以通过导出的辅助函数启用相同的属性行为：

```ts
import { createApp } from 'vue'
import { installRebrushMetadata } from '@herouu/rebrush'
import App from './App.vue'

const app = createApp(App)
installRebrushMetadata(app)
app.mount('#app')
```

主题和皮肤信息同样通过 data 属性暴露：

- `data-r-component="RButton"` identifies the component type on its root element.
- `data-r-theme="paper"` is set by `RThemeProvider` with the active theme name.
- `data-r-skin="token"` is set by themed providers.

除了这些钩子外，组件还使用语义化 HTML 元素、原生表单控件，并在适用场景下使用 ARIA 属性。浏览器智能体可以结合角色和可访问名称进行定位，例如：

```ts
await page.getByRole('button', { name: 'Submit' }).click()
await page.locator('[data-r-component="RInput"] input').fill('hello')
await page.locator('[data-r-component="RSelect"]').click()
```

## 清单结构

`/components.json` contains:

- `conventions`: component prefix, event naming, style import path and data attribute names.
- `themes`: built-in theme presets and their exported names.
- `directives`: available Vue directives such as `vInfiniteScroll`.
- `composables`: exported composables and utilities.
- `components`: one entry per exported component with `name`, `source`, `docs`, `category`, `description`, `props`, `events`, `slots`, `cssVars`, `graphicsSelectors` and an `example`.

每个 prop 都会记录名称、类型、是否必填、默认值和说明；事件和插槽则包含参数或插槽 props 类型。

## 为 AI 生成的界面选择主题

优先使用内置主题，而不是手写自定义配色：

- `default`: One Light / One Dark colors.
- `paper`: warm ruled notebook paper.
- `ghibli`: soft animated countryside palette.
- `pencil`: graphite sketch with grid paper texture.
- `metal`: industrial metal surfaces.
- `cel`: cel-shaded anime outlines and flat colors.
- `admin`: crisp enterprise admin interface.

可以通过 `useTheme().setTheme(name)` 全局应用主题，或使用 `<RThemeProvider theme="...">` 限定作用范围。
