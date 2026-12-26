'use client'

import { Pager } from '@/lib/components/ui/pager'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { WorkCard } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'

const grid = 'grid gap-x-[2.4vw] gap-y-[max(38px,4vw)] min-[801px]:grid-cols-2'
const LIMIT = 12

export function WorkList() {
  const work = useWork((state) => ({
    list: state.list.suspend({ page: state.page, limit: LIMIT }),
    actions: state.actions,
  }))
  const { items, page, totalPages } = work.list.data
  if (!items.length) return <p className="type-heading py-[6vw]">아직 공개한 시공 사례가 없습니다.</p>
  return (
    <>
      <div className={grid} aria-busy={work.list.isFetching}>
        {items.map((item) => (
          <WorkCard key={item.id} work={item} />
        ))}
      </div>
      <Pager className="mt-16" page={page} totalPages={totalPages} onChange={work.actions.setPage} />
    </>
  )
}

export function WorkListSkeleton() {
  return (
    <div className={grid}>
      {[0, 1, 2, 3].map((key) => (
        <div key={key}>
          <Skeleton className="aspect-[4/3] w-full rounded-none" />
          <Skeleton className="mt-5 h-7 w-2/3" />
          <Skeleton className="mt-3 h-5 w-1/2" />
        </div>
      ))}
    </div>
  )
}
