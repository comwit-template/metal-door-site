'use client'

import { siteCopy } from '@/lib/site'
import { PageTitle } from '@/services/app/_components'
import site from '@/services/app/_components/site.module.css'

/** 제목은 바로 그리고, 목록은 자기 자리에서 기다린다. */
export default function WorksPage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageTitle>{siteCopy.nav.works}</PageTitle>
      <section className={site.floor}>{children}</section>
    </>
  )
}
export { WorkList, WorkListSkeleton } from './work-list'
