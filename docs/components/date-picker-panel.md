<script lang="ts" setup>
import { RDatePickerPanel } from '@herouu/rebrush'
import { ref } from 'vue'

const value = ref<Date>()
</script>

# 日期选择面板

日期选择器的核心面板，可用于构建自定义日期选择器。

## 示例

<RDetails>
  <template #summary>查看代码</template>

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

## 用法

<RUsage file="src/date-picker-panel/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
