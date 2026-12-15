<script lang="ts" setup>
import '../common/style.scss'
import { ChevronRight } from 'lucide'
import { computed, ref, watch } from 'vue'
import { useLocal } from '../common/utils'
import RIcon from '../icon/index.vue'
import type { RValueOrKey } from '../common/key'
import { keyOf } from '../common/key'
import type { TreeNode } from './utils'

defineOptions({
  name: 'RTree',
})

const {
  checkable = false,
  data = [],
  defaultExpandAll = false,
  defaultExpandedKeys = [],
  expandedKeys,
  indent = 16,
  modelValue,
  props: nodeProps = {},
  selectable = true,
  selectedKeys = [],
} = defineProps<{
  /** Whether nodes can be checked. */
  checkable?: boolean,
  /** Tree data. */
  data?: TreeNode[],
  /** Whether to expand all nodes by default. */
  defaultExpandAll?: boolean,
  /** Keys of nodes expanded by default. */
  defaultExpandedKeys?: RValueOrKey[],
  /** Expanded node keys. */
  expandedKeys?: RValueOrKey[],
  /**
   * Horizontal indentation of each level in pixels.
   * @default 16
   */
  indent?: number,
  /** Checked node keys. */
  modelValue?: RValueOrKey[],
  /** Field names of the tree node data. */
  props?: {
    key?: string,
    label?: string,
    children?: string,
    disabled?: string,
  },
  /** Whether nodes can be selected. */
  selectable?: boolean,
  /** Keys of selected nodes. */
  selectedKeys?: RValueOrKey[],
}>()

const emit = defineEmits<{
  /** Callback function triggered when the checked keys are changed. */
  (event: 'update:modelValue', value: typeof modelValue): void,
  /** Callback function triggered when the expanded keys are changed. */
  (event: 'update:expandedKeys', value: typeof expandedKeys): void,
  /** Callback function triggered when a node is clicked. */
  (event: 'nodeClick', data: TreeNode, node: unknown): void,
  /** Callback function triggered when a node is checked. */
  (event: 'check', data: TreeNode, checked: boolean): void,
  /** Callback function triggered when a node is expanded. */
  (event: 'nodeExpand', data: TreeNode, node: unknown): void,
  /** Callback function triggered when a node is collapsed. */
  (event: 'nodeCollapse', data: TreeNode, node: unknown): void,
}>()

defineSlots<{
  /** Custom content of the tree node. */
  default?: (props: { node: TreeNode, data: TreeNode }) => any,
}>()

const field = computed(() => ({
  label: nodeProps?.label ?? 'label',
  children: nodeProps?.children ?? 'children',
  key: nodeProps?.key ?? 'key',
  disabled: nodeProps?.disabled ?? 'disabled',
}))

function getLabel(node: TreeNode) {
  return String((node as Record<string, unknown>)[field.value.label] ?? '')
}

function getChildren(node: TreeNode): TreeNode[] {
  const children = (node as Record<string, unknown>)[field.value.children]
  return Array.isArray(children) ? children as TreeNode[] : []
}

function getNodeKey(node: TreeNode, fallback: string): RValueOrKey {
  const raw = (node as Record<string, unknown>)[field.value.key]
  if (raw !== undefined && raw !== null) return raw as RValueOrKey
  const label = (node as Record<string, unknown>)[field.value.label]
  return label !== undefined ? label as RValueOrKey : fallback
}

function isNodeDisabled(node: TreeNode) {
  return Boolean((node as Record<string, unknown>)[field.value.disabled])
}

function collectAllKeys(nodes: TreeNode[], prefix = ''): RValueOrKey[] {
  const result: RValueOrKey[] = []
  nodes.forEach((node, index) => {
    const path = prefix ? `${prefix}/${index}` : String(index)
    const key = getNodeKey(node, path)
    result.push(key)
    result.push(...collectAllKeys(getChildren(node), path))
  })
  return result
}

const expandedSet = ref(new Set<RValueOrKey>(
  expandedKeys ?? (defaultExpandAll ? collectAllKeys(data) : defaultExpandedKeys),
))

watch(() => expandedKeys, value => {
  if (value) expandedSet.value = new Set(value)
})

watch([() => defaultExpandAll, () => data], () => {
  if (defaultExpandAll) expandedSet.value = new Set(collectAllKeys(data))
})

const internalChecked = useLocal({
  get: () => modelValue ?? [],
  set: value => {
    emit('update:modelValue', value)
  },
})

