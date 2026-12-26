'use server'

import { z } from 'zod'
import {
  inquirySchema,
  lookOf,
  PHOTO_LIMIT,
  uploadType,
  type InquiryInput,
  type UploadType,
} from '@/lib/site'
import { ActionError, createAction } from '@/lib/utils'
import { inquiryRepository, siteRepository } from '@/server/repository'
import { inquiryPhotoPath } from '@/server/site'
import { createPresignedUploadUrl } from '@/server/storage'
import type { CreatedInquiry } from '../types'

const HOUR = 60 * 60 * 1000
/** 한 번호로 한 시간에 받을 문의와, 홈페이지 전체가 한 시간에 받을 문의. */
const PER_PHONE = 5
const PER_SITE = 60

async function _create(input: InquiryInput, photoTypes: UploadType[]): Promise<CreatedInquiry> {
  const parsed = inquirySchema.safeParse(input)
  const types = z.array(uploadType).max(PHOTO_LIMIT).safeParse(photoTypes)
  if (!parsed.success || !types.success)
    throw new ActionError('적은 내용을 다시 확인해 주세요.')

  const site = await siteRepository.find()
  if (!site) throw new ActionError('현재 온라인 문의를 받을 수 없습니다. 전화로 문의해 주세요.')
  // 고르는 사이에 관리자가 선택지를 바꾼 경우다. 다른 문으로 받으면 견적이 틀어진다.
  const door = parsed.data.door && lookOf(parsed.data.door, site.door)
  if (parsed.data.door && !door)
    throw new ActionError('문 사양이 변경됐습니다. 화면을 새로 고친 뒤 다시 골라 주세요.')
  if (!site.services.some(({ title }) => title === parsed.data.kind))
    throw new ActionError('시공 품목이 변경됐습니다. 화면을 새로 고친 뒤 다시 골라 주세요.')

  const since = new Date(Date.now() - HOUR)
  const [samePhone, all] = await Promise.all([
    inquiryRepository.countSince(since, parsed.data.phone),
    inquiryRepository.countSince(since),
  ])
  if (samePhone >= PER_PHONE || all >= PER_SITE)
    throw new ActionError('현재 추가 문의를 받을 수 없습니다. 전화로 문의해 주세요.')

  const id = await inquiryRepository.create(parsed.data, door)
  try {
    const tickets = await Promise.all(
      types.data.map((type) =>
        createPresignedUploadUrl(
          type === 'image/webp' ? 'photo.webp' : 'photo.jpg',
          type,
          inquiryPhotoPath(id),
        ),
      ),
    )
    return {
      id,
      tickets: tickets.map(({ key, url, method, headers }) => ({ key, url, method, headers })),
    }
  } catch (error) {
    // 문의는 이미 저장됐다. 저장소 문제로 문의까지 잃지 않게 사진만 포기한다.
    console.error('[inquiry] photo upload unavailable', error instanceof Error ? error.name : '')
    return { id, tickets: [] }
  }
}

export const create = createAction(_create)
