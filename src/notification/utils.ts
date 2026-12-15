import type { InjectionKey } from 'vue'
import { inject } from 'vue'
import type { ComponentProps, ComponentRenderable, SlotsLike } from '../common/renderable'
import { toSlotsLike } from '../common/renderable'
import type RNotification from './index.vue'

export interface NotificationItemData {
  id: string,
  slots: SlotsLike<typeof RNotification>,
  props?: ComponentProps<typeof RNotification>,
}

export const itemsInjection: InjectionKey<NotificationItemData[]> = Symbol('RNotificationProvider#items')

let base = 0n
const generateId = () => String(++base)

export function useNotification() {
  const items = inject(itemsInjection, undefined)
  return function (
    renderable: ComponentRenderable<typeof RNotification>,
    props?: NotificationItemData['props'],
  ) {
    if (!items) return
    items.unshift({
      id: generateId(),
      slots: toSlotsLike(renderable),
      props,
    })
  }
}

export interface NotificationOptions {
  title?: string,
  message?: string,
  type?: 'info' | 'success' | 'warning' | 'error',
  duration?: number,
  closable?: boolean,
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left',
}

export function useNotificationApi() {
  const notify = useNotification()
  return {
    notify,
    info: (options: NotificationOptions) => notify(options.message ?? '', { ...options, type: 'info' }),
    success: (options: NotificationOptions) => notify(options.message ?? '', { ...options, type: 'success' }),
    warning: (options: NotificationOptions) => notify(options.message ?? '', { ...options, type: 'warning' }),
    error: (options: NotificationOptions) => notify(options.message ?? '', { ...options, type: 'error' }),
  }
}
