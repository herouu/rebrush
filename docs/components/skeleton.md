# 骨架屏

加载内容的占位骨架屏。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RSkeleton, RSkeletonItem } from '@herouu/rebrush'
</script>

<template>
  <RSkeleton :loading="true" :rows="2">
    <template #template>
      <RSkeletonItem variant="text" />
    </template>
  </RSkeleton>
</template>
```

</RDetails>

## 用法

<RUsage file="src/skeleton/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/skeleton/skeleton-item.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

