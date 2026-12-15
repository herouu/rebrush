<script lang="ts" setup>
import '../common/style.scss'
import { ArrowLeft, ArrowRight } from 'lucide'
import { computed, ref } from 'vue'
import RButton from '../button/index.vue'
import type { RValueOrKey } from '../common/key'
import { keyOf } from '../common/key'
import { useLocal } from '../common/utils'
import RIcon from '../icon/index.vue'
import type { TransferItem } from './utils'

defineOptions({
  name: 'RTransfer',
})

const {
  data = [],
  filterable = false,
  filterPlaceholder = 'Enter keyword',
  modelValue,
  titles = ['Source', 'Target'],
} = defineProps<{
  /** Source data of the transfer. */
  data?: TransferItem[],
  /** Whether to enable filtering. */
  filterable?: boolean,
  /** Placeholder of the filter inputs. */
  filterPlaceholder?: string,
  /** Keys of the items in the right panel. */
  modelValue?: RValueOrKey[],
  /** Titles of the left and right panels. */
  titles?: [string, string],
}>()

const emit = defineEmits<{
  /** Callback function triggered when the value is changed. */
  (event: 'update:modelValue', value: typeof modelValue): void,
  /** Callback function triggered when items are moved. */
  (event: 'change', value: (RValueOrKey[] | undefined), direction: 'left' | 'right', movedKeys: RValueOrKey[]): void,
}>()

const internalValue = useLocal({
  get: () => modelValue ?? [],
  set: value => {
    emit('update:modelValue', value)
  },
})

const leftKeyword = ref('')
const rightKeyword = ref('')
const leftChecked = ref<RValueOrKey[]>([])
const rightChecked = ref<RValueOrKey[]>([])

const targetSet = computed(() => new Set(internalValue.value.map(keyOf)))

const sourceItems = computed(() => data.filter(item => !targetSet.value.has(keyOf(item.key))))
const targetItems = computed(() => data.filter(item => targetSet.value.has(keyOf(item.key))))

function filterItems(items: TransferItem[], keyword: string) {
  if (!keyword) return items
  const lowered = keyword.toLowerCase()
  return items.filter(item => (item.label ?? keyOf(item.key)).toLowerCase().includes(lowered))
}

const filteredSource = computed(() => filterItems(sourceItems.value, leftKeyword.value))
const filteredTarget = computed(() => filterItems(targetItems.value, rightKeyword.value))

const leftAllChecked = computed(() => {
  const selectable = filteredSource.value.filter(item => !item.disabled)
  return selectable.length > 0 && selectable.every(item => leftChecked.value.some(key => keyOf(key) === keyOf(item.key)))
})

const rightAllChecked = computed(() => {
  const selectable = filteredTarget.value.filter(item => !item.disabled)
  return selectable.length > 0 && selectable.every(item => rightChecked.value.some(key => keyOf(key) === keyOf(item.key)))
})

function isChecked(keys: RValueOrKey[], key: RValueOrKey) {
  return keys.some(item => keyOf(item) === keyOf(key))
}

function toggleChecked(keys: RValueOrKey[], key: RValueOrKey, checked: boolean) {
  const index = keys.findIndex(item => keyOf(item) === keyOf(key))
  if (checked && index === -1) {
    keys.push(key)
  } else if (!checked && index !== -1) {
    keys.splice(index, 1)
  }
}

function toggleAll(side: 'left' | 'right', checked: boolean) {
  const items = side === 'left' ? filteredSource.value : filteredTarget.value
  const keys = side === 'left' ? leftChecked : rightChecked
  if (checked) {
    items.forEach(item => {
      if (!item.disabled && !keys.value.some(key => keyOf(key) === keyOf(item.key))) {
        keys.value.push(item.key)
      }
    })
  } else {
    keys.value = []
  }
}

