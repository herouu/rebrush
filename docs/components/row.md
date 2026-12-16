# Row

Row component for grid layout.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RCol, RRow } from '@herouu/roughness'
</script>

<template>
  <RRow :gutter="12">
    <RCol :span="12">Left</RCol>
    <RCol :span="12">Right</RCol>
  </RRow>
</template>
```

</RDetails>

## Usage

<RUsage file="src/row/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

