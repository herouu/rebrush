<script lang="ts" setup>
import { RTabItem, RTabs } from '@herouu/rebrush'
</script>

# 标签页

标签页组件。

## 示例

### 基础用法

::: details 查看代码

```vue
<script lang="ts" setup>
import { RTabItem, RTabs } from '@herouu/rebrush'
</script>

<template>
  <RTabs>
    <RTabItem value="amazon">The Amazon River in South America is the largest river by discharge volume of water in the world.</RTabItem>
    <RTabItem value="apple">An apple is a round, edible fruit produced by an apple tree.</RTabItem>
    <RTabItem value="meta">Meta is a prefix meaning "more comprehensive" or "transcending".</RTabItem>
  </RTabs>
</template>
```

:::

<RTabs>
  <RTabItem value="amazon">The Amazon River in South America is the largest river by discharge volume of water in the world.</RTabItem>
  <RTabItem value="apple">An apple is a round, edible fruit produced by an apple tree.</RTabItem>
  <RTabItem value="meta">Meta is a prefix meaning "more comprehensive" or "transcending".</RTabItem>
</RTabs>

### 锚点侧边

::: details 查看代码

```vue
<script lang="ts" setup>
import { RTabItem, RTabs } from '@herouu/rebrush'
</script>

<template>
  <RTabs anchor-side="left">
    <RTabItem value="installation" />
    <RTabItem value="usage" />
    <RTabItem value="theme" />
    <RTabItem value="specs" />
    <RTabItem value="diagram" />
  </RTabs>
</template>
```

:::

<RTabs anchor-side="left">
  <RTabItem value="installation" />
  <RTabItem value="usage" />
  <RTabItem value="theme" />
  <RTabItem value="specs" />
  <RTabItem value="diagram" />
</RTabs>

## 用法

<RUsage file="src/tabs/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

  <template #props>

  <RProp name="...">

  参见 [Space Props](/components/space#props)。

  </RProp>

  </template>

</RUsage>

<RUsage file="src/tabs/tab-item.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

<RUsage file="src/tabs/tab-anchor.vue" :props="false" :events="false" :slots="false">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
