# 行

栅格布局中的行组件。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RCol, RRow } from '@herouu/rebrush'
</script>

<template>
  <RRow :gutter="12">
    <RCol :span="12">Left</RCol>
    <RCol :span="12">Right</RCol>
  </RRow>
</template>
```

</RDetails>

## 用法

<RUsage file="src/row/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

