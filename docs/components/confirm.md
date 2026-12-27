<script lang="ts" setup>
import { RButton, RConfirm, useConfirm, useToast } from '@herouu/rebrush'
import { ref } from 'vue'

let open = ref(false)

function show() {
  open.value = true
}

const confirm = useConfirm()
const toast = useToast()

async function ask() {
  const result = await confirm({
    title: () => 'Hey Guys',
    default: () => 'Let\'s go for a walk outside!',
  })
  toast(result ? 'Hooray!' : 'OK...', {
    color: result ? 'success' : 'comment',
  })
}
</script>

# 确认框

用于确认操作的模态框。

## 示例

### 基础用法

::: details 查看代码

```vue
<script lang="ts" setup>
import { RButton } from '@herouu/rebrush'
import { ref } from 'vue'

let open = ref(false)

function show() {
  open.value = true
}
</script>

<template>
  <RButton @click="show">Show</RButton>
  <RConfirm v-model:open="open">Are you sure you want to cancel?</RConfirm>
</template>
```

:::

<RButton @click="show">Show</RButton>
<RConfirm v-model:open="open">Are you sure you want to cancel?</RConfirm>

### 组合

::: details 查看代码

```vue
<script lang="ts" setup>
import { RConfirmProvider } from '@herouu/rebrush'
</script>

<template>
  <RConfirmProvider>
    <App />
  </RConfirmProvider>
</template>
```

```vue
<script lang="ts" setup>
import { useConfirm, useToast } from '@herouu/rebrush'

const confirm = useConfirm()
const toast = useToast()

async function ask() {
  const result = await confirm({
    title: () => 'Hey Guys',
    default: () => 'Let\'s go for a walk outside!',
  })
  toast(result ? 'Hooray!' : 'OK...', {
    color: result ? 'success' : 'comment',
  })
}
</script>

<template>
  <RButton @click="ask">Ask</RButton>
</template>
```

:::

<RButton @click="ask">Ask</RButton>

## 用法

<RUsage file="src/confirm/index.vue" props>

  <template #title="{ title }">

  ### {{ title }}

  </template>

  <template #props>

  <RProp name="...">

  参见 [Dialog Props](/components/dialog#props)。

  </RProp>

  </template>

  <template #events>

  <REvent name="...">

  参见 [Dialog Events](/components/dialog#events)。

  </REvent>

  </template>

</RUsage>

<RUsage file="src/confirm/confirm-provider.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

### 组合式函数

```ts
import type { ComponentProps, ComponentRenderable } from '@herouu/rebrush'

export declare function useConfirm(): (
  renderable: ComponentRenderable<typeof RConfirm>,
  props?: ComponentProps<typeof RConfirm>,
) => Promise<boolean>
```
