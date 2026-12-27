# 锚点

在当前页面内创建超链接导航。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RAnchor, RAnchorLink } from '@herouu/rebrush'
</script>

<template>
  <RAnchor>
    <RAnchorLink href="#section-1" title="Section 1" />
    <RAnchorLink href="#section-2" title="Section 2" />
  </RAnchor>
</template>
```

</RDetails>

## 用法

<RUsage file="src/anchor/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/anchor/anchor-link.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

