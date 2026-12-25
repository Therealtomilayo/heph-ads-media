import Image from 'next/image'

import { Container } from '@/components/container'
import { CLIENT_LOGOS } from '@/lib/clients'
import { cn } from '@/lib/utils'

export function ClientsStrip() {
  return (
    <section
      aria-labelledby="clients-heading"
      className="border-b border-brand-ink/10 bg-background py-10 lg:py-12"
    >
      <Container>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2
            id="clients-heading"
            className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-brand-ink/60"
          >
            <span aria-hidden="true" className="hexagon size-2.5 shrink-0 bg-brand-red" />
            Clients
          </h2>
          <p className="text-sm text-brand-ink/65">Brands we&apos;ve worked with across Nigeria</p>
        </div>
      </Container>

      <div className="marquee-fade mt-7 overflow-hidden">
        <div className="clients-marquee flex w-max items-center">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              className="flex shrink-0 items-center"
            >
              {CLIENT_LOGOS.map((client) => (
                <div key={client.name} className="flex shrink-0 items-center px-7 sm:px-10">
                  <Image
                    src={client.src}
                    alt={copy === 0 ? `${client.name} logo` : ''}
                    width={client.width}
                    height={client.height}
                    sizes="180px"
                    loading="eager"
                    className={cn(
                      'w-auto max-w-none brightness-0 opacity-60 transition-opacity duration-200 hover:opacity-100',
                      client.heightClass,
                    )}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
