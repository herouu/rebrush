import type { RValueOrKey } from '../common/key'

export interface TreeNode {
  key?: RValueOrKey,
  label?: string,
  children?: TreeNode[],
  disabled?: boolean,
  [key: string]: unknown,
}
