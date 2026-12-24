/**
 * 업종마다 달라지는 낱말. 다른 업종으로 만들 때 이 파일과 `src/lib/sample-site/content.ts` 를 바꾼다.
 * 업체 정보, 문 선택지, 작업 기록처럼 관리자에서 고치는 내용은 여기에 두지 않는다.
 */
export const siteCopy = {
  nav: {
    door: '문 골라 보기',
    services: '만드는 것',
    works: '작업 기록',
    contact: '견적 문의',
  },
  /** 구간의 영어 제목. 아래에 같은 뜻의 한국어를 작게 붙인다. */
  titles: {
    door: 'Your door',
    services: 'What we make',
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
    start: '이 문에서 골라 보기',
    open: '열어 보기',
    close: '닫아 보기',
    reset: '처음부터',
    fields: {
      leaves: '문짝',
      swing: '여는 방향',
      color: '색',
      handle: '손잡이',
      window: '유리창',
      size: '크기',
      count: '개수',
    },
    width: '가로',
    height: '세로',
    /** 크기 칸 아래에 나오는 재는 법. */
    measure: '문틀 바깥 끝에서 끝까지 재 주세요.',
    unknown: '아직 안 쟀어요',
  },
  work: {
    amount: '작업한 양',
    days: '작업 기간',
    door: '이때 단 문',
  },
  papers: {
    name: '제품 이름',
    number: '인정 번호',
    /** 견본에서만 보이는 자리표시. */
    empty: ['인정 제품', '시험 성적서', '납품 확인서'],
    slot: '받은 뒤 넣는 자리',
  },
  form: {
    kind: { label: '무엇이 필요하세요?' },
    door: { label: '원하는 문', add: '문 골라서 담기', remove: '문 빼기' },
    area: { label: '지역', placeholder: '예: 서울 마포구' },
    note: { label: '더 알려 주실 것', placeholder: '예: 문이 바닥에 끌리고 잘 안 닫혀요' },
    date: { label: '희망 날짜', unknown: '아직 안 정했어요' },
    photos: {
      label: '현장 사진',
      hint: '문이나 난간 전체가 보이게 찍어 주시면 좋아요. 5장까지 넣을 수 있어요.',
    },
    phone: { label: '연락처', placeholder: '010-0000-0000' },
  },
  /** 개인정보 동의 문구. 실제로 쓰기 전에 업체의 보관 기간에 맞게 고친다. */
  consent: {
    label: '개인정보 수집과 이용에 동의합니다',
    rows: [
      ['모으는 정보', '연락처, 지역, 고른 문, 현장 사진'],
      ['쓰는 곳', '견적 상담과 방문 일정 안내'],
      ['보관 기간', '상담을 마친 뒤 1년까지'],
    ],
    note: '동의하지 않으셔도 됩니다. 그때는 전화로 문의해 주세요.',
  },
} as const
