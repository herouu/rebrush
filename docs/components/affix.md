# 固钉

将内容固定在页面指定区域。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RAffix, RButton } from '@herouu/rebrush'
</script>

<template>
  <RAffix :offset="80">
    <RButton color="primary">Affixed</RButton>
  </RAffix>
</template>
```

</RDetails>

## 用法

<RUsage file="src/affix/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

