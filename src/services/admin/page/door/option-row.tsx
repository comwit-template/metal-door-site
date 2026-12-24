'use client'

import { ArrowDownIcon, ArrowUpIcon, Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Switch } from '@/lib/components/ui/switch'
import { cn } from '@/lib/utils'

/** 숫자는 적는 동안 글자로 둔다. 저장할 때 확인한다. */
export type OptionDraft = { id: string; name: string; shown: boolean; sizes: Record<string, string> }

/** 선택지 한 줄: 그림, 이름, 크기, 보이기, 순서, 지우기. */
export function OptionRow<T extends OptionDraft>({
  item,
  fields,
  position,
  preview,
  onChange,
  onMove,
  onRemove,
}: {
  item: T
  /** 크기 칸의 열쇠와 이름. */
  fields: readonly (readonly [string, string])[]
  position: 'first' | 'middle' | 'last' | 'only'
  preview: React.ReactNode
  onChange(change: Partial<OptionDraft>): void
  onMove(step: -1 | 1): void
  onRemove(): void
}) {
  const name = item.name || '새 선택지'
  return (
    <li className="grid grid-cols-[72px_1fr] items-center gap-x-4 gap-y-3 px-4 py-3 sm:px-6 lg:grid-cols-[72px_1fr_270px_auto]">
      {preview}
      <Input
        aria-label={`${name} 이름`}
        value={item.name}
        maxLength={10}
        placeholder="이름"
        onChange={(event) => onChange({ name: event.target.value })}
      />
      <div
        className={cn(
          'grid gap-2 max-lg:col-span-2',
          fields.length === 3 ? 'grid-cols-3' : fields.length === 2 ? 'grid-cols-2' : 'grid-cols-1',
        )}
      >
        {fields.map(([key, label]) => (
          <label key={key} className="text-caption font-medium text-muted-foreground">
            {label}
            <Input
              className="mt-1"
              aria-label={`${name} ${label}`}
              value={item.sizes[key]}
              inputMode={key === 'hex' ? 'text' : 'numeric'}
              onChange={(event) =>
                onChange({ sizes: { ...item.sizes, [key]: event.target.value } })
              }
            />
          </label>
        ))}
      </div>
      <div className="flex items-center max-lg:col-span-2 max-lg:justify-end">
        <Switch
          className="mr-2"
          aria-label={`${name} 보이기`}
          checked={item.shown}
          onCheckedChange={(shown) => onChange({ shown })}
        />
        <Button
          variant="ghost"
          size="icon"
          aria-label={`${name} 위로`}
          disabled={position === 'first' || position === 'only'}
          onClick={() => onMove(-1)}
        >
          <ArrowUpIcon />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`${name} 아래로`}
          disabled={position === 'last' || position === 'only'}
          onClick={() => onMove(1)}
        >
          <ArrowDownIcon />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`${name} 지우기`}
          disabled={position === 'only'}
          onClick={onRemove}
        >
          <Trash2Icon />
        </Button>
      </div>
    </li>
  )
}
