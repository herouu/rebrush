# Popconfirm

A simple confirmation popup.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RButton, RPopconfirm } from '@herouu/roughness'
</script>

<template>
  <RPopconfirm title="Delete this item?">
    <template #reference>
      <RButton>Delete</RButton>
    </template>
  </RPopconfirm>
</template>
```

</RDetails>

## Usage

<RUsage file="src/popconfirm/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

