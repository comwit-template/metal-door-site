import { existsSync, readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { sampleData } from '@/lib/sample-site'
import {
  formatPhone,
  inquirySchema,
  siteContentSchema,
  lookOf,
  workId,
  workSchema,
} from '@/lib/site'
import { SETUP_PROMPT } from '@/lib/setup-prompt'

const { content, works } = sampleData

it('견본은 관리자 입력 한도를 지키고 사진 파일이 모두 있다', () => {
  expect(siteContentSchema.parse(content)).toEqual(content)
  const images = [
    content.hero.room,
    content.contact.image,
    content.contact.imageTall,
    ...content.door.handles.map((handle) => handle.image),
    ...content.services.map((service) => service.image),
  ]
  for (const { id, ...work } of works) {
    expect(workId.safeParse(id).success, id).toBe(true)
    expect(workSchema.parse(work)).toEqual(work)
    images.push(...work.photos.map((photo) => photo.image))
  }
  for (const { url, thumb } of images)
    for (const file of [url, thumb!]) expect(existsSync(`public${file}`), file).toBe(true)
  expect(new Set(works.map((work) => work.id)).size).toBe(works.length)
})

it('첫 화면, 만드는 것, 작업 기록의 문은 모두 지금 선택지로 그릴 수 있다', () => {
  const doors = [
    content.hero.door,
    content.door.start,
    ...content.services.flatMap(({ door }) => door ?? []),
    ...works.flatMap(({ door }) => door ?? []),
  ]
  for (const door of doors) expect(lookOf(door, content.door)).not.toBeNull()
})

it('작업 기록의 일은 만드는 것에 있는 이름이다', () => {
  const titles = content.services.map(({ title }) => title)
  for (const { id, kind } of works) expect(titles, id).toContain(kind)
})

// 업체 이름을 바꾼 뒤에는 실제 정보를 넣는 것이 맞으므로 견본일 때만 본다.
it.runIf(content.company.name === 'INWARD')('견본은 받지 않은 등급과 실제 연락처를 쓰지 않는다', () => {
  expect(content.papers.items).toEqual([])
  expect(content.company.phone).toBe('010-0000-0000')
  expect(content.company.businessNumber).toBe('000-00-00000')
  expect(content.services.every(({ price }) => !price)).toBe(true)
  expect(JSON.stringify([content, works])).not.toMatch(
    /갑종|을종|60분|30분|KS ?F|합격|인증서|보증|내화/,
  )
})

it('세팅 프롬프트가 어디서나 줄까지 같고, 채울 빈칸이 줄마다 있다', () => {
  for (const file of ['README.md', 'AGENTS.md']) {
    // 인용 표시와 들여쓰기만 떼고 비교한다.
    const text = readFileSync(file, 'utf8').replaceAll(/^ *> ?/gm, '')
    expect(text, file).toContain(SETUP_PROMPT)
  }
  expect(SETUP_PROMPT.length).toBeLessThanOrEqual(1000)
  const blanks = SETUP_PROMPT.split('\n').filter((line) => line.endsWith(':'))
  expect(blanks.length).toBeGreaterThanOrEqual(5)
  expect(blanks.length).toBeLessThanOrEqual(8)
})

it('전화번호를 읽기 좋은 모양으로 바꾼다', () => {
  expect(formatPhone('01012345678')).toBe('010-1234-5678')
  expect(formatPhone('0212345678')).toBe('02-1234-5678')
  expect(formatPhone('021234567')).toBe('02-123-4567')
  expect(formatPhone('010-1234-56789')).toBe('010-1234-5678')
  expect(formatPhone('0101')).toBe('010-1')
  const parsed = inquirySchema.safeParse({
    kind: '난간', door: null, note: '', area: '서울 마포구',
    wantedDate: null, phone: '01000000000', agreed: true,
  })
  expect(parsed.data?.phone).toBe('010-0000-0000')
})
