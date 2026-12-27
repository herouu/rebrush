# 结果

用于反馈操作结果。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RButton, RResult } from '@herouu/rebrush'
</script>

<template>
  <RResult icon="success" title="Success" sub-title="Your request has been processed.">
    <template #extra>
      <RButton color="primary">Back</RButton>
    </template>
  </RResult>
</template>
```

</RDetails>

<RResult icon="success" title="Success" sub-title="Your request has been processed." />

## 用法

<RUsage file="src/result/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

