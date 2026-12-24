'use server'

import { kstDateTime, kstRelativeTime } from '@/lib/kst'
import { dateLabel } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { inquiryRepository, type PageRequest } from '@/server/repository'
import type { InquiryFilter, InquiryList } from '../types'

async function _findAll(filter: InquiryFilter, pageable: PageRequest): Promise<InquiryList> {
  await requireAdmin()
  const [found, counts] = await Promise.all([
    inquiryRepository.findAll(filter, pageable),
    inquiryRepository.countByStatus(),
  ])
  return {
    ...found,
    counts,
    items: found.items.map((item) => ({
      id: item.id,
      area: item.area,
      kind: item.kind,
      door: item.door,
      note: item.note,
      dateLabel: dateLabel(item.wantedDate),
      phone: item.phone,
      photos: item.photos,
      status: item.status,
      createdLabel: kstRelativeTime(item.createdAt),
      createdAtLabel: kstDateTime(item.createdAt).slice(0, -3),
    })),
  }
}

export const findAll = createAction(_findAll)
