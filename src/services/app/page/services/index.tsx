'use client'

import { useRouter } from 'next/navigation'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Door } from '@/lib/components/door'
import { doorLine, lookOf, siteCopy } from '@/lib/site'
import { SectionTitle, slitButton, useContent, useDoor } from '@/services/app/_components'
import site from '@/services/app/_components/site.module.css'
import styles from './services.module.css'

export default function ServicesPage() {
  const { services } = useContent()
  const { options, actions } = useDoor()
  const router = useRouter()
  return (
    <>
      <SectionTitle
        as="h1"
        en={siteCopy.titles.services}
        ko={siteCopy.nav.services}
        className={site.title}
      />
      <div className={site.floor}>
        {services.map(({ title, body, price, door, image }, index) => {
          const look = door && lookOf(door, options)
          return (
            <section key={title} id={`s${index + 1}`} className={styles.row}>
              <img
                src={image.url}
                alt={title}
                width={image.width}
                height={image.height}
                loading={index ? 'lazy' : 'eager'}
              />
              <div>
                <h2>{title}</h2>
                <p className="type-body mt-[1em]">{body}</p>
                {price ? <p className="mt-3 text-[16px] font-medium">{price}</p> : null}
                {door && look ? (
                  <div className={styles.door}>
                    <div>
                      <Door look={look} />
                    </div>
                    <div>
                      <p>{doorLine(look)}</p>
                      <Button
                        variant="plain"
                        size="none"
                        className={slitButton({ tone: 'paper' })}
                        onClick={() => {
                          actions.put(door, title)
                          router.push('/#door')
                        }}
                      >
                        {siteCopy.door.start}
                        <ArrowRightIcon />
                      </Button>
                    </div>
                  </div>
                ) : null}
              </div>
            </section>
          )
        })}
      </div>
    </>
  )
}
