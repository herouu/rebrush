<script lang="ts" setup>
import { RSelectV2 } from '@herouu/rebrush'
import { ref } from 'vue'

const value = ref<number>()
const options = Array.from({ length: 1000 }, (_, index) => ({
  label: `Option ${index + 1}`,
  value: index + 1,
}))
</script>

# 虚拟化选择器

支持虚拟滚动的选择器，适合大量选项。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RSelectV2 } from '@herouu/rebrush'
import { ref } from 'vue'

const value = ref()
const options = Array.from({ length: 1000 }, (_, index) => ({
  label: `Option ${index + 1}`,
  value: index + 1,
}))
</script>

<template>
  <RSelectV2
    v-model="value"
    :options="options"
    filterable
    clearable
    placeholder="Select an option"
  />
</template>
```

</RDetails>

<RSelectV2
  v-model="value"
  :options="options"
  filterable
  clearable
  placeholder="Select an option"
/>

<p>Selected value: {{ value }}</p>

## 用法

<RUsage file="src/select-v2/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
