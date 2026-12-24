'use client'

import Link from 'next/link'
import styles from './site.module.css'
import { useContent } from './use-content'

/** 상호를 그대로 적은 글자 로고. */
export function Brand() {
  const { company } = useContent()
  return (
    <Link className={styles.brand} href="/">
      {company.name}
    </Link>
  )
}
