# Breadcrumb

Displays the current page location within a hierarchy.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RBreadcrumb, RBreadcrumbItem } from '@herouu/roughness'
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

## Usage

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

