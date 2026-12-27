import type { ObjectDirective } from 'vue'

interface InfiniteScrollState {
  callback: () => void,
  disabled: boolean,
  distance: number,
  immediate: boolean,
  delay: number,
  container: HTMLElement | Window,
  timer: ReturnType<typeof setTimeout> | undefined,
  throttleTimer: ReturnType<typeof setTimeout> | undefined,
  check: () => void,
  onScroll: () => void,
}

function parseBoolean(value: unknown, defaultValue: boolean) {
  if (value === undefined || value === null || value === '') return defaultValue
  if (typeof value === 'boolean') return value
  return value !== 'false'
}

function findScrollContainer(el: HTMLElement): HTMLElement | Window {
  const style = window.getComputedStyle(el)
  if (/(auto|scroll|overlay)/.test(style.overflowY) || /(auto|scroll|overlay)/.test(style.overflow)) {
    return el
  }
  let parent = el.parentElement
  while (parent && parent !== document.body && parent !== document.documentElement) {
    const parentStyle = window.getComputedStyle(parent)
    if (/(auto|scroll|overlay)/.test(parentStyle.overflowY) || /(auto|scroll|overlay)/.test(parentStyle.overflow)) {
      return parent
    }
    parent = parent.parentElement
  }
  return window
}

function normalizeState(el: HTMLElement, state: InfiniteScrollState) {
  state.disabled = parseBoolean(el.getAttribute('infinite-scroll-disabled'), false)
  const distance = Number(el.getAttribute('infinite-scroll-distance'))
  state.distance = Number.isFinite(distance) && distance > 0 ? distance : 0
  state.immediate = parseBoolean(el.getAttribute('infinite-scroll-immediate'), true)
  const delay = Number(el.getAttribute('infinite-scroll-delay'))
  state.delay = Number.isFinite(delay) && delay >= 0 ? delay : 200
}

function getScrollMetrics(container: HTMLElement | Window) {
  if (container === window) {
    const doc = document.documentElement
    return {
      scrollTop: window.scrollY || doc.scrollTop || document.body.scrollTop,
      clientHeight: window.innerHeight || doc.clientHeight,
      scrollHeight: doc.scrollHeight,
    }
  }
  const el = container as HTMLElement
  return {
    scrollTop: el.scrollTop,
    clientHeight: el.clientHeight,
    scrollHeight: el.scrollHeight,
  }
}

function createState(el: HTMLElement, callback: () => void): InfiniteScrollState {
  const state: InfiniteScrollState = {
    callback,
    disabled: false,
    distance: 0,
    immediate: true,
    delay: 200,
    container: window,
    timer: undefined,
    throttleTimer: undefined,
    check: () => {},
    onScroll: () => {},
  }

  state.check = () => {
    if (state.disabled) return
    const { scrollTop, clientHeight, scrollHeight } = getScrollMetrics(state.container)
    const isBottom = scrollHeight - scrollTop - clientHeight <= state.distance + 1
    if (!isBottom) return
    if (state.throttleTimer) return
    state.callback()
    if (state.delay > 0) {
      state.throttleTimer = setTimeout(() => {
        state.throttleTimer = undefined
      }, state.delay)
    }
  }

  state.onScroll = () => {
    if (state.timer) clearTimeout(state.timer)
    state.timer = setTimeout(() => {
      state.timer = undefined
      state.check()
    }, 16)
  }

  return state
}

function scheduleCheck(state: InfiniteScrollState) {
  if (state.disabled || !state.immediate) return
  setTimeout(() => {
    if (state.disabled) return
    state.check()
  }, 0)
}

const states = new WeakMap<HTMLElement, InfiniteScrollState>()

export const vInfiniteScroll: ObjectDirective<HTMLElement, () => void> = {
  mounted(el, binding) {
    const callback = typeof binding.value === 'function' ? binding.value : () => {}
    const state = createState(el, callback)
    normalizeState(el, state)
    state.container = findScrollContainer(el)
    state.container.addEventListener('scroll', state.onScroll, { passive: true })
    states.set(el, state)
    scheduleCheck(state)
  },
  updated(el, binding) {
    const state = states.get(el)
    if (!state) return
    state.callback = typeof binding.value === 'function' ? binding.value : state.callback
    normalizeState(el, state)
    scheduleCheck(state)
  },
  unmounted(el) {
    const state = states.get(el)
    if (!state) return
    if (state.timer) clearTimeout(state.timer)
    if (state.throttleTimer) clearTimeout(state.throttleTimer)
    state.container.removeEventListener('scroll', state.onScroll)
    states.delete(el)
  },
}

export default vInfiniteScroll
