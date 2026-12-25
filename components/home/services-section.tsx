import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

import { Container } from '@/components/container'
import { Eyebrow } from '@/components/eyebrow'
import { SERVICES, waLink } from '@/lib/site'

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-background py-20 lg:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="grid gap-8 md:grid-cols-12 md:items-end lg:col-span-4 lg:flex lg:flex-col lg:items-stretch lg:gap-8">
            <div className="md:col-span-7 lg:shrink-0">
              <Eyebrow>Services</Eyebrow>

              <h2
                id="services-heading"
                className="mt-5 text-balance text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.03em] sm:text-5xl lg:text-[2.75rem] xl:text-5xl"
              >
                Five ways to get your brand seen.
              </h2>

              <p className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground sm:text-lg">
                Pick the one you need, or tell us your goal and we&apos;ll put the mix together.
                Every service opens a WhatsApp chat.
              </p>
            </div>

            <figure className="hidden md:col-span-5 md:block lg:flex lg:flex-1 lg:flex-col">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-brand-ink lg:aspect-auto lg:min-h-[300px] lg:flex-1">
                <Image
                  src="/images/highway-billboards.jpg"
                  alt="Billboards mounted along the pillars of an elevated highway, with traffic passing underneath"
                  fill
                  sizes="(min-width: 1024px) 30vw, 40vw"
                  className="object-cover object-[50%_55%]"
                />
              </div>
              <figcaption className="mt-3 flex shrink-0 items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-brand-ink/65">
                <span aria-hidden="true" className="hexagon size-2 shrink-0 bg-brand-red" />
                Billboards along an elevated highway
              </figcaption>
            </figure>
          </div>

          <ul className="border-t border-brand-ink/15 lg:col-span-8">
            {SERVICES.map((service) => (
              <li key={service.slug} id={service.slug} className="border-b border-brand-ink/15">
                <a
                  href={waLink(service.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-5 px-2 py-7 transition-colors duration-200 hover:bg-brand-ink hover:text-white focus-visible:bg-brand-ink focus-visible:text-white focus-visible:outline-none sm:gap-8 sm:px-6 sm:py-8 lg:px-8"
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="text-2xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] sm:text-4xl lg:text-[2.75rem]">
                      {service.name}
                    </h3>
                    <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground transition-colors duration-200 group-hover:text-white/70">
                      {service.description}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex size-11 shrink-0 items-center justify-center border border-brand-ink/20 transition-colors duration-200 group-hover:border-brand-red group-hover:bg-brand-red group-hover:text-white sm:size-12"
                  >
                    <ArrowUpRight className="size-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>

                  <span className="sr-only">Chat about this service on WhatsApp in a new tab</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
