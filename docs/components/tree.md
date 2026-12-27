# 树形控件

展示层级数据。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RTree } from '@herouu/rebrush'
</script>

<template>
  <RTree :data="[{ key: 'a', label: 'Alpha', children: [{ key: 'b', label: 'Beta' }] }]" />
</template>
```

</RDetails>

## 用法

<RUsage file="src/tree/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

