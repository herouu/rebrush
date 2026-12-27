# 主题提供者

为页面局部提供主题。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RButton, RSpace, RThemeProvider } from '@herouu/rebrush'
</script>

<template>
  <RThemeProvider theme="paper" style="padding: 16px">
    <RSpace>
      <RButton filled color="primary">Paper</RButton>
      <RButton>Outlined</RButton>
    </RSpace>
  </RThemeProvider>
</template>
```

</RDetails>

## 用法

<RUsage file="src/theme-provider/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
