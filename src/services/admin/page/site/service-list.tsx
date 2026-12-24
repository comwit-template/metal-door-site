'use client'

import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import type { DoorOptions, SiteContent } from '@/lib/site'
import { DoorField, PhotoField } from '@/services/admin/_components'

type Service = SiteContent['services'][number]
const MAX = 8

export function ServiceList({
  services,
  options,
  onChange,
}: {
  services: Service[]
  options: DoorOptions
  onChange(services: Service[]): void
}) {
  const replace = (index: number, change: Partial<Service>) =>
    onChange(services.map((service, i) => (i === index ? { ...service, ...change } : service)))
  return (
    <>
      <div className="divide-y divide-border">
        {services.map((service, index) => (
          <div key={index} className="grid gap-4 py-6 first:pt-0 sm:grid-cols-[180px_1fr]">
            <PhotoField
              label={service.title || `${index + 1}번째 일`}
              image={service.image}
              className="[&>button]:aspect-[4/5]"
              onChange={(image) => replace(index, { image })}
            />
            <div className="space-y-4">
              <TextField label="이름" required>
                <Input
                  value={service.title}
                  maxLength={12}
                  onChange={(event) => replace(index, { title: event.target.value })}
                />
              </TextField>
              <TextField label="설명" required>
                <Textarea
                  value={service.body}
                  maxLength={200}
                  onChange={(event) => replace(index, { body: event.target.value })}
                />
              </TextField>
              <TextField label="가격" helperText="비워 두면 보이지 않아요.">
                <Input
                  value={service.price}
                  maxLength={40}
                  onChange={(event) => replace(index, { price: event.target.value })}
                />
              </TextField>
              <DoorField
                label="어울리는 문"
                optional
                options={options}
                spec={service.door}
                onChange={(door) => replace(index, { door })}
              />
              {services.length > 1 ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive-strong"
                  onClick={() => onChange(services.filter((_, i) => i !== index))}
                >
                  이 일 빼기
                </Button>
              ) : null}
            </div>
          </div>
        ))}
      </div>
      {services.length < MAX ? (
        <Button
          variant="outline"
          onClick={() =>
            onChange([...services, { title: '', body: '', price: '', door: null, image: services[0].image }])
          }
        >
          만드는 것 추가
        </Button>
      ) : null}
    </>
  )
}
