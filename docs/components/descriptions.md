# 描述列表

以列表形式展示多个字段。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RDescriptions, RDescriptionsItem } from '@herouu/rebrush'
</script>

<template>
  <RDescriptions title="User" border>
    <RDescriptionsItem label="Name">Alice</RDescriptionsItem>
    <RDescriptionsItem label="Role">Admin</RDescriptionsItem>
  </RDescriptions>
</template>
```

</RDetails>

## 用法

<RUsage file="src/descriptions/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/descriptions/descriptions-item.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

