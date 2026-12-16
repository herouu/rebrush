<script lang="ts" setup>
import '../common/style.scss'
import { useSlots } from 'vue'
import type { ListItemProps } from '../common/list'
import { useListItem } from '../common/list'
import { stepsInjection } from './utils'

defineOptions({
  name: 'RTourStep',
  render: () => {},
})

const {
  description,
  placement = 'bottom',
  rIndex,
  target,
  title,
} = defineProps<{
  /** Description of the tour step. */
  description?: string,
  /**
   * Placement of the tour step relative to the target.
   * @default 'bottom'
   */
  placement?: 'top' | 'bottom' | 'left' | 'right',
  /** CSS selector or identifier of the target element. */
  target?: string,
  /** Title of the tour step. */
  title?: string,
} & ListItemProps>()

defineSlots<{
  /** Content of the tour step. */
  default?: (props: {}) => any,
  /** Description of the tour step. */
  description?: (props: {}) => any,
  /** Title of the tour step. */
  title?: (props: {}) => any,
}>()

const slots = useSlots()

useListItem(stepsInjection, () => ({
  props: {
    target,
    title,
    description,
    placement,
  },
  slots,
  rIndex,
}))
</script>
