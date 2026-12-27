# 级联选择器

用于层级数据的级联选择。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RCascader } from '@herouu/rebrush'
</script>

<template>
  <RCascader :options="[{ label: 'Guides', value: 'guides', children: [{ label: 'Installation', value: 'installation' }] }]" />
</template>
```

</RDetails>

## 用法

<RUsage file="src/cascader/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

