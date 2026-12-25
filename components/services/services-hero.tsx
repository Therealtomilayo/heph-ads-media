import Image from 'next/image'
import { ArrowDown } from 'lucide-react'

import { Container } from '@/components/container'
import { Eyebrow } from '@/components/eyebrow'
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import { SERVICES, WA_MESSAGES, waLink } from '@/lib/site'

export function ServicesHero() {
  return (
    <section
      aria-labelledby="services-heading"
      className="relative isolate overflow-hidden bg-brand-ink text-white"
    >
      <Image
        src="/images/services-hero-banner.jpg"
        alt="Illuminated digital billboards and LED displays glowing across a busy city intersection at night"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-brand-ink via-brand-ink/85 to-brand-ink/50"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-brand-ink/80 via-transparent to-brand-ink/40"
      />

      <Container className="relative pb-14 pt-10 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16">
        <Eyebrow tone="dark" className="reveal">
          Services / Heph Ads Media
        </Eyebrow>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <h1
              id="services-heading"
              className="reveal reveal-delay-1 text-[clamp(2.5rem,7.2vw,5.25rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.035em]"
            >
              <span className="block">Your goal first.</span>
              <span className="mt-2 inline-block w-fit max-w-full bg-brand-red px-3 pb-2 pt-1 text-white sm:px-5">
                Then the channel.
              </span>
            </h1>

            <p className="reveal reveal-delay-2 mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg lg:mt-8 lg:text-xl">
              Five ways to put your brand in front of people: on digital display billboards, across
              websites and apps, on Snapchat, in search results and on the radio. Pick a channel
              below, or tell us what you want to achieve and we&apos;ll recommend the mix.
            </p>

            <div className="reveal reveal-delay-3 mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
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

              <a
                href="#digital-display-billboards"
                className="group inline-flex items-center gap-2 text-base font-semibold text-white underline decoration-white/35 decoration-2 underline-offset-8 transition-colors hover:text-brand-red-hot hover:decoration-brand-red-hot focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Browse the five services
                <ArrowDown
                  className="size-4 transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <nav
            aria-label="Services on this page"
            className="reveal reveal-delay-3 border border-white/15 bg-brand-ink/80 text-white backdrop-blur-sm lg:col-span-5"
          >
            <p className="border-b border-white/15 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-white/65 sm:px-6">
              Five services
            </p>

            <ol className="divide-y divide-white/15">
              {SERVICES.map((service, index) => (
                <li key={service.slug}>
                  <a
                    href={`#${service.slug}`}
                    className="group flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-brand-red focus-visible:bg-brand-red focus-visible:outline-none sm:px-6"
                  >
                    <span className="text-sm font-bold tracking-[0.2em] text-brand-red-hot transition-colors group-hover:text-white group-focus-visible:text-white">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1 text-base font-bold uppercase leading-[1.05] tracking-[-0.01em] sm:text-lg">
                      {service.name}
                    </span>
                    <ArrowDown
                      className="size-4 shrink-0 text-white/50 transition-[color,transform] group-hover:translate-y-0.5 group-hover:text-white group-focus-visible:translate-y-0.5 group-focus-visible:text-white"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </Container>
    </section>
  )
}
