# 分段控制器

从分段控件中选择一个选项。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RSegmented } from '@herouu/rebrush'
import { ref } from 'vue'

const value = ref('a')
</script>

<template>
  <RSegmented v-model="value" :options="['a', 'b', 'c']" />
</template>
```

</RDetails>

## 用法

<RUsage file="src/segmented/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

