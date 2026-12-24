'use client'

import { useState, type FormEvent } from 'react'
import { PlusIcon } from '@comwit/ui/icons'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import { toast } from '@/lib/components/ui/toast'
import type { ImageAsset } from '@/lib/image'
import { siteContentSchema, type DoorOptions, type DoorSpec, type SiteContent } from '@/lib/site'
import { AdminPageHeader, AdminSection, DoorField, PhotoField } from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'
import { OptionList } from './option-list'
import type { OptionDraft } from './option-row'

type HandleDraft = OptionDraft & { image: ImageAsset }
const COLOR = [['hex', '색 코드']] as const
const HANDLE = [
  ['width', '가로 mm'],
  ['height', '세로 mm'],
] as const
const WINDOW = [...HANDLE, ['top', '위에서 mm']] as const
const SIZES = [
  ['single', 'width', '한 짝 가로'],
  ['single', 'height', '한 짝 세로'],
  ['double', 'width', '두 짝 가로'],
  ['double', 'height', '두 짝 세로'],
] as const

const text = (sizes: Record<string, number | string>) =>
  Object.fromEntries(Object.entries(sizes).map(([key, value]) => [key, String(value)]))
const numbers = (sizes: Record<string, string>) =>
  Object.fromEntries(
    Object.entries(sizes).map(([key, value]) => [key, value.trim() ? Number(value) : undefined]),
  )
const newId = () => `option-${crypto.randomUUID().slice(0, 8)}`

