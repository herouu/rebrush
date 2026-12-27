<script lang="ts" setup>
import { RButton, RDialog } from '@herouu/rebrush'
import { ref } from 'vue'

let open = ref(false)

function show() {
  open.value = true
}
</script>

# 对话框

对话框组件。

## 示例

::: details 查看代码

```vue
<script lang="ts" setup>
import { RButton, RDialog } from '@herouu/rebrush'
import { ref } from 'vue'

let open = ref(false)

function show() {
  open.value = true
}
</script>

<template>
  <RButton @click="show">I Have a Dream</RButton>
  <RDialog v-model:open="open">
    <template #title>I Have a Dream</template>
    Five score years ago, a great American, in whose symbolic shadow we stand today, signed the Emancipation Proclamation. This momentous decree came as a great beacon light of hope to millions of Negro slaves who had been seared in the flames of withering injustice. It came as a joyous daybreak to end the long night of their captivity.
    <template #footer>
      <RButton type="submit">Remember</RButton>
      <RButton type="submit">Respect</RButton>
    </template>
  </RDialog>
</template>
```

:::

<RButton @click="show">I Have a Dream</RButton>
<RDialog v-model:open="open">
  <template #title>I Have a Dream</template>
  Five score years ago, a great American, in whose symbolic shadow we stand today, signed the Emancipation Proclamation. This momentous decree came as a great beacon light of hope to millions of Negro slaves who had been seared in the flames of withering injustice. It came as a joyous daybreak to end the long night of their captivity.
  <template #footer>
    <RButton type="submit">Remember</RButton>
    <RButton type="submit">Respect</RButton>
  </template>
</RDialog>

## 用法

<RUsage file="src/dialog/index.vue" styles>

  <template #title="{ title }">

  ### {{ title }}

  </template>

  <template #props>

  <RProp name="...">

  参见 [Card Props](/components/card#props)。

  Unlike Card, the default value of Dialog's `footer` is `true`.

  </RProp>

  </template>

  <template #slots>

  <RSlot name="...">

  参见 [Card Slots](/components/card#slots)。

  </RSlot>

  </template>

  <template #styles>

  <RStyle name="...">

  参见 [Card Styles](/components/card#styles)。

  </RStyle>

  </template>

</RUsage>
