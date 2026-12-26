import { model } from '@comwit/state'
import type { DoorState } from './types'

export const door = model<DoorState>({ spec: null, kind: '' })
