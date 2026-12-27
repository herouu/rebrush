# 标签

用于标记和分类的小标签。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RSpace, RTag } from '@herouu/rebrush'
</script>

<template>
  <RSpace>
    <RTag>Default</RTag>
    <RTag color="primary">Primary</RTag>
    <RTag color="success">Success</RTag>
    <RTag color="warning" round>Warning</RTag>
    <RTag color="error" closable>Error</RTag>
  </RSpace>
</template>
```

</RDetails>

<RSpace>
  <RTag>Default</RTag>
  <RTag color="primary">Primary</RTag>
  <RTag color="success">Success</RTag>
  <RTag color="warning" round>Warning</RTag>
  <RTag color="error">Error</RTag>
</RSpace>

## 用法

<RUsage file="src/tag/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

