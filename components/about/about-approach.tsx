import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { BriefBuilder } from '@/components/about/brief-builder'
import { Container } from '@/components/container'
import { Eyebrow } from '@/components/eyebrow'
import { SERVICES, STEPS } from '@/lib/site'

export function AboutApproach() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="border-t border-brand-ink/10 bg-muted py-20 lg:py-28"
    >
      <Container>
        <div className="max-w-3xl">
          <Eyebrow>The quick brief</Eyebrow>

          <h2
            id="approach-heading"
            className="mt-5 text-balance text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
          >
            Start with the goal. We&apos;ll find the place.
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Tell us what the ad should do and where you would like to reach people. We&apos;ll show
            you where we would start. Nothing is sent until you message us.
          </p>
        </div>

        <div className="mt-10 lg:mt-14">
          <BriefBuilder />
        </div>

        <div className="mt-12 border-t border-brand-ink/15 pt-6 lg:mt-16">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-baseline lg:gap-10">
            <h3 className="shrink-0 text-xs font-semibold uppercase tracking-[0.22em] text-brand-ink/70">
              All five channels
            </h3>

            <ul className="flex flex-wrap items-baseline gap-x-8 gap-y-3">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="group inline-flex items-center gap-1.5 text-base font-bold uppercase leading-tight tracking-[-0.01em] text-brand-ink underline decoration-brand-ink/25 decoration-2 underline-offset-[6px] transition-colors hover:text-brand-red hover:decoration-brand-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
                  >
                    {service.name}
                    <ArrowUpRight
                      className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-brand-ink/15 pt-8 lg:mt-16">
          <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-ink/70">
            What happens once you message us
          </h3>

          <ol className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <li key={step.number} className="border-t border-brand-ink/25 pt-5">
                <span className="block text-2xl font-extrabold leading-none tracking-[-0.02em] text-brand-red">
                  {step.number}
                </span>
                <h4 className="mt-3 text-xl font-bold uppercase leading-[1.05] tracking-[-0.01em] sm:text-2xl">
                  {step.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
