<script lang="ts" setup>
import { RColorPickerPanel } from '@herouu/rebrush'
import { ref } from 'vue'

const color = ref('#409eff')
const predefineColors = ['#ff4500', '#ff8c00', '#ffd700', '#90ee90', '#00ced1', '#1e90ff', '#c71585']
</script>

# 颜色选择面板

颜色选择器的核心面板，可独立用于常驻取色场景。

## 示例

<RDetails>
  <template #summary>查看代码</template>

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

## 用法

<RUsage file="src/color-picker-panel/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
