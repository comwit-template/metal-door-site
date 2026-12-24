'use client'

import Link from 'next/link'
import { workLine, type WorkView } from '@/lib/site'
import { SplitPhoto } from './split-photo'

export function WorkCard({ work }: { work: WorkView }) {
  return (
    <Link href={`/works/${work.id}`} className="group block outline-offset-8">
      <SplitPhoto work={work} />
      <h3 className="type-heading mt-[0.9em] decoration-1 underline-offset-[0.3em] group-hover:underline">
        {work.title}
      </h3>
      <p className="mt-0.5 text-[15px] opacity-65">{workLine(work)}</p>
    </Link>
  )
}
