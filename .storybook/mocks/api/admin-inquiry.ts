import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import { lookOf, type DoorSpec, type InquiryStatus } from '../../../src/lib/site'
import type { AdminInquiryAPI, InquiryItem } from '../../../src/services/admin/api/inquiry'

const photosOf = (id: string) =>
  sampleData.works.find((work) => work.id === id)!.photos.slice(0, 1).map((photo) => photo.image)

// 연락처는 모두 자리표시다.
const { door: options, services } = sampleData.content
const doorOf = (change: Partial<DoorSpec>) => lookOf({ ...options.start, ...change }, options)
const row = (
  id: string,
  status: InquiryStatus,
  kind: string,
  door: InquiryItem['door'],
  [area, dateLabel]: [string, string],
  createdLabel: string,
  createdAtLabel: string,
  photos: InquiryItem['photos'] = [],
  note = '',
): InquiryItem => {
  if (!services.some(({ title }) => title === kind)) throw new Error(`없는 일: ${kind}`)
  return { id, status, kind, door, area, dateLabel, createdLabel, createdAtLabel, photos, note, phone: '010-0000-0000' }
}
const samples = (): InquiryItem[] => [
  row('1', 'new', '방화문', doorOf({ count: 4 }), ['서울 영등포구', '1월 5일 (화)'], '12분 전', '2026. 12. 24. 10:18', photosOf('stairwell'), '2층 문은 아래가 삭아서 안 닫혀요.'),
  row('2', 'new', '철제 현관문', doorOf({ hinge: 'right', color: 'ivory', handle: 'lock', window: null, size: { width: 980, height: 2080 } }), ['서울 은평구', '12월 28일 (월)'], '2시간 전', '2026. 12. 24. 08:31', photosOf('villa')),
  row('3', 'new', '난간', null, ['경기 부천시', '아직 안 정했어요'], '어제', '2026. 12. 23. 19:02', photosOf('rooftop'), '옥상 한쪽 면 18m쯤 돼요. 흔들려요.'),
  row('4', 'talking', '금속 창호', doorOf({ leaves: 2, color: 'charcoal', handle: 'pull', window: 'wide', size: { width: 1600, height: 2300 } }), ['서울 마포구', '1월 8일 (금)'], '어제', '2026. 12. 23. 11:40', photosOf('shop')),
  row('5', 'talking', '방화문', doorOf({ color: 'brick', handle: 'bar', window: 'slim', size: null, count: 2 }), ['인천 연수구', '12월 30일 (수)'], '3일 전', '2026. 12. 21. 15:27'),
  row('6', 'done', '문 수리', null, ['경기 안양시', '12월 19일 (토)'], '1주 전', '2026. 12. 16. 14:05', photosOf('repair'), '문이 바닥에 끌리고 닫는 기계에서 기름이 새요.'),
  row('7', 'done', '철제 계단', null, ['인천 부평구', '12월 11일 (금)'], '2주 전', '2026. 12. 9. 09:52', photosOf('stairs'), '디딤판 하나가 뚫렸어요.'),
]
let rows = samples()

export const inquiry = {
  findAll: fn<AdminInquiryAPI['findAll']>(),
  setStatus: fn<AdminInquiryAPI['setStatus']>(),
  remove: fn<AdminInquiryAPI['remove']>(),
} satisfies AdminInquiryAPI

export function resetInquiries(initial = samples()) {
  rows = initial
  const count = (status: InquiryStatus) => rows.filter((item) => item.status === status).length
  inquiry.findAll.mockReset().mockImplementation(async ({ status }, { page, limit }) => {
    const items = rows.filter((item) => !status || item.status === status)
    return {
      items: structuredClone(items), total: items.length, page, limit,
      totalPages: Math.ceil(items.length / limit),
      counts: { new: count('new'), talking: count('talking'), done: count('done') },
    }
  })
  inquiry.setStatus.mockReset().mockImplementation(async (id, status) => {
    rows = rows.map((item) => (item.id === id ? { ...item, status } : item))
  })
  inquiry.remove.mockReset().mockImplementation(async (id) => {
    rows = rows.filter((item) => item.id !== id)
  })
}
