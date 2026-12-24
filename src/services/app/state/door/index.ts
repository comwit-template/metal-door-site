'use client'

export * from './types'

import { create } from '@comwit/state'
import { pickActions } from './actions/pick'
import { door } from './model'
import type { DoorActions, DoorState } from './types'

export const useDoorState = create<DoorState, DoorActions>(door, { actions: [pickActions] })
