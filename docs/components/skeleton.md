# Skeleton

Placeholder for loading content.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RSkeleton, RSkeletonItem } from '@herouu/roughness'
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

