import Image from 'next/image'
import { ArrowDown } from 'lucide-react'

import { Container } from '@/components/container'
import { Eyebrow } from '@/components/eyebrow'
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import { WA_MESSAGES, waLink } from '@/lib/site'

export function Hero() {
  return (
    <section aria-labelledby="hero-heading">
      <Container className="pb-14 pt-8 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-10">
          <div className="md:col-span-7">
            <Eyebrow className="reveal">Home / Heph Ads Media</Eyebrow>

            <h1
              id="hero-heading"
              className="reveal reveal-delay-1 mt-5 text-balance text-[clamp(2.65rem,11.5vw,4.5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.035em] md:text-[clamp(2.55rem,5.2vw,4.15rem)] lg:mt-6 lg:text-[clamp(3.75rem,6.5vw,6.25rem)]"
            >
              Think Ads!
              <br />
              Think Heph
              <br />
              Ads Media!
            </h1>

            <p className="reveal reveal-delay-2 mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mt-8 lg:text-xl">
              We plan, launch and monitor digital display billboards, display ads, Snapchat ads,
              search ads and radio ads for brands in Nigeria.
            </p>

            <div className="reveal reveal-delay-3 mt-8 flex flex-wrap items-center gap-x-8 gap-y-5 lg:mt-9">
              <a
                href={waLink(WA_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center gap-3 bg-brand-red px-7 text-lg font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-brand-red-hot focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink"
              >
                <WhatsAppIcon className="size-5" />
                Chat on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>

              <a
                href="#services"
                className="group inline-flex items-center gap-2 text-base font-semibold text-brand-ink underline decoration-brand-ink/25 decoration-2 underline-offset-8 transition-colors hover:text-brand-red hover:decoration-brand-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
              >
                See our services
                <ArrowDown
                  className="size-4 transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="reveal reveal-delay-2 md:col-span-5">
            <figure className="mx-auto max-w-md md:max-w-none">
              <div className="hexagon relative aspect-[7/6] w-full overflow-hidden bg-brand-ink">
                <Image
                  src="/images/led-billboards-night.jpg"
                  alt="Digital display billboards lighting up a city building at night"
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, (min-width: 768px) 42vw, 90vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="mt-4 flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-brand-ink/65">
                <span aria-hidden="true" className="hexagon size-2 shrink-0 bg-brand-red" />
                Digital display billboards
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  )
}
