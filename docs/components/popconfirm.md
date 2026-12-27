# 气泡确认框

简单的确认气泡弹窗。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RButton, RPopconfirm } from '@herouu/rebrush'
</script>

<template>
  <RPopconfirm title="Delete this item?">
    <template #reference>
      <RButton>Delete</RButton>
    </template>
  </RPopconfirm>
</template>
```

</RDetails>

## 用法

<RUsage file="src/popconfirm/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

