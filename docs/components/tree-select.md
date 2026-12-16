# Tree Select

Select a value from tree data.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RTreeSelect } from '@herouu/roughness'
</script>

<template>
  <RTreeSelect :data="[{ key: 'a', label: 'Alpha', children: [{ key: 'b', label: 'Beta' }] }]" />
</template>
```

</RDetails>

## Usage

<RUsage file="src/tree-select/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

