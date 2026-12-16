<script lang="ts" setup>
import '../common/style.scss'
import { useSlots } from 'vue'
import type { ListItemProps } from '../common/list'
import { useListItem } from '../common/list'
import { itemsInjection } from './utils'

defineOptions({
  name: 'RCarouselItem',
  render: () => {},
})

const {
  label,
  name,
  rIndex,
} = defineProps<{
  /** Label of the carousel item. */
  label?: string,
  /** Name of the carousel item. */
  name?: string,
} & ListItemProps>()

defineSlots<{
  /** Content of the carousel item. */
  default?: (props: {}) => any,
}>()

const slots = useSlots()

useListItem(itemsInjection, () => ({
  name,
  label,
  slots,
  rIndex,
}))
</script>
