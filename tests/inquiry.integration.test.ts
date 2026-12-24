import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { InquiryInput } from '@/lib/site'
import type { Database } from '@/server/db'
import { openLocalDb } from './local-db'

const context = vi.hoisted(() => ({ db: null as Database | null, admin: false }))
vi.mock('@/server/db', () => ({ getDb: async () => context.db! }))
vi.mock('@/server/auth/admin', () => ({
  requireAdmin: async () => {
    if (!context.admin) throw new Error('관리자 로그인이 필요합니다.')
  },
}))
const storage = vi.hoisted(() => ({
  createPresignedUploadUrl: vi.fn(),
  deleteObject: vi.fn(),
  publicObjectUrl: (key: string) => `https://assets.invalid/${key}`,
}))
vi.mock('@/server/storage', () => storage)

import { inquiryRepository, siteRepository } from '@/server/repository'
import { inquiry } from '@/services/app/api/inquiry'
import { inquiry as adminInquiry } from '@/services/admin/api/inquiry'
import { media } from '@/services/admin/api/media'
import { site as adminSite } from '@/services/admin/api/site'
import { work as adminWork } from '@/services/admin/api/work'
import { sampleData } from '@/lib/sample-site'

// 견본을 업체에 맞게 바꿔도 돌도록 색과 일의 이름은 견본에서 고른다.
const color = sampleData.content.door.colors.at(-1)!
const kind = sampleData.content.services[0].title
const input: InquiryInput = {
  kind,
  door: { ...sampleData.content.door.start, leaves: 1, color: color.id, size: { width: 950, height: 2050 }, count: 4 },
  note: '2층 문이 안 닫혀요.',
  area: '서울 마포구',
  wantedDate: '2027-01-05',
  phone: '010-0000-0000',
  agreed: true,
}
const page = { page: 1, limit: 20 }
let close: () => void
beforeEach(async () => {
  const local = await openLocalDb()
  context.db = local.db
  context.admin = true
  close = local.close
  await siteRepository.save(sampleData.content)
  storage.deleteObject.mockResolvedValue(undefined)
  storage.createPresignedUploadUrl.mockImplementation(
    async (name: string, _type: string, path: string) => ({
      key: `${path}/${crypto.randomUUID()}.${name.split('.')[1]}`,
      url: 'https://upload.invalid',
      method: 'PUT',
      headers: {},
      publicUrl: null,
    }),
  )
})
afterEach(() => close())

it('문의가 사진과 함께 관리자에 들어오고, 상태를 바꾸고, 지우면 사진까지 사라진다', async () => {
  const { id, tickets } = await inquiry.create(input, ['image/webp', 'image/jpeg'])
  expect(tickets).toHaveLength(2)
  await inquiry.attachPhotos(id, [{ key: tickets[0].key, width: 800, height: 600 }])

  const listed = await adminInquiry.findAll({ status: null }, page)
  expect(listed.counts).toEqual({ new: 1, talking: 0, done: 0 })
  expect(listed.items[0]).toMatchObject({
    id,
    phone: '010-0000-0000',
    kind,
    door: { color: { name: color.name }, width: 950, height: 2050, measured: true, count: 4 },
    note: '2층 문이 안 닫혀요.',
    dateLabel: '1월 5일 (화)',
    status: 'new',
    photos: [{ url: `https://assets.invalid/${tickets[0].key}`, width: 800, height: 600 }],
  })

  await adminInquiry.setStatus(id, 'talking')
  expect((await adminInquiry.findAll({ status: 'new' }, page)).total).toBe(0)
  expect((await adminInquiry.findAll({ status: 'talking' }, page)).total).toBe(1)

  await adminInquiry.remove(id)
  expect(storage.deleteObject).toHaveBeenCalledWith(tickets[0].key)
  expect(await inquiryRepository.findById(id)).toBeNull()
})

