<script lang="ts" setup>
import { RInput, RSpace } from '@herouu/rebrush'
import { ref } from 'vue'

let number = ref(5)
let poem = ref('Because I could not stop for Death,\nHe kindly stopped for me;\nThe carriage held but just ourselves\nAnd Immortality. ')
let email = ref('java.lang.NullPointerException')
</script>

# 输入框

输入框组件。

## 示例

### 基础用法

::: details 查看代码

```vue
<script lang="ts" setup>
import { RInput } from '@herouu/rebrush'
</script>

<template>
  <RInput placeholder="Where is the quick fox?" />
</template>
```

:::

<RInput placeholder="Where is the quick fox?" />

### 多行

::: details 查看代码

```vue
<script lang="ts" setup>
import { RInput } from '@herouu/rebrush'
import { ref } from 'vue'

let poem = ref('Because I could not stop for Death,\nHe kindly stopped for me;\nThe carriage held but just ourselves\nAnd Immortality. ')
</script>

<template>
  <RInput v-model="poem" :lines="5" />
</template>
```

:::

<RInput v-model="poem" :lines="5" />

### 数字

::: details 查看代码

```vue
<script lang="ts" setup>
import { RInput } from '@herouu/rebrush'
import { ref } from 'vue'

let number = ref(5)
</script>

<template>
  <RSpace>
    <RInput v-model.number="number" :style="{ 'margin-inline-start': `${number}em` }" />
  </RSpace>
</template>
```

:::

<RSpace>
  <RInput v-model.number="number" :style="{ 'margin-inline-start': `${number}em` }" />
</RSpace>

### 禁用

::: details 查看代码

```vue
<script lang="ts" setup>
import { RInput, RSpace } from '@herouu/rebrush'

</script>

<template>
  <RSpace vertical>
    <RInput model-value="If you remix, transform, or build upon the material, you may not distribute the modified material." readonly />
    <RInput model-value="You may not remove or alter the substance of any license notices contained within the Source Code Form of the Covered Software" disabled />
  </RSpace>
</template>
```

:::

<RSpace vertical>
  <RInput model-value="If you remix, transform, or build upon the material, you may not distribute the modified material." readonly />
  <RInput model-value="You may not remove or alter the substance of any license notices contained within the Source Code Form of the Covered Software" disabled />
</RSpace>

### 类型

::: details 查看代码

```vue
<script lang="ts" setup>
import { RInput, RSpace } from '@herouu/rebrush'
import { ref } from 'vue'

let email = ref('java.lang.NullPointerException')
</script>

<template>
  <RSpace vertical>
    <RInput type="date" />
    <RInput v-model="email" type="email" />
  </RSpace>
</template>
```

:::

<RSpace vertical>
  <RInput type="date" />
  <RInput v-model="email" type="email" />
</RSpace>

## 用法

<RUsage file="src/input/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
