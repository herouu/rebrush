# 空状态

空状态占位展示。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RButton, REmpty } from '@herouu/rebrush'
</script>

<template>
  <REmpty description="Nothing here yet">
    <RButton color="primary">Create</RButton>
  </REmpty>
</template>
```

</RDetails>

<REmpty description="Nothing here yet" />

## 用法

<RUsage file="src/empty/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

