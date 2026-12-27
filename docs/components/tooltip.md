# 文字提示

在悬停或点击时显示提示信息。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RButton, RTooltip } from '@herouu/rebrush'
</script>

<template>
  <RTooltip content="Hand-drawn tooltip">
    <RButton>Hover me</RButton>
  </RTooltip>
</template>
```

</RDetails>

<RTooltip content="Hand-drawn tooltip">
  <RButton>Hover me</RButton>
</RTooltip>

## 用法

<RUsage file="src/tooltip/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

