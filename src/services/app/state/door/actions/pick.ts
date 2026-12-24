import { action } from '@comwit/state'
import type { DoorSpec } from '@/lib/site'
import { keepDoor, keptDoor } from '@/lib/site/kept-door'
import { door } from '../model'
import type { DoorActions } from '../types'

export const pickActions = action<DoorActions>(({ state }) => {
  class PickActions {
    private model = state(door)

    put(spec: DoorSpec) {
      this.model.spec = spec
      keepDoor(spec)
    }
    clear() {
      this.model.spec = null
      keepDoor(null)
    }
    restore() {
      if (!this.model.spec) this.model.spec = keptDoor()
    }
  }
  return new PickActions()
})
