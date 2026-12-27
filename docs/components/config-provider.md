# 全局配置

为组件提供全局配置。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RButton, RConfigProvider } from '@herouu/rebrush'
</script>

<template>
  <RConfigProvider size="small">
    <RButton>Button</RButton>
  </RConfigProvider>
</template>
```

</RDetails>

## 用法

<RUsage file="src/config-provider/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

