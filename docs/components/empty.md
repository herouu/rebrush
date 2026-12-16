# Empty

Placeholder for empty states.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RButton, REmpty } from '@herouu/roughness'
</script>

<template>
  <REmpty description="Nothing here yet">
    <RButton color="primary">Create</RButton>
  </REmpty>
</template>
```

</RDetails>

<REmpty description="Nothing here yet" />

## Usage

<RUsage file="src/empty/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

