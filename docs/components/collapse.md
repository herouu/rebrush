# 折叠面板

折叠或展开内容区域。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RCollapse, RCollapseItem } from '@herouu/rebrush'
import { ref } from 'vue'

const active = ref('one')
</script>

<template>
  <RCollapse v-model="active">
    <RCollapseItem name="one" title="First">Content one</RCollapseItem>
    <RCollapseItem name="two" title="Second">Content two</RCollapseItem>
  </RCollapse>
</template>
```

</RDetails>

## 用法

<RUsage file="src/collapse/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/collapse/collapse-item.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

