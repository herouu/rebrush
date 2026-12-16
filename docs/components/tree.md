# Tree

Display hierarchical data.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RTree } from '@herouu/roughness'
</script>

<template>
  <RTree :data="[{ key: 'a', label: 'Alpha', children: [{ key: 'b', label: 'Beta' }] }]" />
</template>
```

</RDetails>

## Usage

<RUsage file="src/tree/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

