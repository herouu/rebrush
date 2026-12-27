<script lang="ts" setup>
import '../common/style.scss'
import type { CSSProperties } from 'vue'
import { computed, ref, useTemplateRef } from 'vue'

defineOptions({
  name: 'RTableV2',
})

interface TableColumn {
  key?: string | number,
  dataKey?: string | number,
  title?: string,
  width?: number,
  minWidth?: number,
  align?: 'left' | 'center' | 'right',
  className?: string,
  [key: string]: unknown,
}

type TableRow = Record<string, unknown>

const {
  cache = 2,
  columns = [],
  data = [],
  emptyText = 'No Data',
  headerHeight = 40,
  height = 400,
  rowHeight = 50,
  rowKey = 'id',
  width,
} = defineProps<{
  /**
   * Number of extra rows rendered outside the visible viewport.
   * @default 2
   */
  cache?: number,
  /** Columns of the table. */
  columns?: TableColumn[],
  /** Data of the table. */
  data?: TableRow[],
  /**
   * Text displayed when there is no data.
   * @default 'No Data'
   */
  emptyText?: string,
  /**
   * Height of the table header in pixels.
   * @default 40
   */
  headerHeight?: number,
  /**
   * Height of the table in pixels.
   * @default 400
   */
  height?: number,
  /**
   * Height of each row in pixels.
   * @default 50
   */
  rowHeight?: number,
  /**
   * Key or getter used to identify each row.
   * @default 'id'
   */
  rowKey?: string | ((row: TableRow, index: number) => string | number),
  /** Total width of the table in pixels. */
  width?: number,
}>()

const emit = defineEmits<{
  /** Callback function triggered when a row is clicked. */
  (event: 'row-click', rowData: TableRow, rowIndex: number, mouseEvent: MouseEvent): void,
  /** Callback function triggered when the table is scrolled. */
  (event: 'scroll', payload: { scrollLeft: number, scrollTop: number }): void,
}>()

defineSlots<{
  /** Custom content of body cells. */
  cell?: (props: { rowData: TableRow, column: TableColumn, rowIndex: number, cellIndex: number }) => any,
  /** Custom content when there is no data. */
  empty?: (props: {}) => any,
  /** Custom content of header cells. */
  header?: (props: { column: TableColumn, columnIndex: number }) => any,
}>()

const scroller = useTemplateRef<HTMLElement>('scroller')
const scrollTop = ref(0)
const scrollLeft = ref(0)

function columnWidth(column: TableColumn) {
  return column.width ?? column.minWidth ?? 120
}

const totalWidth = computed(() => {
  const computedWidth = columns.reduce((sum, column) => sum + columnWidth(column), 0)
  return Math.max(width ?? 0, computedWidth)
})

const totalHeight = computed(() => data.length * rowHeight)

const startIndex = computed(() => {
  return Math.max(0, Math.floor(scrollTop.value / rowHeight) - cache)
})

const endIndex = computed(() => {
  const viewport = Math.max(height - headerHeight, rowHeight)
  return Math.min(
    data.length,
    Math.ceil((scrollTop.value + viewport) / rowHeight) + cache,
  )
})

const visibleRows = computed(() => {
  return data.slice(startIndex.value, endIndex.value).map((row, offset) => ({
    row,
    index: startIndex.value + offset,
  }))
})

function getRowKey(row: TableRow, index: number): string | number {
  if (typeof rowKey === 'function') return rowKey(row, index)
  const value = row[rowKey]
  if (value === undefined || value === null) return index
  return typeof value === 'number' || typeof value === 'string' ? value : String(value)
}

function columnStyle(column: TableColumn): CSSProperties {
  return {
    inlineSize: `${columnWidth(column)}px`,
    justifyContent: column.align === 'center' ? 'center' : column.align === 'right' ? 'flex-end' : 'flex-start',
    textAlign: column.align ?? 'left',
  }
}

function onScroll(event: Event) {
  const target = event.target as HTMLElement
  scrollTop.value = target.scrollTop
  scrollLeft.value = target.scrollLeft
  emit('scroll', { scrollLeft: target.scrollLeft, scrollTop: target.scrollTop })
}

function scrollTo(options: { left?: number, top?: number } | number, top?: number) {
  const el = scroller.value
  if (!el) return
  if (typeof options === 'number') {
    el.scrollLeft = options
    if (top !== undefined) el.scrollTop = top
  } else {
    if (options.left !== undefined) el.scrollLeft = options.left
    if (options.top !== undefined) el.scrollTop = options.top
  }
}

