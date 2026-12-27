# 统计数值

展示数值统计。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RStatistic } from '@herouu/rebrush'
</script>

<template>
  <RStatistic title="Active Users" :value="1234" thousand-separator />
</template>
```

</RDetails>

## 用法

<RUsage file="src/statistic/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

For countdown values, see [Countdown](/components/countdown).

