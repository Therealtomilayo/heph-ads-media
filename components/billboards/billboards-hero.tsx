import Image from 'next/image'
import { ArrowDown } from 'lucide-react'

import { Container } from '@/components/container'
import { Eyebrow } from '@/components/eyebrow'
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import { WA_MESSAGES, waLink } from '@/lib/site'

export function BillboardsHero() {
  return (
    <section aria-labelledby="billboards-heading">
      <Container className="pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pb-16 lg:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          <div className="lg:col-span-6">
            <Eyebrow className="reveal">Billboards / Heph Ads Media</Eyebrow>

            <h1
              id="billboards-heading"
              className="reveal reveal-delay-1 mt-5 text-[clamp(2.5rem,10vw,4.5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.035em] lg:mt-6 lg:text-[clamp(3.25rem,4.9vw,5rem)]"
            >
              <span className="block text-balance">Out of the feed.</span>{' '}
              <span className="mt-2 inline-block w-fit max-w-full bg-brand-ink px-3 pb-2 pt-1 text-white box-decoration-clone sm:px-5">
                Onto the street.
              </span>
            </h1>

            <p className="reveal reveal-delay-2 mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg lg:mt-7 lg:text-xl">
              Billboards put your brand where people actually are: on the road, at the junction and
              high above the street. No scroll to skip, no feed to lose them in. Just one bold
              message, seen by the whole street.
            </p>

            <div className="reveal reveal-delay-3 mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
              <a
                href={waLink(WA_MESSAGES.billboards)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center gap-3 bg-brand-red px-7 text-lg font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-brand-red-hot focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink"
              >
                <WhatsAppIcon className="size-5" />
                Chat on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>

              <a
                href="#boards"
                className="group inline-flex items-center gap-2 text-base font-semibold text-brand-ink underline decoration-brand-ink/25 decoration-2 underline-offset-8 transition-colors hover:text-brand-red hover:decoration-brand-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
              >
                See the boards
                <ArrowDown
                  className="size-4 transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="reveal reveal-delay-3 lg:col-span-6">
            <figure>
              <div className="relative aspect-[3/2] overflow-hidden bg-brand-ink">
                <Image
                  src="/images/adverthere.jpg"
                  alt="Billboards on a busy city building with ADVERTISE HERE posters and a phone number to call"
                  fill
                  priority
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-brand-ink/65">
                <span aria-hidden="true" className="hexagon size-2 shrink-0 bg-brand-red" />
                Billboards on a city building: advertise here
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  )
}
