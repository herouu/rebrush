# 走马灯

轮播展示多组内容。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RCarousel, RCarouselItem } from '@herouu/rebrush'
</script>

<template>
  <RCarousel height="180px">
    <RCarouselItem>
      <div>One</div>
    </RCarouselItem>
    <RCarouselItem>
      <div>Two</div>
    </RCarouselItem>
  </RCarousel>
</template>
```

</RDetails>

## 用法

<RUsage file="src/carousel/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/carousel/carousel-item.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

