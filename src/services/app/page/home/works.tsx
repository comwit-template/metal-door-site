'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { siteCopy, workLine } from '@/lib/site'
import { ComparePhoto, SectionTitle, slitButton } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import styles from './home.module.css'

/** 한 곳을 크게 비교하고, 작은 사진을 눌러 다른 곳으로 바꾼다. */
export function Works() {
  const [active, setActive] = useState(0)
  const work = useWork((state) => ({ list: state.list.suspend({ page: 1, limit: 6 }) }))
  const { items } = work.list.data
  const shown = items[active] ?? items[0]
  if (!shown) return null
  return (
    <section className={styles.works}>
      <div className={styles.words}>
        <SectionTitle en={siteCopy.titles.works} ko={siteCopy.nav.works} />
        <div>
          <h3 className="type-heading">
            <Link href={`/works/${shown.id}`}>{shown.title}</Link>
          </h3>
          <p>{workLine(shown)}</p>
          <p className="type-body">{shown.summary}</p>
        </div>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <Button
                variant="plain"
                size="none"
                aria-label={item.title}
                aria-pressed={item === shown}
                onClick={() => setActive(items.indexOf(item))}
              >
                <img
                  src={item.photos.at(-1)!.image.thumb ?? item.photos.at(-1)!.image.url}
                  alt=""
                  width={360}
                  height={270}
                  loading="lazy"
                />
              </Button>
            </li>
          ))}
        </ul>
        <Link href="/works" className={slitButton({ tone: 'paper' })}>
          모두 보기
          <ArrowRightIcon />
        </Link>
      </div>
      <ComparePhoto key={shown.id} work={shown} />
    </section>
  )
}
