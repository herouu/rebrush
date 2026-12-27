<script lang="ts" setup>
import { RColorPicker } from '@herouu/rebrush'
import { ref } from 'vue'

let color = ref('')
</script>

# 颜色选择器

用于选择颜色值。

## 示例

::: details 查看代码

```vue
<script lang="ts" setup>
import { RColorPicker } from '@herouu/rebrush'
import { ref } from 'vue'

let color = ref('')
</script>

<template>
  <RColorPicker v-model="color" />
</template>
```

:::

<RColorPicker v-model="color" />

## 用法

<RUsage file="src/color-picker/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

  <template #props>

  <RProp name="...">

  参见 [Box Props](/components/box#props)。

  </RProp>

  </template>

</RUsage>
