'use client'

import { AdminSection } from '@/services/admin/_components'
import { OptionRow, type OptionDraft } from './option-row'

/** 색, 손잡이, 유리창이 함께 쓰는 목록. */
export function OptionList<T extends OptionDraft>({
  title,
  description,
  items,
  fields,
  preview,
  footer,
  onChange,
}: {
  title: string
  description?: string
  items: T[]
  fields: readonly (readonly [string, string])[]
  preview(item: T, change: (next: Partial<T>) => void): React.ReactNode
  footer: React.ReactNode
  onChange(items: T[]): void
}) {
  const change = (id: string, next: Partial<T>) =>
    onChange(items.map((item) => (item.id === id ? { ...item, ...next } : item)))
  return (
    <AdminSection title={`${title} ${items.length}`} description={description} flush>
      <ul className="divide-y divide-border">
        {items.map((item, index) => (
          <OptionRow
            key={item.id}
            item={item}
            fields={fields}
            position={
              items.length === 1
                ? 'only'
                : index === 0
                  ? 'first'
                  : index === items.length - 1
                    ? 'last'
                    : 'middle'
            }
            preview={preview(item, (next) => change(item.id, next))}
            onChange={(next) => change(item.id, next as Partial<T>)}
            onMove={(step) => {
              const next = [...items]
              next.splice(index + step, 0, ...next.splice(index, 1))
              onChange(next)
            }}
            onRemove={() => onChange(items.filter((other) => other.id !== item.id))}
          />
        ))}
      </ul>
      {items.length < 16 ? (
        <div className="border-t border-border p-4 sm:px-6">{footer}</div>
      ) : null}
    </AdminSection>
  )
}
