# Transfer

Move items between two panels.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RTransfer } from '@herouucn/roughness'
</script>

<template>
  <RTransfer :data="[{ key: 'a', label: 'Alpha' }, { key: 'b', label: 'Beta' }]" />
</template>
```

</RDetails>

## Usage

<Markdown>
<include src="../../src/transfer/index.vue" headingDepth="3"></include>
</Markdown>
