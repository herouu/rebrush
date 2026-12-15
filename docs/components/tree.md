# Tree

Display hierarchical data.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RTree } from '@herouucn/roughness'
</script>

<template>
  <RTree :data="[{ key: 'a', label: 'Alpha', children: [{ key: 'b', label: 'Beta' }] }]" />
</template>
```

</RDetails>

## Usage

<Markdown>
<include src="../../src/tree/index.vue" headingDepth="3"></include>
</Markdown>
