# Tooltip

Display prompt information on hover or click.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RButton, RTooltip } from '@herouu/roughness'
</script>

<template>
  <RTooltip content="Hand-drawn tooltip">
    <RButton>Hover me</RButton>
  </RTooltip>
</template>
```

</RDetails>

<RTooltip content="Hand-drawn tooltip">
  <RButton>Hover me</RButton>
</RTooltip>

## Usage

<RUsage file="src/tooltip/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

