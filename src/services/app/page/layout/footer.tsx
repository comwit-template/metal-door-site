'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpIcon } from '@comwit/ui/icons'
import { sampleSite } from '@/lib/site-mode'
import { siteCopy } from '@/lib/site'
import { Brand, SectionTitle, slitButton, useContent } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

export function Footer() {
  const pathname = usePathname()
  const { company, contact } = useContent()
  return (
    <footer>
      {/* 견적 문의 화면에는 연락처가 이미 있다. */}
      {pathname === '/contact' ? null : (
        <section className={styles.call}>
          <picture>
            <source media="(max-width: 800px)" srcSet={contact.imageTall.url} />
            <img
              src={contact.image.url}
              alt=""
              width={contact.image.width}
              height={contact.image.height}
              loading="lazy"
            />
          </picture>
          <SectionTitle en={siteCopy.titles.contact} ko={contact.title} />
          <p>{contact.body}</p>
          <p>
            <a href={`tel:${company.phone}`}>{company.phone}</a>
            {company.hours ? <span>{company.hours}</span> : null}
          </p>
          <Link href="/contact" className={slitButton({ tone: 'line' })}>
            {siteCopy.nav.contact}
          </Link>
        </section>
      )}
      <div className={styles.footer}>
        <div>
          <Brand />
          <a href="#top" className={styles.top} aria-label="맨 위로">
            <ArrowUpIcon className="size-5" />
          </a>
        </div>
        <address>
          <span>대표 {company.owner}</span>
          <span>사업자등록번호 {company.businessNumber}</span>
          <span>{company.address}</span>
          {company.hours ? <span>{company.hours}</span> : null}
          {company.email ? <a href={`mailto:${company.email}`}>{company.email}</a> : null}
        </address>
        {sampleSite ? (
          <p>업체 정보와 작업 기록은 견본이고, 사진은 AI로 만들었어요.</p>
        ) : null}
      </div>
    </footer>
  )
}
