'use client'

import { useState } from 'react'
import { Button } from '@/lib/components/ui/button'
import { Door } from '@/lib/components/door'
import { siteCopy, type DoorLook } from '@/lib/site'
import { cn } from '@/lib/utils'
import styles from './door-stage.module.css'
import { useContent } from './use-content'

/** 고르는 문이 서 있는 자리. 여는 방향을 바꾸면 열어 보이고, 색이나 손잡이를 바꾸면 닫아서 보인다. */
export function DoorStage({ look, className }: { look: DoorLook; className?: string }) {
  const { hero } = useContent()
  const turn = `${look.leaves}${look.hinge}${look.swing}`
  const dress = JSON.stringify([look.color, look.handle, look.window])
  const [seen, setSeen] = useState({ turn, dress })
  const [open, setOpen] = useState(false)
  if (seen.turn !== turn || seen.dress !== dress) {
    setSeen({ turn, dress })
    setOpen(seen.turn !== turn)
  }
  return (
    <div className={cn(styles.stage, className)}>
      <div>
        <Door look={look} open={open} room={hero.room.thumb ?? hero.room.url} scaled dims={look.measured} />
      </div>
      <Button
        variant="plain"
        size="none"
        className={styles.toggle}
        aria-pressed={open}
        onClick={() => setOpen(!open)}
      >
        {open ? siteCopy.door.close : siteCopy.door.open}
      </Button>
    </div>
  )
}
