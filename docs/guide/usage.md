# Usage

Rebrush supports Vue 3.

::: tip

The examples here assume you are using a bundler such as [Vite](https://vitejs.dev/) or [Rspack](https://www.rspack.dev/), etc.

:::

## Import On Demand

Rebrush supports tree-shaking. Components that are never imported will be ignored by the bundler.

```vue
<script lang="ts" setup>
import { RButton } from '@herouu/rebrush'
</script>

<template>
  <RButton>Hello!</RButton>
</template>
```

Stylesheets do not currently support importing on demand. You may need to import it where appropriate.

```js
import '@herouu/rebrush/dist/style.css'
```

## Install Globally

You can also install all components in the app, but doing so may result in unwanted components in the build.

```js
import '@herouu/rebrush/dist/style.css'
import Rebrush from '@herouu/rebrush'

createApp(App).use(Rebrush)
```
