# 分页

将数据划分为多页展示。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RPagination } from '@herouu/rebrush'
</script>

<template>
  <RPagination :total="100" layout="prev, pager, next, total" />
</template>
```

</RDetails>

## 用法

<RUsage file="src/pagination/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

