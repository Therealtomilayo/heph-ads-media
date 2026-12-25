import Image from 'next/image'

import { Container } from '@/components/container'
import { Eyebrow } from '@/components/eyebrow'
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import { BillboardPreview } from '@/components/services/billboard-preview'
import { type Service, waLink } from '@/lib/site'
import { cn } from '@/lib/utils'

type Tone = 'light' | 'dark'

const TONE_STYLES: Record<
  Tone,
  { label: string; lead: string; copy: string; rule: string; caption: string; focus: string }
> = {
  light: {
    label: 'text-brand-ink/70',
    lead: 'text-muted-foreground',
    copy: 'text-brand-ink/80',
    rule: 'border-brand-ink/15',
    caption: 'text-brand-ink/65',
    focus: 'focus-visible:outline-brand-ink',
  },
  dark: {
    label: 'text-white/70',
    lead: 'text-white/75',
    copy: 'text-white/75',
    rule: 'border-white/15',
    caption: 'text-white/65',
    focus: 'focus-visible:outline-white',
  },
}

export function ServiceChapter({ service, index }: { service: Service; index: number }) {
  const number = String(index + 1).padStart(2, '0')
  const tone: Tone = index % 2 === 0 ? 'light' : 'dark'
  const styles = TONE_STYLES[tone]

  return (
    <section
      id={service.slug}
      aria-labelledby={`${service.slug}-heading`}
      className={cn(
        'border-t py-16 sm:py-20 lg:py-24',
        tone === 'light' ? 'bg-background text-brand-ink' : 'bg-brand-ink text-white',
        styles.rule,
      )}
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Eyebrow tone={tone}>
                Service {number} / 05 / {service.kicker}
              </Eyebrow>

              <h2
                id={`${service.slug}-heading`}
                className="mt-5 text-balance text-4xl font-extrabold uppercase leading-[0.9] tracking-[-0.03em] sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem]"
              >
                {service.name}
              </h2>

              <p className={cn('mt-6 max-w-md text-lg leading-relaxed sm:text-xl', styles.lead)}>
                {service.lead}
              </p>

              {service.highlights && service.highlights.length > 0 && (
                <ul className={cn('mt-6 space-y-2.5 border-t pt-5 text-sm sm:text-base', styles.rule)}>
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="hexagon mt-1.5 size-2 shrink-0 bg-brand-red"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <a
                href={waLink(service.message)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'mt-8 inline-flex h-14 items-center gap-3 bg-brand-red px-6 text-base font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-brand-red-hot focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-7',
                  styles.focus,
                )}
              >
                <WhatsAppIcon className="size-5" />
                Chat on WhatsApp
                <span className="sr-only">
                  {' '}
                  about {service.name} (opens in a new tab)
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            {service.slug === 'digital-display-billboards' ? (
              <BillboardPreview />
            ) : (
              <figure>
                <div className="relative aspect-[3/2] overflow-hidden bg-brand-ink">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption
                  className={cn(
                    'mt-3 flex items-center gap-2.5 text-xs uppercase tracking-[0.18em]',
                    styles.caption,
                  )}
                >
                  <span aria-hidden="true" className="hexagon size-2 shrink-0 bg-brand-red" />
                  {service.image.caption}
                </figcaption>
              </figure>
            )}

            <dl className={cn('mt-8 grid gap-x-8 gap-y-6 border-t pt-6 sm:grid-cols-2', styles.rule)}>
              <div>
                <dt className={cn('text-xs font-semibold uppercase tracking-[0.2em]', styles.label)}>
                  The format
                </dt>
                <dd className="mt-2.5 text-base leading-relaxed sm:text-lg">{service.format}</dd>
              </div>
              <div>
                <dt className={cn('text-xs font-semibold uppercase tracking-[0.2em]', styles.label)}>
                  Where it runs
                </dt>
                <dd className="mt-2.5 text-base leading-relaxed sm:text-lg">
                  {service.placement}
                </dd>
              </div>
            </dl>

            <p className={cn('mt-7 max-w-2xl text-base leading-relaxed sm:text-lg', styles.copy)}>
              {service.body}
            </p>

            <div className={cn('mt-8 border-t pt-6', styles.rule)}>
              <h3 className={cn('text-xs font-semibold uppercase tracking-[0.2em]', styles.label)}>
                A good fit when
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {service.fit.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base leading-relaxed sm:text-lg">
                    <span
                      aria-hidden="true"
                      className="hexagon mt-2 size-2.5 shrink-0 bg-brand-red"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
