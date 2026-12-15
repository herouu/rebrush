<script lang="ts" setup>
import '../common/style.scss'
import { vOnClickOutside } from '@vueuse/components'
import { ChevronDown, X } from 'lucide'
import { computed, ref } from 'vue'
import RBox from '../box/index.vue'
import type { RValueOrKey } from '../common/key'
import { useLocal } from '../common/utils'
import RIcon from '../icon/index.vue'
import type { TreeNode } from '../tree/utils'
import RTree from '../tree/index.vue'

defineOptions({
  name: 'RTreeSelect',
})

const {
  clearable = false,
  data = [],
  defaultExpandAll = false,
  disabled = false,
  modelValue,
  placeholder = 'Select',
} = defineProps<{
  /** Whether the tree select can be cleared. */
  clearable?: boolean,
  /** Tree data. */
  data?: TreeNode[],
  /** Whether to expand all nodes by default. */
  defaultExpandAll?: boolean,
  /** Whether to disable the tree select. */
  disabled?: boolean,
  /** Selected node key. */
  modelValue?: RValueOrKey | undefined,
  /** Placeholder of the tree select. */
  placeholder?: string,
}>()

const emit = defineEmits<{
  /** Callback function triggered when the value is changed. */
  (event: 'update:modelValue', value: typeof modelValue): void,
  /** Callback function triggered when the value is changed. */
  (event: 'change', value: typeof modelValue): void,
}>()

const internalValue = useLocal({
  get: () => modelValue,
  set: value => {
    emit('update:modelValue', value)
    emit('change', value)
  },
})

const open = ref(false)

function getLabel(nodes: TreeNode[], key: RValueOrKey | undefined): string | undefined {
  if (key === undefined) return undefined
  for (const node of nodes) {
    const nodeKey = node.key ?? node.label
    if (nodeKey !== undefined && String(nodeKey) === String(key)) {
      return node.label ?? String(nodeKey)
    }
    if (node.children?.length) {
      const found = getLabel(node.children, key)
      if (found !== undefined) return found
    }
  }
}

const displayText = computed(() => getLabel(data, internalValue.value) ?? (internalValue.value !== undefined ? String(internalValue.value) : ''))

function toggle() {
  if (disabled) return
  open.value = !open.value
}

function onNodeClick(node: TreeNode, info: { key: RValueOrKey }) {
  const key = node.key ?? info.key
  internalValue.value = key
  open.value = false
}

function clear(event: MouseEvent) {
  event.stopPropagation()
  internalValue.value = undefined
}

function close() {
  open.value = false
}
</script>

<defs lang="json">
{
  "graphicsSelectors": [
    {
      "name": "tree-select",
      "description": "Box of the tree select control."
    }
  ]
}
</defs>

<template>
  <RBox
    v-on-click-outside="close"
    tag="div"
    graphics-selector="tree-select"
    :class="['r-tree-select', { 'is-open': open, 'is-disabled': disabled }]"
  >
    <button type="button" class="r-tree-select__trigger" :disabled="disabled" @click="toggle">
      <span :class="['r-tree-select__value', { 'is-placeholder': !displayText }]">
        {{ displayText || placeholder }}
      </span>
      <RIcon
        v-if="clearable && internalValue !== undefined && !disabled"
        :icon="X"
        class="r-tree-select__clear"
        @click="clear"
      />
      <RIcon v-else :icon="ChevronDown" />
    </button>
    <div v-if="open" class="r-tree-select__dropdown">
      <RTree
        :data="data"
        :default-expand-all="defaultExpandAll"
        :selected-keys="internalValue !== undefined ? [internalValue] : []"
        @node-click="onNodeClick"
      />
    </div>
  </RBox>
</template>

<style lang="scss">
@use '../common/_reset';

.r-tree-select {
  position: relative;
  display: inline-block;
  &__trigger {
    @include reset.button;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    inline-size: 100%;
    min-inline-size: 180px;
    padding: 2px 8px;
    cursor: pointer;
    color: inherit;
    text-align: start;
  }
  &__value {
    flex: 1;
    &.is-placeholder {
      opacity: 0.5;
    }
  }
  &__dropdown {
    position: absolute;
    z-index: 10;
    inset-inline-start: 0;
    inline-size: 100%;
    min-inline-size: 180px;
    margin-block-start: 4px;
    padding: 4px;
    border: 1px solid var(--r-common-color);
    background: var(--r-common-background-color);
  }
  &.is-disabled {
    opacity: 0.7;
  }
}
</style>
