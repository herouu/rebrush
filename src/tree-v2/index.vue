<script lang="ts" setup>
import '../common/style.scss'
import { ChevronRight } from 'lucide'
import { computed, ref, useTemplateRef, watch } from 'vue'
import type { RValueOrKey } from '../common/key'
import { keyOf } from '../common/key'
import { useLocal } from '../common/utils'
import RIcon from '../icon/index.vue'
import type { TreeNode } from '../tree/utils'

defineOptions({
  name: 'RTreeV2',
})

const {
  cache = 4,
  checkable = false,
  data = [],
  defaultExpandedKeys = [],
  emptyText = 'No data',
  expandOnClickNode = true,
  expandedKeys,
  filterValue,
  height = 300,
  highlightCurrent = false,
  indent = 16,
  itemSize = 26,
  modelValue,
  props: nodeProps = {},
  selectable = true,
  showCheckbox = false,
} = defineProps<{
  /**
   * Number of extra nodes rendered outside the visible viewport.
   * @default 4
   */
  cache?: number,
  /** Whether nodes can be checked. Alias of `showCheckbox`. */
  checkable?: boolean,
  /** Tree data. */
  data?: TreeNode[],
  /** Keys of nodes expanded by default. */
  defaultExpandedKeys?: RValueOrKey[],
  /**
   * Text displayed when there is no data.
   * @default 'No data'
   */
  emptyText?: string,
  /**
   * Whether clicking a node label toggles its expanded state.
   * @default true
   */
  expandOnClickNode?: boolean,
  /** Expanded node keys. */
  expandedKeys?: RValueOrKey[],
  /** Filter text used to filter visible nodes. */
  filterValue?: string,
  /**
   * Height of the tree in pixels.
   * @default 300
   */
  height?: number,
  /** Whether to highlight the selected node. */
  highlightCurrent?: boolean,
  /**
   * Horizontal indentation of each level in pixels.
   * @default 16
   */
  indent?: number,
  /**
   * Height of each tree node in pixels.
   * @default 26
   */
  itemSize?: number,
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
  /** Whether nodes can be checked. */
  showCheckbox?: boolean,
}>()

const emit = defineEmits<{
  /** Callback function triggered when a node is checked. */
  (event: 'check', data: TreeNode, checked: boolean): void,
  /** Callback function triggered when a node is clicked. */
  (event: 'node-click', data: TreeNode, node: unknown): void,
  /** Callback function triggered when a node is collapsed. */
  (event: 'node-collapse', data: TreeNode, node: unknown): void,
  /** Callback function triggered when a node is expanded. */
  (event: 'node-expand', data: TreeNode, node: unknown): void,
  /** Callback function triggered when the checked keys are changed. */
  (event: 'update:modelValue', value: typeof modelValue): void,
  /** Callback function triggered when the expanded keys are changed. */
  (event: 'update:expandedKeys', value: typeof expandedKeys): void,
}>()

defineSlots<{
  /** Custom content of the tree node. */
  default?: (props: { node: TreeNode, data: TreeNode }) => any,
  /** Custom content when there is no data. */
  empty?: (props: {}) => any,
}>()

const field = computed(() => ({
  label: nodeProps?.label ?? 'label',
  children: nodeProps?.children ?? 'children',
  key: nodeProps?.key ?? 'key',
  disabled: nodeProps?.disabled ?? 'disabled',
}))

const isCheckable = computed(() => showCheckbox || checkable)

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

const expandedSet = ref(new Set<RValueOrKey>(expandedKeys ?? defaultExpandedKeys))

