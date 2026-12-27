# 使用

Rebrush 支持 Vue 3。

::: tip

以下示例假设你正在使用 [Vite](https://vitejs.dev/) 或 [Rspack](https://www.rspack.dev/) 等打包工具。

:::

## 按需导入

Rebrush 支持 tree-shaking，未被导入的组件会被打包工具忽略。

```vue
<script lang="ts" setup>
import { RButton } from '@herouu/rebrush'
</script>

<template>
  <RButton>Hello!</RButton>
</template>
```

样式表目前暂不支持按需导入，请在合适的位置统一引入。

```js
import '@herouu/rebrush/dist/style.css'
```

## 全局安装

你也可以在应用中全局安装所有组件，但这可能会把不需要的组件也打包进构建产物。

```js
import '@herouu/rebrush/dist/style.css'
import Rebrush from '@herouu/rebrush'

createApp(App).use(Rebrush)
```
