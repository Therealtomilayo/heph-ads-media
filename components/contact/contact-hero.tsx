import { Mail } from 'lucide-react'

import { Container } from '@/components/container'
import { Eyebrow } from '@/components/eyebrow'
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import { SITE, WA_MESSAGES, waLink } from '@/lib/site'

export function ContactHero() {
  return (
    <section aria-labelledby="contact-heading">
      <Container className="pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
        <Eyebrow className="reveal">Contact / Heph Ads Media</Eyebrow>

        <h1
          id="contact-heading"
          className="reveal reveal-delay-1 mt-6 text-[clamp(2.6rem,7.8vw,6.5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.035em]"
        >
          <span className="block text-balance">Tell us the goal.</span>{' '}
          <span className="mt-2 inline-block w-fit max-w-full bg-brand-ink px-3 pb-2 pt-1 text-white box-decoration-clone sm:px-5">
            We&apos;ll get it seen.
          </span>
        </h1>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="reveal reveal-delay-2 lg:col-span-7">
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Send an email or message us on WhatsApp. Tell us what you&apos;re promoting, who you
              want to reach, or just say hello. A rough idea is enough to start the conversation.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
              <a
                href="#email"
                className="inline-flex h-14 items-center gap-3 bg-brand-red px-7 text-lg font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-brand-red-hot focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink"
              >
                <Mail className="size-5" aria-hidden="true" />
                Send a message
              </a>

              <a
                href={waLink(WA_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-base font-semibold text-brand-ink underline decoration-brand-ink/25 decoration-2 underline-offset-8 transition-colors hover:text-brand-red hover:decoration-brand-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
              >
                <WhatsAppIcon className="size-4" />
                Chat on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

          <aside
            aria-label="Direct lines"
            className="reveal reveal-delay-3 bg-brand-ink p-6 text-white sm:p-8 lg:col-span-5"
          >
            <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
              <span aria-hidden="true" className="hexagon size-2.5 shrink-0 bg-brand-red" />
              The direct line
            </p>

            <a
              href={`mailto:${SITE.email}`}
              className="group mt-6 block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                Email
              </span>
              <span className="mt-2 block break-all text-[clamp(1.45rem,6.6vw,2.25rem)] font-extrabold leading-[1.05] tracking-[-0.025em] underline decoration-white/25 decoration-2 underline-offset-[10px] transition-colors group-hover:text-brand-red-hot group-hover:decoration-brand-red-hot lg:text-[clamp(1.35rem,2.4vw,2rem)]">
                <span className="sr-only">Email Heph Ads Media at </span>
                {SITE.email}
              </span>
            </a>

            <div className="mt-7 border-t border-white/15 pt-6">
              <a
                href={waLink(WA_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                  WhatsApp
                </span>
                <span className="mt-2 block text-[clamp(1.45rem,6.6vw,2.25rem)] font-extrabold leading-none tracking-[-0.025em] underline decoration-white/25 decoration-2 underline-offset-[10px] transition-colors group-hover:text-brand-red-hot group-hover:decoration-brand-red-hot lg:text-[clamp(1.35rem,2.4vw,2rem)]">
                  {SITE.whatsappDisplay}
                </span>
                <span className="sr-only">
                  {' '}
                  Chat with Heph Ads Media on WhatsApp (opens in a new tab)
                </span>
              </a>
            </div>

            <div className="mt-8 border-t border-white/15 pt-5">
              <p className="max-w-sm text-base leading-relaxed text-white/70">
                Both lines come straight to us. Send a rough idea, a question or a full brief.
                Whatever you have is enough to start.
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                Based in {SITE.country}
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  )
}
