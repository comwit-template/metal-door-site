'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRightIcon, PhoneIcon } from '@comwit/ui/icons'
import { Door } from '@/lib/components/door'
import { doorLine, siteCopy } from '@/lib/site'
import { slitButton, useContent, useDoor } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

/** 모바일에서 언제나 누를 수 있는 전화와 문의. 고른 문이 있으면 그 문이 따라다닌다. */
export function CallDock() {
  const pathname = usePathname()
  const { company } = useContent()
  const { isPicked, look } = useDoor()
  const isContact = pathname === '/contact'
  return (
    <div className={styles.dock} data-only={isContact ? 'call' : undefined}>
      <a href={`tel:${company.phone}`} aria-label={`${company.phone}로 전화하기`}>
        <PhoneIcon />
        {isContact ? company.phone : '전화'}
      </a>
      {isContact ? null : (
        <Link href="/contact">
          {isPicked ? (
            <span>
              <Door look={look} />
            </span>
          ) : null}
          {isPicked ? siteCopy.door.ask : siteCopy.nav.contact}
        </Link>
      )}
    </div>
  )
}

/** 넓은 화면에서 문을 고르면 따라다니는 막대. 첫 화면과 문의에는 이미 큰 문이 있다. */
export function CarryBar() {
  const pathname = usePathname()
  const { isPicked, look } = useDoor()
  if (!isPicked || pathname === '/' || pathname === '/contact') return null
  return (
    <div className={styles.carry}>
      <div>
        <Door look={look} />
      </div>
      <p>{doorLine(look)}</p>
      <Link href="/contact" className={slitButton({ tone: 'light' })}>
        {siteCopy.door.ask}
        <ArrowRightIcon />
      </Link>
    </div>
  )
}
