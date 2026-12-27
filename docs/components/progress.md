<script lang="ts" setup>
import gsap from 'gsap'
import { RProgress, RSlider, RSpace } from '@herouu/rebrush'
import { reactive, ref, watch } from 'vue'

let value = ref(0)
let tweened = reactive({ number: 0 })

watch(value, n => {
  gsap.to(tweened, { duration: 1, number: n / 100 })
})
</script>

# 进度条

进度条组件。

## 示例

### 基础用法

::: details 查看代码

```vue
<script lang="ts" setup>
import { RProgress, RSpace } from '@herouu/rebrush'
</script>

<template>
  <RSpace vertical>
    <RProgress :value="0.1" />
    <RProgress :value="0.4" color="primary">Primary</RProgress>
    <RProgress :value="0.1" color="info">Info</RProgress>
    <RProgress :value="0.5" color="success">Success</RProgress>
    <RProgress :value="0.9" color="warning">Warning</RProgress>
    <RProgress :value="0.2" color="error">Error</RProgress>
    <RProgress :value="0.6" color="comment">Comment</RProgress>
    <RProgress />
  </RSpace>
</template>
```

:::

<RSpace vertical>
  <RProgress :value="0.1" />
  <RProgress :value="0.4" color="primary">Primary</RProgress>
  <RProgress :value="0.1" color="info">Info</RProgress>
  <RProgress :value="0.5" color="success">Success</RProgress>
  <RProgress :value="0.9" color="warning">Warning</RProgress>
  <RProgress :value="0.2" color="error">Error</RProgress>
  <RProgress :value="0.6" color="comment">Comment</RProgress>
  <RProgress />
</RSpace>

### 动画

::: info

你需要自行安装 [`gsap`](https://www.npmjs.com/package/gsap)。

:::

::: details 查看代码

```vue
<script lang="ts" setup>
import { RProgress, RSlider, RSpace } from '@herouu/rebrush'
import gsap from 'gsap'
import { reactive, ref, watch } from 'vue'

let value = ref(0)
let tweened = reactive({ number: 0 })

watch(value, n => {
  gsap.to(tweened, { duration: 1, number: n / 100 })
})
</script>

<template>
  <RSpace vertical>
    <RProgress :value="tweened.number" />
    <RSlider v-model="value" />
  </RSpace>
</template>
```

:::

<RSpace vertical>
  <RProgress :value="tweened.number" />
  <RSlider v-model="value" />
</RSpace>

## 用法

<RUsage file="src/progress/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
