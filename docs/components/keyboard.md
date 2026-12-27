<script lang="ts" setup>
import { RKeyboard } from '@herouu/rebrush'
</script>

# 键盘按键

以键盘按键样式展示按键。

## 示例

### 基础用法

::: details 查看代码

```vue
<script lang="ts" setup>
import { RKeyboard } from '@herouu/rebrush'
</script>

<template>
  <RKeyboard>Context</RKeyboard>, not <RKeyboard>⌃</RKeyboard>.
</template>
```

:::

<RKeyboard>Context</RKeyboard>, not <RKeyboard>⌃</RKeyboard>.

### 标签

::: details 查看代码

```vue
<script lang="ts" setup>
import { RKeyboard } from '@herouu/rebrush'
</script>

<template>
  <RKeyboard tag="button" color="error" size="medium">I want a Coke!</RKeyboard>
</template>
```

:::

<RKeyboard tag="button" color="error" size="medium">I want a Coke!</RKeyboard>

## 用法

<RUsage file="src/keyboard/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
