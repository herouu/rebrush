# Input Number

Input numerical values with a customizable range.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RInputNumber } from '@herouucn/roughness'
import { ref } from 'vue'

const value = ref(1)
</script>

<template>
  <RInputNumber v-model="value" :min="0" :max="10" />
</template>
```

</RDetails>

## Usage

<Markdown>
<include src="../../src/input-number/index.vue" headingDepth="3"></include>
</Markdown>
