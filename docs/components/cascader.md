# Cascader

Cascader selection for hierarchical data.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RCascader } from '@herouucn/roughness'
</script>

<template>
  <RCascader :options="[{ label: 'Guides', value: 'guides', children: [{ label: 'Installation', value: 'installation' }] }]" />
</template>
```

</RDetails>

## Usage

<Markdown>
<include src="../../src/cascader/index.vue" headingDepth="3"></include>
</Markdown>
