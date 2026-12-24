import type { DoorHandle, DoorSpec, SiteContent, WorkInput } from '@/lib/site'
import type { ImageAsset } from '@/lib/image'

/**
 * 견본 내용. 연결하기 전에는 이 파일이 곧 홈페이지이고, `pnpm seed:site` 가 이 내용을 DB로 옮긴다.
 * 업체 정보와 작업 기록은 모두 지어낸 예시이고 사진은 AI로 만들었다(docs/photos.md).
 */

/** `public/site/` 의 사진. 목록에 쓰는 작은 파일(`-s`)이 함께 있다. */
const photo = (name: string): ImageAsset => ({
  url: `/site/${name}.webp`,
  width: 1448,
  height: 1086,
  thumb: `/site/${name}-s.webp`,
})
/** 만드는 것의 세로 사진. */
const tall = (name: string): ImageAsset => ({ ...photo(name), width: 1120, height: 1400 })
const stages = (place: string, middle?: string) => [
  { label: '작업 전', image: photo(`${place}-before`) },
  ...(middle ? [{ label: middle, image: photo(`${place}-during`) }] : []),
  { label: '작업 후', image: photo(`${place}-after`) },
]

/** 그림 크기(px)와 실제 크기(mm). */
const handle = (
  id: string,
  name: string,
  [width, height]: [number, number],
  [across, tall]: [number, number],
): DoorHandle => ({
  id,
  name,
  image: { url: `/site/door/${id}.webp`, width, height, thumb: `/site/door/${id}-s.webp` },
  width: across,
  height: tall,
  shown: true,
})

/** 문 하나. 적지 않은 것은 흔한 한 짝 문을 따른다. */
const door = (change: Partial<DoorSpec> = {}): DoorSpec => ({
  leaves: 1,
  hinge: 'left',
  swing: 'pull',
  color: 'teal',
  handle: 'lever',
  window: null,
  size: { width: 1000, height: 2100 },
  count: 1,
  ...change,
})

export const content: SiteContent = {
  company: {
    name: 'INWARD',
    phone: '010-0000-0000',
    email: 'hello@example.com',
    owner: '홍길동',
    businessNumber: '000-00-00000',
    address: '경기도 ○○시 ○○로 00',
    area: '서울 · 경기 · 인천',
    hours: '평일 09:00 – 18:00',
  },
  hero: {
    headline: ['IN', 'WARD'],
    intro: '방화문과 현관문, 난간과 계단을 짓습니다.',
    door: door({ swing: 'push', handle: 'pull', size: { width: 1150, height: 2600 } }),
    room: { url: '/site/door/room.webp', width: 1086, height: 1448, thumb: '/site/door/room-s.webp' },
  },
  door: {
    note: '어림 그림이에요. 재질과 가격은 현장을 보고 정해요.',
    colors: [
      { id: 'teal', name: '짙은 청록', hex: '#173f44', shown: true },
      { id: 'charcoal', name: '먹색', hex: '#2a2e30', shown: true },
      { id: 'gray', name: '쥐색', hex: '#737b7e', shown: true },
      { id: 'white', name: '흰색', hex: '#e8e9e5', shown: true },
      { id: 'ivory', name: '아이보리', hex: '#d8cdb6', shown: true },
      { id: 'brown', name: '밤색', hex: '#4e362a', shown: true },
      { id: 'brick', name: '벽돌색', hex: '#8f412d', shown: true },
      { id: 'navy', name: '남색', hex: '#213654', shown: true },
    ],
    handles: [
      handle('lever', '레버', [477, 434], [185, 168]),
      handle('lock', '도어락', [340, 520], [170, 260]),
      handle('knob', '둥근 손잡이', [290, 299], [86, 89]),
      handle('pull', '긴 손잡이', [127, 900], [120, 850]),
      handle('bar', '밀대', [900, 130], [720, 104]),
    ],
    windows: [
      { id: 'small', name: '작은 창', width: 260, height: 440, top: 330, shown: true },
      { id: 'slim', name: '긴 창', width: 130, height: 1250, top: 330, shown: true },
      { id: 'wide', name: '넓은 창', width: 560, height: 900, top: 250, shown: true },
    ],
    sizes: { single: { width: 1000, height: 2100 }, double: { width: 1800, height: 2100 } },
    start: door({ window: 'small' }),
  },
  services: [
    {
      title: '방화문',
      body: '계단실과 복도, 기계실에 다는 철문입니다. 그 자리에 인정받은 제품이 필요한지 먼저 확인하고, 틀부터 수평을 맞춰 답니다.',
      price: '',
      image: tall('work-fire'),
      door: door({ window: 'small' }),
    },
    {
      title: '철제 현관문',
      body: '집과 사무실의 앞문입니다. 쓰던 도어락을 옮겨 달 수 있는지 살피고, 고무와 문턱을 맞춰 바람이 새는 틈을 막습니다.',
      price: '',
      image: tall('work-front'),
      door: door({ color: 'ivory', handle: 'lock' }),
    },
    {
      title: '난간',
      body: '옥상과 베란다, 계단 옆에 세웁니다. 바닥의 속 상태를 보고 고정하는 방법을 정하고, 살 간격을 고르게 맞춥니다.',
      price: '',
      image: tall('work-railing'),
      door: null,
    },
    {
      title: '철제 계단',
      body: '바깥 계단과 복층 계단을 짭니다. 오르내리는 높이를 재서 단을 나누고, 디딤판은 미끄럽지 않은 것으로 답니다.',
      price: '',
      image: tall('work-stairs'),
      door: null,
    },
    {
      title: '금속 창호',
      body: '가게 앞면과 칸막이에 얇은 철틀을 두릅니다. 유리 무게를 버티는 두께로 짜고, 문이 달리는 자리는 따로 보강합니다.',
      price: '',
      image: tall('work-window'),
      door: door({ leaves: 2, color: 'charcoal', handle: 'pull', window: 'wide', size: { width: 1600, height: 2100 } }),
    },
    {
      title: '문 수리',
      body: '처진 문을 바로 세우고 경첩, 손잡이, 도어클로저를 바꿉니다. 고쳐서 쓸 수 있으면 새 문을 권하지 않습니다.',
      price: '',
      image: tall('work-repair'),
      door: null,
    },
  ],
  papers: {
    title: '인정 제품과 시험 성적서',
    body: '방화문은 건물과 자리에 따라 인정받은 제품이 필요해요. 다는 제품의 서류를 이 자리에서 바로 보여 드려요.',
    items: [],
  },
  contact: {
    title: '전화 상담',
    body: '문이나 난간 사진을 문자로 보내 주시면 빠르게 답해 드려요.',
    image: { url: '/site/slit.webp', width: 1672, height: 941, thumb: '/site/slit-s.webp' },
    imageTall: { url: '/site/slit-m.webp', width: 1120, height: 1400, thumb: '/site/slit-m-s.webp' },
  },
}

