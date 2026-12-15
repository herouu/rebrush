# Tour

Guide users through a product.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RTour, RTourStep } from '@herouucn/roughness'
</script>

<template>
  <RTour>
    <RTourStep target="#app" title="Welcome" description="Start here." />
  </RTour>
</template>
```

</RDetails>

## Usage

<Markdown>
<include src="../../src/tour/index.vue" headingDepth="3"></include>
</Markdown>

<Markdown>
<include src="../../src/tour/tour-step.vue" headingDepth="3"></include>
</Markdown>
