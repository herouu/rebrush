# 数字输入框

带可自定义范围的数字输入框。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RInputNumber } from '@herouu/rebrush'
import { ref } from 'vue'

const value = ref(1)
</script>

<template>
  <RInputNumber v-model="value" :min="0" :max="10" />
</template>
```

</RDetails>

## 用法

<RUsage file="src/input-number/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

