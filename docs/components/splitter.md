# 分隔面板

划分可调整大小的面板。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RSplitter, RSplitterPanel } from '@herouu/rebrush'
</script>

<template>
  <RSplitter style="height: 160px">
    <RSplitterPanel>Left</RSplitterPanel>
    <RSplitterPanel>Right</RSplitterPanel>
  </RSplitter>
</template>
```

</RDetails>

## 用法

<RUsage file="src/splitter/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/splitter/splitter-panel.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

