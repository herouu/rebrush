# Cascader

Cascader selection for hierarchical data.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RCascader } from '@herouu/roughness'
</script>

<template>
  <RCascader :options="[{ label: 'Guides', value: 'guides', children: [{ label: 'Installation', value: 'installation' }] }]" />
</template>
```

</RDetails>

## Usage

<RUsage file="src/cascader/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

