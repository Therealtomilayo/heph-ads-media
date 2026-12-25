import { Plus } from 'lucide-react'

import { Container } from '@/components/container'
import { Eyebrow } from '@/components/eyebrow'
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import { CONTACT_FAQS } from '@/lib/contact'
import { SITE, WA_MESSAGES, waLink } from '@/lib/site'

export function ContactFaq() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="border-t border-brand-ink/10 bg-background py-20 lg:py-28"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Eyebrow>Before you send</Eyebrow>

            <h2
              id="faq-heading"
              className="mt-5 text-balance text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
            >
              Still wondering something?
            </h2>

            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              These are the questions people usually ask before their first message. If yours
              isn&apos;t here, ask it by email or on WhatsApp, whichever is easier.
            </p>

            <a
              href={waLink(WA_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex h-14 items-center gap-3 bg-brand-ink px-6 text-base font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink"
            >
              <WhatsAppIcon className="size-5" />
              Ask on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>

            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Prefer email?{' '}
              <a
                href={`mailto:${SITE.email}`}
                className="font-semibold text-brand-ink underline decoration-brand-ink/25 decoration-2 underline-offset-4 transition-colors hover:text-brand-red hover:decoration-brand-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
              >
                {SITE.email}
              </a>
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="border-t border-brand-ink/15">
              {CONTACT_FAQS.map((faq, index) => (
                <li key={faq.question} className="border-b border-brand-ink/15">
                  <details className="group" open={index === 0}>
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 transition-colors hover:text-brand-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red sm:py-6 [&::-webkit-details-marker]:hidden">
                      <span className="text-lg font-bold uppercase leading-[1.1] tracking-[-0.01em] sm:text-xl">
                        {faq.question}
                      </span>
                      <Plus
                        className="mt-0.5 size-5 shrink-0 text-brand-red transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="max-w-2xl pb-6 pr-6 text-base leading-relaxed text-brand-ink/80 sm:pb-7 sm:pr-10">
                      {faq.answer}
                    </p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
