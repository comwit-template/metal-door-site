import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import { lookOf, type DoorSpec, type InquiryStatus } from '../../../src/lib/site'
import type { AdminInquiryAPI, InquiryItem } from '../../../src/services/admin/api/inquiry'

/** 견본 작업 기록의 첫 사진. 기록이 줄어도 돌려 쓴다. */
const photosOf = (index: number) =>
  sampleData.works[index % sampleData.works.length].photos.slice(0, 1).map((photo) => photo.image)

// 연락처는 모두 자리표시다.
const { door: options, services } = sampleData.content
const at = <T,>(list: T[], index: number) => list[index % list.length]
const doorOf = (
  [color, handle, window]: [number, number, number | null],
  change: Partial<DoorSpec> = {},
) =>
  lookOf(
    {
      ...options.start,
      color: at(options.colors, color).id,
      handle: at(options.handles, handle).id,
      window: window === null ? null : at(options.windows, window).id,
      ...change,
    },
    options,
  )
const row = (
  id: string,
  status: InquiryStatus,
  service: number,
  door: InquiryItem['door'],
  [area, dateLabel]: [string, string],
  createdLabel: string,
  createdAtLabel: string,
  photos: InquiryItem['photos'] = [],
  note = '',
): InquiryItem => {
  return { id, status, kind: at(services, service).title, door, area, dateLabel, createdLabel, createdAtLabel, photos, note, phone: '010-0000-0000' }
}
const samples = (): InquiryItem[] => [
  row('1', 'new', 0, doorOf([0, 0, 0], { count: 4 }), ['서울 영등포구', '1월 5일 (화)'], '12분 전', '2026. 12. 24. 10:18', photosOf(0), '2층 문은 아래가 삭아서 안 닫혀요.'),
  row('2', 'new', 1, doorOf([4, 1, null], { hinge: 'right', size: { width: 980, height: 2080 } }), ['서울 은평구', '12월 28일 (월)'], '2시간 전', '2026. 12. 24. 08:31', photosOf(1)),
  row('3', 'new', 2, null, ['경기 부천시', '아직 안 정했어요'], '어제', '2026. 12. 23. 19:02', photosOf(2), '옥상 한쪽 면 18m쯤 돼요. 흔들려요.'),
  row('4', 'talking', 4, doorOf([1, 3, 2], { leaves: 2, size: { width: 1600, height: 2300 } }), ['서울 마포구', '1월 8일 (금)'], '어제', '2026. 12. 23. 11:40', photosOf(4)),
  row('5', 'talking', 0, doorOf([6, 4, 1], { size: null, count: 2 }), ['인천 연수구', '12월 30일 (수)'], '3일 전', '2026. 12. 21. 15:27'),
  row('6', 'done', 5, null, ['경기 안양시', '12월 19일 (토)'], '1주 전', '2026. 12. 16. 14:05', photosOf(5), '문이 바닥에 끌리고 닫는 기계에서 기름이 새요.'),
  row('7', 'done', 3, null, ['인천 부평구', '12월 11일 (금)'], '2주 전', '2026. 12. 9. 09:52', photosOf(3), '디딤판 하나가 뚫렸어요.'),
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
