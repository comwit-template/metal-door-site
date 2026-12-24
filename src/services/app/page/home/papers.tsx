'use client'

import { siteCopy } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { SectionTitle, useContent } from '@/services/app/_components'
import styles from './home.module.css'

/** 업체가 받은 서류의 자리. 실제 홈페이지에서는 넣은 것이 있을 때만 나온다. */
export function Papers() {
  const { papers } = useContent()
  if (!papers.items.length && !sampleSite) return null
  return (
    <section className={styles.papers}>
      <div>
        <SectionTitle en={siteCopy.titles.papers} ko={papers.title} />
        <p className="type-body">{papers.body}</p>
      </div>
      <ul>
        {papers.items.length
          ? papers.items.map(({ name, number, image }) => (
              <li key={name + number}>
                {image ? (
                  <img
                    src={image.url}
                    alt={`${name} 서류`}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                  />
                ) : null}
                <strong>{name}</strong>
                <span>{number}</span>
              </li>
            ))
          : siteCopy.papers.empty.map((name) => (
              <li key={name} data-empty="true">
                <strong>{name}</strong>
                <span>{siteCopy.papers.slot}</span>
              </li>
            ))}
      </ul>
    </section>
  )
}
