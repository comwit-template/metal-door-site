'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Switch } from '@/lib/components/ui/switch'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import { siteCopy, workSchema, type WorkInput, type WorkView } from '@/lib/site'
import { AdminSection, DoorField, PhotoSteps } from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'
import { useAdminWork } from '@/services/admin/state/work'

const { amount: amountLabel, days, door: doorLabel } = siteCopy.work
const digits = (value: string) => value.replace(/\D/g, '').slice(0, 4)

export function WorkForm({ work }: { work: WorkView | null }) {
  const [title, setTitle] = useState(work?.title ?? '')
  const [area, setArea] = useState(work?.area ?? '')
  const [space, setSpace] = useState(work?.space ?? '')
  const [kind, setKind] = useState(work?.kind ?? '')
  const [amount, setAmount] = useState(work?.amount ?? '')
  const [daysText, setDaysText] = useState(work ? String(work.days) : '')
  const [summary, setSummary] = useState(work?.summary ?? '')
  const [door, setDoor] = useState<WorkInput['door']>(work?.door ?? null)
  const [photos, setPhotos] = useState<WorkInput['photos']>(work?.photos ?? [])
  const [published, setPublished] = useState(work?.published ?? true)
  const [error, setError] = useState<string | null>(null)
  const site = useAdminSite((s) => ({ content: s.content.load() }))
  const content = site.content.data
  const state = useAdminWork((s) => ({ isSaving: s.isSaving, actions: s.actions }))

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = workSchema.safeParse({
      title,
      kind,
      area,
      space,
      amount,
      days: Number(daysText),
      summary,
      door,
      photos,
      published,
    })
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (parsed.success) await state.actions.save(work?.id ?? null, parsed.data)
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminSection title="사진" description="첫 장이 전, 마지막 장이 후로 비교돼요.">
        <PhotoSteps steps={photos} max={8} onChange={setPhotos} />
      </AdminSection>
      <AdminSection title="내용">
        <TextField label="제목" required>
          <Input value={title} maxLength={40} onChange={(event) => setTitle(event.target.value)} />
        </TextField>
        <div className="space-y-2">
          <p className="text-label font-semibold">{siteCopy.nav.services}</p>
          <div className="flex flex-wrap gap-1.5">
            {/* 이름을 고치기 전에 올린 기록은 옛 이름을 그대로 보여 준다. */}
            {[...new Set([...(content?.services.map((service) => service.title) ?? []), work?.kind ?? ''])]
              .filter(Boolean)
              .map((title) => (
                <Button
                  key={title}
                  variant={title === kind ? 'default' : 'outline'}
                  size="sm"
                  aria-pressed={title === kind}
                  onClick={() => setKind(title)}
                >
                  {title}
                </Button>
              ))}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="지역" required>
            <Input value={area} maxLength={20} onChange={(event) => setArea(event.target.value)} />
          </TextField>
          <TextField label="공간" required>
            <Input value={space} maxLength={12} onChange={(event) => setSpace(event.target.value)} />
          </TextField>
          <TextField label={amountLabel} helperText="문 4개, 난간 18m처럼 적어 주세요." required>
            <Input value={amount} maxLength={16} onChange={(event) => setAmount(event.target.value)} />
          </TextField>
          <TextField label={`${days} (일)`} required>
            <Input
              value={daysText}
              inputMode="numeric"
              onChange={(event) => setDaysText(digits(event.target.value))}
            />
          </TextField>
        </div>
        <TextField label="설명" required>
          <Textarea
            value={summary}
            maxLength={300}
            onChange={(event) => setSummary(event.target.value)}
          />
        </TextField>
        <label className="flex items-center justify-between gap-4 border-t border-border pt-4 text-body-sm font-semibold">
          홈페이지에 공개
          <Switch checked={published} onCheckedChange={setPublished} />
        </label>
      </AdminSection>
      {content ? (
        <AdminSection title={doorLabel} description="손님이 이 문에서 골라 보기를 시작할 수 있어요.">
          <DoorField label="문" optional options={content.door} spec={door} onChange={setDoor} />
        </AdminSection>
      ) : null}
      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-between">
        {work ? (
          <Button
            variant="ghost"
            className="text-destructive-strong"
            disabled={state.isSaving}
            onClick={() => state.actions.remove(work.id)}
          >
            지우기
          </Button>
        ) : null}
        <Button type="submit" size="lg" className="ml-auto" disabled={state.isSaving}>
          {state.isSaving ? '저장 중…' : work ? '저장' : '등록'}
        </Button>
      </div>
    </form>
  )
}
