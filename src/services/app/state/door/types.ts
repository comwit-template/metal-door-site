import type { DoorSpec } from '@/lib/site'

export type DoorState = {
  /** 손님이 고른 문. 아직 아무것도 고르지 않았으면 null. */
  spec: DoorSpec | null
  kind: string
}
export type DoorActions = {
  put(spec: DoorSpec, kind?: string): void
  clear(): void
  /** 이 탭에서 고르던 문을 새로고침한 뒤에도 이어 간다. */
  restore(): void
}
