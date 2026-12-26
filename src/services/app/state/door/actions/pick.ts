import { action } from '@comwit/state'
import type { DoorSpec } from '@/lib/site'
import { keepDoor, keptDoor } from '@/lib/site/kept-door'
import { door } from '../model'
import type { DoorActions } from '../types'

export const pickActions = action<DoorActions>(({ state }) => {
  class PickActions {
    private model = state(door)

    put(spec: DoorSpec, kind = this.model.kind) {
      this.model.spec = spec
      this.model.kind = kind
      keepDoor(spec, kind)
    }
    clear() {
      this.model.spec = null
      this.model.kind = ''
      keepDoor(null)
    }
    restore() {
      if (this.model.spec) return
      const saved = keptDoor()
      if (saved) {
        this.model.spec = saved.spec
        this.model.kind = saved.kind
      }
    }
  }
  return new PickActions()
})
