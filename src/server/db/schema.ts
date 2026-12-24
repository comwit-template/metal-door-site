/**
 * Drizzle ORM Schema
 *
 * This file is loaded by both the app and drizzle-kit. Do not import
 * server-only here; repository modules remain server-only boundaries.
 */
import { index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import type { ImageAsset } from '@/lib/image'
import type { DoorLook, InquiryStatus, SiteContent, WorkInput } from '@/lib/site'

export * from './plugin/auth/admin-schema'

/** 업체 정보와 화면 문구. 한 줄만 있고 id 는 언제나 'main' 이다. */
export const siteProfile = sqliteTable('site_profile', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  phone: text('phone').notNull(),
  email: text('email').notNull(),
  owner: text('owner').notNull(),
  businessNumber: text('business_number').notNull(),
  address: text('address').notNull(),
  area: text('area').notNull(),
  hours: text('hours').notNull(),
  /** 첫 화면, 문 선택지, 만드는 것, 서류, 안내 문구와 사진. */
  page: text('page', { mode: 'json' }).$type<Omit<SiteContent, 'company'>>().notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
})

/** 작업 기록. */
export const works = sqliteTable(
  'works',
  {
    id: text('id').primaryKey(),
    title: text('title').notNull(),
    kind: text('kind').notNull(),
    area: text('area').notNull(),
    space: text('space').notNull(),
    amount: text('amount').notNull(),
    days: integer('days').notNull(),
    summary: text('summary').notNull(),
    /** 단 문. 문이 아닌 작업은 비어 있다. */
    door: text('door', { mode: 'json' }).$type<WorkInput['door']>(),
    photos: text('photos', { mode: 'json' }).$type<WorkInput['photos']>().notNull(),
    published: integer('published', { mode: 'boolean' }).notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
    deletedAt: integer('deleted_at', { mode: 'timestamp_ms' }),
  },
  (t) => [
    index('works_public_idx').on(t.published, t.deletedAt, t.createdAt),
    index('works_created_idx').on(t.deletedAt, t.createdAt),
  ],
)

/** 견적 문의. 개인정보라서 지울 때는 사진과 함께 완전히 지운다. */
export const inquiries = sqliteTable(
  'inquiries',
  {
    id: text('id').primaryKey(),
    area: text('area').notNull(),
    kind: text('kind').notNull(),
    /** 문의한 순간의 문. 그림을 다시 그릴 수 있게 이름, 색, 손잡이 그림, 크기를 함께 남긴다. */
    door: text('door', { mode: 'json' }).$type<DoorLook>(),
    note: text('note').notNull(),
    /** YYYY-MM-DD. 비어 있으면 아직 정하지 않은 것이다. */
    wantedDate: text('wanted_date'),
    phone: text('phone').notNull(),
    photos: text('photos', { mode: 'json' }).$type<ImageAsset[]>().notNull(),
    status: text('status').$type<InquiryStatus>().notNull(),
    consentedAt: integer('consented_at', { mode: 'timestamp_ms' }).notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (t) => [
    index('inquiries_status_idx').on(t.status, t.createdAt),
    index('inquiries_created_idx').on(t.createdAt),
    index('inquiries_phone_idx').on(t.phone, t.createdAt),
  ],
)
