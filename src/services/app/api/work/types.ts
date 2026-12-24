import type { WorkView } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export interface WorkAPI {
  /** 공개한 작업 기록. 최근 순서. */
  findAll: (pageable: PageRequest) => Promise<Pageable<WorkView>>
  /** 없거나 숨긴 기록은 null. */
  find: (id: string) => Promise<WorkView | null>
}
