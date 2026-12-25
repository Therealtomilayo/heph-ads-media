import type { Metadata } from 'next'

import { BillboardsHero } from '@/components/billboards/billboards-hero'
import { BoardsSection } from '@/components/billboards/boards-section'
import { CreativeRules } from '@/components/billboards/creative-rules'
import { ClosingCta } from '@/components/home/closing-cta'
import { HowItWorks } from '@/components/home/how-it-works'
import { ServiceTicker } from '@/components/service-ticker'
import { BILLBOARD_TICKER } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Billboards',
  description:
    'Billboard advertising for brands in Nigeria: along the road, at the junction, above the street and on digital LED screens. Planned and placed by Heph Ads Media.',
}

export default function BillboardsPage() {
  return (
    <>
      <BillboardsHero />
      <ServiceTicker items={BILLBOARD_TICKER} />
      <BoardsSection />
      <CreativeRules />
      <HowItWorks />
      <ClosingCta />
    </>
  )
}
