import type { RValueOrKey } from '../common/key'

export interface CascaderOption {
  value: RValueOrKey,
  label?: string,
  disabled?: boolean,
  children?: CascaderOption[],
}

export function findCascaderPath(options: CascaderOption[], value: RValueOrKey, path: RValueOrKey[] = []): RValueOrKey[] | undefined {
  for (const option of options) {
    const nextPath = path.concat(option.value)
    if (String(option.value) === String(value)) return nextPath
    if (option.children) {
      const found = findCascaderPath(option.children, value, nextPath)
      if (found) return found
    }
  }
}

export function findCascaderLabel(options: CascaderOption[], value: RValueOrKey): string | undefined {
  for (const option of options) {
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    if (String(option.value) === String(value)) return option.label ?? String(option.value)
    if (option.children) {
      const found = findCascaderLabel(option.children, value)
      if (found !== undefined) return found
    }
  }
}
