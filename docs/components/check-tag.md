# 可选标签

可选择的标签组件。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RCheckTag } from '@herouu/rebrush'
import { ref } from 'vue'

const checked = ref(false)
</script>

<template>
  <RCheckTag v-model:checked="checked">Tag</RCheckTag>
</template>
```

</RDetails>

## 用法

<RUsage file="src/check-tag/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/check-tag/check-tag-group.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

