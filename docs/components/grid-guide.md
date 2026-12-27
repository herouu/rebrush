<script lang="ts" setup>
import { RGridGuide } from '@herouu/rebrush'
</script>

# 辅助线

展示辅助网格线。

## 示例

::: details 查看代码

```vue
<script lang="ts" setup>
import { RGridGuide } from '@herouu/rebrush'
</script>

<template>
  <section :style="{ '--r-grid-guide-color': 'var(--r-common-primary-color)', height: '240px' }">
    <RGridGuide />
  </section>
</template>
```

:::

<section :style="{ '--r-grid-guide-color': 'var(--r-common-primary-color)', height: '240px' }">
  <RGridGuide />
</section>

## 用法

<RUsage file="src/grid-guide/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
