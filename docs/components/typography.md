<script lang="ts" setup>
import { RSpace, RText } from '@herouu/rebrush'
</script>

# 排版

标题、段落和行内文本的排版预设。RText 覆盖 el-text API，并可通过 tag 属性渲染任意 HTML 标签。

## 示例

### 标题与段落

::: details 查看代码

```vue
<script lang="ts" setup>
import { RSpace, RText } from '@herouu/rebrush'
</script>

<template>
  <RSpace direction="vertical" align="start">
    <RText tag="h1" size="extra-large">Main Title</RText>
    <RText tag="h2" size="large">Title</RText>
    <RText tag="h3" size="medium">Small Title</RText>
    <RText tag="p" block>Body text lorem ipsum dolor sit amet, consectetur adipiscing elit.</RText>
    <RText tag="p" block size="small" color="comment">Supplementary text</RText>
  </RSpace>
</template>
```

:::

<RSpace direction="vertical" align="start">
  <RText tag="h1" size="extra-large">Main Title</RText>
  <RText tag="h2" size="large">Title</RText>
  <RText tag="h3" size="medium">Small Title</RText>
  <RText tag="p" block>Body text lorem ipsum dolor sit amet, consectetur adipiscing elit.</RText>
  <RText tag="p" block size="small" color="comment">Supplementary text</RText>
</RSpace>

### 截断

::: details 查看代码

```vue
<script lang="ts" setup>
import { RText } from '@herouu/rebrush'
</script>

<template>
  <div style="width: 220px">
    <RText truncated block>A very long line that is truncated with an ellipsis.</RText>
    <RText block :line-clamp="2">
      A paragraph that is clamped to two lines and hides the overflowing content when it becomes
      too long for the container.
    </RText>
  </div>
</template>
```

:::

<div style="width: 220px">
  <RText truncated block>A very long line that is truncated with an ellipsis.</RText>
  <RText block :line-clamp="2">
    A paragraph that is clamped to two lines and hides the overflowing content when it becomes
    too long for the container.
  </RText>
</div>

## 用法

<RUsage file="src/text/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
