<script lang="ts" setup>
import { RDivider, RText } from '@herouu/rebrush'
</script>

# 分割线

用于分隔内容区域。

## 示例

### 基础用法

::: details 查看代码

```vue
<script lang="ts" setup>
import { RDivider } from '@herouu/rebrush'
</script>

<template>
  <RDivider />
</template>
```

:::

<RDivider />

### 垂直

::: details 查看代码

```vue
<script lang="ts" setup>
import { RDivider, RText } from '@herouu/rebrush'
</script>

<template>
  <RText>Hello<RDivider vertical />World</RText>
</template>
```

:::

<RText>Cowherd<RDivider vertical />Weaver Girl</RText>

## 用法

<RUsage file="src/divider/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
