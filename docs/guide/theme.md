<script lang="ts" setup>
import { RButton, RCard, RCheckbox, RInput, RSelect, RSpace, RSwitch, RTag, RThemeProvider, useDark, useTheme } from '@herouu/rebrush'

const dark = useDark()
const { theme: preset, setTheme } = useTheme()

const presets = [
  { name: 'default', label: 'Default' },
  { name: 'paper', label: 'Paper' },
  { name: 'ghibli', label: 'Ghibli' },
  { name: 'pencil', label: 'Pencil' },
  { name: 'metal', label: 'Metal' },
  { name: 'cel', label: 'Cel' },
  { name: 'admin', label: 'Admin' },
]
</script>

# 主题

Rebrush 内置了一套颜色体系，并支持亮色与暗色模式。同时还提供包含多套预设视觉风格的主题系统，并支持用户自定义主题。

## 预设主题

Rebrush 内置了以下主题：

- `default`: the original One Light / One Dark color scheme.
- `paper`: a ruled notebook paper look with warm cream colors.
- `ghibli`: a warm, soft palette inspired by animated countryside scenery.
- `pencil`: a graphite sketch look with stronger hand-drawn jitter and grid paper texture.
- `metal`: a polished industrial-metal interface with cool steel surfaces, brushed highlights and crisp controls.
- `cel`: a clean cel-shaded anime interface with bold ink outlines, flat vivid colors and hard-edged shadows.
- `admin`: a formal enterprise admin interface inspired by Ant Design with clean surfaces, crisp borders and blue accents.

<RSpace vertical>
  <RSpace>
    <RButton
      v-for="item in presets"
      :key="item.name"
      :color="preset === item.name ? 'primary' : undefined"
      :filled="preset === item.name"
      @click="setTheme(item.name)"
    >
      {{ item.label }}
    </RButton>
  </RSpace>
  <RThemeProvider :theme="preset" style="padding: 16px">
    <RSpace vertical>
      <RSpace>
        <RButton filled>Normal</RButton>
        <RButton filled color="primary">Primary</RButton>
        <RButton filled color="success">Success</RButton>
        <RButton filled color="warning">Warning</RButton>
        <RButton filled color="error">Error</RButton>
      </RSpace>
      <RSpace>
        <RButton>Outlined</RButton>
        <RButton round>Round</RButton>
        <RButton color="primary">Colored</RButton>
      </RSpace>
      <RSpace align="center">
        <RInput placeholder="Input control" />
        <RCard style="padding: 12px">Card surface</RCard>
        <RSwitch>Switch control</RSwitch>
      </RSpace>
      <RSpace align="center">
        <RSelect placeholder="Select control" style="inline-size: 160px" />
        <RCheckbox checked>Checkbox</RCheckbox>
        <RTag color="primary">Tag</RTag>
      </RSpace>
    </RSpace>
  </RThemeProvider>
</RSpace>

## 颜色

