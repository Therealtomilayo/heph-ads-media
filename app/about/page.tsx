import type { Metadata } from 'next'

import { AboutApproach } from '@/components/about/about-approach'
import { AboutBeliefs } from '@/components/about/about-beliefs'
import { AboutHero } from '@/components/about/about-hero'
import { AboutStory } from '@/components/about/about-story'
import { ClosingCta } from '@/components/home/closing-cta'
import { ServiceTicker } from '@/components/service-ticker'
import { ABOUT_TICKER } from '@/lib/about'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Heph Ads Media is a Nigerian digital marketing and advertising company. We plan, launch and monitor digital display billboard, display, Snapchat, search and radio ads, starting with your goal.',
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <ServiceTicker items={ABOUT_TICKER} />
      <AboutStory />
      <AboutBeliefs />
      <AboutApproach />
      <ClosingCta />
    </>
  )
}
