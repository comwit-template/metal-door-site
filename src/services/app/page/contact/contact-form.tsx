'use client'

import { useState, type FormEvent } from 'react'
import { DoorControls } from '@/lib/components/door'
import { Button } from '@/lib/components/ui/button'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Input } from '@/lib/components/ui/input'
import { DatePicker } from '@/lib/components/ui/date-picker'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import { kstToday } from '@/lib/kst'
import { formatPhone, inquirySchema, siteCopy } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { DoorStage, slitButton, useContent, useDoor } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { Choices, choice } from './choices'
import { FieldGroup } from './field-group'
import styles from './contact.module.css'
import { PhotoPicker, type PickedPhoto } from './photo-picker'

const { form, consent } = siteCopy
/** 화면에 나오는 순서. 잘못 적은 첫 칸으로 옮겨 줄 때 쓴다. */
const ORDER = ['kind', 'door', 'area', 'wantedDate', 'note', 'phone', 'agreed'] as const
type Field = (typeof ORDER)[number]

const inputLook = 'h-14 rounded-[4px] border border-ink/30 bg-white px-4 text-[18px]'
/** 이름과 오류는 단추 묶음(FieldGroup)과 같은 크기로 맞춘다. */
const field = 'gap-3! [&_label]:text-[18px] [&_label]:font-extrabold [&_p]:text-[15px] [&_p]:font-semibold'

export function ContactForm() {
  const { services } = useContent()
  const { options, isPicked, spec, look, actions } = useDoor()
  const [kind, setKind] = useState('')
  const [note, setNote] = useState('')
  const [area, setArea] = useState('')
  const [wantedDate, setWantedDate] = useState('')
  const [dateUnknown, setDateUnknown] = useState(false)
  const [phone, setPhone] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [photos, setPhotos] = useState<PickedPhoto[]>([])
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const inquiry = useInquiry((state) => ({
    isSending: state.isSending,
    error: state.error,
    actions: state.actions,
  }))
  const clear = (name: Field) => setErrors((current) => ({ ...current, [name]: undefined }))

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = inquirySchema.safeParse({
      kind,
      door: isPicked ? spec : null,
      note,
      area,
      wantedDate: dateUnknown ? null : wantedDate,
      phone,
      agreed,
    })
    if (parsed.success) {
      setErrors({})
      await inquiry.actions.send(
        parsed.data,
        photos.map((photo) => photo.file),
      )
      return
    }
    const next: typeof errors = {}
    for (const issue of parsed.error.issues) next[issue.path[0] as Field] ??= issue.message
    setErrors(next)
    const first = ORDER.find((name) => next[name])
    const target = document.getElementById(`field-${first}`)
    target?.scrollIntoView({ block: 'center' })
    target?.querySelector<HTMLElement>('input, button')?.focus({ preventScroll: true })
  }

  return (
    <form noValidate onSubmit={submit} className="grid max-w-[820px] gap-10">
      <FieldGroup name="kind" label={form.kind.label} error={errors.kind}>
        <Choices
          options={services.map(({ title }) => title)}
          value={kind}
          onChange={(value) => {
            setKind(value)
            clear('kind')
          }}
        />
      </FieldGroup>

      <FieldGroup name="door" label={form.door.label} error={errors.door}>
        {isPicked ? (
          <>
            <DoorStage look={look} className={styles.strip} />
            <DoorControls options={options} spec={spec} onChange={actions.put} />
            <Button
              variant="plain"
              size="none"
              className="min-h-11 text-[16px] font-bold underline underline-offset-4"
              onClick={actions.clear}
            >
              {form.door.remove}
            </Button>
          </>
        ) : (
          <Button
            variant="plain"
            size="none"
            className={slitButton({ tone: 'paper' })}
            onClick={() =>
              actions.put(services.find(({ title }) => title === kind)?.door ?? options.start)
            }
          >
            {form.door.add}
          </Button>
        )}
      </FieldGroup>

      <div id="field-area">
        <TextField label={form.area.label} error={errors.area} className={field}>
          <Input
            className={inputLook}
            value={area}
            placeholder={form.area.placeholder}
            autoComplete="address-level2"
            onChange={(event) => {
              setArea(event.target.value)
              clear('area')
            }}
          />
        </TextField>
      </div>

      <FieldGroup name="wantedDate" label={form.date.label} error={errors.wantedDate}>
        <div className="flex flex-wrap gap-2">
          <DatePicker
            className={cn(inputLook, 'w-[230px] font-bold')}
            value={dateUnknown ? '' : wantedDate}
            min={kstToday()}
            triggerProps={{ 'aria-label': form.date.label }}
            onChange={(value) => {
              setWantedDate(value)
              setDateUnknown(false)
              clear('wantedDate')
            }}
          />
          <Button
            variant="plain"
            size="none"
            aria-pressed={dateUnknown}
            className={cn(choice, 'min-h-14')}
            onClick={() => {
              setDateUnknown(!dateUnknown)
              clear('wantedDate')
            }}
          >
            {form.date.unknown}
          </Button>
        </div>
      </FieldGroup>

      <div id="field-note">
        <TextField label={form.note.label} error={errors.note} className={field}>
          <Textarea
            className={cn(inputLook, 'h-28 py-3.5')}
            value={note}
            maxLength={300}
            placeholder={form.note.placeholder}
            onChange={(event) => {
              setNote(event.target.value)
              clear('note')
            }}
          />
        </TextField>
      </div>

      <FieldGroup name="photos" label={form.photos.label} hint={form.photos.hint}>
        <PhotoPicker photos={photos} onChange={setPhotos} />
      </FieldGroup>

      <div id="field-phone">
        <TextField label={form.phone.label} error={errors.phone} className={field}>
          <Input
            type="tel"
            className={inputLook}
            value={phone}
            placeholder={form.phone.placeholder}
            autoComplete="tel"
            onChange={(event) => {
              setPhone(formatPhone(event.target.value))
              clear('phone')
            }}
          />
        </TextField>
      </div>

      <div id="field-agreed" className="border-t-2 border-ink/20 pt-6">
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[18px] font-extrabold">
          <Checkbox
            checked={agreed}
            onCheckedChange={(value) => {
              setAgreed(value)
              clear('agreed')
            }}
            className="size-6 rounded-[3px] border-ink/50 bg-white"
          />
          {consent.label}
        </label>
        {errors.agreed ? (
          <p role="alert" className="mt-1 text-[15px] font-semibold text-destructive-strong">
            {errors.agreed}
          </p>
        ) : null}
        <dl className="mt-3 grid gap-1 text-[15px] leading-relaxed text-ink/75">
          {consent.rows.map(([label, value]) => (
            <div key={label} className="flex gap-3">
              <dt className="w-[5.6em] shrink-0 font-bold">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-[15px] text-ink/75">{consent.note}</p>
      </div>

      <div>
        {inquiry.error ? (
          <p role="alert" className="mb-3 text-[16px] font-bold text-destructive-strong">
            {inquiry.error}
          </p>
        ) : null}
        {sampleSite ? (
          <p className="mb-3 text-[16px] font-semibold">
            견본 홈페이지예요. 문의는 이 브라우저에만 남고 실제로 접수되지 않아요.
          </p>
        ) : null}
        <Button
          type="submit"
          variant="plain"
          size="none"
          disabled={inquiry.isSending}
          className={cn(slitButton(), 'h-16 w-full text-[20px]')}
        >
          {inquiry.isSending ? '보내는 중…' : '견적 문의 보내기'}
        </Button>
      </div>
    </form>
  )
}
