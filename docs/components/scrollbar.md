<script lang="ts" setup>
import { RScrollbar } from '@herouu/rebrush'
</script>

# 滚动条

用于替代浏览器原生滚动条。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RScrollbar } from '@herouu/rebrush'
</script>

<template>
  <RScrollbar height="200px">
    <div
      v-for="item in 20"
      :key="item"
      style="height: 40px; margin: 4px; display: flex; align-items: center; justify-content: center"
    >
      Item {{ item }}
    </div>
  </RScrollbar>
</template>
```

</RDetails>

<RScrollbar height="200px">
  <div
    v-for="item in 20"
    :key="item"
    style="height: 40px; margin: 4px; display: flex; align-items: center; justify-content: center"
  >
    Item {{ item }}
  </div>
</RScrollbar>

## 用法

<RUsage file="src/scrollbar/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
