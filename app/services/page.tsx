import type { Metadata } from 'next'

import { ClosingCta } from '@/components/home/closing-cta'
import { ServiceChapter } from '@/components/services/service-chapter'
import { ServiceFit } from '@/components/services/service-fit'
import { ServicesHero } from '@/components/services/services-hero'
import { ServiceTicker } from '@/components/service-ticker'
import { SERVICES } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Digital display billboards, display ads, Snapchat ads, search ads and radio ads for brands in Nigeria. Pick a channel or tell Heph Ads Media your goal on WhatsApp.',
}

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServiceTicker />

      {SERVICES.map((service, index) => (
        <ServiceChapter key={service.slug} service={service} index={index} />
      ))}

      <ServiceFit />
      <ClosingCta />
    </>
  )
}
