# Breadcrumb

Displays the current page location within a hierarchy.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RBreadcrumb, RBreadcrumbItem } from '@herouucn/roughness'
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

### Breadcrumb Props

<Markdown>
<include src="../../src/breadcrumb/index.vue" headingDepth="3"></include>
</Markdown>

### Breadcrumb Item Props

<Markdown>
<include src="../../src/breadcrumb/breadcrumb-item.vue" headingDepth="3"></include>
</Markdown>
