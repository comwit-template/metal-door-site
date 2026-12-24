'use client'

import { siteCopy, type WorkView } from '@/lib/site'
import styles from './photo-pair.module.css'

/** 목록에 쓰는 전후 사진. 첫 장이 전, 마지막 장이 후다. */
export function SplitPhoto({ work }: { work: Pick<WorkView, 'title' | 'photos'> }) {
  const before = work.photos[0]
  const after = work.photos.at(-1)!
  return (
    <div className={`${styles.pair} ${styles.reveal}`}>
      {[after, before].map(({ label, image }) => (
        <img
          key={image.url}
          src={image.thumb ?? image.url}
          width={image.width}
          height={image.height}
          alt={`${work.title} ${label}`}
          loading="lazy"
        />
      ))}
      <i aria-hidden="true" />
      <span>{siteCopy.before}</span>
      <span>{siteCopy.after}</span>
    </div>
  )
}
