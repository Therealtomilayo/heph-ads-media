import Image from 'next/image'
import Link from 'next/link'

import { Container } from '@/components/container'
import { Eyebrow } from '@/components/eyebrow'
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import { WA_MESSAGES, waLink } from '@/lib/site'

export function ClosingCta() {
  return (
    <section aria-labelledby="cta-heading" className="relative isolate overflow-hidden bg-brand-ink text-white">
      <Image
        src="/images/street-billboards.jpg"
        alt="A long wall of illuminated billboards above a busy city street at night"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-brand-ink via-brand-ink/80 to-brand-ink/25"
      />

      <Container className="relative py-24 sm:py-28 lg:py-36">
        <div className="max-w-2xl">
          <Eyebrow tone="dark">Let&apos;s talk</Eyebrow>

          <h2
            id="cta-heading"
            className="mt-5 text-balance text-4xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-5xl lg:text-7xl"
          >
            Ready to get your brand seen?
          </h2>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/80">
            Tell us your goal on WhatsApp or by email and we&apos;ll help you choose the right mix.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <a
              href={waLink(WA_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center gap-3 bg-brand-red px-7 text-lg font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-brand-red-hot focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <WhatsAppIcon className="size-5" />
              Chat on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>

            <Link
              href="/contact#email"
              className="inline-flex items-center gap-2 text-base font-semibold text-white underline decoration-white/30 decoration-2 underline-offset-8 transition-colors hover:text-brand-red-hot hover:decoration-brand-red-hot focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Or send an email
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}
