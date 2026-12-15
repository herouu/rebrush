# Radio

Single selection among multiple options.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RRadio, RRadioGroup, RSpace } from '@herouucn/roughness'
import { ref } from 'vue'

const picked = ref('apple')
</script>

<template>
  <RRadioGroup v-model="picked">
    <RSpace>
      <RRadio value="apple">Apple</RRadio>
      <RRadio value="banana">Banana</RRadio>
      <RRadio value="cherry">Cherry</RRadio>
    </RSpace>
  </RRadioGroup>
</template>
```

</RDetails>

## Usage

### Radio Props

<Markdown>
<include src="../../src/radio/index.vue" headingDepth="3"></include>
</Markdown>

### Radio Group Props

<Markdown>
<include src="../../src/radio/radio-group.vue" headingDepth="3"></include>
</Markdown>
