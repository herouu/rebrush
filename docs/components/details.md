<script lang="ts" setup>
import { RButton, RDetails, RSpace, RText } from '@herouu/rebrush'
import { ref } from 'vue'

let open = ref(true)

function toggle() {
  open.value = !open.value
}
</script>

# 详情折叠

可展开或收起查看详细内容。

## 示例

::: details 查看代码

```vue
<script lang="ts" setup>
import { RButton, RDetails, RSpace } from '@herouu/rebrush'
import { ref } from 'vue'

let open = ref(true)

function toggle() {
  open.value = !open.value
}
</script>

<template>
  <RSpace vertical>
    <RDetails v-model:open="open">
      <template #summary>Hanger</template>
      Clown suits
    </RDetails>
    <RButton :filled="!open" @click="toggle">Closet Door</RButton>
    <RText>Look! The door is {{ open ? 'open' : 'closed' }}.</RText>
  </RSpace>
</template>
```

:::

<RSpace vertical>
  <RDetails v-model:open="open">
    <template #summary>Hanger</template>
    Clown suits
  </RDetails>
  <RButton :filled="!open" @click="toggle">Closet Door</RButton>
  <RText>Look! The door is {{ open ? 'open' : 'closed' }}.</RText>
</RSpace>

## 用法

<RUsage file="src/details/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
