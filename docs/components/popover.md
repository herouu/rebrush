<script lang="ts" setup>
import { RButton, RPopover, RSpace } from '@herouu/rebrush'
</script>

# 气泡卡片

气泡卡片组件。

## 示例

### 基础用法

::: details 查看代码

```vue
<script lang="ts" setup>
import { RPopover, RSpace } from '@herouu/rebrush'
</script>

<template>
  <RSpace vertical>
    <RPopover>
      <template #anchor>Tom is dreaming...</template>
      About giving Jerry as a gift to the girl he loves
    </RPopover>
    <RPopover trigger="click" side="bottom">
      <template #anchor>Click to wake Tom up</template>
      And let him find out that Jerry stole his cheese
    </RPopover>
  </RSpace>
</template>
```

:::

<RSpace vertical>
  <RPopover>
    <template #anchor>Tom is dreaming...</template>
    About giving Jerry as a gift to the girl he loves
  </RPopover>
  <RPopover trigger="click" side="bottom">
    <template #anchor>Click to wake Tom up</template>
    And let him find out that Jerry stole his cheese
  </RPopover>
</RSpace>

### 下拉菜单

::: details 查看代码

```vue
<script lang="ts" setup>
import { RPopover, RSpace } from '@herouu/rebrush'
</script>

<template>
  <RPopover side="bottom">
    <template #anchor>
      <RButton>Hamburger</RButton>
    </template>
    <RSpace vertical>
      <RButton>Nord</RButton>
      <RButton>Mitte</RButton>
      <RButton>Harburg</RButton>
    </RSpace>
  </RPopover>
</template>
```

:::

<RPopover side="bottom">
  <template #anchor>
    <RButton>Hamburger</RButton>
  </template>
  <RSpace vertical>
    <RButton>Nord</RButton>
    <RButton>Mitte</RButton>
    <RButton>Harburg</RButton>
  </RSpace>
</RPopover>

## 用法

<RUsage file="src/popover/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

  <template #props>

  <RProp name="...">

  参见 [Card Props](/components/card#props)。

  </RProp>

  </template>

  <template #slots>

  <RSlot name="...">

  参见 [Card Slots](/components/card#slots)。

  </RSlot>

  </template>

</RUsage>
