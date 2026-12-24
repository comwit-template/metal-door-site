/**
 * 문 골라 보기의 모양과 계산. 길이는 모두 mm 다.
 * 고른 문(`DoorSpec`)은 선택지의 id 만 갖고, 그릴 때는 이름과 그림까지 담은 `DoorLook` 으로 바꾼다.
 * 문의에는 `DoorLook` 을 남겨서 나중에 선택지를 고쳐도 지난 문의의 그림이 그대로다.
 * 가격과 방화 성능은 계산하지도 말하지도 않는다.
 */
import { z } from 'zod'
import { line, photoSchema } from './fields'

/** 적을 수 있는 크기. 가로는 한 짝 기준이고 두 짝이면 두 배다. */
export const DOOR_LIMITS = { width: [500, 1600], height: [1500, 3500] } as const

const optionId = z.string().regex(/^[a-z0-9-]{1,40}$/)
const mm = (min: number, max: number) =>
  z
    .number('숫자로 적어 주세요.')
    .int('소수점 없이 적어 주세요.')
    .min(min, `${min}mm부터 적을 수 있어요.`)
    .max(max, `${max}mm까지 적을 수 있어요.`)

const option = {
  id: optionId,
  name: line(10),
  /** 끄면 고르는 목록에서 빠진다. 이미 고른 문과 지난 문의에는 남는다. */
  shown: z.boolean(),
}
export const doorColorSchema = z.object({
  ...option,
  hex: z.string().regex(/^#[0-9a-f]{6}$/i, '색은 #0f4b53 같은 모양으로 적어 주세요.'),
})
export const doorHandleSchema = z.object({
  ...option,
  /** 배경이 투명한 그림. 경첩이 왼쪽인 문에 달린 모습이고, 오른쪽이면 뒤집어 그린다. */
  image: photoSchema,
  width: mm(20, 1600),
  height: mm(20, 1600),
})
export const doorWindowSchema = z.object({
  ...option,
  width: mm(50, 1200),
  height: mm(50, 2400),
  /** 문 위쪽 끝에서 유리창까지의 거리. */
  top: mm(80, 2000),
})
export type DoorColor = z.infer<typeof doorColorSchema>
export type DoorHandle = z.infer<typeof doorHandleSchema>
export type DoorWindow = z.infer<typeof doorWindowSchema>

const size = z.object({
  width: mm(DOOR_LIMITS.width[0], DOOR_LIMITS.width[1] * 2),
  height: mm(...DOOR_LIMITS.height),
})
/** 고른 문. */
export const doorSpecSchema = z
  .object({
    leaves: z.union([z.literal(1), z.literal(2)]),
    /** 한 짝일 때 경첩이 달린 쪽. 문 앞에 서서 본다. */
    hinge: z.enum(['left', 'right']),
    /** 문 앞에 서서 밀어서 여는지 당겨서 여는지. */
    swing: z.enum(['push', 'pull']),
    color: optionId,
    handle: optionId,
    /** null 이면 유리창이 없다. */
    window: optionId.nullable(),
    /** null 이면 아직 재지 않은 문이다. */
    size: size.nullable(),
    count: z.number().int().min(1).max(99),
  })
  .superRefine(({ leaves, size }, context) => {
    if (!size) return
    const [min, max] = DOOR_LIMITS.width.map((limit) => limit * leaves)
    if (size.width >= min && size.width <= max) return
    context.addIssue({
      code: 'custom',
      path: ['size', 'width'],
      message: `가로는 ${min}mm부터 ${max}mm까지 적을 수 있어요.`,
    })
  })
export type DoorSpec = z.infer<typeof doorSpecSchema>
export type DoorSize = z.infer<typeof size>

const options = <T extends z.ZodType<{ id: string; shown: boolean }>>(schema: T, name: string) =>
  z
    .array(schema)
    .min(1, `${name}이 하나는 있어야 해요.`)
    .max(16, `${name}은 16개까지 넣을 수 있어요.`)
    .refine((list) => new Set(list.map(({ id }) => id)).size === list.length, `같은 ${name}이 두 번 있어요.`)
    .refine((list) => list.some(({ shown }) => shown), `보이는 ${name}이 하나는 있어야 해요.`)

/** 관리자가 정하는 선택지. */
const optionsShape = z.object({
  /** 그림 아래에 나오는 안내. */
  note: line(60),
  colors: options(doorColorSchema, '색'),
  handles: options(doorHandleSchema, '손잡이'),
  windows: options(doorWindowSchema, '유리창'),
  /** 크기를 적기 전에 그리는 어림 크기. */
  sizes: z.object({ single: size, double: size }),
  /** 고르기 시작할 때 보이는 문. */
  start: doorSpecSchema,
})
export type DoorOptions = z.infer<typeof optionsShape>
export const doorOptionsSchema = optionsShape.refine(
  (options) => lookOf(options.start, options) !== null,
  '처음 보이는 문이 지운 선택지를 쓰고 있어요.',
)

export type DoorLook = Omit<DoorSpec, 'color' | 'handle' | 'window' | 'size'> & {
  color: Pick<DoorColor, 'name' | 'hex'>
  handle: { name: string; image: string; width: number; height: number }
  window: Pick<DoorWindow, 'name' | 'width' | 'height' | 'top'> | null
  width: number
  height: number
  /** 손님이 적은 크기인지, 어림 크기로 그린 것인지. */
  measured: boolean
}

/** 고른 id 를 지금의 선택지에서 찾는다. 지운 선택지를 가리키면 null. */
export function lookOf(spec: DoorSpec, options: DoorOptions): DoorLook | null {
  const color = options.colors.find(({ id }) => id === spec.color)
  const handle = options.handles.find(({ id }) => id === spec.handle)
  const window = options.windows.find(({ id }) => id === spec.window)
  if (!color || !handle || (spec.window && !window)) return null
  const { leaves, hinge, swing, count, size } = spec
  return {
    leaves,
    hinge,
    swing,
    count,
    color: { name: color.name, hex: color.hex },
    handle: {
      name: handle.name,
      image: handle.image.url,
      width: handle.width,
      height: handle.height,
    },
    window: window
      ? { name: window.name, width: window.width, height: window.height, top: window.top }
      : null,
    ...(size ?? options.sizes[leaves === 1 ? 'single' : 'double']),
    measured: size !== null,
  }
}

const JAMB = 45
export type LeafParts = {
  jamb: number
  /** 문짝 하나의 가로와 세로. */
  width: number
  height: number
  handle: { width: number; height: number; /** 여는 쪽 끝에서 */ side: number; top: number }
  window: { width: number; height: number; left: number; top: number } | null
}
/** 문짝 안에서 손잡이와 유리창이 놓일 자리. 작은 문에서는 문짝을 넘지 않게 줄인다. */
export function leafParts(look: DoorLook): LeafParts {
  const width = (look.width - JAMB * 2) / look.leaves
  const height = look.height - JAMB
  const shrink = Math.min(1, (width * 0.86) / look.handle.width, (height * 0.8) / look.handle.height)
  const handle = { width: look.handle.width * shrink, height: look.handle.height * shrink }
  // 넓은 밀대는 문짝 가운데에, 나머지는 여는 쪽 끝에 단다.
  const side = handle.width > width * 0.55 ? (width - handle.width) / 2 : 58
  const middle = Math.min(1020, height * 0.5)
  const top = Math.min(height - handle.height - 60, height - middle - handle.height / 2)
  let window: LeafParts['window'] = null
  if (look.window) {
    const paneWidth = Math.min(look.window.width, width - 220)
    const paneTop = Math.min(look.window.top, height * 0.4)
    window = {
      width: paneWidth,
      height: Math.min(look.window.height, height - paneTop - 180),
      left: (width - paneWidth) / 2,
      top: paneTop,
    }
  }
  return { jamb: JAMB, width, height, handle: { ...handle, side, top }, window }
}

const number = new Intl.NumberFormat('ko-KR')
export const sizeLabel = ({ width, height }: DoorSize) =>
  `${number.format(width)} × ${number.format(height)}mm`

export const doorWords = {
  leaves: { 1: '한 짝', 2: '두 짝' },
  hinge: { left: '왼쪽 경첩', right: '오른쪽 경첩' },
  swing: { push: '밀어서 열기', pull: '당겨서 열기' },
  noWindow: '없음',
  unknownSize: '재러 와 주세요',
} as const

/** 문의와 관리자에서 읽는 이름과 값. */
export function doorRows(look: DoorLook): [string, string][] {
  return [
    ['문짝', doorWords.leaves[look.leaves]],
    [
      '여는 방향',
      [look.leaves === 1 ? doorWords.hinge[look.hinge] : '', doorWords.swing[look.swing]]
        .filter(Boolean)
        .join(' · '),
    ],
    ['색', look.color.name],
    ['손잡이', look.handle.name],
    ['유리창', look.window?.name ?? doorWords.noWindow],
    ['크기', look.measured ? sizeLabel(look) : doorWords.unknownSize],
    ['개수', `${look.count}개`],
  ]
}
/** 한 짝 · 청록 · 레버 · 작은 창 */
export const doorLine = (look: DoorLook) =>
  [
    doorWords.leaves[look.leaves],
    look.color.name,
    look.handle.name,
    look.window ? look.window.name : '',
    look.count > 1 ? `${look.count}개` : '',
  ]
    .filter(Boolean)
    .join(' · ')
