# Tag

Small label for marking and categorization.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RSpace, RTag } from '@herouu/roughness'
</script>

<template>
  <RSpace>
    <RTag>Default</RTag>
    <RTag color="primary">Primary</RTag>
    <RTag color="success">Success</RTag>
    <RTag color="warning" round>Warning</RTag>
    <RTag color="error" closable>Error</RTag>
  </RSpace>
</template>
```

</RDetails>

<RSpace>
  <RTag>Default</RTag>
  <RTag color="primary">Primary</RTag>
  <RTag color="success">Success</RTag>
  <RTag color="warning" round>Warning</RTag>
  <RTag color="error">Error</RTag>
</RSpace>

## Usage

<RUsage file="src/tag/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

