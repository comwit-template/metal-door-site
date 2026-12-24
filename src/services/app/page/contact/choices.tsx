'use client'

import { Button } from '@/lib/components/ui/button'

export const choice =
  'min-h-12 px-[1.15em] text-[16px] font-medium shadow-[inset_0_0_0_1px_#0b1f2240] hover:shadow-[inset_0_0_0_1px_var(--ink)] aria-pressed:bg-ink aria-pressed:text-white'

/** 하나만 고르는 큰 단추들. */
export function Choices({
  options,
  value,
  onChange,
}: {
  options: readonly string[]
  value: string
  onChange(value: string): void
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Button
          key={option}
          variant="plain"
          size="none"
          aria-pressed={option === value}
          className={choice}
          onClick={() => onChange(option)}
        >
          {option}
        </Button>
      ))}
    </div>
  )
}