在亮色和暗色模式下，除了前景色和背景色不同，主题色也会有所区别。内置配色采用 [One Light](https://github.com/atom/atom/tree/master/packages/one-light-syntax) 与 [One Dark](https://github.com/atom/atom/tree/master/packages/one-dark-syntax) 配色方案。

<RSpace vertical>
  <RSpace>
    <RSwitch v-model="dark">Enable dark mode</RSwitch>
  </RSpace>
  <RSpace>
    <RButton filled>Normal</RButton>
    <RButton color="primary" filled>Primary</RButton>
    <RButton color="info" filled>Info</RButton>
    <RButton color="success" filled>Success</RButton>
    <RButton color="warning" filled>Warning</RButton>
    <RButton color="error" filled>Error</RButton>
    <RButton color="comment" filled>Comment</RButton>
  </RSpace>
</RSpace>

## 字体

你可以通过任意方式加载一个或多个字体，并通过自定义属性指定字体名称。

```css
:root {
  --r-common-font-family: cursive;
  --r-common-mono-font-family: monospace;
}
```

等宽字体推荐使用 [Annotation Mono](https://qwerasd205.github.io/AnnotationMono/)。

CJK（中文、日文、韩文）字符可以使用 [小赖字体 / 小賴字體 / シャオライ / Xiaolai Font](https://github.com/lxgw/kose-font)。

对于标题等重要元素，可以使用 [Kalam](https://fonts.google.com/specimen/Kalam) 或 [Caveat](https://fonts.google.com/specimen/Caveat) 等手写展示字体。

::: warning

由于字符集较大，CJK 字体通常体积很大，建议了解 [中文网字计划](https://chinese-font.netlify.app/zh-cn/)。

:::

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@chinese-fonts/xiaolai/dist/Xiaolai/result.css" />

<style>
:root {
  --r-common-font-family: 'Xiaolai SC', cursive;
}
</style>
```

::: tip

建议始终在字体列表末尾添加 `cursive`、`monospace` 或其他回退字体，这在非拉丁字符（例如 CJK）环境下很有用，例如浏览器翻译场景。

:::

## 自定义主题

一个主题由三层组成：颜色与排版 CSS 变量、Rough.js 图形选项，以及可选的页面表层样式。使用 `defineTheme` 创建主题，并用 `registerTheme`（或 `useTheme().registerTheme`）注册：

```js
import { defineTheme, useTheme } from '@herouu/rebrush'

const myTheme = defineTheme({
  name: 'my-theme',
  label: 'My Theme',
  light: {
    textColor: '#3d3a33',
    backgroundColor: '#f4ecd8',
    primaryColor: '#4f8fbf',
  },
  dark: {
    textColor: '#efe6d4',
    backgroundColor: '#2e2a24',
    primaryColor: '#7eb6dc',
  },
  fonts: {
    sans: `'LXGW WenKai', 'Klee One', cursive`,
  },
  cssVars: {
    '--r-common-stroke-width': '2px',
  },
  graphics: {
    roughness: 0.9,
    bowing: 0.6,
    fillStyle: 'zigzag',
  },
  componentGraphics: [
    {
      include: 'button',
      options: {
        fillStyle: 'solid',
      },
    },
  ],
  surface: {
    light: {
      backgroundColor: '#f4ecd8',
    },
  },
})

const { setTheme, registerTheme } = useTheme()
registerTheme(myTheme)
setTheme('my-theme')
```

`useTheme()` manages the active global theme and persists the selection in `localStorage`. It returns:

- `themes`: all registered themes.
- `theme`: a writable ref of the active theme name.
- `definition`: the resolved active theme definition.
- `isDark`: the dark mode state, following the document `dark` class.
- `setTheme(name)`: switch the active theme.
- `registerTheme(theme)`: register a custom theme.

如果只想在页面局部应用主题，可以使用 `<RThemeProvider>` 包裹内容：

```vue
<script lang="ts" setup>
import { RButton, RThemeProvider } from '@herouu/rebrush'
</script>

<template>
  <RThemeProvider theme="ghibli" :dark="false">
    <RButton color="primary" filled>Scoped theme</RButton>
  </RThemeProvider>
</template>
```

当前全局主题也会通过 `useColors()` 反映出来，因此 canvas 或脚本逻辑可以读取当前调色板。

形状与装饰由 `tokens` 描述，并应用于主题中的所有组件。每个 token 都包含亮色和暗色值；未填写的 token 会使用中性默认值，因此主题之间不会互相继承装饰样式：

```js
defineTheme({
  name: 'flat',
  tokens: {
    light: {
      cardSurface: '#ffffff',
      border: '#d9d9d9',
      borderWidth: '1px',
      radius: '6px',
      shadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
    },
    dark: {
      cardSurface: '#1f1f1f',
      border: '#424242',
    },
  },
})
```

颜色、字体和 CSS 变量仍然可以通过下文介绍的 CSS 方式手动覆盖。使用 `<RGraphicsConfig>` 或 `useGraphicsConfig` 可以为特定作用域覆盖 Rough.js 选项。

## 自定义主题样式

大多数组件支持特定的 CSS 自定义属性，可以在对应组件文档中查看，例如 [Button Styles](/components/button#styles)。

通常组件内部使用 `--R-*` 格式的 CSS 属性，你应避免直接修改这些内部属性，而是通过同名的小写属性进行控制：

```css
/* Render thicker borders for all buttons */
:root {
  --r-button-border-width: 2px;
}
```

### 样式

所有带有 `r-*` 类名的元素都支持以下样式变量：

<RStylesTable>

  <RStyle name="--r-element-font-family">

  <template #type>

  `<family-name>+`

  </template>

  <template #default-value>

  `var(--r-common-font-family)`

  </template>

  元素的字体族。

  </RStyle>

  <RStyle name="--r-element-font-size">

  <template #type>

  `<length>`

  </template>

  <template #default-value>

  `var(--r-common-font-size)`

  </template>

  元素的字体大小。

  </RStyle>

  <RStyle name="--r-element-line-height">

  <template #type>

  `<number> | <length> | <percentage> | normal`

  </template>

  <template #default-value>

  `var(--r-common-line-height)`

  </template>

  元素的行高。

  </RStyle>

</RStylesTable>

这些变量仅对 Rebrush 元素有效；如果希望作用于整个页面，可以定义以下样式：

```css
body {
  font-family: var(--r-element-font-family);
  font-size: var(--r-element-font-size);
  line-height: var(--r-element-line-height);
}
```

以下颜色属性对**文本内容**生效：

<RStylesTable>

  <RStyle name="--r-element-color">

  <template #type>

  `<color>`

  </template>

  <template #default-value>

  `var(--r-common-color)`

  </template>

  元素颜色，通常会被组件的 `type` 属性改变。

  另见 [颜色样式](#color-styles)。

  </RStyle>

</RStylesTable>

通用样式属性声明在根节点下，修改后会影响所有组件。

<RStylesTable>

  <RStyle name="--r-common-font-family">

  <template #type>

  `<family-name>+`

  </template>

  <template #default-value>

  `cursive`

  </template>

  组件字体族。

  </RStyle>

  <RStyle name="--r-common-font-size">

  <template #type>

  `<length>`

  </template>

  <template #default-value>

  `16px`

  </template>

  组件字体大小。

  </RStyle>

  <RStyle name="--r-common-small-font-size">

  <template #type>

  `<length>`

  </template>

  <template #default-value>

  `calc(var(--r-common-font-size) - 4px)`

  </template>

  `size="small"` 组件的字体大小。

  部分浏览器（例如 PC 端 Chrome）默认存在最小字号限制（`12px`），此时字体大小无法小于该值。

  </RStyle>

  <RStyle name="--r-common-large-font-size">

  <template #type>

  `<length>`

  </template>

  <template #default-value>

  `calc(var(--r-common-font-size) + 4px)`

  </template>

  `size="large"` 组件的字体大小。

  </RStyle>

  <RStyle name="--r-common-line-height">

  <template #type>

  `<number> | <length> | <percentage> | normal`

  </template>

  <template #default-value>

  `calc(1em + 8px)`

  </template>

  组件行高。

  </RStyle>

  <RStyle name="--r-common-stroke-width">

  <template #type>

  `<length>`

  </template>

  <template #default-value>

  `1px`

  </template>

  描边组件的线宽。

  </RStyle>

  <RStyle name="--r-common-emphasized-stroke-width">

  <template #type>

  `<length>`

  </template>

  <template #default-value>

  `calc(var(--r-common-stroke-width) + 1px)`

  </template>

  描边组件激活时的线宽。

  </RStyle>

  <RStyle name="--r-common-text-stroke-width">

  <template #type>

  `<length>`

  </template>

  <template #default-value>

  `calc(var(--r-common-stroke-width) + 1px)`

  </template>

  描边组件作为文本显示时的线宽。

  </RStyle>

  <RStyle name="--r-common-box-padding-block">

  <template #type>

  `<length-percentage>`

  </template>

  <template #default-value>

  `0.5em`

  </template>

  矩形盒组件的垂直内边距，例如 Button 或 Table 单元格。

  </RStyle>

  <RStyle name="--r-common-box-padding-inline">

  <template #type>

  `<length-percentage>`

  </template>

  <template #default-value>

  `calc(1em + 4px)`

  </template>

  矩形盒组件的水平内边距，例如 Button 或 Table 单元格。

  </RStyle>

  <RStyle name="--r-common-overlay-z-index">

  <template #type>

  `<integer>`

  </template>

  <template #default-value>

  `2`

  </template>

  页面顶层组件的层级顺序，例如 Popover 或 Select 下拉菜单。

  </RStyle>

</RStylesTable>

以下颜色属性会随亮色/暗色主题变化： {#color-styles}

<RStylesTable>

  <template #type>

  `<color>`

  </template>

  <RStyle name="--r-common-color">

  <template #default-value>

  `#abb2bf` in the dark mode, `#383a42` else

  </template>

  文本、边框等前景内容的颜色。仅对 Rebrush 组件有效；如需作用于整个页面，可以定义以下样式：

  ```css
  body {
    color: var(--r-common-color);
  }
  ```

  </RStyle>

  <RStyle name="--r-common-background-color">

  <template #default-value>

  `#282c34` in the dark mode, `#fafafa` else

  </template>

  背景、文字描边等背景内容的颜色。仅对 Rebrush 组件有效；如需作用于整个页面，可以定义以下样式：

  ```css
  body {
    background-color: var(--r-common-background-color);
  }
  ```

  </RStyle>

  <RStyle name="--r-common-placeholder-color">

  <template #default-value>

  `#abb2bf60` in the dark mode, `#383a4240` else

  </template>

  表单组件占位符颜色，例如 `RInput` 或 `RSelect`。

  </RStyle>

  <RStyle name="--r-common-primary-color">

  <template #default-value>

  `#61aff0` in the dark mode, `#4078f2` else

  </template>

  页面重点内容颜色，`color="primary"` 的组件使用该颜色。

  </RStyle>

  <RStyle name="--r-common-info-color">

  <template #default-value>

  `#56b6c2` in the dark mode, `#0184bc` else

  </template>

  页面辅助信息颜色，`color="info"` 的组件使用该颜色。

  </RStyle>

  <RStyle name="--r-common-success-color">

  <template #default-value>

  `#98c379` in the dark mode, `#50a14f` else

  </template>

  成功消息颜色，`color="success"` 的组件使用该颜色。

  </RStyle>

  <RStyle name="--r-common-warning-color">

  <template #default-value>

  `#e5c07b` in the dark mode, `#c18401` else

  </template>

  警告消息颜色，`color="warning"` 的组件使用该颜色。

  </RStyle>

  <RStyle name="--r-common-error-color">

  <template #default-value>

  `#be5046` in the dark mode, `#ca1243` else

  </template>

  错误消息颜色，`color="error"` 的组件使用该颜色。

  </RStyle>

  <RStyle name="--r-common-comment-color">

  <template #default-value>

  `#abb2bf80` in the dark mode, `#383a4280` else

  </template>

  注释/次要消息颜色，`color="comment"` 的组件使用该颜色。

  </RStyle>

  <RStyle name="--r-common-stroke-text-shadow">

  <template #default-value>

  `var(--r-common-background-color)` with size of `3px` in every direction

  </template>

  背景处于填充模式时的文字描边样式。

  </RStyle>

</RStylesTable>

## 暗色模式

当文档根元素（通常是 `html`）带有 `dark` 类名时，组件会自动切换到暗色模式。

我们还提供了 `useDark` 函数，可通过脚本控制暗色模式：

```js
import { useDark } from '@herouu/rebrush'

const dark = useDark()

// Toggle dark mode
dark.value = !dark.value
```

## 为自定义组件应用主题

有时你可能希望使用 Rebrush 组件的主题色自定义样式，可以通过 CSS `var()` 使用 Rebrush 通用样式属性：

```css
.my-element {
  color: var(--r-common-primary-color);
}
```

在 canvas 等无法使用 CSS 的场景中，可以使用 `useColors` 获取当前通用属性中的颜色：

```js
import { useColors } from '@herouu/rebrush'

const colors = useColors()

const context = canvas.getContext('2d')
context.stroke = colors.value.primaryColor
```

或者直接使用亮色或暗色主题中的颜色：

```js
import { darkColors, lightColors } from '@herouu/rebrush'

const context = canvas.getContext('2d')
context.stroke = mix(lightColors.primaryColor, darkColors.primaryColor, 0.5)
```