watch(() => expandedKeys, value => {
  if (value) expandedSet.value = new Set(value)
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
  ancestors: RValueOrKey[],
}

function subtreeMatches(node: TreeNode): boolean {
  const filter = filterValue?.trim().toLowerCase()
  if (!filter) return true
  if (getLabel(node).toLowerCase().includes(filter)) return true
  return getChildren(node).some(child => subtreeMatches(child))
}

const flatNodes = computed<FlatNode[]>(() => {
  const result: FlatNode[] = []
  const filter = filterValue?.trim().toLowerCase()
  const walk = (nodes: TreeNode[], depth: number, prefix: string, ancestors: RValueOrKey[]) => {
    nodes.forEach((node, index) => {
      const path = prefix ? `${prefix}/${index}` : String(index)
      const key = getNodeKey(node, path)
      const children = getChildren(node)
      const hasChildren = children.length > 0
      const matchesFilter = !filter || subtreeMatches(node)
      if (!matchesFilter) return
      const forceExpanded = Boolean(filter) && hasChildren && children.some(child => subtreeMatches(child))
      const expanded = forceExpanded || expandedSet.value.has(key)
      result.push({
        node,
        key,
        label: getLabel(node),
        depth,
        hasChildren,
        expanded,
        disabled: isNodeDisabled(node),
        allKeys: [key, ...collectAllKeys(children, path)],
        ancestors,
      })
      if (hasChildren && expanded) {
        walk(children, depth + 1, path, [...ancestors, key])
      }
    })
  }
  walk(data, 0, '', [])
  return result
})

const scroller = useTemplateRef<HTMLElement>('scroller')
const scrollTop = ref(0)

const totalHeight = computed(() => flatNodes.value.length * itemSize)

const startIndex = computed(() => {
  return Math.max(0, Math.floor(scrollTop.value / itemSize) - cache)
})

const endIndex = computed(() => {
  return Math.min(
    flatNodes.value.length,
    Math.ceil((scrollTop.value + height) / itemSize) + cache,
  )
})

const visibleNodes = computed(() => {
  return flatNodes.value.slice(startIndex.value, endIndex.value).map((item, offset) => ({
    item,
    index: startIndex.value + offset,
  }))
})

watch([() => filterValue, () => data, height], () => {
  scrollTop.value = 0
  if (scroller.value) scroller.value.scrollTop = 0
})

function onScroll(event: Event) {
  scrollTop.value = (event.target as HTMLElement).scrollTop
}

function toggleExpand(item: FlatNode) {
  if (item.disabled) return
  const next = new Set(expandedSet.value)
  if (expandedSet.value.has(item.key)) {
    next.delete(item.key)
  } else {
    next.add(item.key)
  }
  expandedSet.value = next
  emit('update:expandedKeys', [...next])
  if (item.expanded) {
    emit('node-collapse', item.node, item)
  } else {
    emit('node-expand', item.node, item)
  }
}

function isChecked(key: RValueOrKey) {
  return internalChecked.value.some(item => keyOf(item) === keyOf(key))
}

function isIndeterminate(item: FlatNode) {
  if (isChecked(item.key)) return false
  const descendants = item.allKeys.slice(1)
  return descendants.some(key => isChecked(key))
}

function toggleCheck(item: FlatNode) {
  if (item.disabled) return
  const checked = isChecked(item.key)
  const set = new Set(internalChecked.value.map(key => keyOf(key)))
  if (checked) {
    item.allKeys.forEach(key => set.delete(keyOf(key)))
  } else {
    item.allKeys.forEach(key => set.add(keyOf(key)))
  }
  const extraKeys = internalChecked.value.filter(key => {
    return set.has(keyOf(key)) && !item.allKeys.some(itemKey => keyOf(itemKey) === keyOf(key))
  })
  const rawKeys = [...item.allKeys.filter(key => set.has(keyOf(key))), ...extraKeys]
  internalChecked.value = rawKeys
  emit('check', item.node, !checked)
}

function onClick(item: FlatNode) {
  if (item.disabled) return
  if (selectable) emit('node-click', item.node, item)
  if (expandOnClickNode && item.hasChildren) toggleExpand(item)
}

defineExpose({
  scrollToTop() {
    scrollTop.value = 0
    if (scroller.value) scroller.value.scrollTop = 0
  },
})
</script>

<template>
  <div class="r-tree-v2" :style="{ height: `${height}px` }" role="tree">
    <div
      ref="scroller"
      class="r-tree-v2__scroller"
      @scroll="onScroll"
    >
      <div v-if="!flatNodes.length" class="r-tree-v2__empty" :style="{ height: `${height}px` }">
        <slot name="empty">{{ emptyText }}</slot>
      </div>
      <div v-else class="r-tree-v2__list" :style="{ height: `${totalHeight}px` }">
        <div
          v-for="{ item, index } in visibleNodes"
          :key="keyOf(item.key)"
          :class="[
            'r-tree-node',
            {
              'is-disabled': item.disabled,
              'is-expanded': item.expanded,
              'is-highlighted': highlightCurrent && isChecked(item.key),
            },
          ]"
          :style="{
            paddingInlineStart: `${item.depth * indent + 4}px`,
            height: `${itemSize}px`,
            transform: `translateY(${index * itemSize}px)`,
          }"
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
            v-if="isCheckable"
            type="checkbox"
            class="r-tree-node__checkbox"
            :checked="isChecked(item.key)"
            :indeterminate.prop="isIndeterminate(item)"
            :disabled="item.disabled"
            @click.stop
            @change="toggleCheck(item)"
          >
          <span class="r-tree-node__label" @click="onClick(item)">
            <slot :node="item.node" :data="item.node">{{ item.label }}</slot>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
@use '../common/_reset';

.r-tree-v2 {
  position: relative;
  box-sizing: border-box;
  inline-size: 100%;
  border: var(--r-common-stroke-width) solid var(--r-common-color);
  color: var(--r-common-color);
  background: var(--r-common-background-color);
  &__scroller {
    block-size: 100%;
    overflow: auto;
    scrollbar-width: thin;
  }
  &__list {
    position: relative;
  }
  &__empty {
    display: flex;
    justify-content: center;
    align-items: center;
    color: var(--r-common-comment-color);
  }
  .r-tree-node {
    position: absolute;
    inset-block-start: 0;
    inset-inline: 0;
    display: flex;
    gap: 4px;
    align-items: center;
    box-sizing: border-box;
    padding-inline-end: 8px;
    cursor: pointer;
    &:hover {
      background: color-mix(in srgb, var(--r-common-color) 8%, transparent);
    }
    &.is-disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    &__toggle {
      @include reset.button;
      display: inline-flex;
      align-items: center;
      color: inherit;
      cursor: pointer;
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
      white-space: nowrap;
      text-overflow: ellipsis;
      overflow: hidden;
    }
    &.is-highlighted > .r-tree-node__label {
      color: var(--r-common-primary-color);
      text-decoration: underline;
    }
  }
}
</style>
