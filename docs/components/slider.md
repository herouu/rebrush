<script lang="ts" setup>
import { RSlider } from '@herouu/rebrush'
import { ref, watchEffect } from 'vue'

const value = ref(62)
</script>

# 滑块

滑块组件。

## 示例

::: details 查看代码

```vue
<script lang="ts" setup>
import { RSlider } from '@herouu/rebrush'
import { ref } from 'vue'

let value = ref(62)
</script>

<template>
  <RSlider v-model="value" />
</template>
```

:::

<RSlider v-model="value" />

## 用法

<RUsage file="src/slider/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
