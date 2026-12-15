import type { InjectionKey } from 'vue'
import type { ComponentSlots } from '../common/renderable'
import type RTourStep from './tour-step.vue'

export interface TourStepData {
  props: {
    target?: string,
    title?: string,
    description?: string,
    placement: 'top' | 'bottom' | 'left' | 'right',
  },
  slots: ComponentSlots<typeof RTourStep>,
}

export const stepsInjection: InjectionKey<TourStepData[]> = Symbol('RTour#steps')
