<script lang="ts" setup>
import '../common/style.scss'
import { X } from 'lucide'
import RBox from '../box/index.vue'
import type { ColorProps, SizeProps } from '../common/utils'
import RIcon from '../icon/index.vue'
import RSpace from '../space/index.vue'

defineOptions({ name: 'RTag' })

const {
  closable = false,
  color,
  round = false,
  size,
  tag = 'span',
  type,
} = defineProps<{
  closable?: boolean,
  round?: boolean,
  tag?: string,
  /** @deprecated use color */
  type?: ColorProps['color'],
} & ColorProps & SizeProps>()

const emit = defineEmits<{ (event: 'close', value: MouseEvent): void }>()
defineSlots<{ default?: (props: {}) => any }>()

function close(event: MouseEvent) { emit('close', event) }
</script>

<defs lang="json">
{
  "graphicsSelectors": [
    { "name": "tag", "description": "Box of the tag." }
  ]
}
</defs>

<template>
  <RBox :tag="tag" graphics-selector="tag" :class="['r-tag', color ?? type, size, { 'is-round': round }]">
    <RSpace class="r-tag__content" align="center" :gap="4" :wrap="false">
      <span class="r-tag__text"><slot></slot></span>
      <button v-if="closable" type="button" class="r-tag__close" aria-label="Close" @click="close">
        <RIcon :icon="X" />
      </button>
    </RSpace>
  </RBox>
</template>

<style lang="scss">
@use '../common/_partials';
@use '../common/_reset';

.r-tag {
  --R-tag-color: var(--r-tag-color, var(--r-element-color));
  --r-box-border-color: var(--R-tag-color);
  --r-box-padding-block: calc(var(--r-common-box-padding-block) / 2);
  --r-box-padding-inline: calc(var(--r-common-box-padding-inline) / 2);
  display: inline-flex;
  color: var(--R-tag-color);
  font-size: var(--r-common-font-size);
  line-height: 1.2;
  &.small { --r-box-padding-block: 1px; --r-box-padding-inline: 6px; font-size: var(--r-common-small-font-size); }
  &.large { --r-box-padding-block: calc(var(--r-common-box-padding-block) * 0.75); --r-box-padding-inline: var(--r-common-box-padding-inline); font-size: var(--r-common-large-font-size); }
  &.is-round { --r-box-border-radius: 999px; }
}
.r-tag__content { display: inline-flex; }
.r-tag__close { @include reset.button; display: inline-flex; align-items: center; color: inherit; cursor: pointer; opacity: 0.8; &:hover { opacity: 1; } }
</style>
