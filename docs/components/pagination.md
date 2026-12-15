# Pagination

Divide data into pages.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RPagination } from '@herouucn/roughness'
</script>

<template>
  <RPagination :total="100" layout="prev, pager, next, total" />
</template>
```

</RDetails>

## Usage

<Markdown>
<include src="../../src/pagination/index.vue" headingDepth="3"></include>
</Markdown>
