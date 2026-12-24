'use client'

import styles from './site.module.css'

/** 안쪽 페이지의 제목. 오른쪽 위에서 문틈의 빛이 바닥으로 떨어진다. */
export function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.title}>
      <h1 className="type-hero">{children}</h1>
    </div>
  )
}
