import type { InjectionKey } from 'vue'
import type { ComponentSlots } from '../common/renderable'
import type RCarouselItem from './carousel-item.vue'

export interface CarouselItemData {
  label?: string,
  slots: ComponentSlots<typeof RCarouselItem>,
}

export const itemsInjection: InjectionKey<CarouselItemData[]> = Symbol('RCarousel#items')
