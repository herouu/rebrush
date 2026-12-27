<script lang="ts" setup>
import { RButton, RToast, useToast } from '@herouu/rebrush'
import { ref } from 'vue'

let open = ref(false)

function toggle() {
  open.value = !open.value
}

const toast = useToast()

function add() {
  toast('Yummy!', {
    color: ['primary', 'info', 'success', 'warning', 'error', 'comment'][Math.floor(Math.random() * 6)],
  })
}
</script>

# 消息提示

显示全局消息提示。

## 示例

### 基础用法

::: details 查看代码

```vue
<script lang="ts" setup>
import { RButton, RToast } from '@herouu/rebrush'
import { ref } from 'vue'

let open = ref(false)

function toggle() {
  open.value = !open.value
}
</script>

<template>
  <RButton @click="toggle">Toggle</RButton>
  <RToast v-model:open="open">Clunk!</RToast>
</template>
```

:::

<RButton @click="toggle">Toggle</RButton>
<RToast v-model:open="open">Clunk!</RToast>

### 组合

::: details 查看代码

```vue
<script lang="ts" setup>
import { RToastProvider } from '@herouu/rebrush'
</script>

<template>
  <RToastProvider>
    <App />
  </RToastProvider>
</template>
```

```vue
<script lang="ts" setup>
import { useToast } from '@herouu/rebrush'

const toast = useToast()

function add() {
  toast('Yummy!', {
    color: ['primary', 'info', 'success', 'warning', 'error', 'comment'][Math.floor(Math.random() * 6)],
  })
}
</script>

<template>
  <RButton @click="add">Add</RButton>
</template>
```

:::

<RButton @click="add">Add</RButton>

## 用法

<RUsage file="src/toast/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

  <template #props>

  <RProp name="...">

  参见 [Box Props](/components/box#props)。

  </RProp>

  </template>

</RUsage>

<RUsage file="src/toast/toast-provider.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
