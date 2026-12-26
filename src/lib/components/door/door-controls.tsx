'use client'

import { useId, useState } from 'react'
import { CheckIcon, MinusIcon, PlusIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { DOOR_LIMITS, doorSpecSchema, doorWords, siteCopy, type DoorOptions, type DoorSpec } from '@/lib/site'
import { LeafIcon, PaneIcon, SwingIcon } from './door-icons'
import styles from './door-controls.module.css'

const { fields, width, height, measure, unknown } = siteCopy.door

/** 문짝 수를 바꾸면 적어 둔 가로도 그 문짝 수의 어림 크기로 바꾼다. */
function withLeaves(spec: DoorSpec, leaves: 1 | 2, sizes: DoorOptions['sizes']): DoorSpec {
  if (spec.leaves === leaves) return spec
  const { width: across } = sizes[leaves === 1 ? 'single' : 'double']
  return { ...spec, leaves, size: spec.size && { ...spec.size, width: across } }
}

/** 문을 고르는 단추들. 고객 화면과 관리자가 함께 쓴다. */
export function DoorControls({
  options,
  spec,
  onChange,
}: {
  options: DoorOptions
  spec: DoorSpec
  onChange(spec: DoorSpec): void
}) {
  const change = (next: Partial<DoorSpec>) => onChange({ ...spec, ...next })
  /** 숨긴 선택지라도 지금 고른 것은 보여 준다. */
  const visible = <T extends { id: string; shown: boolean }>(list: T[], picked: string | null) =>
    list.filter(({ id, shown }) => shown || id === picked)
  const swings =
    spec.leaves === 2
      ? (['push', 'pull'] as const).map((swing) => ({ hinge: spec.hinge, swing }))
      : (['push', 'pull'] as const).flatMap((swing) =>
          (['left', 'right'] as const).map((hinge) => ({ hinge, swing })),
        )
  return (
    <div className={styles.controls}>
      <Group label={fields.leaves}>
        {([1, 2] as const).map((leaves) => (
          <Option
            key={leaves}
            label={doorWords.leaves[leaves]}
            pressed={spec.leaves === leaves}
            onClick={() => onChange(withLeaves(spec, leaves, options.sizes))}
          >
            <LeafIcon leaves={leaves} />
          </Option>
        ))}
      </Group>

      <Group label={fields.swing}>
        {swings.map(({ hinge, swing }) => (
          <Option
            key={hinge + swing}
            label={doorWords.swing[swing]}
            sub={spec.leaves === 1 ? doorWords.hinge[hinge] : undefined}
            pressed={spec.swing === swing && (spec.leaves === 2 || spec.hinge === hinge)}
            onClick={() => change({ hinge, swing })}
          >
            <SwingIcon leaves={spec.leaves} hinge={hinge} swing={swing} />
          </Option>
        ))}
      </Group>

      <Group label={fields.color} value={options.colors.find(({ id }) => id === spec.color)?.name}>
        {visible(options.colors, spec.color).map(({ id, name, hex }) => (
          <Button
            key={id}
            variant="plain"
            size="none"
            className={styles.color}
            style={{ backgroundColor: hex }}
            aria-label={name}
            aria-pressed={id === spec.color}
            onClick={() => change({ color: id })}
          >
            {id === spec.color ? <CheckIcon data-light={isLight(hex)} /> : null}
          </Button>
        ))}
      </Group>

      <Group label={fields.handle}>
        {visible(options.handles, spec.handle).map(({ id, name, image }) => (
          <Option
            key={id}
            label={name}
            pressed={id === spec.handle}
            onClick={() => change({ handle: id })}
          >
            <img src={image.url} width={image.width} height={image.height} alt="" draggable="false" />
          </Option>
        ))}
      </Group>

      <Group label={fields.window}>
        <Option
          label={doorWords.noWindow}
          pressed={spec.window === null}
          onClick={() => change({ window: null })}
        >
          <PaneIcon pane={null} />
        </Option>
        {visible(options.windows, spec.window).map((window) => (
          <Option
            key={window.id}
            label={window.name}
            pressed={window.id === spec.window}
            onClick={() => change({ window: window.id })}
          >
            <PaneIcon pane={window} />
          </Option>
        ))}
      </Group>

      <SizeFields
        key={`${spec.leaves}${spec.size === null}`}
        spec={spec}
        fallback={options.sizes[spec.leaves === 1 ? 'single' : 'double']}
        onChange={(size) => change({ size })}
      />

      <Group label={fields.count}>
        <div className={styles.count}>
          <Button
            variant="plain"
            size="none"
            aria-label="하나 줄이기"
            disabled={spec.count <= 1}
            onClick={() => change({ count: spec.count - 1 })}
          >
            <MinusIcon />
          </Button>
          <output>{spec.count}</output>
          <Button
            variant="plain"
            size="none"
            aria-label="하나 늘리기"
            disabled={spec.count >= 99}
            onClick={() => change({ count: spec.count + 1 })}
          >
            <PlusIcon />
          </Button>
        </div>
      </Group>
    </div>
  )
}

function Group({
  label,
  value,
  children,
}: {
  label: string
  value?: string
  children: React.ReactNode
}) {
  const id = useId()
  return (
    <div role="group" aria-labelledby={id} className={styles.group}>
      <p id={id}>
        {label}
        {value ? <span>{value}</span> : null}
      </p>
      <div>{children}</div>
    </div>
  )
}

function Option({
  label,
  sub,
  pressed,
  onClick,
  children,
}: {
  label: string
  sub?: string
  pressed: boolean
  onClick(): void
  children: React.ReactNode
}) {
  return (
    <Button
      variant="plain"
      size="none"
      className={styles.option}
      aria-pressed={pressed}
      onClick={onClick}
    >
      {children}
      <span>
        {sub ? <small>{sub}</small> : null}
        {label}
      </span>
    </Button>
  )
}

/** 적는 동안에는 글자로 두고, 그릴 수 있는 크기가 될 때마다 문에 옮긴다. */
function SizeFields({
  spec,
  fallback,
  onChange,
}: {
  spec: DoorSpec
  fallback: { width: number; height: number }
  onChange(size: DoorSpec['size']): void
}) {
  const id = useId()
  const [draft, setDraft] = useState(() => {
    const { width: across, height: tall } = spec.size ?? fallback
    return { width: String(across), height: String(tall) }
  })
  const [error, setError] = useState<{ field: PropertyKey | undefined; message: string } | null>(null)
  const known = spec.size !== null

  function edit(key: 'width' | 'height', text: string) {
    const next = { ...draft, [key]: text.replace(/\D/g, '').slice(0, 4) }
    setDraft(next)
    const parsed = doorSpecSchema.safeParse({
      ...spec,
      size: { width: Number(next.width), height: Number(next.height) },
    })
    const issue = parsed.error?.issues[0]
    setError(issue ? { field: issue.path[1], message: issue.message } : null)
    if (parsed.success) onChange(parsed.data.size)
  }

  const [min, max] = DOOR_LIMITS.width.map((limit) => limit * spec.leaves)
  const rows = [
    ['width', width, min, max],
    ['height', height, ...DOOR_LIMITS.height],
  ] as const
  return (
    <div role="group" aria-labelledby={id} className={styles.group}>
      <p id={id}>{fields.size}</p>
      <div className={styles.size}>
        {known
          ? rows.map(([key, label, low, high]) => (
              <div key={key} className={styles.measure}>
                <label htmlFor={`${id}${key}`}>{label}</label>
                <Input
                  bare
                  type="range"
                  aria-label={`${label} 밀어서 맞추기`}
                  min={low}
                  max={high}
                  step={10}
                  value={Number(draft[key]) || low}
                  onChange={(event) => edit(key, event.target.value)}
                />
                <span>
                  <Input
                    bare
                    id={`${id}${key}`}
                    inputMode="numeric"
                    value={draft[key]}
                    aria-invalid={error?.field === key || undefined}
                    onChange={(event) => edit(key, event.target.value)}
                  />
                  mm
                </span>
              </div>
            ))
          : null}
        <div className={styles.hint}>
          <Button
            variant="plain"
            size="none"
            aria-pressed={!known}
            onClick={() => onChange(known ? null : fallback)}
          >
            {unknown}
          </Button>
          <small role={error ? 'alert' : undefined} data-error={Boolean(error)}>
            {error?.message ?? (known ? measure : '미리보기에는 기본 치수를 사용합니다.')}
          </small>
        </div>
      </div>
    </div>
  )
}

function isLight(hex: string) {
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16))
  return r * 0.3 + g * 0.59 + b * 0.11 > 150
}
