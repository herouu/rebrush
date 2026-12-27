<script lang="ts" setup>
import { annotate } from 'rough-notation'
import { RInput, RMark, RSpace } from '@herouu/rebrush'
import { ref } from 'vue'

const pence = ref(915)
</script>

# 标记

使用 rough-notation 标记内容。

## 示例

::: info

你需要自行安装 [`rough-notation`](https://www.npmjs.com/package/rough-notation)。

:::

::: details 查看代码

```vue
<script lang="ts" setup>
import { RInput, RMark, RSpace } from '@herouu/rebrush'
import { annotate } from 'rough-notation'
import { ref } from 'vue'

const pence = ref(915)
</script>

<template>
  <RSpace vertical>
    <RInput v-model="pence" />
    <p>The shirt cost, 9... <RMark :annotate="annotate">{{ pence }} pence</RMark>?</p>
  </RSpace>
</template>
```

:::

<RSpace vertical>
  <RInput v-model="pence" />
  <p>The shirt cost, 9... <RMark :annotate="annotate">{{ pence }} pence</RMark>?</p>
</RSpace>

## 用法

<RUsage file="src/mark/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
