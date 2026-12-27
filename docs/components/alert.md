# 警告提示

用于显示重要提示信息。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RAlert, RSpace } from '@herouu/rebrush'
</script>

<template>
  <RSpace vertical>
    <RAlert title="Primary" color="primary">A rough alert message.</RAlert>
    <RAlert title="Success" color="success" closable>Operation completed.</RAlert>
    <RAlert title="Warning" color="warning">Be careful.</RAlert>
    <RAlert title="Error" color="error">Something went wrong.</RAlert>
  </RSpace>
</template>
```

</RDetails>

<RSpace vertical>
  <RAlert title="Primary" color="primary">A rough alert message.</RAlert>
  <RAlert title="Success" color="success">Operation completed.</RAlert>
  <RAlert title="Warning" color="warning">Be careful.</RAlert>
  <RAlert title="Error" color="error">Something went wrong.</RAlert>
</RSpace>

## 用法

<RUsage file="src/alert/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

