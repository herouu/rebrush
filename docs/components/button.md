<script lang="ts" setup>
import { RButton, RSpace } from '@herouu/rebrush'
</script>

# 按钮

按钮组件，用于触发操作。

## 示例

### 基础用法

::: details 查看代码

```vue
<script lang="ts" setup>
import { RButton, RSpace } from '@herouu/rebrush'
</script>

<template>
  <RSpace>
    <RButton>Find Luigi</RButton>
    <RButton color="success" round>Enter the Pipe</RButton>
    <RButton color="error" filled>Eat the Mushroom</RButton>
  </RSpace>
</template>
```

:::

<RSpace>
  <RButton>Find Luigi</RButton>
  <RButton color="success" round>Enter the Pipe</RButton>
  <RButton color="error" filled>Eat the Mushroom</RButton>
</RSpace>

?? [Box](/components/box#example).

### 状态

::: details 查看代码

```vue
<script lang="ts" setup>
import { RButton, RSpace } from '@herouu/rebrush'
</script>

<template>
  <RSpace>
    <RButton disabled>Train AlphaGo</RButton>
    <RButton color="primary" filled disabled>Let there be light</RButton>
    <RButton color="warning" loading>Give up domination</RButton>
  </RSpace>
</template>
```

:::

<RSpace>
  <RButton disabled>Train AlphaGo</RButton>
  <RButton color="primary" filled disabled>Let there be light</RButton>
  <RButton color="warning" loading>Give up domination</RButton>
</RSpace>

### 块级

::: details 查看代码

```vue
<script lang="ts" setup>
import { RButton, RSpace } from '@herouu/rebrush'
</script>

<template>
  <RSpace vertical>
    <RButton block>Switch Account</RButton>
    <RButton color="error" block>Log out of Chaos</RButton>
  </RSpace>
</template>
```

:::

<RSpace vertical>
  <RButton block>Switch Account</RButton>
  <RButton color="error" block>Log out of Chaos</RButton>
</RSpace>

### 标签

::: details 查看代码

```vue
<script lang="ts" setup>
import { RButton, RSpace } from '@herouu/rebrush'
</script>

<template>
  <RSpace>
    <RButton tag="a" color="primary" filled>Remote Bomb</RButton>
    <RButton tag="a" color="error">Magnesis</RButton>
  </RSpace>
</template>
```

:::

<RSpace>
  <RButton tag="a" color="primary" filled>Remote Bomb</RButton>
  <RButton tag="a" color="error">Magnesis</RButton>
</RSpace>

### 3D

参见 [Keyboard Tag](/components/keyboard#tag)。

## 用法

<RUsage file="src/button/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

  <template #props>

  <RProp name="...">

  参见 [Box Props](/components/box#props)。

  </RProp>

  </template>

</RUsage>
