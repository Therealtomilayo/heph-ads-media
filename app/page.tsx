import type { Metadata } from 'next'

import { ClientsStrip } from '@/components/clients-strip'
import { ClosingCta } from '@/components/home/closing-cta'
import { Hero } from '@/components/home/hero'
import { HowItWorks } from '@/components/home/how-it-works'
import { ServicesSection } from '@/components/home/services-section'
import { ServiceTicker } from '@/components/service-ticker'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: {
    absolute: `${SITE.name} | ${SITE.tagline}`,
  },
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceTicker />
      <ClientsStrip />
      <ServicesSection />
      <HowItWorks />
      <ClosingCta />
    </>
  )
}
