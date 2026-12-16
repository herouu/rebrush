<script lang="ts" setup>
import '../common/style.scss'
import { useSlots } from 'vue'
import type { ListItemProps } from '../common/list'
import { useListItem } from '../common/list'
import { stepsInjection } from './utils'

defineOptions({
  name: 'RStep',
  render: () => {},
})

const {
  description,
  rIndex,
  status,
  title,
} = defineProps<{
  /** Description of the step. */
  description?: string,
  /** Status of the step. */
  status?: 'wait' | 'process' | 'finish' | 'error' | 'success',
  /** Title of the step. */
  title?: string,
} & ListItemProps>()

defineSlots<{
  /** Content of the step. */
  default?: (props: {}) => any,
  /** Description of the step. */
  description?: (props: {}) => any,
  /** Custom icon of the step. */
  icon?: (props: {}) => any,
  /** Title of the step. */
  title?: (props: {}) => any,
}>()

const slots = useSlots()

useListItem(stepsInjection, () => ({
  props: {
    title,
    description,
    status,
  },
  slots,
  rIndex,
}))
</script>
