import { doorSpecSchema, type DoorSpec } from './door'

/** 고르던 문을 이 탭에만 남긴다. 저장을 막은 브라우저나 미리보기 창에서도 고르기는 되게 오류를 삼킨다. */
const KEY = 'site:door'

export function keepDoor(spec: DoorSpec | null, kind = '') {
  try {
    if (spec) sessionStorage.setItem(KEY, JSON.stringify({ ...spec, kind }))
    else sessionStorage.removeItem(KEY)
  } catch {
    // 새로고침하면 다시 골라야 할 뿐이다.
  }
}

export function keptDoor() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? 'null')
    const spec = doorSpecSchema.safeParse(saved).data
    if (!spec) return null
    return { spec, kind: typeof saved.kind === 'string' ? saved.kind : '' }
  } catch {
    return null
  }
}
