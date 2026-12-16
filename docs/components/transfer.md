# Transfer

Move items between two panels.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RTransfer } from '@herouu/roughness'
</script>

<template>
  <RTransfer :data="[{ key: 'a', label: 'Alpha' }, { key: 'b', label: 'Beta' }]" />
</template>
```

</RDetails>

## Usage

<RUsage file="src/transfer/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

