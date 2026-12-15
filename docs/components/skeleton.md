# Skeleton

Placeholder for loading content.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RSkeleton, RSkeletonItem } from '@herouucn/roughness'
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

## Usage

<Markdown>
<include src="../../src/skeleton/index.vue" headingDepth="3"></include>
</Markdown>

<Markdown>
<include src="../../src/skeleton/skeleton-item.vue" headingDepth="3"></include>
</Markdown>