function scrollToTop(top = 0) {
  scrollTo({ top })
}

function scrollToRow(index: number, strategy: 'auto' | 'start' | 'center' | 'end' = 'auto') {
  const el = scroller.value
  if (!el) return
  const targetTop = index * rowHeight
  const viewport = Math.max(height - headerHeight, rowHeight)
  if (targetTop >= el.scrollTop && targetTop + rowHeight <= el.scrollTop + viewport && strategy === 'auto') {
    return
  }
  if (strategy === 'start') {
    el.scrollTop = targetTop
  } else if (strategy === 'center') {
    el.scrollTop = targetTop - (viewport - rowHeight) / 2
  } else if (strategy === 'end') {
    el.scrollTop = targetTop - viewport + rowHeight
  } else if (targetTop < el.scrollTop) {
    el.scrollTop = targetTop
  } else {
    el.scrollTop = targetTop - viewport + rowHeight
  }
}

defineExpose({
  scrollTo,
  scrollToRow,
  scrollToTop,
})
</script>

<template>
  <div
    class="r-table-v2"
    :style="{ width: width ? `${width}px` : '100%' }"
  >
    <div
      ref="scroller"
      class="r-table-v2__scroller"
      :style="{ height: `${height}px` }"
      @scroll="onScroll"
    >
      <div class="r-table-v2__inner" :style="{ minWidth: `${totalWidth}px` }">
        <div
          class="r-table-v2__header"
          :style="{ height: `${headerHeight}px` }"
        >
          <div
            v-for="(column, columnIndex) in columns"
            :key="column.key ?? column.dataKey ?? columnIndex"
            :class="['r-table-v2__header-cell', column.className]"
            :style="columnStyle(column)"
          >
            <slot name="header" :column="column" :columnIndex="columnIndex">
              {{ column.title ?? column.dataKey ?? '' }}
            </slot>
          </div>
        </div>
        <div
          v-if="!data.length"
          class="r-table-v2__empty"
          :style="{ height: `${Math.max(height - headerHeight, rowHeight)}px` }"
        >
          <slot name="empty">{{ emptyText }}</slot>
        </div>
        <div
          v-else
          class="r-table-v2__body"
          :style="{ height: `${totalHeight}px` }"
        >
          <div
            v-for="{ row, index } in visibleRows"
            :key="getRowKey(row, index)"
            class="r-table-v2__row"
            :style="{ height: `${rowHeight}px`, transform: `translateY(${index * rowHeight}px)` }"
            @click="emit('row-click', row, index, $event)"
          >
            <div
              v-for="(column, columnIndex) in columns"
              :key="column.key ?? column.dataKey ?? columnIndex"
              :class="['r-table-v2__cell', column.className]"
              :style="columnStyle(column)"
            >
              <slot
                name="cell"
                :rowData="row"
                :column="column"
                :rowIndex="index"
                :cellIndex="columnIndex"
              >
                {{ column.dataKey !== undefined ? row[String(column.dataKey)] : undefined }}
              </slot>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.r-table-v2 {
  box-sizing: border-box;
  inline-size: 100%;
  border: var(--r-common-stroke-width) solid var(--r-common-color);
  color: var(--r-common-color);
  background: var(--r-common-background-color);
  &__scroller {
    overflow: auto;
    scrollbar-width: thin;
  }
  &__inner {
    position: relative;
    box-sizing: border-box;
  }
  &__header {
    position: sticky;
    inset-block-start: 0;
    z-index: 2;
    display: flex;
    box-sizing: border-box;
    border-block-end: var(--r-common-stroke-width) solid var(--r-common-color);
    font-weight: bold;
    background: var(--r-common-background-color);
  }
  &__header-cell,
  &__cell {
    display: flex;
    flex: none;
    align-items: center;
    box-sizing: border-box;
    padding-inline: 10px;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }
  &__body {
    position: relative;
  }
  &__row {
    position: absolute;
    inset-block-start: 0;
    inset-inline: 0;
    display: flex;
    box-sizing: border-box;
    border-block-end: var(--r-common-stroke-width) solid color-mix(in srgb, var(--r-common-color) 25%, transparent);
    transition: background-color 0.15s;
    &:hover {
      background: color-mix(in srgb, var(--r-common-color) 8%, transparent);
    }
  }
  &__cell {
    min-inline-size: 0;
  }
  &__empty {
    display: flex;
    justify-content: center;
    align-items: center;
    color: var(--r-common-comment-color);
  }
}
</style>
