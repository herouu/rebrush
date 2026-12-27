<script lang="ts" setup>
import { RBadge, RLink, RSpace } from '@herouu/rebrush'
</script>

# 徽标

在元素旁显示徽标或消息数量。

## 示例

::: details 查看代码

```vue
<script lang="ts" setup>
import { RBadge, RLink, RSpace } from '@herouu/rebrush'
</script>

<template>
  <RSpace>
    <RBadge>
      <template #marker>3</template>
      <RLink>News</RLink>
    </RBadge>
    <RBadge>
      <RLink>Letters</RLink>
    </RBadge>
  </RSpace>
</template>
```

:::

<RSpace>
  <RBadge>
    <template #marker>3</template>
    <RLink>News</RLink>
  </RBadge>
  <RBadge>
    <RLink>Letters</RLink>
  </RBadge>
</RSpace>

## 用法

<RUsage file="src/badge/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
