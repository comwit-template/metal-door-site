'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import { Door } from '@/lib/components/door'
import { lookOf, siteCopy } from '@/lib/site'
import { slitButton, useContent, useDoor } from '@/services/app/_components'
import styles from './home.module.css'

/** 이름 한가운데의 문이 한 번 열리고, 안의 빛이 바닥과 오른쪽 글씨에 닿는다. 문을 누르면 다시 닫고 열 수 있다. */
export function Hero() {
  const { company, hero, door: options } = useContent()
  const { look: start } = useDoor()
  const [open, setOpen] = useState(true)
  const [touched, setTouched] = useState(false)
  const look = lookOf(hero.door, options) ?? start
  return (
    <section
      className={styles.hero}
      data-open={open}
      data-hinge={look.leaves === 2 ? 'both' : look.hinge}
      data-intro={!touched || undefined}
      style={{ '--ratio': look.width / look.height } as React.CSSProperties}
    >
      <picture>
        <source media="(max-width: 800px)" srcSet="/site/door/wall-m.webp" />
        <img src="/site/door/wall.webp" alt="" fetchPriority="high" draggable="false" />
      </picture>
      <i className={styles.halo} />
      <i className={styles.spill} />
      <h1 aria-label={company.name}>
        {hero.headline.map((words, index) => (
          <span key={index} aria-hidden="true">
            {words}
          </span>
        ))}
      </h1>
      <div className={styles.doorway}>
        <Door look={look} open={open} intro={!touched} room={hero.room.url} />
        <Button
          variant="plain"
          size="none"
          aria-label={open ? '문 닫기' : '문 열기'}
          onClick={() => {
            setTouched(true)
            setOpen(!open)
          }}
        />
      </div>
      <div className={styles.intro}>
        <span>{company.area}</span>
        <p>{hero.intro}</p>
        <Link href="/contact" className={slitButton({ tone: 'light' })}>
          견적 문의하기
        </Link>
      </div>
      <div className={styles.go}>
        <Link href="/#door" className={slitButton({ tone: 'line' })}>
          {siteCopy.nav.door}
        </Link>
      </div>
    </section>
  )
}
