import { ArrowUpRight } from 'lucide-react'

import { Container } from '@/components/container'
import { Eyebrow } from '@/components/eyebrow'
import { SERVICE_GOALS, SERVICES, STEPS } from '@/lib/site'

export function ServiceFit() {
  return (
    <section aria-labelledby="fit-heading" className="bg-brand-ink py-20 text-white lg:py-28">
      <Container>
        <div className="max-w-3xl">
          <Eyebrow tone="dark">Not sure which one?</Eyebrow>

          <h2
            id="fit-heading"
            className="mt-5 text-balance text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
          >
            Start with your goal.
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            Tell us what you want to happen and we&apos;ll point you to the right channel. Most
            campaigns mix two or three of these, so treat the list below as a starting point, not a
            rule.
          </p>
        </div>

        <ul className="mt-12 border-t border-white/20 lg:mt-16">
          {SERVICE_GOALS.map((item) => (
            <li
              key={item.goal}
              className="grid gap-4 border-b border-white/20 py-6 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-7"
            >
              <h3 className="text-xl font-bold uppercase leading-[1.05] tracking-[-0.01em] sm:text-2xl lg:col-span-7 lg:text-[1.85rem]">
                {item.goal}
              </h3>

              <div className="flex flex-col items-start gap-2.5 lg:col-span-5">
                {item.services.map((slug) => {
                  const service = SERVICES.find((entry) => entry.slug === slug)
                  if (!service) return null

                  return (
                    <a
                      key={slug}
                      href={`#${slug}`}
                      className="group inline-flex items-center gap-1.5 text-base font-semibold text-white underline decoration-white/30 decoration-2 underline-offset-[6px] transition-colors hover:text-brand-red-hot hover:decoration-brand-red-hot focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red-hot"
                    >
                      {service.name}
                      <ArrowUpRight
                        className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )
                })}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-16 border-t border-white/20 pt-10 lg:mt-20">
          <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
            Then it runs like this
          </h3>

          <ol className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <li key={step.number}>
                <span className="text-sm font-bold tracking-[0.2em] text-brand-red-hot">
                  {step.number}
                </span>
                <h4 className="mt-3 text-xl font-bold uppercase leading-[1] tracking-[-0.01em] sm:text-2xl">
                  {step.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-white/70">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
