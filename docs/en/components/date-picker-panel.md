<script lang="ts" setup>
import { RDatePickerPanel } from '@herouu/rebrush'
import { ref } from 'vue'

const value = ref<Date>()
</script>

# Date Picker Panel

`DatePickerPanel` is the core panel of the date picker. It can be used standalone to build custom date pickers.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RDatePickerPanel } from '@herouu/rebrush'
import { ref } from 'vue'

const value = ref()
</script>

<template>
  <RDatePickerPanel v-model="value" show-confirm />
</template>
```

</RDetails>

<RDatePickerPanel v-model="value" show-confirm />

<p>Current value: {{ value }}</p>

## Usage

<RUsage file="src/date-picker-panel/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
