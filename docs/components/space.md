<script lang="ts" setup>
import { RButton, RSpace, RText } from '@herouu/rebrush'
</script>

# 间距

设置子元素之间的间距。

## 示例

### 基础用法

::: details 查看代码

```vue
<script lang="ts" setup>
import { RButton, RSpace } from '@herouu/rebrush'
</script>

<template>
  <RSpace :style="{ 'max-width': '600px' }">
    <RButton>Rocket to the moon</RButton>
    <RButton>Bring newton back to life</RButton>
    <RButton color="warning">Single loop of Never Gonna Give You Up</RButton>
  </RSpace>
</template>
```

:::

<RSpace :style="{ 'max-width': '600px' }">
  <RButton>Rocket to the moon</RButton>
  <RButton>Bring newton back to life</RButton>
  <RButton color="warning">Single loop of Never Gonna Give You Up</RButton>
</RSpace>

### 方向

::: details 查看代码

```vue
<script lang="ts" setup>
import { RButton, RSpace } from '@herouu/rebrush'
</script>

<template>
  <RSpace vertical>
    <RSpace reverse>
      <RButton>Moon</RButton>
      <RButton>Earth</RButton>
    </RSpace>
    <RButton>Mars</RButton>
    <RButton>Jupiter</RButton>
    <RButton>Saturn</RButton>
  </RSpace>
</template>
```

:::

<RSpace vertical>
  <RSpace reverse>
    <RButton>Moon</RButton>
    <RButton>Earth</RButton>
  </RSpace>
  <RButton>Mars</RButton>
  <RButton>Jupiter</RButton>
  <RButton>Saturn</RButton>
</RSpace>

### 从中心

::: details 查看代码

```vue
<script lang="ts" setup>
import { RButton, RSpace } from '@herouu/rebrush'
</script>

<template>
  <RSpace justify="center">
    <RButton>Squidward</RButton>
    <RButton color="warning">SpongeBob</RButton>
    <RButton>Patrick</RButton>
  </RSpace>
</template>
```

:::

<RSpace justify="center">
  <RButton>Squidward</RButton>
  <RButton color="warning">SpongeBob</RButton>
  <RButton>Patrick</RButton>
</RSpace>

### 尺寸

::: details 查看代码

```vue
<script lang="ts" setup>
import { RSpace, RText } from '@herouu/rebrush'
</script>

<template>
  <RSpace vertical>
    <RSpace size="small">
      <RText>You</RText>
      <RText>Your primary school classmates</RText>
    </RSpace>
    <RSpace>
      <RText>You</RText>
      <RText>Your middle school classmates</RText>
    </RSpace>
    <RSpace size="large">
      <RText>You</RText>
      <RText>Your college classmates</RText>
    </RSpace>
  </RSpace>
</template>
```

:::

<RSpace vertical>
  <RSpace size="small">
    <RText>You</RText>
    <RText>Your primary school classmates</RText>
  </RSpace>
  <RSpace>
    <RText>You</RText>
    <RText>Your middle school classmates</RText>
  </RSpace>
  <RSpace size="large">
    <RText>You</RText>
    <RText>Your college classmates</RText>
  </RSpace>
</RSpace>

## 用法

<RUsage file="src/space/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
