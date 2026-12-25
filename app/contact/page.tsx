import type { Metadata } from 'next'

import { ContactEmail } from '@/components/contact/contact-email'
import { ContactFaq } from '@/components/contact/contact-faq'
import { ContactHero } from '@/components/contact/contact-hero'
import { MessageBuilder } from '@/components/contact/message-builder'
import { ClosingCta } from '@/components/home/closing-cta'
import { ServiceTicker } from '@/components/service-ticker'
import { CONTACT_TICKER } from '@/lib/contact'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Talk to Heph Ads Media about advertising for your brand. Send an email inquiry, build a WhatsApp message or ask a question about digital display billboards, display ads, Snapchat ads, search ads and radio ads in Nigeria.',
}

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ServiceTicker items={CONTACT_TICKER} />
      <ContactEmail />
      <MessageBuilder />
      <ContactFaq />
      <ClosingCta />
    </>
  )
}
