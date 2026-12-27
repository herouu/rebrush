<script lang="ts" setup>
import { RLink, RScope } from '@herouu/rebrush'

function performTimeConsumingOperation() {
  return 1
}
</script>

# 作用域

用于限定作用域的工具组件。

## 示例

::: details 查看代码

```vue
<script lang="ts" setup>
import { RLink, RScope } from '@herouu/rebrush'

function performTimeConsumingOperation() {
  // ...
  return 1
}
</script>

<template>
  <RScope v-slot="{ result }" :result="performTimeConsumingOperation()">
    Result is: <RLink :href="`#result-${result}`">{{ result }}</RLink>
  </RScope>
</template>
```

:::

<RScope v-slot="{ result }" :result="performTimeConsumingOperation()">
  Result is: <RLink :href="`#result-${result}`">{{ result }}</RLink>
</RScope>

## 用法

<RUsage file="src/scope/index.ts" slots>

  <template #title="{ title }">

  ### {{ title }}

  </template>

  <template #slots>

  <RSlot name="default">

  <template #type>Attributes of the scope.</template>

  Content that needs to be render.

  </RSlot>

  </template>

</RUsage>