function move(direction: 'left' | 'right') {
  const checked = direction === 'right' ? leftChecked.value : rightChecked.value
  const pool = direction === 'right' ? sourceItems.value : targetItems.value
  const movedKeys = checked.filter(key => pool.some(item => keyOf(item.key) === keyOf(key) && !item.disabled))
  if (!movedKeys.length) return
  const movedSet = new Set(movedKeys.map(keyOf))
  const next = direction === 'right'
    ? internalValue.value.concat(movedKeys.filter(key => !internalValue.value.some(item => keyOf(item) === keyOf(key))))
    : internalValue.value.filter(key => !movedSet.has(keyOf(key)))
  internalValue.value = next
  emit('change', next, direction, movedKeys)
  if (direction === 'right') {
    leftChecked.value = []
  } else {
    rightChecked.value = []
  }
}
</script>

<template>
  <div class="r-transfer">
    <div class="r-transfer__panel">
      <header class="r-transfer__header">
        <label class="r-transfer__check">
          <input type="checkbox" :checked="leftAllChecked" @change="toggleAll('left', ($event.target as HTMLInputElement).checked)">
        </label>
        <span class="r-transfer__title">{{ titles[0] }}</span>
      </header>
      <div v-if="filterable" class="r-transfer__filter">
        <input v-model="leftKeyword" type="text" :placeholder="filterPlaceholder">
      </div>
      <ul class="r-transfer__list">
        <li v-for="item in filteredSource" :key="keyOf(item.key)" class="r-transfer__item" :class="{ 'is-disabled': item.disabled }">
          <label class="r-transfer__check">
            <input
              type="checkbox"
              :checked="isChecked(leftChecked, item.key)"
              :disabled="item.disabled"
              @change="toggleChecked(leftChecked, item.key, ($event.target as HTMLInputElement).checked)"
            >
            <span>{{ item.label ?? item.key }}</span>
          </label>
        </li>
      </ul>
    </div>
    <div class="r-transfer__actions">
      <RButton :disabled="!leftChecked.length" aria-label="Move left" @click="move('left')">
        <RIcon :icon="ArrowLeft" />
      </RButton>
      <RButton :disabled="!rightChecked.length" aria-label="Move right" @click="move('right')">
        <RIcon :icon="ArrowRight" />
      </RButton>
    </div>
    <div class="r-transfer__panel">
      <header class="r-transfer__header">
        <label class="r-transfer__check">
          <input type="checkbox" :checked="rightAllChecked" @change="toggleAll('right', ($event.target as HTMLInputElement).checked)">
        </label>
        <span class="r-transfer__title">{{ titles[1] }}</span>
      </header>
      <div v-if="filterable" class="r-transfer__filter">
        <input v-model="rightKeyword" type="text" :placeholder="filterPlaceholder">
      </div>
      <ul class="r-transfer__list">
        <li v-for="item in filteredTarget" :key="keyOf(item.key)" class="r-transfer__item" :class="{ 'is-disabled': item.disabled }">
          <label class="r-transfer__check">
            <input
              type="checkbox"
              :checked="isChecked(rightChecked, item.key)"
              :disabled="item.disabled"
              @change="toggleChecked(rightChecked, item.key, ($event.target as HTMLInputElement).checked)"
            >
            <span>{{ item.label ?? item.key }}</span>
          </label>
        </li>
      </ul>
    </div>
  </div>
</template>

<style lang="scss">
.r-transfer {
  display: flex;
  align-items: stretch;
  gap: 8px;
  &__panel {
    inline-size: 200px;
    border: 1px solid var(--r-common-color);
  }
  &__header {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 4px 8px;
    border-block-end: 1px solid var(--r-common-color);
  }
  &__check {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
  }
  &__list {
    margin: 0;
    padding: 4px;
    list-style: none;
    min-block-size: 160px;
    max-block-size: 240px;
    overflow: auto;
  }
  &__item.is-disabled {
    opacity: 0.5;
  }
  &__filter input {
    box-sizing: border-box;
    inline-size: 100%;
    border: none;
    border-block-end: 1px solid var(--r-common-color);
    background: transparent;
    padding: 4px 8px;
    color: inherit;
    font: inherit;
  }
  &__actions {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 8px;
  }
}
</style>
