<script lang="ts" setup>
import { RCountdown } from '@herouu/rebrush'

const deadline = Date.now() + 1000 * 60 * 60
const days = Date.now() + 1000 * 60 * 60 * 24 * 2
</script>

# 倒计时

显示到目标时间的倒计时。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RCountdown } from '@herouu/rebrush'

const deadline = Date.now() + 1000 * 60 * 60
const days = Date.now() + 1000 * 60 * 60 * 24 * 2
</script>

<template>
  <RCountdown title="Start to grab" :value="deadline" />
  <RCountdown title="Remaining time" format="DD [days] HH:mm:ss" :value="days" />
</template>
```

</RDetails>

<RCountdown title="Start to grab" :value="deadline" />
<RCountdown title="Remaining time" format="DD [days] HH:mm:ss" :value="days" />

## 用法

<RUsage file="src/countdown/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
