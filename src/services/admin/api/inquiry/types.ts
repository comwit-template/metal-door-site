import type { ImageAsset } from '@/lib/image'
import type { DoorLook, InquiryStatus } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export interface AdminInquiryAPI {
  findAll: (filter: InquiryFilter, pageable: PageRequest) => Promise<InquiryList>
  setStatus: (id: string, status: InquiryStatus) => Promise<void>
  /** 문의와 올린 사진을 완전히 지운다. */
  remove: (id: string) => Promise<void>
}

export type InquiryFilter = { status: InquiryStatus | null }
export type InquiryList = Pageable<InquiryItem> & { counts: Record<InquiryStatus, number> }
export type InquiryItem = {
  id: string
  area: string
  /** 방화문 */
  kind: string
  /** 문의한 순간의 문. 선택지를 고쳐도 바뀌지 않는다. */
  door: DoorLook | null
  note: string
  /** 1월 5일 (월) */
  dateLabel: string
  phone: string
  photos: ImageAsset[]
  status: InquiryStatus
  /** 3시간 전 */
  createdLabel: string
  /** 2026. 12. 24. 13:05 */
  createdAtLabel: string
}
