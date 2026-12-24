'use client'

import Link from 'next/link'
import { PhoneIcon, Trash2Icon } from '@comwit/ui/icons'
import { Door } from '@/lib/components/door'
import { Button } from '@/lib/components/ui/button'
import { SegmentedControl } from '@/lib/components/ui/segmented-control'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/lib/components/ui/sheet'
import { doorRows, inquiryStatuses, siteCopy, type InquiryStatus } from '@/lib/site'
import { useAdminInquiry } from '@/services/admin/state/inquiry'

export function InquirySheet() {
  const inquiry = useAdminInquiry((state) => ({
    opened: state.opened,
    isSaving: state.isSaving,
    actions: state.actions,
  }))
  const item = inquiry.opened
  return (
    <Sheet open={item !== null} onOpenChange={(open) => !open && inquiry.actions.open(null)}>
      <SheetContent
        glassVariant="frosted"
        className="w-full overflow-y-auto max-sm:rounded-none sm:max-w-md"
      >
        {item ? (
          <>
            <SheetHeader>
              <SheetTitle>
                {item.kind}
              </SheetTitle>
              <SheetDescription>{item.createdAtLabel}</SheetDescription>
            </SheetHeader>
            <div className="space-y-6 px-4 pb-8">
              <Button asChild size="lg" className="w-full text-title-sm">
                <a href={`tel:${item.phone}`}>
                  <PhoneIcon />
                  {item.phone}
                </a>
              </Button>
              <SegmentedControl<InquiryStatus>
                aria-label="상태 바꾸기"
                value={item.status}
                disabled={inquiry.isSaving}
                onValueChange={(status) => inquiry.actions.setStatus(item.id, status)}
                options={Object.entries(inquiryStatuses).map(([value, label]) => ({
                  label,
                  value: value as InquiryStatus,
                }))}
              />
              {item.door ? (
                <div className="grid grid-cols-[132px_1fr] items-center gap-5 rounded-card bg-muted p-4">
                  <div className="h-56">
                    <Door look={item.door} />
                  </div>
                  <dl className="space-y-1.5 text-body-sm">
                    {doorRows(item.door).map(([label, value]) => (
                      <div key={label}>
                        <dt className="text-label text-muted-foreground">{label}</dt>
                        <dd className="font-semibold">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}
              {item.note ? (
                <p className="text-body-sm leading-relaxed">
                  <span className="block text-label text-muted-foreground">
                    {siteCopy.form.note.label}
                  </span>
                  {item.note}
                </p>
              ) : null}
              <dl className="divide-y divide-border border-y border-border text-body-sm">
                {[
                  [siteCopy.form.area.label, item.area],
                  [siteCopy.form.date.label, item.dateLabel],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
              {item.photos.length ? (
                <div className="grid grid-cols-2 gap-2">
                  {item.photos.map((photo, index) => (
                    <Link key={photo.url} href={photo.url} target="_blank" rel="noopener noreferrer">
                      <img
                        src={photo.thumb ?? photo.url}
                        alt={`현장 사진 ${index + 1}`}
                        width={photo.width}
                        height={photo.height}
                        className="aspect-square w-full rounded-control object-cover"
                      />
                    </Link>
                  ))}
                </div>
              ) : null}
              <Button
                variant="ghost"
                className="text-destructive-strong"
                disabled={inquiry.isSaving}
                onClick={() => inquiry.actions.remove(item.id)}
              >
                <Trash2Icon />
                문의 지우기
              </Button>
            </div>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}
