'use client'

import { siteCopy } from '@/lib/site'
import { SectionTitle } from '@/services/app/_components'
import site from '@/services/app/_components/site.module.css'

/** 제목은 바로 그리고, 목록은 자기 자리에서 기다린다. */
export default function WorksPage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SectionTitle as="h1" en={siteCopy.titles.works} ko={siteCopy.nav.works} className={site.title} />
      <section className={site.floor}>{children}</section>
    </>
  )
}
export { WorkList, WorkListSkeleton } from './work-list'
