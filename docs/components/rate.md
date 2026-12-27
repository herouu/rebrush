<script lang="ts" setup>
import { Heart } from 'lucide'
import { RRate } from '@herouu/rebrush'
import { ref } from 'vue'

let rate = ref(3)
</script>

# 评分

评分组件。

## 示例

### 基础用法

::: details 查看代码

```vue
<script lang="ts" setup>
import { RRate } from '@herouu/rebrush'
import { ref } from 'vue'

let rate = ref(3)
</script>

<template>
  <RRate v-model="rate" />
</template>
```

:::

<RRate v-model="rate" />

### 形状

::: details 查看代码

```vue
<script lang="ts" setup>
import { RRate } from '@herouu/rebrush'
import { Heart } from 'lucide'
</script>

<template>
  <RRate :shape="Heart" />
</template>
```

:::

<RRate :shape="Heart" />

## 用法

<RUsage file="src/rate/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
