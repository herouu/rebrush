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

# Theme

Rebrush has a built-in set of colors and supports dark and light themes. It also provides a theme system with several preset visual styles and supports user-defined themes.

## Preset Themes

Rebrush ships with several built-in themes:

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

## Colors

In dark and light mode, in addition to the foreground and background colors, the theme colors are also different. The built-in color themes use [One Light](https://github.com/atom/atom/tree/master/packages/one-light-syntax) and [One Dark](https://github.com/atom/atom/tree/master/packages/one-dark-syntax) color schemes.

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

## Fonts

You can load one or more fonts of your choice by any means and specify the font name(s) with the custom property.

```css
:root {
  --r-common-font-family: cursive;
  --r-common-mono-font-family: monospace;
}
```

It is recommended to use [Annotation Mono](https://qwerasd205.github.io/AnnotationMono/) as a monospaced font.

You can use [小赖字体 / 小賴字體 / シャオライ / Xiaolai Font](https://github.com/lxgw/kose-font) for CJK (Chinese, Japanese and Korean) characters.

For important elements such as titles, you can use a hand-drawn display font such as [Kalam](https://fonts.google.com/specimen/Kalam) or [Caveat](https://fonts.google.com/specimen/Caveat).

::: warning

Due to the character set, CJK fonts are usually very large. Please learn about [中文网字计划](https://chinese-font.netlify.app/zh-cn/).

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

Always add `cursive` or `monospace` or other fallback font at the end of the list, which could be useful for non-Latin (such as CJK) environments, for example browser translation.

:::

## User-Defined Themes

A theme combines three layers: color and typography CSS variables, Rough.js graphics options, and optional page surface styles. Use `defineTheme` to create a theme and `registerTheme` (or `useTheme().registerTheme`) to register it:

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

To apply a theme to only part of the page, wrap content with `<RThemeProvider>`:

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

The active global theme is also reflected by `useColors()`, so canvas or script usage can read the current palette.

Shape and decoration are described by `tokens`, which are applied to every component in the theme. Each token has a light and a dark value; any token you leave out uses a neutral value, so a theme never inherits decorations from another theme:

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

Colors, fonts, and CSS variables can still be overridden manually with CSS as described below. Use `<RGraphicsConfig>` or `useGraphicsConfig` to override Rough.js options for a specific scope.

## Customizing Theme

Most components support specific CSS custom properties. You can find them in the documentation related to components, such as [Button Styles](/en/components/button#styles).

Generally, components use CSS properties with names in the format `--R-*` internally, but you should avoid modifying these properties; instead, these properties can be controlled through properties with the same name in lowercase:

```css
/* Render thicker borders for all buttons */
:root {
  --r-button-border-width: 2px;
}
```

### Styles

All elements with `r-*` classes support the following style variables:

<RStylesTable>

  <RStyle name="--r-element-font-family">

  <template #type>

  `<family-name>+`

  </template>

  <template #default-value>

  `var(--r-common-font-family)`

  </template>

  Font family of the element.

  </RStyle>

  <RStyle name="--r-element-font-size">

  <template #type>

  `<length>`

  </template>

  <template #default-value>

  `var(--r-common-font-size)`

  </template>

  Font size of the element.

  </RStyle>

  <RStyle name="--r-element-line-height">

  <template #type>

  `<number> | <length> | <percentage> | normal`

  </template>

  <template #default-value>

  `var(--r-common-line-height)`

  </template>

  Line height of the element.

  </RStyle>

</RStylesTable>

These are only valid for Rebrush elements. If you want it to take effect for the entire page, you can define the following styles:

```css
body {
  font-family: var(--r-element-font-family);
  font-size: var(--r-element-font-size);
  line-height: var(--r-element-line-height);
}
```

The following properties (of colors) are effective for the **text content**:

<RStylesTable>

  <RStyle name="--r-element-color">

  <template #type>

  `<color>`

  </template>

  <template #default-value>

  `var(--r-common-color)`

  </template>

  Color of the element. Usually it will be changed by the `type` property of components.

  See also [Color Styles](#color-styles).

  </RStyle>

</RStylesTable>

Common style properties are declared under the root node. Changing them will affect all components.

<RStylesTable>

  <RStyle name="--r-common-font-family">

  <template #type>

  `<family-name>+`

  </template>

  <template #default-value>

  `cursive`

  </template>

  Font family of components.

  </RStyle>

  <RStyle name="--r-common-font-size">

  <template #type>

  `<length>`

  </template>

  <template #default-value>

  `16px`

  </template>

  Font size of components.

  </RStyle>

  <RStyle name="--r-common-small-font-size">

  <template #type>

  `<length>`

  </template>

  <template #default-value>

  `calc(var(--r-common-font-size) - 4px)`

  </template>

  Font size of components with `size="small"`.

  Some browsers (such as Chrome on PC devices) have a minimum font size (`12px`) by default. In these environments, the font size cannot be lowered below that value.

  </RStyle>

  <RStyle name="--r-common-large-font-size">

  <template #type>

  `<length>`

  </template>

  <template #default-value>

  `calc(var(--r-common-font-size) + 4px)`

  </template>

  Font size of components with `size="large"`.

  </RStyle>

  <RStyle name="--r-common-line-height">

  <template #type>

  `<number> | <length> | <percentage> | normal`

  </template>

  <template #default-value>

  `calc(1em + 8px)`

  </template>

  Line height of components.

  </RStyle>

  <RStyle name="--r-common-stroke-width">

  <template #type>

  `<length>`

  </template>

  <template #default-value>

  `1px`

  </template>

  Line width of stroked components.

  </RStyle>

  <RStyle name="--r-common-emphasized-stroke-width">

  <template #type>

  `<length>`

  </template>

  <template #default-value>

  `calc(var(--r-common-stroke-width) + 1px)`

  </template>

  Line width of stroked components when active.

  </RStyle>

  <RStyle name="--r-common-text-stroke-width">

  <template #type>

  `<length>`

  </template>

  <template #default-value>

  `calc(var(--r-common-stroke-width) + 1px)`

  </template>

  Line width of stroked components when displayed as text.

  </RStyle>

  <RStyle name="--r-common-box-padding-block">

  <template #type>

  `<length-percentage>`

  </template>

  <template #default-value>

  `0.5em`

  </template>

  Vertical padding of components with rectangular boxes. Such as Button, or cells of Table.

  </RStyle>

  <RStyle name="--r-common-box-padding-inline">

  <template #type>

  `<length-percentage>`

  </template>

  <template #default-value>

  `calc(1em + 4px)`

  </template>

  Horizontal padding of components with rectangular boxes. Such as Button, or cells of Table.

  </RStyle>

  <RStyle name="--r-common-overlay-z-index">

  <template #type>

  `<integer>`

  </template>

  <template #default-value>

  `2`

  </template>

  Z-order of components at the top of the page. Such as Propover, or dropdown of Select.

  </RStyle>

</RStylesTable>

The following properties (of colors) change with dark/light theme changes: {#color-styles}

<RStylesTable>

  <template #type>

  `<color>`

  </template>

  <RStyle name="--r-common-color">

  <template #default-value>

  `#abb2bf` in the dark mode, `#383a42` else

  </template>

  Color of foreground content such as text and borders. This is only valid for Rebrush components. If you want it to take effect for the entire page, you can define the following styles:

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

  Color of background content such as backdrop and text stroke. This is only valid for Rebrush components. If you want it to take effect for the entire page, you can define the following styles:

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

  Color of the placeholder of form components, such as `RInput` or `RSelect`.

  </RStyle>

  <RStyle name="--r-common-primary-color">

  <template #default-value>

  `#61aff0` in the dark mode, `#4078f2` else

  </template>

  Color of the key content on the page. Components with `color="primary"` use this color.

  </RStyle>

  <RStyle name="--r-common-info-color">

  <template #default-value>

  `#56b6c2` in the dark mode, `#0184bc` else

  </template>

  Color of auxiliary information on the page. Components with `color="info"` use this color.

  </RStyle>

  <RStyle name="--r-common-success-color">

  <template #default-value>

  `#98c379` in the dark mode, `#50a14f` else

  </template>

  Color of success message. Components with `color="success"` use this color.

  </RStyle>

  <RStyle name="--r-common-warning-color">

  <template #default-value>

  `#e5c07b` in the dark mode, `#c18401` else

  </template>

  Color of warning message. Components with `color="warning"` use this color.

  </RStyle>

  <RStyle name="--r-common-error-color">

  <template #default-value>

  `#be5046` in the dark mode, `#ca1243` else

  </template>

  Color of error message. Components with `color="error"` use this color.

  </RStyle>

  <RStyle name="--r-common-comment-color">

  <template #default-value>

  `#abb2bf80` in the dark mode, `#383a4280` else

  </template>

  Color of comment message. Components with `color="comment"` use this color.

  </RStyle>

  <RStyle name="--r-common-stroke-text-shadow">

  <template #default-value>

  `var(--r-common-background-color)` with size of `3px` in every direction

  </template>

  Stroke style of text when the backdrop is in fill mode.

  </RStyle>

</RStylesTable>

## Dark Mode

When the document's root element (usually `html`) has a `class` of `dark`, components will automatically switch to dark mode.

We also provide `useDark` function to control dark mode through script:

```js
import { useDark } from '@herouu/rebrush'

const dark = useDark()

// Toggle dark mode
dark.value = !dark.value
```

## Theming Custom Components

Sometimes you may want customize styles with the theme colors of Rebrush components. You can use the Rebrush common style properties via CSS `var()`:

```css
.my-element {
  color: var(--r-common-primary-color);
}
```

For situations where CSS cannot be used, such as canvas, you can use `useColors` to get the colors in current common properties:

```js
import { useColors } from '@herouu/rebrush'

const colors = useColors()

const context = canvas.getContext('2d')
context.stroke = colors.value.primaryColor
```

Alternatively, you can directly use colors from light or dark theme:

```js
import { darkColors, lightColors } from '@herouu/rebrush'

const context = canvas.getContext('2d')
context.stroke = mix(lightColors.primaryColor, darkColors.primaryColor, 0.5)
```
