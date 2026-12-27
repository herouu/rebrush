<script lang="ts" setup>
import { RAvatar, RInput, RSpace } from '@herouu/rebrush'
import { ref } from 'vue'

const name = ref('Cameron')
</script>

# 头像

用于展示用户头像。

## 示例

::: details 查看代码

```vue
<script lang="ts" setup>
import { RAvatar, RInput, RSpace } from '@herouu/rebrush'
import { ref } from 'vue'

const name = ref('Cameron')
</script>

<template>
  <RSpace align="center">
    <RAvatar :name="name" />
    <RInput v-model="name" />
    <RAvatar :name="[...name].reverse().join('')" round />
  </RSpace>
</template>
```

:::

<RSpace align="center">
  <RAvatar :name="name" />
  <RInput v-model="name" />
  <RAvatar :name="[...name].reverse().join('')" round />
</RSpace>

## 用法

<RUsage file="src/avatar/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

  <template #props>

  <RProp name="...">

  参见 [Box Props](/components/box#props)。

  </RProp>

  </template>

  <template #styles>

  <RStyle name="...">

  参见 [Box Styles](/components/box#styles)。

  </RStyle>

  </template>

</RUsage>
