'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRightIcon, MapPinIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Door } from '@/lib/components/door'
import { lookOf, siteCopy } from '@/lib/site'
import { slitButton, useContent, useDoor } from '@/services/app/_components'
import styles from './home.module.css'

/** 닫힌 문이 한 번 열리고 안의 빛이 바닥과 글씨에 닿는다. 문을 누르면 닫고 여는 것을 다시 볼 수 있다. */
export function Hero() {
  const { company, hero, door: options } = useContent()
  const { look: start } = useDoor()
  const [open, setOpen] = useState(true)
  const [touched, setTouched] = useState(false)
  const look = lookOf(hero.door, options) ?? start
  return (
    <section className={styles.hero} data-open={open} data-intro={!touched || undefined}>
      <picture>
        <source media="(max-width: 800px)" srcSet="/site/door/wall-m.webp" />
        <img src="/site/door/wall.webp" alt="" fetchPriority="high" draggable="false" />
      </picture>
      <i className={styles.halo} />
      <i className={styles.spill} />
      <h1>
        {hero.headline.map((words) => (
          <span key={words}>
            {words.split(' ').map((word) => (
              <b key={word}>{word} </b>
            ))}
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
      <p className={styles.area}>
        <MapPinIcon />
        {company.area}
      </p>
      <div className={styles.go}>
        <Link href="/#door" className={slitButton({ tone: 'light' })}>
          {siteCopy.nav.door}
        </Link>
        <Link href="/contact" className={slitButton({ tone: 'line' })}>
          {siteCopy.nav.contact}
          <ArrowRightIcon />
        </Link>
      </div>
    </section>
  )
}
