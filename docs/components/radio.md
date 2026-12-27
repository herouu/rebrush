# 单选框

在多个选项中进行单选。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RRadio, RRadioGroup, RSpace } from '@herouu/rebrush'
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

## 用法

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

