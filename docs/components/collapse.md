# Collapse

Collapse or expand content.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RCollapse, RCollapseItem } from '@herouucn/roughness'
import { ref } from 'vue'

const active = ref('one')
</script>

<template>
  <RCollapse v-model="active">
    <RCollapseItem name="one" title="First">Content one</RCollapseItem>
    <RCollapseItem name="two" title="Second">Content two</RCollapseItem>
  </RCollapse>
</template>
```

</RDetails>

## Usage

<Markdown>
<include src="../../src/collapse/index.vue" headingDepth="3"></include>
</Markdown>

<Markdown>
<include src="../../src/collapse/collapse-item.vue" headingDepth="3"></include>
</Markdown>
