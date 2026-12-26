/**
 * 업종마다 달라지는 낱말. 다른 업종으로 만들 때 이 파일과 `src/lib/sample-site/content.ts` 를 바꾼다.
 * 업체 정보, 문 선택지, 시공 사례처럼 관리자에서 고치는 내용은 여기에 두지 않는다.
 */
export const siteCopy = {
  nav: {
    door: '문 골라 보기',
    services: '시공 품목',
    works: '시공 사례',
    contact: '견적 문의',
  },
  /** 구간의 영어 제목. 아래에 같은 뜻의 한국어를 작게 붙인다. */
  titles: {
    door: 'Your door',
    services: 'Services',
    works: 'Works',
    papers: 'Documents',
    contact: 'Contact',
  },
  /** 사진을 더할 때 붙는 이름. 첫 번째가 전, 마지막이 후로 비교된다. */
  stages: ['작업 전', '작업 후'],
  before: '전',
  after: '후',
  door: {
    ask: '이 문으로 문의하기',
    start: '이 문으로 시작하기',
    open: '열어 보기',
    close: '닫아 보기',
    reset: '선택 초기화',
    fields: {
      leaves: '문짝 수',
      swing: '여는 방향',
      color: '색상',
      handle: '손잡이',
      window: '유리창',
      size: '치수',
      count: '수량',
    },
    width: '가로',
    height: '세로',
    /** 크기 칸 아래에 나오는 재는 법. */
    measure: '문틀 바깥쪽을 기준으로 가로와 세로를 잽니다.',
    unknown: '치수 미입력',
  },
  work: {
    amount: '시공 규모',
    days: '시공 기간',
    door: '문 사양',
  },
  papers: {
    name: '제품 이름',
    number: '인정 번호',
  },
  form: {
    kind: { label: '시공 품목' },
    door: { label: '문 사양 (선택)', add: '문 사양 선택하기', remove: '문 사양 삭제' },
    area: { label: '시공 지역', placeholder: '예: 서울 마포구' },
    note: { label: '문의 내용', placeholder: '예: 문이 바닥에 끌려 잘 닫히지 않습니다.' },
    date: { label: '희망일', unknown: '일정 미정' },
    photos: {
      label: '현장 사진',
      hint: '문이나 난간 전체와 수리할 부분을 찍은 사진을 최대 5장까지 첨부할 수 있습니다.',
    },
    phone: { label: '연락처', placeholder: '010-0000-0000' },
  },
  /** 개인정보 동의 문구. 실제로 쓰기 전에 업체의 보관 기간에 맞게 고친다. */
  consent: {
    label: '개인정보 수집·이용에 동의합니다',
    rows: [
      ['수집 항목', '연락처, 지역, 선택한 문 사양, 현장 사진'],
      ['이용 목적', '견적 상담과 방문 일정 안내'],
      ['보관 기간', '상담을 마친 뒤 1년까지'],
    ],
    note: '동의를 거부할 수 있습니다. 동의하지 않으면 전화로 문의할 수 있습니다.',
  },
} as const
