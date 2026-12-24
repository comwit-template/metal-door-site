'use client'

import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import { siteCopy, type SiteContent } from '@/lib/site'
import { PhotoField } from '@/services/admin/_components'

type Paper = SiteContent['papers']['items'][number]

/** 업체가 받은 서류. 제품 이름과 번호를 적고 서류 사진을 붙인다. */
export function PaperList({ items, onChange }: { items: Paper[]; onChange(items: Paper[]): void }) {
  const replace = (index: number, change: Partial<Paper>) =>
    onChange(items.map((item, i) => (i === index ? { ...item, ...change } : item)))
  return (
    <>
      {items.map((item, index) => (
        <div key={index} className="grid gap-4 border-t border-border pt-4 sm:grid-cols-[120px_1fr]">
          <PhotoField
            label={item.name || `${index + 1}번째 서류`}
            image={item.image}
            className="[&>button]:aspect-[3/4]"
            onChange={(image) => replace(index, { image })}
          />
          <div className="space-y-4">
            <TextField label={siteCopy.papers.name} required>
              <Input
                value={item.name}
                maxLength={30}
                onChange={(event) => replace(index, { name: event.target.value })}
              />
            </TextField>
            <TextField label={siteCopy.papers.number} required>
              <Input
                value={item.number}
                maxLength={40}
                onChange={(event) => replace(index, { number: event.target.value })}
              />
            </TextField>
            <Button
              variant="ghost"
              size="sm"
              className="text-destructive-strong"
              onClick={() => onChange(items.filter((_, i) => i !== index))}
            >
              이 서류 빼기
            </Button>
          </div>
        </div>
      ))}
      {items.length < 12 ? (
        <Button
          variant="outline"
          onClick={() => onChange([...items, { name: '', number: '', image: null }])}
        >
          서류 추가
        </Button>
      ) : null}
    </>
  )
}
