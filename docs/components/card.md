<script lang="ts" setup>
import { RCard, RSpace } from '@herouu/rebrush'
</script>

# 卡片

卡片容器，用于分组展示内容。

## 示例

### 基础用法

::: details 查看代码

```vue
<script lang="ts" setup>
import { RCard } from '@herouu/rebrush'
</script>

<template>
  <RCard>
    <template #title>A Tranquil Night</template>
    Abed, I see a silver light,<br>
    I wonder if It’s frost around.<br>
    Looking up, I find the moon bright;<br>
    Bowing, in homesickness I’m drowned.
  </RCard>
</template>
```

:::

<RCard>
  <template #title>A Tranquil Night</template>
  Abed, I see a silver light,<br>
  I wonder if It’s frost around.<br>
  Looking up, I find the moon bright;<br>
  Bowing, in homesickness I’m drowned.
</RCard>

### 警告提示

::: details 查看代码

```vue
<script lang="ts" setup>
import { RCard, RSpace } from '@herouu/rebrush'
</script>

<template>
  <RSpace vertical>
    <RCard color="info">For every minute in Africa, 60 seconds pass.</RCard>
    <RCard color="success">You successfully failed.</RCard>
    <RCard color="warning" size="small">No programmer can see warnings.</RCard>
    <RCard color="error" size="large">You threw tantrums on me!</RCard>
  </RSpace>
</template>
```

:::

<RSpace vertical>
  <RCard color="info">For every minute in Africa, 60 seconds pass.</RCard>
  <RCard color="success">You successfully failed.</RCard>
  <RCard color="warning" size="small">No programmer can see warnings.</RCard>
  <RCard color="error" size="large">You threw tantrums on me!</RCard>
</RSpace>

## 用法

<RUsage file="src/card/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

  <template #props>

  <RProp name="...">

  参见 [Space Props](/components/space#props)。

  Unlike Space, the default value of Card's `tag` is `article`.

  </RProp>

  </template>

  <template #styles>

  <RStyle name="...">

  参见 [Box Styles](/components/box#styles)。

  </RStyle>

  <RStyle name="...">

  参见 [Space Styles](/components/space#styles)。

  </RStyle>

  </template>

</RUsage>
