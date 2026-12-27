# 树形选择器

从树形数据中选择值。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RTreeSelect } from '@herouu/rebrush'
</script>

<template>
  <RTreeSelect :data="[{ key: 'a', label: 'Alpha', children: [{ key: 'b', label: 'Beta' }] }]" />
</template>
```

</RDetails>

## 用法

<RUsage file="src/tree-select/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

