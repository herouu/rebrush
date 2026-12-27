<script lang="ts" setup>
import { RList, RListItem, RSpace, RText } from '@herouu/rebrush'
</script>

# 列表

列表组件。

## 示例

### 基础用法

::: details 查看代码

```vue
<script lang="ts" setup>
import { RList, RListItem } from '@herouu/rebrush'
</script>

<template>
  <RList>
    <RListItem>Dog Food</RListItem>
    <RListItem>Cat Food</RListItem>
    <RListItem>
      <RText color="warning">Human Food</RText>
    </RListItem>
  </RList>
</template>
```

:::

<RList>
  <RListItem>Dog Food</RListItem>
  <RListItem>Cat Food</RListItem>
  <RListItem>
    <RText color="warning">Human Food</RText>
  </RListItem>
</RList>

### 列表样式

::: details 查看代码

```vue
<script lang="ts" setup>
import { RList, RListItem } from '@herouu/rebrush'
</script>

<template>
  <RSpace vertical>
    <RList list-style="square">
      <RListItem>How are you?</RListItem>
      <RListItem>Fine, thank you.<br>And you?</RListItem>
    </RList>
    <RList list-style="circle">
      <RListItem>You are the vessel.</RListItem>
      <RListItem>You are the Hollow Knight.</RListItem>
    </RList>
    <RList list-style="auto">
      <RListItem>4142135623730951</RListItem>
      <RListItem>23606797749979</RListItem>
    </RList>
  </RSpace>
</template>
```

:::

<RSpace vertical>
  <RList list-style="square">
    <RListItem>How are you?</RListItem>
    <RListItem>Fine, thank you.<br>And you?</RListItem>
  </RList>
  <RList list-style="circle">
    <RListItem>You are the vessel.</RListItem>
    <RListItem>You are the Hollow Knight.</RListItem>
  </RList>
  <RList list-style="auto">
    <RListItem>4142135623730951</RListItem>
    <RListItem>23606797749979</RListItem>
  </RList>
</RSpace>

## 用法

<RUsage file="src/list/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

  <template #props>

  <RProp name="...">

  参见 [Space Props](/components/space#props)。

  Unlike Space, the default value of List's `tag` is `ul` or `ol`.

  </RProp>

  </template>

  <template #styles>

  <RStyle name="...">

  参见 [Space Styles](/components/space#styles)。

  </RStyle>

  </template>

</RUsage>

<RUsage file="src/list/list-item.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
