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
    intro: '방화문·철제 현관문 설치, 난간·철제 계단·금속 창호 시공과 문 수리',
    door: door({ swing: 'push', handle: 'pull', size: { width: 1150, height: 2600 } }),
    room: { url: '/site/door/room.webp', width: 1086, height: 1448, thumb: '/site/door/room-s.webp' },
  },
  door: {
    note: '선택한 사양을 반영한 예시입니다. 자재와 비용은 현장을 확인한 뒤 정합니다.',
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
      body: '계단실·복도·기계실에 방화문을 설치합니다. 설치 위치에 따라 인정 제품이 필요한지 확인하고 문틀의 수평을 맞춥니다.',
      price: '',
      image: tall('work-fire'),
      door: door({ window: 'small' }),
    },
    {
      title: '철제 현관문',
      body: '주택과 사무실 현관문을 교체할 때 기존 도어락을 옮길 수 있는지 확인합니다. 고무 패킹과 문턱을 조정해 바람이 드는 틈을 막습니다.',
      price: '',
      image: tall('work-front'),
      door: door({ color: 'ivory', handle: 'lock' }),
    },
    {
      title: '난간',
      body: '옥상과 베란다, 계단에 난간을 설치합니다. 바닥 상태에 맞춰 기둥을 고정하고 난간살 간격을 일정하게 맞춥니다.',
      price: '',
      image: tall('work-railing'),
      door: null,
    },
    {
      title: '철제 계단',
      body: '외부 계단과 복층 계단을 제작합니다. 층간 높이에 맞춰 단수를 정하고 미끄럼 방지 디딤판을 설치합니다.',
      price: '',
      image: tall('work-stairs'),
      door: null,
    },
    {
      title: '금속 창호',
      body: '매장 전면과 실내 칸막이에 철제 창호를 설치합니다. 유리 무게에 맞춰 프레임 두께를 정하고 문을 달 부분은 보강합니다.',
      price: '',
      image: tall('work-window'),
      door: door({ leaves: 2, color: 'charcoal', handle: 'pull', window: 'wide', size: { width: 1600, height: 2100 } }),
    },
    {
      title: '문 수리',
      body: '문이 처지거나 잘 닫히지 않으면 경첩과 손잡이, 도어클로저를 점검합니다. 수리할 수 있는 문은 그대로 쓰고 필요한 부품만 교체합니다.',
      price: '',
      image: tall('work-repair'),
      door: null,
    },
  ],
  papers: {
    title: '인정 제품과 시험 성적서',
    body: '제품별 인정 번호와 시험 성적서를 확인할 수 있습니다.',
    items: [],
  },
  contact: {
    title: '전화 상담',
    body: '문이나 난간 전체가 보이는 사진을 문자로 보내 주시면 상담에 도움이 됩니다.',
    image: { url: '/site/slit.webp', width: 1672, height: 941, thumb: '/site/slit-s.webp' },
    imageTall: { url: '/site/slit-m.webp', width: 1120, height: 1400, thumb: '/site/slit-m-s.webp' },
  },
}

/** 보이는 순서대로 적는다. id 는 주소가 된다: /works/stairwell */
export const works: (WorkInput & { id: string })[] = [
  {
    id: 'stairwell',
    title: '계단실 방화문 4곳 교체',
    kind: '방화문',
    area: '서울 영등포구',
    space: '상가',
    amount: '문 4개',
    days: 2,
    summary:
      '문 하단이 부식돼 문을 닫아도 틈이 남았습니다. 통행을 위해 한 층씩 작업하며 문틀을 철거하고 수평을 맞춰 새 방화문을 설치했습니다.',
    door: door({ hinge: 'right', count: 4 }),
    photos: stages('stairwell', '틀 맞추기'),
    published: true,
  },
  {
    id: 'villa',
    title: '빌라 철제 현관문 교체',
    kind: '철제 현관문',
    area: '서울 은평구',
    space: '빌라',
    amount: '문 1개',
    days: 1,
    summary:
      '현관문 아래로 바람이 들어와 문과 문틀을 함께 교체했습니다. 문틀 둘레에는 고무 패킹을 둘러 틈을 막았습니다.',
    door: door({ hinge: 'right', color: 'ivory', handle: 'lock' }),
    photos: stages('villa'),
    published: true,
  },
  {
    id: 'rooftop',
    title: '다세대주택 옥상 난간 교체',
    kind: '난간',
    area: '경기 부천시',
    space: '다세대 옥상',
    amount: '난간 18m',
    days: 2,
    summary:
      '기둥 밑부분이 녹슬어 난간이 흔들렸습니다. 방수층을 피해 턱 위에 새 기둥을 고정하고 난간살 간격을 좁혔습니다.',
    door: null,
    photos: stages('rooftop', '기둥 세우기'),
    published: true,
  },
  {
    id: 'stairs',
    title: '주택 외부 철제 계단 교체',
    kind: '철제 계단',
    area: '인천 부평구',
    space: '주택',
    amount: '계단 1곳',
    days: 3,
    summary:
      '디딤판에 구멍이 나 계단을 새로 제작하고 디딤판에 무늬철판을 썼습니다. 공사 중에는 실내로 통행할 수 있도록 길을 냈습니다.',
    door: null,
    photos: stages('stairs'),
    published: true,
  },
  {
    id: 'shop',
    title: '매장 전면 금속 창호 교체',
    kind: '금속 창호',
    area: '서울 마포구',
    space: '가게',
    amount: '앞면 5.2m',
    days: 3,
    summary:
      '기존 알루미늄 창틀을 얇은 철제 프레임으로 교체했습니다. 넓어진 유리를 지지하도록 안쪽을 보강하고 출입문은 당겨서 열도록 바꿨습니다.',
    door: door({ color: 'charcoal', handle: 'pull', window: 'wide' }),
    photos: stages('shop'),
    published: true,
  },
  {
    id: 'repair',
    title: '바닥에 끌리는 창고 문 수리',
    kind: '문 수리',
    area: '경기 안양시',
    space: '사무실',
    amount: '문 1개',
    days: 1,
    summary:
      '기존 문은 그대로 두고 처진 경첩과 기름이 새는 도어클로저를 교체했습니다. 문틀을 다듬어 손으로 밀지 않아도 문이 끝까지 닫히도록 맞췄습니다.',
    door: door({ color: 'white' }),
    photos: stages('repair'),
    published: true,
  },
]
