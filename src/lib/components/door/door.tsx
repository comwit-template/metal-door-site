'use client'

import type { CSSProperties } from 'react'
import { doorRows, leafParts, type DoorLook } from '@/lib/site'
import styles from './door.module.css'

const number = new Intl.NumberFormat('ko-KR')

/**
 * 고른 대로 그리는 문. 주어진 자리에 비율을 지켜 들어간다.
 * 길이는 모두 mm 로 적고(`--w` 이 문의 전체 가로), 화면 크기는 CSS 가 정한다.
 */
export function Door({
  look,
  open = false,
  intro = false,
  room,
  scaled = false,
  dims = false,
  className,
}: {
  look: DoorLook
  open?: boolean
  /** 처음 나올 때 닫혀 있다가 한 번 열린다. */
  intro?: boolean
  /** 열린 문 안쪽에 보일 사진. 없으면 따뜻한 빛만 채운다. */
  room?: string
  /** 큰 문은 크게, 작은 문은 작게 그린다. */
  scaled?: boolean
  dims?: boolean
  className?: string
}) {
  const { jamb, width, height, handle, window } = leafParts(look)
  const label = doorRows(look)
    .map(([name, value]) => `${name} ${value}`)
    .join(', ')
  const sides = look.leaves === 2 ? (['left', 'right'] as const) : ([look.hinge] as const)
  return (
    <div className={[styles.fit, className].filter(Boolean).join(' ')}>
      <div
        role="img"
        aria-label={`문 그림. ${label}`}
        className={styles.door}
        data-open={open}
        data-intro={intro || undefined}
        data-swing={look.swing}
        style={
          {
            '--w': look.width,
            '--h': look.height,
            // 높이 2.6m 까지는 같은 축척으로 그려 크기 차이가 보이게 한다.
            '--tall': scaled ? Math.max(look.height, 2600) : look.height,
            '--jamb': jamb,
            '--leaf': width,
            '--hex': look.color.hex,
          } as CSSProperties
        }
      >
        <div className={styles.inside}>
          {room ? <img src={room} alt="" draggable="false" fetchPriority="high" /> : null}
          <i />
        </div>
        <div className={styles.leaves}>
          {sides.map((side) => (
            <div key={side} className={styles.leaf} data-hinge={side}>
              <div className={styles.face}>
                {window ? (
                  <span
                    className={styles.pane}
                    style={
                      {
                        '--x': window.left,
                        '--y': window.top,
                        '--pw': window.width,
                        '--ph': window.height,
                      } as CSSProperties
                    }
                  />
                ) : null}
                <i className={styles.shade} />
              </div>
              {look.swing === 'pull' ? (
                <>
                  <img className={styles.closer} src="/site/door/closer.webp" alt="" draggable="false" />
                  <i className={styles.edge} />
                </>
              ) : null}
              <img
                className={styles.handle}
                src={look.handle.image}
                alt=""
                draggable="false"
                style={
                  {
                    '--x': handle.side,
                    '--y': handle.top,
                    '--pw': handle.width,
                    '--ph': handle.height,
                  } as CSSProperties
                }
              />
            </div>
          ))}
          {/* 당겨서 여는 쪽에서만 경첩이 보인다. */}
          {look.swing === 'pull'
            ? sides.flatMap((side) =>
                [0.1, 0.48, 0.86].map((at) => (
                  <img
                    key={`${side}${at}`}
                    className={styles.hinge}
                    data-hinge={side}
                    src="/site/door/hinge.webp"
                    alt=""
                    draggable="false"
                    style={{ '--y': Math.round(at * height) } as CSSProperties}
                  />
                )),
              )
            : null}
        </div>
        {dims ? (
          <>
            <b className={styles.across} data-measured={look.measured}>
              <span>{number.format(look.width)}</span>
            </b>
            <b className={styles.tall} data-measured={look.measured}>
              <span>{number.format(look.height)}</span>
            </b>
          </>
        ) : null}
      </div>
    </div>
  )
}
