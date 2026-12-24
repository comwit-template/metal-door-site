import type { DoorSpec } from '@/lib/site'

/** 도면에서 쓰는 문 기호. 아래쪽이 문 앞에 선 사람 쪽이다. */
export function SwingIcon({ leaves, hinge, swing }: Pick<DoorSpec, 'leaves' | 'hinge' | 'swing'>) {
  const wall = swing === 'push' ? 33 : 7
  const tip = swing === 'push' ? -1 : 1
  const leaf = (from: number, to: number) => {
    const reach = Math.abs(to - from)
    const end = wall + tip * reach
    const sweep = (to > from) === (swing === 'push') ? 1 : 0
    return `M${from} ${wall}V${end}A${reach} ${reach} 0 0 ${sweep} ${to} ${wall}`
  }
  const [left, right] = leaves === 2 ? [6, 42] : [11, 37]
  return (
    <svg viewBox="0 0 48 40" fill="none" stroke="currentColor" aria-hidden="true">
      <path d={`M0 ${wall}H${left}M${right} ${wall}H48`} strokeWidth="5" />
      <path
        strokeWidth="1.8"
        d={
          leaves === 2
            ? leaf(left, 24) + leaf(right, 24)
            : hinge === 'left'
              ? leaf(left, right)
              : leaf(right, left)
        }
      />
    </svg>
  )
}

/** 정면에서 본 문짝. */
export function LeafIcon({ leaves }: { leaves: 1 | 2 }) {
  return (
    <svg viewBox="0 0 48 40" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      {leaves === 2 ? <path d="M9 39V2h30v37M24 2v37M20.5 20v3M27.5 20v3" /> : <path d="M15 39V2h18v37M29 20v3" />}
    </svg>
  )
}

/** 유리창이 난 문짝. */
export function PaneIcon({ pane }: { pane: { width: number; height: number; top: number } | null }) {
  return (
    <svg viewBox="0 0 48 40" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M15 39V2h18v37" />
      {pane ? (
        <rect
          x={24 - Math.min(12, pane.width / 50) / 2}
          y={4 + pane.top / 60}
          width={Math.min(12, pane.width / 50)}
          height={Math.min(28, pane.height / 58)}
          fill="currentColor"
          stroke="none"
        />
      ) : null}
    </svg>
  )
}
