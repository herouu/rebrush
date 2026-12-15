import type { InjectionKey } from 'vue'
import type { ComponentSlots } from '../common/renderable'
import type RStep from './step.vue'

export interface StepItemData {
  props: {
    title?: string,
    description?: string,
    status?: 'wait' | 'process' | 'finish' | 'error' | 'success',
  },
  slots: ComponentSlots<typeof RStep>,
}

export const stepsInjection: InjectionKey<StepItemData[]> = Symbol('RSteps#steps')
