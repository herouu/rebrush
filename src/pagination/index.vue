<script lang="ts" setup>
import '../common/style.scss'
import { ChevronLeft, ChevronRight } from 'lucide'
import { computed } from 'vue'
import { useLocal } from '../common/utils'
import RIcon from '../icon/index.vue'

defineOptions({
  name: 'RPagination',
})

const {
  background = false,
  currentPage = 1,
  disabled = false,
  hideOnSinglePage = false,
  layout = 'prev, pager, next',
  pageSize = 10,
  pageSizes = [10, 20, 30, 40, 50, 100],
  small = false,
  total = 0,
} = defineProps<{
  /** Whether to use background style for page buttons. */
  background?: boolean,
  /** Current page number. */
  currentPage?: number,
  /** Whether to disable the pagination. */
  disabled?: boolean,
  /** Whether to hide the pagination when there is only one page. */
  hideOnSinglePage?: boolean,
  /** Layout of the pagination, separated by commas. */
  layout?: string,
  /** Number of items per page. */
  pageSize?: number,
  /** Available page sizes. */
  pageSizes?: number[],
  /** Whether to use small size. */
  small?: boolean,
  /** Total number of items. */
  total: number,
}>()

const emit = defineEmits<{
  /** Callback function triggered when the current page is changed. */
  (event: 'update:currentPage', value: number): void,
  /** Callback function triggered when the page size is changed. */
  (event: 'update:pageSize', value: number): void,
  /** Callback function triggered when the page size is changed. */
  (event: 'sizeChange', value: number): void,
  /** Callback function triggered when the current page is changed. */
  (event: 'currentChange', value: number): void,
  /** Callback function triggered when the pagination is changed. */
  (event: 'change', currentPage: number, pageSize: number): void,
}>()

const internalSize = useLocal({
  get: () => pageSize,
  set: value => {
    emit('update:pageSize', value)
    emit('sizeChange', value)
    emit('change', internalCurrent.value, value)
  },
})

const internalCurrent = useLocal({
  get: () => currentPage,
  set: value => {
    emit('update:currentPage', value)
    emit('currentChange', value)
    emit('change', value, internalSize.value)
  },
})

const pageCount = computed(() => Math.max(1, Math.ceil(total / internalSize.value)))

const layoutParts = computed(() => layout.split(',').map(part => part.trim()).filter(Boolean))

const pages = computed<(number | 'prev-more' | 'next-more')[]>(() => {
  const count = pageCount.value
  const current = Math.min(Math.max(internalCurrent.value, 1), count)
  if (count <= 7) return Array.from({ length: count }, (_, index) => index + 1)
  const result: (number | 'prev-more' | 'next-more')[] = [1]
  const start = Math.max(2, current - 1)
  const end = Math.min(count - 1, current + 1)
  if (start > 2) result.push('prev-more')
  for (let page = start; page <= end; page += 1) result.push(page)
  if (end < count - 1) result.push('next-more')
  result.push(count)
  return result
})

function go(page: number) {
  if (disabled) return
  const next = Math.min(Math.max(page, 1), pageCount.value)
  if (next !== internalCurrent.value) {
    internalCurrent.value = next
  }
}

function onSizeChange(event: Event) {
  const value = Number((event.target as HTMLSelectElement).value)
  internalSize.value = value
  if (internalCurrent.value > pageCount.value) {
    internalCurrent.value = pageCount.value
  }
}

function onJumper(event: Event) {
  const input = event.target as HTMLInputElement
  if (event.type === 'change') {
    const value = Number(input.value)
    if (Number.isFinite(value)) go(value)
  }
}
</script>

<template>
  <nav
    v-if="!(hideOnSinglePage && pageCount <= 1)"
    class="r-pagination"
    :class="{ 'is-small': small, 'is-background': background, 'is-disabled': disabled }"
    aria-label="Pagination"
  >
    <template v-for="part in layoutParts" :key="part">
      <button
        v-if="part === 'prev'"
        type="button"
        class="r-pagination__button"
        :disabled="disabled || internalCurrent <= 1"
        aria-label="Previous page"
        @click="go(internalCurrent - 1)"
      >
        <RIcon :icon="ChevronLeft" />
      </button>
      <template v-else-if="part === 'pager'">
        <template v-for="page in pages" :key="page">
          <span v-if="typeof page === 'string'" class="r-pagination__more">...</span>
          <button
            v-else
            type="button"
            class="r-pagination__button"
            :class="{ 'is-active': page === internalCurrent }"
            :disabled="disabled"
            :aria-current="page === internalCurrent ? 'page' : undefined"
            @click="go(page)"
          >
            {{ page }}
          </button>
        </template>
      </template>
      <button
        v-else-if="part === 'next'"
        type="button"
        class="r-pagination__button"
        :disabled="disabled || internalCurrent >= pageCount"
        aria-label="Next page"
        @click="go(internalCurrent + 1)"
      >
        <RIcon :icon="ChevronRight" />
      </button>
      <span v-else-if="part === 'total'" class="r-pagination__total">Total {{ total }}</span>
      <select
        v-else-if="part === 'sizes'"
        class="r-pagination__sizes"
        :value="internalSize"
        :disabled="disabled"
        @change="onSizeChange"
      >
        <option v-for="size in pageSizes" :key="size" :value="size">{{ size }} / page</option>
      </select>
      <label v-else-if="part === 'jumper'" class="r-pagination__jumper">
        Go to
        <input
          type="number"
          min="1"
          :max="pageCount"
          :disabled="disabled"
          @change="onJumper"
        >
      </label>
      <span v-else-if="part === 'slot'" class="r-pagination__slot"><slot></slot></span>
    </template>
  </nav>
</template>

<style lang="scss">
@use '../common/_reset';

.r-pagination {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  &__button {
    @include reset.button;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-inline-size: 1.8em;
    block-size: 1.8em;
    padding: 0 4px;
    cursor: pointer;
    color: inherit;
    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
    &.is-active {
      color: var(--r-common-primary-color);
      text-decoration: underline;
    }
  }
  &.is-background &__button {
    background: color-mix(in srgb, var(--r-common-color) 10%, transparent);
  }
  &__more {
    opacity: 0.6;
  }
  &__total {
    margin-inline-end: 4px;
  }
  &__sizes {
    color: inherit;
    background: transparent;
    border: 1px solid var(--r-common-color);
    font: inherit;
  }
  &__jumper input {
    inline-size: 4em;
    color: inherit;
    background: transparent;
    border: none;
    border-block-end: 1px solid var(--r-common-color);
    font: inherit;
  }
  &.is-small {
    font-size: var(--r-common-small-font-size);
  }
}
</style>
