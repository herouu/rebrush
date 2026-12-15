import type { RValueOrKey } from '../common/key'

export interface TransferItem {
  key: RValueOrKey,
  label?: string,
  disabled?: boolean,
}
