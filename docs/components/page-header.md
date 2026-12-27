# 页头

用于页面标题与导航的页头。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RPageHeader } from '@herouu/rebrush'
</script>

<template>
  <RPageHeader title="Page Title" content="Page description" />
</template>
```

</RDetails>

## 用法

<RUsage file="src/page-header/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

