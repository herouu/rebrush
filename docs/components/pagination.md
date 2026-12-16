# Pagination

Divide data into pages.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RPagination } from '@herouu/roughness'
</script>

<template>
  <RPagination :total="100" layout="prev, pager, next, total" />
</template>
```

</RDetails>

## Usage

<RUsage file="src/pagination/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

