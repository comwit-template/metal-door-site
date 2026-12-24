'use client'

import { useEffect, useRef } from 'react'
import { Button } from '@/lib/components/ui/button'
import { Door } from '@/lib/components/door'
import { dateLabel, doorRows, siteCopy, type DoorLook } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { slitButton } from '@/services/app/_components'
import type { SentInquiry } from '@/services/app/state/inquiry'

const { form } = siteCopy

export function ContactSent({
  sent,
  look,
  onReset,
}: {
  sent: SentInquiry
  look: DoorLook | null
  onReset(): void
}) {
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    title.current?.focus({ preventScroll: true })
    title.current?.scrollIntoView({ block: 'center' })
  }, [])
  const rows = [
    ['필요한 일', sent.kind],
    ...(look ? doorRows(look) : []),
    [form.area.label, sent.area],
    [form.date.label, dateLabel(sent.wantedDate)],
    [form.note.label, sent.note],
    [form.photos.label, sent.photoCount ? `${sent.photoCount}장` : '없음'],
    [form.phone.label, sent.phone],
  ].filter(([, value]) => value)
  return (
    <div className="max-w-[820px]">
      <h2 ref={title} tabIndex={-1} className="text-[clamp(26px,2.6vw,40px)] font-medium outline-none">
        {sampleSite ? '이렇게 접수돼요.' : '문의를 받았어요.'}
      </h2>
      <p className="type-body mt-[0.8em]">
        {sampleSite
          ? '견본 홈페이지라 실제로 접수되지 않았어요. 적은 내용은 이 브라우저에만 남아 있어요.'
          : '적어 주신 번호로 연락드릴게요.'}
      </p>
      {sent.failedPhotos ? (
        <p role="alert" className="mt-3 text-[16px] font-medium text-destructive-strong">
          사진 {sent.failedPhotos}장은 올리지 못했어요. 통화할 때 알려 주세요.
        </p>
      ) : null}
      {look ? (
        <div className="mt-7 h-[300px] w-fit min-w-[170px] min-[1001px]:hidden">
          <Door look={look} />
        </div>
      ) : null}
      <dl className="mt-9 border-t border-ink text-[16px]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-6 border-b border-ink/15 py-3">
            <dt className="shrink-0 text-ink/75">{label}</dt>
            <dd className="text-right font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <Button
        variant="plain"
        size="none"
        className={`${slitButton({ tone: 'paper' })} mt-9`}
        onClick={onReset}
      >
        다른 문의 하기
      </Button>
    </div>
  )
}
