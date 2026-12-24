'use client'

import { Button } from '@/lib/components/ui/button'
import { Door, DoorControls } from '@/lib/components/door'
import { lookOf, type DoorOptions, type DoorSpec } from '@/lib/site'

/** 고객 화면과 같은 단추로 문을 정한다. optional 이면 문이 없는 상태로 둘 수 있다. */
export function DoorField({
  label,
  options,
  spec,
  optional = false,
  onChange,
}: {
  label: string
  options: DoorOptions
  spec: DoorSpec | null
  optional?: boolean
  onChange(spec: DoorSpec | null): void
}) {
  const look = spec && lookOf(spec, options)
  return (
    <div className="space-y-3">
      <div className="flex min-h-9 items-center justify-between gap-4">
        <p className="text-label font-semibold">{label}</p>
        {optional || !look ? (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onChange(look ? null : options.start)}
          >
            {look ? '문 빼기' : '문 고르기'}
          </Button>
        ) : null}
      </div>
      {spec && look ? (
        <div className="grid gap-6 rounded-card bg-muted p-4 sm:grid-cols-[170px_1fr] sm:p-5">
          <div className="h-60 self-start sm:sticky sm:top-6">
            <Door look={look} scaled />
          </div>
          <DoorControls options={options} spec={spec} onChange={onChange} />
        </div>
      ) : null}
    </div>
  )
}
