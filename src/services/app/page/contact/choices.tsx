'use client'

import { Button } from '@/lib/components/ui/button'

export const choice =
  'min-h-12 rounded-[4px] bg-white px-[1.05em] text-[17px] font-bold shadow-[inset_0_0_0_1.5px_#0a2c3247] hover:shadow-[inset_0_0_0_2px_var(--ink)] aria-pressed:bg-field aria-pressed:text-white aria-pressed:shadow-none'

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