/** 손님이 고르는 색, 손잡이, 유리창과 어림 크기. 바꾸면 첫 화면, 문의, 문 그림이 함께 바뀐다. */
export function OptionsForm({ content }: { content: SiteContent }) {
  const { door } = content
  const [note, setNote] = useState(door.note)
  const [colors, setColors] = useState<OptionDraft[]>(() =>
    door.colors.map(({ id, name, shown, hex }) => ({ id, name, shown, sizes: { hex } })),
  )
  const [handles, setHandles] = useState<HandleDraft[]>(() =>
    door.handles.map(({ width, height, ...rest }) => ({ ...rest, sizes: text({ width, height }) })),
  )
  const [windows, setWindows] = useState<OptionDraft[]>(() =>
    door.windows.map(({ width, height, top, ...rest }) => ({
      ...rest,
      sizes: text({ width, height, top }),
    })),
  )
  const [sizes, setSizes] = useState({
    single: text(door.sizes.single),
    double: text(door.sizes.double),
  })
  const [start, setStart] = useState<DoorSpec>(door.start)
  const [error, setError] = useState<string | null>(null)
  const site = useAdminSite((state) => ({ isSaving: state.isSaving, actions: state.actions }))

  const draft = {
    note,
    colors: colors.map(({ sizes: { hex }, ...rest }) => ({ ...rest, hex })),
    handles: handles.map(({ sizes, ...rest }) => ({ ...rest, ...numbers(sizes) })),
    windows: windows.map(({ sizes, ...rest }) => ({ ...rest, ...numbers(sizes) })),
    sizes: { single: numbers(sizes.single), double: numbers(sizes.double) },
    start,
  }
  // 지운 선택지를 쓰던 문은 목록의 첫 번째 것으로 바꿔 둔다.
  const settle = (spec: DoorSpec): DoorSpec => ({
    ...spec,
    color: colors.some(({ id }) => id === spec.color) ? spec.color : (colors[0]?.id ?? ''),
    handle: handles.some(({ id }) => id === spec.handle) ? spec.handle : (handles[0]?.id ?? ''),
    window: windows.some(({ id }) => id === spec.window) ? spec.window : null,
  })
  const parsedDoor = siteContentSchema.shape.door.safeParse({ ...draft, start: settle(start) })
  // 적는 중이라 아직 맞지 않는 값이 있으면 마지막으로 저장한 선택지로 그린다.
  const options: DoorOptions = parsedDoor.data ?? door

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = siteContentSchema.safeParse({
      ...content,
      door: { ...draft, start: settle(start) },
      hero: { ...content.hero, door: settle(content.hero.door) },
      services: content.services.map((service) => ({
        ...service,
        door: service.door && settle(service.door),
      })),
    })
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (!parsed.success) toast.error(parsed.error.issues[0].message)
    else await site.actions.save(parsed.data)
  }

  const saveButton = (
    <Button type="submit" size="lg" disabled={site.isSaving}>
      {site.isSaving ? '저장 중…' : '저장'}
    </Button>
  )
  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminPageHeader title="문 선택지" action={saveButton} />

      <OptionList
        title="손잡이"
        description="배경이 투명한 그림이면 문에 자연스럽게 달려요. 경첩이 왼쪽인 문에 달린 모습으로 넣어 주세요."
        items={handles}
        fields={HANDLE}
        onChange={setHandles}
        preview={(item, change) => (
          <PhotoField
            label={item.name || '새 손잡이'}
            image={item.image}
            className="[&_img]:object-contain [&_img]:p-1.5"
            onChange={(image) => change({ image })}
          />
        )}
        footer={
          <div className="flex items-center gap-4">
            <PhotoField
              label="새 손잡이 그림"
              image={null}
              className="w-24 shrink-0"
              onChange={(image) => {
                const width = Math.max(20, Math.round(Math.min(180, (240 * image.width) / image.height)))
                const height = Math.max(20, Math.round((width * image.height) / image.width))
                setHandles([
                  ...handles,
                  { id: newId(), name: '', shown: true, image, sizes: text({ width, height }) },
                ])
              }}
            />
            <p className="text-body-sm text-soft-foreground">
              <PlusIcon className="mr-1 inline size-4" />
              그림을 넣으면 손잡이가 생겨요.
            </p>
          </div>
        }
      />

      <OptionList
        title="색"
        items={colors}
        fields={COLOR}
        onChange={setColors}
        preview={(item) => (
          <span
            className="block h-13 rounded-control border border-border"
            style={{ backgroundColor: item.sizes.hex }}
          />
        )}
        footer={
          <Button
            variant="outline"
            onClick={() =>
              setColors([...colors, { id: newId(), name: '', shown: true, sizes: { hex: '#888888' } }])
            }
          >
            색 추가
          </Button>
        }
      />

      <OptionList
        title="유리창"
        description="문짝 가운데에 놓여요."
        items={windows}
        fields={WINDOW}
        onChange={setWindows}
        preview={(item) => (
          <svg viewBox="0 0 1000 2100" className="mx-auto h-16 text-muted-foreground" aria-hidden="true">
            <rect x="30" y="30" width="940" height="2040" fill="none" stroke="currentColor" strokeWidth="50" />
            <rect
              x={500 - Number(item.sizes.width) / 2 || 0}
              y={Number(item.sizes.top) || 0}
              width={Number(item.sizes.width) || 0}
              height={Number(item.sizes.height) || 0}
              fill="currentColor"
            />
          </svg>
        )}
        footer={
          <Button
            variant="outline"
            onClick={() =>
              setWindows([
                ...windows,
                { id: newId(), name: '', shown: true, sizes: text({ width: 300, height: 600, top: 330 }) },
              ])
            }
          >
            유리창 추가
          </Button>
        }
      />

      <AdminSection title="어림 크기와 안내" description="손님이 크기를 적기 전에 그리는 문이에요. 단위는 mm.">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {SIZES.map(([leaves, key, label]) => (
            <TextField key={label} label={label} required>
              <Input
                value={sizes[leaves][key]}
                inputMode="numeric"
                onChange={(event) =>
                  setSizes({ ...sizes, [leaves]: { ...sizes[leaves], [key]: event.target.value } })
                }
              />
            </TextField>
          ))}
        </div>
        <TextField label="그림 아래에 나오는 안내" required>
          <Input value={note} maxLength={60} onChange={(event) => setNote(event.target.value)} />
        </TextField>
      </AdminSection>

      <AdminSection title="고르기 시작하는 문">
        <DoorField
          label="처음 보이는 모습"
          options={options}
          spec={settle(start)}
          onChange={(spec) => spec && setStart(spec)}
        />
      </AdminSection>

      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-end">{saveButton}</div>
    </form>
  )
}
