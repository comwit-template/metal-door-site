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
    [form.kind.label, sent.kind],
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
        {sampleSite ? '문의 내용 미리보기' : '견적 문의를 접수했습니다.'}
      </h2>
      <p className="type-body mt-[0.8em]">
        {sampleSite
          ? '실제로 문의를 접수하지 않았습니다. 입력한 내용과 사진은 업체에 전송되지 않았습니다.'
          : '입력하신 번호로 연락드리겠습니다.'}
      </p>
      {sent.failedPhotos ? (
        <p role="alert" className="mt-3 text-[16px] font-medium text-destructive-strong">
          사진 {sent.failedPhotos}장을 {sampleSite ? '읽지 못했습니다.' : '첨부하지 못했습니다. 통화할 때 알려 주세요.'}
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
            <dd className="min-w-0 text-right font-medium wrap-anywhere">{value}</dd>
          </div>
        ))}
      </dl>
      <Button
        variant="plain"
        size="none"
        className={`${slitButton({ tone: 'paper' })} mt-9`}
        onClick={onReset}
      >
        {sampleSite ? '새로 작성하기' : '다른 견적 문의하기'}
      </Button>
    </div>
  )
}
