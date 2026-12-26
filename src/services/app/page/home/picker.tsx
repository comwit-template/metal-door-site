'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { DoorControls } from '@/lib/components/door'
import { siteCopy } from '@/lib/site'
import { DoorStage, SectionTitle, slitButton, useDoor } from '@/services/app/_components'
import styles from './home.module.css'

/** 문 골라 보기. 고른 문은 문의까지 따라간다. */
export function Picker() {
  const { options, spec, look, isPicked, kind, actions } = useDoor()
  return (
    <section id="door" className={styles.picker}>
      <div>
        <SectionTitle en={siteCopy.titles.door} ko={siteCopy.nav.door} />
        <DoorStage look={look} className={styles.stage} />
        <p>{options.note}</p>
      </div>
      <div>
        {kind ? <p className="mb-4 text-lg font-medium">{kind}</p> : null}
        <DoorControls options={options} spec={spec} onChange={actions.put} />
        <div className={styles.ask}>
          <Link
            href="/contact"
            className={slitButton()}
            onClick={(event) => {
              const invalid = document.querySelector<HTMLInputElement>('#door input[aria-invalid="true"]')
              if (invalid) {
                event.preventDefault()
                invalid.focus()
                return
              }
              actions.put(spec)
            }}
          >
            {siteCopy.door.ask}
            <ArrowRightIcon />
          </Link>
          {isPicked ? (
            <Button variant="plain" size="none" className={styles.reset} onClick={actions.clear}>
              {siteCopy.door.reset}
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  )
}
