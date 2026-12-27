# 漫游式引导

引导用户逐步了解产品功能。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RTour, RTourStep } from '@herouu/rebrush'
</script>

<template>
  <RTour>
    <RTourStep target="#app" title="Welcome" description="Start here." />
  </RTour>
</template>
```

</RDetails>

## 用法

<RUsage file="src/tour/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/tour/tour-step.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

