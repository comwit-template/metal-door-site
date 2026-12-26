import { z } from 'zod'
import { siteCopy } from './copy'
import { doorOptionsSchema, doorSpecSchema } from './door'
import { line, photoSchema } from './fields'

export { siteCopy } from './copy'
export * from './door'
export { photoSchema } from './fields'

/** 고객 화면, 관리자, 견본, DB가 함께 쓰는 내용의 모양과 입력 한도. */

const staged = z.object({ label: line(12), image: photoSchema })

export const siteContentSchema = z.object({
  company: z.object({
    name: line(20),
    phone: line(20).regex(/^[0-9-]+$/, '전화번호는 숫자와 -만 쓸 수 있어요.'),
    email: z.union([z.literal(''), z.email('이메일 주소를 확인해 주세요.')]),
    owner: line(20),
    businessNumber: line(20),
    address: line(100),
    /** 다니는 지역. 첫 화면과 맨 아래에 나온다. */
    area: line(40),
    /** 전화를 받는 시간. 비우면 나오지 않는다. */
    hours: z.string().trim().max(60, '60자까지 입력할 수 있습니다.'),
  }),
  hero: z.object({
    /** 문 양옆에 서는 큰 글씨. 상호를 둘로 나누거나 짧은 두 낱말을 쓴다. */
    headline: z.tuple([line(8), line(8)]),
    /** 무엇을 하는 곳인지 한 줄. */
    intro: line(50),
    /** 첫 화면에서 열리는 문. */
    door: doorSpecSchema,
    /** 문이 열리면 보이는 안쪽 사진. */
    room: photoSchema,
  }),
  door: doorOptionsSchema,
  /** 만드는 것. 이름은 문의에서 고르는 일의 종류가 된다. */
  services: z
    .array(
      z.object({
        title: line(12),
        body: line(200),
        /** 업체가 알려 준 가격 한 줄. 비우면 나오지 않는다. */
        price: z.string().trim().max(40, '40자까지 입력할 수 있습니다.'),
        /** 세로로 긴 사진. */
        image: photoSchema,
        /** 이 일에 어울리는 문. 누르면 고르기에 담긴다. 문이 아닌 일은 비워 둔다. */
        door: doorSpecSchema.nullable(),
      }),
    )
    .min(1)
    .max(8)
    .refine(
      (list) => new Set(list.map(({ title }) => title)).size === list.length,
      '만드는 것의 이름이 겹쳐요.',
    ),
  /**
   * 인정 제품과 시험 성적서. 업체가 받은 것만 넣는 자리다.
   * 비어 있으면 실제 홈페이지에는 이 자리가 나오지 않는다.
   */
  papers: z.object({
    title: line(30),
    body: line(160),
    items: z
      .array(z.object({ name: line(30), number: line(40), image: photoSchema.nullable() }))
      .max(12, '12개까지 넣을 수 있어요.'),
  }),
  /** 맨 아래 연락처. 휴대폰에서는 세로 사진을 쓴다. */
  contact: z.object({
    title: line(20),
    body: line(60),
    image: photoSchema,
    imageTall: photoSchema,
  }),
})
export type SiteContent = z.infer<typeof siteContentSchema>

export const workId = z.string().regex(/^[a-z0-9-]{1,40}$/)
export const workSchema = z.object({
  title: line(40),
  /** 만드는 것 가운데 하나. */
  kind: line(12),
  area: line(20),
  space: line(12),
  /** 문 4개, 난간 18m 처럼 적는다. */
  amount: line(16),
  days: z.number().int().positive('작업한 날수를 적어 주세요.').max(365),
  summary: line(300),
  /** 단 문. 손님이 같은 모양에서 고르기 시작할 수 있다. 문이 아닌 작업은 비워 둔다. */
  door: doorSpecSchema.nullable(),
  photos: z.array(staged).min(2, '전과 후 사진이 한 장씩은 있어야 해요.').max(8),
  published: z.boolean(),
})
export type WorkInput = z.infer<typeof workSchema>
export type WorkView = WorkInput & { id: string }

/** 목록에 쓰는 한 줄. 예: 서울 마포구 · 상가 · 문 4개 */
export const workLine = (work: { area: string; space: string; amount: string }) =>
  [work.area, work.space, work.amount].join(' · ')

export const PHOTO_LIMIT = 5
export const uploadType = z.enum(['image/webp', 'image/jpeg'])
export type UploadType = z.infer<typeof uploadType>

/** 숫자만 남기고 전화번호 모양으로 만든다. */
export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  const head = digits.startsWith('02') ? 2 : 3
  if (digits.length <= head) return digits
  const middle = digits.length - head > 7 ? 4 : 3
  return [digits.slice(0, head), digits.slice(head, head + middle), digits.slice(head + middle)]
    .filter(Boolean)
    .join('-')
}

/** 2026-01-05 */
const day = z.iso.date('희망일이나 일정 미정을 선택해 주세요.')

export const inquirySchema = z.object({
  kind: z.string('시공 품목을 선택해 주세요.').min(1, '시공 품목을 선택해 주세요.').max(12),
  /** 고른 문. 난간이나 수리처럼 문을 고르지 않는 문의는 null. */
  door: doorSpecSchema.nullable(),
  note: z.string().trim().max(300, '300자까지 입력할 수 있습니다.'),
  area: z.string().trim().min(2, '시공 지역을 입력해 주세요.').max(60, '60자까지 입력할 수 있습니다.'),
  /** null 은 아직 정하지 않았다는 답이다. */
  wantedDate: day.nullable(),
  phone: z
    .string()
    .transform(formatPhone)
    .pipe(z.string().regex(/^0\d{1,2}-\d{3,4}-\d{4}$/, '연락받을 번호를 확인해 주세요.')),
  agreed: z.literal(true, '개인정보 수집·이용에 동의해 주세요.'),
})
export type InquiryInput = z.infer<typeof inquirySchema>

/** 1월 5일 (화) */
export function dayLabel(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  const weekday = '일월화수목금토'[new Date(Date.UTC(year, month - 1, day)).getUTCDay()]
  return `${month}월 ${day}일 (${weekday})`
}
export const dateLabel = (date: string | null) =>
  date ? dayLabel(date) : siteCopy.form.date.unknown

export const inquiryStatuses = { new: '새 문의', talking: '상담 중', done: '완료' } as const
export type InquiryStatus = keyof typeof inquiryStatuses
