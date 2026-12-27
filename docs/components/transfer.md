# 穿梭框

在两个面板之间移动项目。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RTransfer } from '@herouu/rebrush'
</script>

<template>
  <RTransfer :data="[{ key: 'a', label: 'Alpha' }, { key: 'b', label: 'Beta' }]" />
</template>
```

</RDetails>

## 用法

<RUsage file="src/transfer/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

