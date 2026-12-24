'use client'

import { useState } from 'react'
import Link from 'next/link'
import { siteCopy } from '@/lib/site'
import { SectionTitle, useContent } from '@/services/app/_components'
import styles from './home.module.css'

/** 문짝처럼 나란히 선 사진. 가리킨 문이 넓게 열린다. */
export function Services() {
  const { services } = useContent()
  const [active, setActive] = useState(0)
  return (
    <section className={styles.services}>
      <SectionTitle en={siteCopy.titles.services} ko={siteCopy.nav.services} />
      <ul>
        {services.map(({ title, image }, index) => (
          <li key={title} data-active={index === active}>
            <Link
              href={`/services#s${index + 1}`}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <img src={image.url} alt="" width={image.width} height={image.height} loading="lazy" />
              <h3 className="type-heading">{title}</h3>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
