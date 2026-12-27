# 步骤条

引导用户完成一系列步骤。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RStep, RSteps } from '@herouu/rebrush'
</script>

<template>
  <RSteps :active="0">
    <RStep title="One" />
    <RStep title="Two" />
  </RSteps>
</template>
```

</RDetails>

## 用法

<RUsage file="src/steps/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/steps/step.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

