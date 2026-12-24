'use client'

import { useState, type CSSProperties, type PointerEvent } from 'react'
import type { WorkView } from '@/lib/site'
import styles from './photo-pair.module.css'

const clamp = (value: number) => Math.min(100, Math.max(0, value))

/** 밀어서 비교하는 전후 사진. 화살표 키로도 움직인다. */
export function ComparePhoto({ work }: { work: Pick<WorkView, 'title' | 'photos'> }) {
  const [cut, setCut] = useState(52)
  const before = work.photos[0]
  const after = work.photos.at(-1)!

  function follow(event: PointerEvent<HTMLDivElement>) {
    const { left, width } = event.currentTarget.getBoundingClientRect()
    setCut(clamp(((event.clientX - left) / width) * 100))
  }

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={`${before.label}과 ${after.label} 비교`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(cut)}
      aria-valuetext={`${before.label} 사진 ${Math.round(cut)}%`}
      className={`${styles.pair} ${styles.compare}`}
      style={{ '--cut': `${cut}%` } as CSSProperties}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        follow(event)
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) follow(event)
      }}
      onKeyDown={(event) => {
        const step = { ArrowLeft: -6, ArrowDown: -6, ArrowRight: 6, ArrowUp: 6 }[event.key]
        if (!step) return
        event.preventDefault()
        setCut((value) => clamp(value + step))
      }}
    >
      {[after, before].map(({ label, image }) => (
        <img
          key={image.url}
          src={image.url}
          width={image.width}
          height={image.height}
          alt={`${work.title} ${label}`}
          draggable="false"
        />
      ))}
      <i aria-hidden="true" />
      <span>{before.label}</span>
      <span>{after.label}</span>
      <div className={styles.handle} aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m8.5 6-6 6 6 6M15.5 6l6 6-6 6" />
        </svg>
      </div>
    </div>
  )
}