/** 보이는 순서대로 적는다. id 는 주소가 된다: /works/stairwell */
export const works: (WorkInput & { id: string })[] = [
  {
    id: 'stairwell',
    title: '녹슨 계단실 방화문 바꾸기',
    kind: '방화문',
    area: '서울 영등포구',
    space: '상가',
    amount: '문 4개',
    days: 2,
    summary:
      '문 아래가 삭아 닫혀도 틈이 남던 자리입니다. 층마다 틀까지 떼어 내고 수평을 다시 잡았습니다. 드나드는 사람이 있어 한 층씩 막고 바꿨습니다.',
    door: door({ hinge: 'right', count: 4 }),
    photos: stages('stairwell', '틀 맞추기'),
    published: true,
  },
  {
    id: 'villa',
    title: '바람 새던 빌라 현관문',
    kind: '철제 현관문',
    area: '서울 은평구',
    space: '빌라',
    amount: '문 1개',
    days: 1,
    summary:
      '문 밑으로 빛이 들어오던 집입니다. 틀을 새로 세우고 둘레에 고무를 돌렸습니다. 아침에 떼고 저녁 전에 새 문을 잠글 수 있게 마쳤습니다.',
    door: door({ hinge: 'right', color: 'ivory', handle: 'lock' }),
    photos: stages('villa'),
    published: true,
  },
  {
    id: 'rooftop',
    title: '옥상 난간 새로 세우기',
    kind: '난간',
    area: '경기 부천시',
    space: '다세대 옥상',
    amount: '난간 18m',
    days: 2,
    summary:
      '손으로 잡으면 흔들리던 난간입니다. 녹슨 발을 잘라 내고 방수가 상하지 않게 턱 위에 새 기둥을 박았습니다. 살 간격은 아이가 있는 집에 맞춰 좁혔습니다.',
    door: null,
    photos: stages('rooftop', '기둥 세우기'),
    published: true,
  },
  {
    id: 'stairs',
    title: '벽돌집 바깥 계단 다시 짜기',
    kind: '철제 계단',
    area: '인천 부평구',
    space: '주택',
    amount: '계단 1곳',
    days: 3,
    summary:
      '디딤판 하나가 뚫려 있던 계단입니다. 같은 자리에 새로 짜 올리고 디딤판을 무늬철판으로 바꿨습니다. 공사하는 동안 쓸 길은 안쪽으로 냈습니다.',
    door: null,
    photos: stages('stairs'),
    published: true,
  },
  {
    id: 'shop',
    title: '골목 가게 앞면 철틀 창',
    kind: '금속 창호',
    area: '서울 마포구',
    space: '가게',
    amount: '앞면 5.2m',
    days: 3,
    summary:
      '두꺼운 알루미늄 틀을 걷고 얇은 철틀로 바꿨습니다. 유리가 넓어져 틀 안쪽을 한 번 더 받쳤습니다. 문은 당겨서 열리게 방향을 돌렸습니다.',
    door: door({ color: 'charcoal', handle: 'pull', window: 'wide' }),
    photos: stages('shop'),
    published: true,
  },
  {
    id: 'repair',
    title: '바닥에 끌리던 창고 문 바로 세우기',
    kind: '문 수리',
    area: '경기 안양시',
    space: '사무실',
    amount: '문 1개',
    days: 1,
    summary:
      '문은 그대로 두고 처진 경첩과 기름이 새던 도어클로저만 바꿨습니다. 문틀을 조금 갈아 틈을 맞추니 손으로 밀지 않아도 끝까지 닫힙니다.',
    door: door({ color: 'white' }),
    photos: stages('repair'),
    published: true,
  },
]
