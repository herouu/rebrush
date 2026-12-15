# Row

Row component for grid layout.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RCol, RRow } from '@herouucn/roughness'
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

<Markdown>
<include src="../../src/row/index.vue" headingDepth="3"></include>
</Markdown>
