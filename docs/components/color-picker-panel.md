<script lang="ts" setup>
import { RColorPickerPanel } from '@herouu/rebrush'
import { ref } from 'vue'

const color = ref('#409eff')
const predefineColors = ['#ff4500', '#ff8c00', '#ffd700', '#90ee90', '#00ced1', '#1e90ff', '#c71585']
</script>

# Color Picker Panel

`ColorPickerPanel` is the core panel of the color picker. It can be used standalone when an always-visible color picker is needed.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RColorPickerPanel } from '@herouu/rebrush'
import { ref } from 'vue'

const color = ref('#409eff')
const predefineColors = ['#ff4500', '#ff8c00', '#ffd700', '#90ee90', '#00ced1', '#1e90ff', '#c71585']
</script>

<template>
  <RColorPickerPanel
    v-model="color"
    show-alpha
    :predefine="predefineColors"
  />
</template>
```

</RDetails>

<RColorPickerPanel
  v-model="color"
  show-alpha
  :predefine="predefineColors"
/>

<p>Current value: {{ color }}</p>

## Usage

<RUsage file="src/color-picker-panel/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