it('저장소가 멈춰도 문의는 남는다', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  storage.createPresignedUploadUrl.mockRejectedValue(new Error('down'))
  const { id, tickets } = await inquiry.create(input, ['image/webp'])
  expect(tickets).toEqual([])
  expect(await inquiryRepository.findById(id)).not.toBeNull()
})

it('동의가 없거나 고를 수 없는 답이면 받지 않는다', async () => {
  for (const wrong of [
    { agreed: false },
    { phone: '123' },
    { kind: '' },
    { wantedDate: '다음 주' },
    { door: undefined },
    { door: { ...input.door, count: 0 } },
    { door: { ...input.door, size: { width: 90, height: 2100 } } },
    { area: '' },
  ])
    await expect(
      inquiry.create({ ...input, ...wrong } as InquiryInput, []),
    ).rejects.toThrow('다시 확인')
  await expect(inquiry.create(input, Array(6).fill('image/webp'))).rejects.toThrow('다시 확인')
  expect((await adminInquiry.findAll({ status: null }, page)).total).toBe(0)
})

it('문을 고르지 않은 문의도 받는다', async () => {
  await inquiry.create({ ...input, kind, door: null, note: '', wantedDate: null }, [])
  const [item] = (await adminInquiry.findAll({ status: null }, page)).items
  expect(item).toMatchObject({ kind, door: null, note: '', dateLabel: '아직 안 정했어요' })
})

it('없는 선택지와 일은 받지 않고, 관리자가 선택지를 고쳐도 지난 문의의 문은 그대로다', async () => {
  await expect(
    inquiry.create({ ...input, door: { ...input.door!, handle: 'rope' } }, []),
  ).rejects.toThrow('다시 골라')
  await expect(inquiry.create({ ...input, kind: '우주선' }, [])).rejects.toThrow('다시 골라')
  const { id } = await inquiry.create(input, [])
  const { door, ...content } = sampleData.content
  await adminSite.save({
    ...content,
    door: { ...door, colors: door.colors.map((color) => ({ ...color, name: '바뀐 색', hex: '#ffffff' })) },
  })
  const saved = (await inquiryRepository.findById(id))!
  expect(saved.door).toMatchObject({ color: { name: color.name, hex: color.hex } })
})

it('한 번호로 이어서 보내는 장난 문의를 막는다', async () => {
  for (let i = 0; i < 5; i++) await inquiry.create(input, [])
  await expect(inquiry.create(input, [])).rejects.toThrow('전화로')
  await inquiry.create({ ...input, phone: '010-0000-0001' }, [])
})

it('남의 문의에 사진을 붙이거나 두 번 붙일 수 없다', async () => {
  const mine = await inquiry.create(input, ['image/webp'])
  const other = await inquiry.create(input, ['image/webp'])
  const photo = (key: string) => [{ key, width: 10, height: 10 }]
  await expect(inquiry.attachPhotos(mine.id, photo(other.tickets[0].key))).rejects.toThrow()
  await expect(inquiry.attachPhotos(mine.id, photo('site/logo.webp'))).rejects.toThrow()
  await inquiry.attachPhotos(mine.id, photo(mine.tickets[0].key))
  await expect(inquiry.attachPhotos(mine.id, photo(mine.tickets[0].key))).rejects.toThrow()
})

it('로그인하지 않으면 관리자 API가 모두 막힌다', async () => {
  const { id } = await inquiry.create(input, [])
  context.admin = false
  const { id: _id, ...workInput } = sampleData.works[0]
  for (const call of [
    () => adminInquiry.findAll({ status: null }, page),
    () => adminInquiry.setStatus(id, 'done'),
    () => adminInquiry.remove(id),
    () => adminWork.findAll(page),
    () => adminWork.find(sampleData.works[0].id),
    () => adminWork.save(null, workInput),
    () => adminWork.remove(sampleData.works[0].id),
    () => adminSite.find(),
    () => adminSite.save(sampleData.content),
    () => media.prepare('image/webp'),
  ])
    await expect(call()).rejects.toThrow('관리자 로그인')
  expect((await inquiryRepository.findById(id))!.status).toBe('new')
})
