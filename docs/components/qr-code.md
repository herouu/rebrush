<script lang="ts" setup>
import qrcode from 'qrcode'
import { RInput, RQRCode, RSpace } from '@herouu/rebrush'
import { computed, ref } from 'vue'

const text = ref('Disquisitiones Arithmeticae')

const data = computed(() => {
  if (!text.value) return { size: 0, data: new Uint8Array() }
  const { modules } = qrcode.create(text.value)
  return modules
})
</script>

# 二维码

二维码组件。

## 示例

::: info

你需要自行安装 [`qrcode`](https://www.npmjs.com/package/qrcode)。

:::

::: details 查看代码

```vue
<script lang="ts" setup>
import { RInput, RQRCode, RSpace } from '@herouu/rebrush'
import qrcode from 'qrcode'
import { computed, ref } from 'vue'

const text = ref('Disquisitiones Arithmeticae')

const data = computed(() => {
  const { modules } = qrcode.create(text.value)
  return modules
})
</script>

<template>
  <RSpace vertical>
    <RQRCode :data="data" />
    <RInput v-model="text" />
  </RSpace>
</template>
```

:::

<RSpace vertical>
  <RQRCode :data="data" />
  <RInput v-model="text" />
</RSpace>

## 用法

<RUsage file="src/qr-code/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
