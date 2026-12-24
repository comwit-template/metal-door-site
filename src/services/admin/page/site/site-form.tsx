'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { toast } from '@/lib/components/ui/toast'
import { TextField } from '@/lib/components/ui/text-field'
import { siteContentSchema, siteCopy, type SiteContent } from '@/lib/site'
import { AdminPageHeader, AdminSection, DoorField, PhotoField } from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'
import { PaperList } from './paper-list'
import { ServiceList } from './service-list'

const COMPANY = [
  ['name', '업체 이름'],
  ['phone', '전화번호'],
  ['area', '다니는 지역'],
  ['hours', '전화 받는 시간'],
  ['email', '이메일'],
  ['owner', '대표'],
  ['businessNumber', '사업자등록번호'],
  ['address', '주소'],
] as const

export function SiteForm({ content }: { content: SiteContent }) {
  const [draft, setDraft] = useState(content)
  const [error, setError] = useState<string | null>(null)
  const site = useAdminSite((state) => ({ isSaving: state.isSaving, actions: state.actions }))
  const { company, hero, papers, contact } = draft

  /** 한 묶음에서 바뀐 칸만 갈아 끼운다. */
  function patch<K extends 'company' | 'hero' | 'papers' | 'contact'>(
    key: K,
    change: Partial<SiteContent[K]>,
  ) {
    setDraft((current) => ({ ...current, [key]: { ...current[key], ...change } }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = siteContentSchema.safeParse(draft)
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
      <AdminPageHeader title="업체 정보와 화면" action={saveButton} />

      <AdminSection title="첫 화면">
        <div className="grid gap-4 sm:grid-cols-2">
          {([0, 1] as const).map((index) => (
            <TextField key={index} label={index ? '문 오른쪽 글씨' : '문 왼쪽 글씨'} required>
              <Input
                value={hero.headline[index]}
                maxLength={8}
                onChange={(event) => {
                  const headline: [string, string] = [...hero.headline]
                  headline[index] = event.target.value
                  patch('hero', { headline })
                }}
              />
            </TextField>
          ))}
        </div>
        <TextField label="무엇을 하는 곳인지 한 줄" required>
          <Input
            value={hero.intro}
            maxLength={50}
            onChange={(event) => patch('hero', { intro: event.target.value })}
          />
        </TextField>
        <div className="grid gap-4 sm:grid-cols-[180px_1fr]">
          <div>
            <p className="mb-2 text-label font-semibold">문 안쪽 사진</p>
            <PhotoField
              label="문 안쪽 사진"
              image={hero.room}
              className="[&>button]:aspect-[3/4]"
              onChange={(room) => patch('hero', { room })}
            />
          </div>
          <DoorField
            label="첫 화면에서 열리는 문"
            options={draft.door}
            spec={hero.door}
            onChange={(door) => door && patch('hero', { door })}
          />
        </div>
      </AdminSection>

      <AdminSection title="업체 정보">
        <div className="grid gap-4 sm:grid-cols-2">
          {COMPANY.map(([key, label]) => (
            <TextField
              key={key}
              label={label}
              required={key !== 'email' && key !== 'hours'}
              className={key === 'address' ? 'sm:col-span-2' : undefined}
            >
              <Input
                value={company[key]}
                onChange={(event) => patch('company', { [key]: event.target.value })}
              />
            </TextField>
          ))}
        </div>
      </AdminSection>

      <AdminSection title={siteCopy.nav.services}>
        <ServiceList
          services={draft.services}
          options={draft.door}
          onChange={(services) => setDraft((current) => ({ ...current, services }))}
        />
      </AdminSection>

      <AdminSection
        title="인정 제품과 시험 성적서"
        description="실제로 받은 서류만 넣어 주세요. 하나도 없으면 홈페이지에 이 자리가 나오지 않아요."
      >
        <TextField label="제목" required>
          <Input
            value={papers.title}
            maxLength={30}
            onChange={(event) => patch('papers', { title: event.target.value })}
          />
        </TextField>
        <TextField label="설명" required>
          <Textarea
            value={papers.body}
            maxLength={160}
            onChange={(event) => patch('papers', { body: event.target.value })}
          />
        </TextField>
        <PaperList items={papers.items} onChange={(items) => patch('papers', { items })} />
      </AdminSection>

      <AdminSection title="맨 아래 연락처">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="제목 옆 이름" required>
            <Input
              value={contact.title}
              maxLength={20}
              onChange={(event) => patch('contact', { title: event.target.value })}
            />
          </TextField>
          <TextField label="안내 한 줄" required>
            <Input
              value={contact.body}
              maxLength={60}
              onChange={(event) => patch('contact', { body: event.target.value })}
            />
          </TextField>
          <PhotoField
            label="연락처 사진, 넓은 화면"
            image={contact.image}
            className="[&>button]:aspect-video"
            onChange={(image) => patch('contact', { image })}
          />
          <PhotoField
            label="연락처 사진, 휴대폰"
            image={contact.imageTall}
            className="w-32 [&>button]:aspect-[4/5]"
            onChange={(imageTall) => patch('contact', { imageTall })}
          />
        </div>
      </AdminSection>

      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-end">{saveButton}</div>
    </form>
  )
}
