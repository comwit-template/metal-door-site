'use client'

import { usePathname } from 'next/navigation'
import { ArrowUpIcon } from '@comwit/ui/icons'
import { sampleSite } from '@/lib/site-mode'
import { Brand, useContent } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

export function Footer() {
  const pathname = usePathname()
  const { company, contact } = useContent()
  return (
    <footer>
      {/* 견적 문의 화면에는 전화번호가 이미 크게 있다. */}
      {pathname === '/contact' ? null : (
        <div className={styles.call}>
          <img
            src={contact.image.url}
            alt=""
            width={contact.image.width}
            height={contact.image.height}
            loading="lazy"
          />
          <h2>{contact.title}</h2>
          <a href={`tel:${company.phone}`}>{company.phone}</a>
          <p>
            {contact.body}
            {company.hours ? (
              <>
                <br />
                {company.hours}
              </>
            ) : null}
          </p>
        </div>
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
