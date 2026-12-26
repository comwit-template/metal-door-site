import { expect, it } from 'vitest'
import {
  doorLine,
  doorOptionsSchema,
  doorRows,
  doorSpecSchema,
  leafParts,
  lookOf,
  type DoorOptions,
  type DoorSpec,
} from '@/lib/site'

const image = { url: '/x.webp', width: 10, height: 10 }
// 견본을 업체에 맞게 바꿔도 이 검사는 그대로 돈다.
const options: DoorOptions = {
  note: '어림 그림이에요.',
  colors: [{ id: 'teal', name: '청록', hex: '#173f44', shown: true }],
  handles: [
    { id: 'lever', name: '레버', image, width: 185, height: 168, shown: true },
    { id: 'pull', name: '긴 손잡이', image, width: 120, height: 850, shown: true },
    { id: 'bar', name: '밀대', image, width: 720, height: 104, shown: true },
  ],
  windows: [
    { id: 'small', name: '작은 창', width: 260, height: 440, top: 330, shown: true },
    { id: 'slim', name: '긴 창', width: 130, height: 1250, top: 330, shown: true },
    { id: 'wide', name: '넓은 창', width: 560, height: 900, top: 250, shown: true },
  ],
  sizes: { single: { width: 1000, height: 2100 }, double: { width: 1800, height: 2100 } },
  start: {
    leaves: 1, hinge: 'left', swing: 'pull', color: 'teal', handle: 'lever', window: 'small',
    size: { width: 1000, height: 2100 }, count: 1,
  },
}
const look = (change: Partial<DoorSpec> = {}) => lookOf({ ...options.start, ...change }, options)!

it('고른 문을 사람이 읽는 말로 바꾼다', () => {
  expect(doorLine(look({ count: 4 }))).toBe('한 짝 · 청록 · 레버 · 작은 창 · 4개')
  expect(Object.fromEntries(doorRows(look({ hinge: 'right', swing: 'push', window: null })))).toEqual({
    '문짝 수': '한 짝',
    '여는 방향': '오른쪽 경첩 · 밀어서 열기',
    색상: '청록',
    손잡이: '레버',
    유리창: '없음',
    치수: '1,000 × 2,100mm',
    수량: '1개',
  })
  // 두 짝 문은 경첩이 양쪽에 있어서 어느 쪽인지 말하지 않는다.
  expect(doorRows(look({ leaves: 2 }))[1][1]).toBe('당겨서 열기')
})

it('재지 않은 문은 어림 크기로 그리고, 크기를 지어내지 않는다', () => {
  const unknown = look({ leaves: 2, size: null })
  expect(unknown).toMatchObject({ width: 1800, height: 2100, measured: false })
  expect(doorRows(unknown).find(([label]) => label === '치수')![1]).toBe('치수 미입력')
})

it('지운 선택지를 가리키는 문은 그리지 않는다', () => {
  for (const wrong of [{ color: 'pink' }, { handle: 'rope' }, { window: 'round' }])
    expect(lookOf({ ...options.start, ...wrong }, options)).toBeNull()
  expect(
    doorOptionsSchema.safeParse({ ...options, start: { ...options.start, color: 'pink' } }).success,
  ).toBe(false)
})

it('가로는 문짝 수에 맞는 크기만 받는다', () => {
  const width = (leaves: 1 | 2, value: number) =>
    doorSpecSchema.safeParse({ ...options.start, leaves, size: { width: value, height: 2100 } })
      .success
  expect([width(1, 500), width(1, 1600), width(2, 1000), width(2, 3200)]).toEqual(Array(4).fill(true))
  expect([width(1, 490), width(1, 1610), width(2, 990), width(2, 3210)]).toEqual(Array(4).fill(false))
})

it('어떤 크기에서도 손잡이와 유리창이 문짝을 벗어나지 않는다', () => {
  for (const leaves of [1, 2] as const)
    for (const width of [500, 1000, 1600])
      for (const height of [1500, 2100, 3500])
        for (const handle of options.handles)
          for (const window of options.windows) {
            const parts = leafParts(
              look({
                leaves,
                handle: handle.id,
                window: window.id,
                size: { width: width * leaves, height },
              }),
            )
            const name = `${leaves} ${width}×${height} ${handle.id} ${window.id}`
            expect(parts.handle.side + parts.handle.width, name).toBeLessThanOrEqual(parts.width)
            expect(parts.handle.top, name).toBeGreaterThanOrEqual(0)
            expect(parts.handle.top + parts.handle.height, name).toBeLessThanOrEqual(parts.height)
            expect(parts.window!.left, name).toBeGreaterThan(0)
            expect(parts.window!.top + parts.window!.height, name).toBeLessThan(parts.height)
          }
})
