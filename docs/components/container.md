# 布局容器

快速的页面布局容器，包含 Container、Header、Aside、Main、Footer。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RAside, RContainer, RFooter, RHeader, RMain } from '@herouu/rebrush'
</script>

<template>
  <RContainer direction="vertical">
    <RHeader>Header</RHeader>
    <RContainer>
      <RAside width="160px">Aside</RAside>
      <RMain>Main</RMain>
    </RContainer>
    <RFooter>Footer</RFooter>
  </RContainer>
</template>
```

</RDetails>

## 用法

Use `RContainer` with `RHeader`, `RAside`, `RMain`, `RFooter`.
