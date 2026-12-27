# 自动补全

带建议下拉列表的输入框。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RAutocomplete } from '@herouu/rebrush'
import { ref } from 'vue'

const keyword = ref('')
</script>

<template>
  <RAutocomplete v-model="keyword" :options="['Vue', 'React', 'Vite']" />
</template>
```

</RDetails>

## 用法

<RUsage file="src/autocomplete/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