interface FlatNode {
  node: TreeNode,
  key: RValueOrKey,
  label: string,
  depth: number,
  hasChildren: boolean,
  expanded: boolean,
  disabled: boolean,
  allKeys: RValueOrKey[],
}

const flatNodes = computed<FlatNode[]>(() => {
  const result: FlatNode[] = []
  const walk = (nodes: TreeNode[], depth: number, prefix: string) => {
    nodes.forEach((node, index) => {
      const path = prefix ? `${prefix}/${index}` : String(index)
      const key = getNodeKey(node, path)
      const children = getChildren(node)
      const hasChildren = children.length > 0
      const expanded = expandedSet.value.has(key)
      result.push({
        node,
        key,
        label: getLabel(node),
        depth,
        hasChildren,
        expanded,
        disabled: isNodeDisabled(node),
        allKeys: [key, ...collectAllKeys(children, path)],
      })
      if (hasChildren && expanded) {
        walk(children, depth + 1, path)
      }
    })
  }
  walk(data, 0, '')
  return result
})

function toggleExpand(item: FlatNode) {
  const next = new Set(expandedSet.value)
  if (next.has(item.key)) {
    next.delete(item.key)
  } else {
    next.add(item.key)
  }
  expandedSet.value = next
  if (expandedKeys) {
    emit('update:expandedKeys', [...next])
  }
  if (item.expanded) {
    emit('nodeCollapse', item.node, item)
  } else {
    emit('nodeExpand', item.node, item)
  }
}

function isChecked(key: RValueOrKey) {
  return internalChecked.value.some(item => String(item) === String(key))
}

function isIndeterminate(item: FlatNode) {
  if (isChecked(item.key)) return false
  const descendants = item.allKeys.slice(1)
  return descendants.some(key => isChecked(key))
}

function toggleCheck(item: FlatNode) {
  if (item.disabled) return
  const checked = isChecked(item.key)
  const set = new Set(internalChecked.value)
  if (checked) {
    item.allKeys.forEach(key => set.delete(key))
  } else {
    item.allKeys.forEach(key => set.add(key))
  }
  internalChecked.value = [...set]
  emit('check', item.node, !checked)
}

function onClick(item: FlatNode) {
  if (!selectable || item.disabled) return
  emit('nodeClick', item.node, item)
}

function isSelected(key: RValueOrKey) {
  return selectedKeys.some(item => String(item) === String(key))
}
</script>

<template>
  <div class="r-tree" role="tree">
    <div
      v-for="item in flatNodes"
      :key="keyOf(item.key)"
      class="r-tree-node"
      :class="{ 'is-selected': isSelected(item.key), 'is-disabled': item.disabled }"
      :style="{ paddingInlineStart: `${item.depth * indent}px` }"
      role="treeitem"
      :aria-expanded="item.hasChildren ? item.expanded : undefined"
    >
      <button
        v-if="item.hasChildren"
        type="button"
        class="r-tree-node__toggle"
        aria-label="Toggle"
        @click.stop="toggleExpand(item)"
      >
        <RIcon :icon="ChevronRight" :class="['r-tree-node__arrow', { 'is-expanded': item.expanded }]" />
      </button>
      <span v-else class="r-tree-node__spacer"></span>
      <input
        v-if="checkable"
        type="checkbox"
        class="r-tree-node__checkbox"
        :checked="isChecked(item.key)"
        :indeterminate.prop="isIndeterminate(item)"
        :disabled="item.disabled"
        @change="toggleCheck(item)"
      >
      <span class="r-tree-node__label" @click="onClick(item)">
        <slot :node="item.node" :data="item.node">{{ item.label }}</slot>
      </span>
    </div>
  </div>
</template>

<style lang="scss">
@use '../common/_reset';

.r-tree {
  &-node {
    display: flex;
    align-items: center;
    gap: 4px;
    padding-block: 2px;
    &.is-selected > .r-tree-node__label {
      text-decoration: underline;
    }
    &.is-disabled {
      opacity: 0.5;
    }
    &__toggle {
      @include reset.button;
      display: inline-flex;
      cursor: pointer;
      color: inherit;
    }
    &__arrow {
      transition: transform 0.15s;
      &.is-expanded {
        transform: rotate(90deg);
      }
    }
    &__spacer {
      inline-size: 1em;
    }
    &__label {
      cursor: pointer;
    }
  }
}
</style>
