'use client'

import { Fragment } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeftIcon, ArrowRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Door } from '@/lib/components/door'
import { doorRows, lookOf, siteCopy, workLine } from '@/lib/site'
import { keepPreviousKey } from '@/lib/state'
import { ComparePhoto, slitButton, useDoor } from '@/services/app/_components'
import site from '@/services/app/_components/site.module.css'
import { useWork } from '@/services/app/state/work'
import styles from './work-detail.module.css'

export default function WorkDetail() {
  const { id } = useParams<{ id?: string }>()
  const router = useRouter()
  const { options, actions } = useDoor()
  const work = useWork((state) => ({ detail: state.detail.suspend(id ?? keepPreviousKey) }))
  const item = work.detail.data
  if (!item) return id == null && !work.detail.isSuccess ? null : <WorkNotFound />

  const between = item.photos.slice(1, -1)
  const { door } = item
  const look = door && lookOf(door, options)
  return (
    <article>
      <header className={styles.head}>
        <Link href="/works">
          <ArrowLeftIcon />
          {siteCopy.nav.works}
        </Link>
        <h1 className="type-title">{item.title}</h1>
        <p>{workLine(item)}</p>
      </header>
      <div className={site.floor}>
        <div className={styles.photo}>
          <ComparePhoto work={item} />
        </div>
        <section className={styles.body}>
          <div>
            <p className="text-[clamp(19px,1.6vw,26px)] leading-[1.65] font-semibold">
              {item.summary}
            </p>
            <dl className={styles.facts}>
              <div>
                <dt>{siteCopy.work.amount}</dt>
                <dd>{item.amount}</dd>
              </div>
              <div>
                <dt>{siteCopy.work.days}</dt>
                <dd>{item.days}일</dd>
              </div>
            </dl>
          </div>
          {door && look ? (
            <div className={styles.door}>
              <div>
                <Door look={look} />
              </div>
              <div>
                <h2 className="type-heading">{siteCopy.work.door}</h2>
                <dl>
                  {doorRows(look).map(([label, value]) => (
                    <Fragment key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </Fragment>
                  ))}
                </dl>
                <Button
                  variant="plain"
                  size="none"
                  className={slitButton()}
                  onClick={() => {
                    actions.put({ ...door, count: 1 })
                    router.push('/#door')
                  }}
                >
                  {siteCopy.door.start}
                  <ArrowRightIcon />
                </Button>
              </div>
            </div>
          ) : null}
        </section>
        {between.map(({ label, image }) => (
          <figure key={image.url} className={styles.between}>
            <img
              src={image.url}
              alt={`${item.title} ${label}`}
              width={image.width}
              height={image.height}
              loading="lazy"
            />
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </div>
    </article>
  )
}

function WorkNotFound() {
  return (
    <div className="px-(--gutter) py-[12vw]">
      <h1 className="type-title">없는 기록이에요.</h1>
      <Link href="/works" className={`${slitButton()} mt-[1.6em]`}>
        {siteCopy.nav.works} 보기
      </Link>
    </div>
  )
}

export function WorkDetailSkeleton() {
  return (
    <div aria-hidden="true">
      <div className={styles.head}>
        <div className="mt-11 h-[clamp(38px,4.5vw,78px)] w-3/5 rounded-[3px] bg-white/15" />
        <div className="mt-4 h-6 w-2/5 rounded-[3px] bg-white/15" />
      </div>
      <div className={site.floor}>
        <div className={`${styles.photo} aspect-[4/3] rounded-[4px] bg-ink/10`} />
      </div>
    </div>
  )
}
