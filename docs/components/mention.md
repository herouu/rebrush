# 提及

提及输入框，用于从建议中选择。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RMention } from '@herouu/rebrush'
import { ref } from 'vue'

const content = ref('')
</script>

<template>
  <RMention v-model="content" :options="['alice', 'bob']" />
</template>
```

</RDetails>

## 用法

<RUsage file="src/mention/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

