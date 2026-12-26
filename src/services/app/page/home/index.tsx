'use client'

import { Hero } from './hero'
import { Papers } from './papers'
import { Picker } from './picker'
import { Services } from './services'
import { Works } from './works'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Picker />
      <Works />
      <Papers />
    </>
  )
}
