<script lang="ts" setup>
import { RLink, RSpace } from '@herouu/rebrush'
</script>

# 链接

链接组件。

## 示例

### 基础用法

::: details 查看代码

```vue
<script lang="ts" setup>
import { RLink, RSpace } from '@herouu/rebrush'
</script>

<template>
  <RSpace>
    <RLink>This way, sir.</RLink>
  </RSpace>
</template>
```

:::

<RSpace>
  <RLink>This way, sir.</RLink>
</RSpace>

### 颜色与尺寸

参见 [Text](/components/text)。

### 带 `href` 属性

::: details 查看代码

```vue
<script lang="ts" setup>
import { RLink, RSpace } from '@herouu/rebrush'
</script>

<template>
  <RSpace>
    <RLink href="https://en.wikipedia.org/wiki/Telephone">Start</RLink>
    <RLink color="error" href="https://en.wikipedia.org/wiki/Nuclear_weapon">End</RLink>
  </RSpace>
</template>
```

:::

<RSpace>
  <RLink href="https://en.wikipedia.org/wiki/Telephone">Start</RLink>
  <RLink color="error" href="https://en.wikipedia.org/wiki/Nuclear_weapon">End</RLink>
</RSpace>

### 按钮样式

::: details 查看代码

```vue
<script lang="ts" setup>
import { RLink, RSpace } from '@herouu/rebrush'
</script>

<template>
  <RSpace>
    <RLink tag="button" color="primary">Confirm cancelling</RLink>
    <RLink tag="button" color="error">Cancel confirming</RLink>
  </RSpace>
</template>
```

:::

<RSpace>
  <RLink tag="button" color="primary">Confirm cancelling</RLink>
  <RLink tag="button" color="error">Cancel confirming</RLink>
</RSpace>

?? [Button](/components/button#tag).

## 用法

<RUsage file="src/link/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

  <template #props>

  <RProp name="...">

  参见 [Text Props](/components/text#props)。

  </RProp>

  </template>

  <template #styles>

  <RStyle name="...">

  参见 [Text Styles](/components/text#styles)。

  </RStyle>

  </template>

</RUsage>
