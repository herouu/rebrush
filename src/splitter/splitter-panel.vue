<script lang="ts" setup>
import '../common/style.scss'
import { useSlots } from 'vue'
import type { ListItemProps } from '../common/list'
import { useListItem } from '../common/list'
import { panelsInjection } from './utils'

defineOptions({
  name: 'RSplitterPanel',
  render: () => {},
})

const {
  collapsible = false,
  max,
  min,
  rIndex,
  resizable = true,
  size,
} = defineProps<{
  /** Whether the panel can be collapsed. */
  collapsible?: boolean,
  /** Maximum size of the panel. */
  max?: number | string,
  /** Minimum size of the panel. */
  min?: number | string,
  /** Whether the panel is resizable. */
  resizable?: boolean,
  /** Initial size of the panel. */
  size?: number | string,
} & ListItemProps>()

defineSlots<{
  /** Content of the splitter panel. */
  default?: (props: {}) => any,
}>()

const slots = useSlots()

useListItem(panelsInjection, () => ({
  props: {
    size,
    min,
    max,
    resizable,
    collapsible,
  },
  slots,
  rIndex,
}))
</script>
