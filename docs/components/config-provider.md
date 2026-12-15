# Config Provider

Provide global configuration to components.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RButton, RConfigProvider } from '@herouucn/roughness'
</script>

<template>
  <RConfigProvider size="small">
    <RButton>Button</RButton>
  </RConfigProvider>
</template>
```

</RDetails>

## Usage

<Markdown>
<include src="../../src/config-provider/index.vue" headingDepth="3"></include>
</Markdown>
