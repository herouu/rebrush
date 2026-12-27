# 面包屑

显示当前页面在层级结构中的位置。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RBreadcrumb, RBreadcrumbItem } from '@herouu/rebrush'
</script>

<template>
  <RBreadcrumb>
    <RBreadcrumbItem to="/">Home</RBreadcrumbItem>
    <RBreadcrumbItem to="/components/button.html">Components</RBreadcrumbItem>
    <RBreadcrumbItem>Breadcrumb</RBreadcrumbItem>
  </RBreadcrumb>
</template>
```

</RDetails>

<RBreadcrumb>
  <RBreadcrumbItem to="/">Home</RBreadcrumbItem>
  <RBreadcrumbItem>Components</RBreadcrumbItem>
  <RBreadcrumbItem>Breadcrumb</RBreadcrumbItem>
</RBreadcrumb>

## 用法

<RUsage file="src/breadcrumb/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/breadcrumb/breadcrumb-item.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

