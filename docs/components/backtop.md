# 回到顶部

用于快速返回页面顶部的按钮。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RBacktop } from '@herouu/rebrush'
</script>

<template>
  <RBacktop :visibility-height="100" />
</template>
```

</RDetails>

向下滚动页面查看效果 (when used in a scrollable context).

## 用法

<RUsage file="src/backtop/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

