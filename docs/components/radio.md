# Radio

Single selection among multiple options.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RRadio, RRadioGroup, RSpace } from '@herouu/roughness'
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

<RUsage file="src/radio/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/radio/radio-group.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

