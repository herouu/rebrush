# Tooltip

Display prompt information on hover or click.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RButton, RTooltip } from '@herouucn/roughness'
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

### Props

<Markdown>
<include src="../../src/tooltip/index.vue" headingDepth="3"></include>
</Markdown>
