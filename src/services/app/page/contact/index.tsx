'use client'

import { PhoneIcon } from '@comwit/ui/icons'
import { Door } from '@/lib/components/door'
import { lookOf, siteCopy } from '@/lib/site'
import { DoorStage, useContent, useDoor } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { ContactForm } from './contact-form'
import { ContactSent } from './contact-sent'
import styles from './contact.module.css'

export default function ContactPage() {
  const { company, hero } = useContent()
  const { options, isPicked, look } = useDoor()
  const inquiry = useInquiry((state) => ({ sent: state.sent, actions: state.actions }))
  // 보낸 뒤에도 방금 고른 문이 옆에 그대로 서 있다.
  const sentLook = inquiry.sent?.door ? lookOf(inquiry.sent.door, options) : null
  const shown = isPicked ? look : sentLook
  return (
    <div className={styles.page}>
      <header>
        <h1 className="type-hero">{siteCopy.nav.contact}</h1>
        <div className={styles.side}>
          {shown ? (
            <DoorStage look={shown} />
          ) : (
            <div className={styles.ajar}>
              <Door look={lookOf(hero.door, options) ?? look} open room={hero.room.url} />
            </div>
          )}
        </div>
        <a href={`tel:${company.phone}`}>
          <PhoneIcon />
          {company.phone}
        </a>
      </header>
      <div className={styles.paper}>
        {inquiry.sent ? (
          <ContactSent sent={inquiry.sent} look={sentLook} onReset={inquiry.actions.reset} />
        ) : (
          <ContactForm />
        )}
      </div>
    </div>
  )
}
