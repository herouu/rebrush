import type { InjectionKey } from 'vue'
import type { ComponentSlots } from '../common/renderable'
import type RSplitterPanel from './splitter-panel.vue'

export interface SplitterPanelData {
  props: {
    size?: number | string,
    min?: number | string,
    max?: number | string,
    resizable?: boolean,
    collapsible?: boolean,
  },
  slots: ComponentSlots<typeof RSplitterPanel>,
}

export const panelsInjection: InjectionKey<SplitterPanelData[]> = Symbol('RSplitter#panels')
