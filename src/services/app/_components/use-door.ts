'use client'

import { useSyncExternalStore } from 'react'
import { lookOf } from '@/lib/site'
import { useDoorState } from '@/services/app/state/door'
import { useContent } from './use-content'

const never = () => () => {}

/** 손님이 고르고 있는 문. 아직 고르지 않았으면 관리자가 정한 처음 문을 보여 준다. */
export function useDoor() {
  const { door: options } = useContent()
  const state = useDoorState((s) => ({ spec: s.spec, kind: s.kind, actions: s.actions }))
  // 화면 조각마다 서버가 그린 모습과 맞춘 뒤에 이 탭에 남은 문을 보여 준다.
  const hydrated = useSyncExternalStore(never, () => true, () => false)
  const picked = hydrated && state.spec ? lookOf(state.spec, options) : null
  return {
    options,
    kind: picked ? state.kind : '',
    isPicked: picked !== null,
    spec: picked ? state.spec! : options.start,
    look: picked ?? lookOf(options.start, options)!,
    actions: state.actions,
  }
}
