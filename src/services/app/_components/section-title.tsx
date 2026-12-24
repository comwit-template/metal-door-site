'use client'

import { cn } from '@/lib/utils'

/** 크게 쓴 영어 제목과 작게 붙인 한국어. 읽어 주는 이름은 한국어다. */
export function SectionTitle({
  en,
  ko,
  as: Tag = 'h2',
  className,
}: {
  en: string
  ko: string
  as?: 'h1' | 'h2'
  className?: string
}) {
  return (
    <Tag className={cn('flex flex-wrap items-baseline gap-x-[0.9em] gap-y-1.5', className)}>
      <span aria-hidden="true" lang="en" className={Tag === 'h1' ? 'type-hero' : 'type-title'}>
        {en}
      </span>
      <span className="text-[clamp(15px,1.05vw,17px)] font-medium opacity-70">{ko}</span>
    </Tag>
  )
}
