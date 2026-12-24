'use client'

import Link from 'next/link'
import { workLine, type WorkView } from '@/lib/site'
import { SplitPhoto } from './split-photo'

export function WorkCard({ work }: { work: WorkView }) {
  return (
    <Link href={`/works/${work.id}`} className="group block outline-offset-8">
      <SplitPhoto work={work} />
      <h3 className="type-heading mt-[0.75em] underline-offset-[0.25em] group-hover:underline group-hover:decoration-[0.09em]">
        {work.title}
      </h3>
      <p className="mt-1 text-[clamp(15px,1.05vw,18px)] font-medium opacity-75">{workLine(work)}</p>
    </Link>
  )
}
