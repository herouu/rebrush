<script lang="ts" setup>
import { RSwitch } from '@herouu/rebrush'
</script>

# 开关

开关组件。

## 示例

::: details 查看代码

```vue
<script lang="ts" setup>
import { RSwitch } from '@herouu/rebrush'
</script>

<template>
  <RSwitch>Airplane Mode</RSwitch>
</template>
```

:::

<RSwitch>Airplane Mode</RSwitch>

## 用法

<RUsage file="src/switch/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

  <template #props>

  <RProp name="...">

  参见 [Space Props](/components/space#props)。

  Unlike Space, the default value of Switch's `tag` is `label`.

  </RProp>

  </template>

  <template #styles>

  <RStyle name="...">

  参见 [Space Styles](/components/space#styles)。

  </RStyle>

  </template>

</RUsage>
