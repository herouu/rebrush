<script lang="ts" setup>
import { RLoading, RText } from '@herouu/rebrush'
</script>

# 加载

加载状态提示。

## 示例

::: details 查看代码

```vue
<script lang="ts" setup>
import { RLoading, RText } from '@herouu/rebrush'
</script>

<template>
  <RText>
    <RLoading />
    Don't turn off your computer
  </RText>
</template>
```

:::

<RText>
  <RLoading />
  Don't turn off your computer
</RText>

## 用法

<RUsage file="src/loading/index.vue" props>

  <template #title="{ title }">

  ### {{ title }}

  </template>

  <template #props>

  <RProp name="...">

  参见 [Space Props](/components/space#props)。

  </RProp>

  </template>

</RUsage>
