# 标签输入框

用于输入多个值的标签输入框。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RInputTag } from '@herouu/rebrush'
import { ref } from 'vue'

const tags = ref<string[]>([])
</script>

<template>
  <RInputTag v-model="tags" placeholder="Add a tag" />
</template>
```

</RDetails>

## 用法

<RUsage file="src/input-tag/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

