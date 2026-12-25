import Image from 'next/image'
import { ArrowDown } from 'lucide-react'

import { Container } from '@/components/container'
import { Eyebrow } from '@/components/eyebrow'
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import { WA_MESSAGES, waLink } from '@/lib/site'

export function AboutHero() {
  return (
    <section aria-labelledby="about-heading">
      <Container className="pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pb-16 lg:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          <figure className="reveal reveal-delay-3 order-2 mx-auto w-full max-w-sm sm:max-w-md lg:order-1 lg:col-span-5 lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden bg-brand-ink">
              <Image
                src="/images/highway-billboards.jpg"
                alt="Billboards mounted along the pillars of an elevated highway, with traffic driving underneath"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 448px, 100vw"
                className="object-cover object-[50%_55%]"
              />
            </div>
            <figcaption className="mt-3 flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-brand-ink/65">
              <span aria-hidden="true" className="hexagon size-2 shrink-0 bg-brand-red" />
              Billboards along an elevated highway
            </figcaption>
          </figure>

          <div className="reveal reveal-delay-2 order-1 lg:order-2 lg:col-span-7">
            <Eyebrow className="reveal">About / Heph Ads Media</Eyebrow>

            <h1
              id="about-heading"
              className="reveal reveal-delay-1 mt-5 text-[clamp(2.5rem,9.2vw,4.75rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.035em] lg:mt-6 lg:text-[clamp(3.25rem,5.4vw,5.5rem)]"
            >
              <span className="block text-balance">Think first.</span>{' '}
              <span className="mt-2 inline-block w-fit max-w-full bg-brand-ink px-3 pb-2 pt-1 text-white box-decoration-clone sm:px-5">
                Then advertise.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mt-7 lg:text-xl">
              Heph Ads Media is a digital marketing and advertising company in Nigeria. We plan,
              launch and monitor campaigns across billboards, websites, apps, search results and
              radio, and every one starts with what you want to achieve.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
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
                href="#beliefs"
                className="group inline-flex items-center gap-2 text-base font-semibold text-brand-ink underline decoration-brand-ink/25 decoration-2 underline-offset-8 transition-colors hover:text-brand-red hover:decoration-brand-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
              >
                What we believe
                <ArrowDown
                  className="size-4 transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
