import { Container } from '@/components/container'
import { Eyebrow } from '@/components/eyebrow'
import { STEPS } from '@/lib/site'

export function HowItWorks() {
  return (
    <section aria-labelledby="process-heading" className="bg-brand-ink py-20 text-white lg:py-28">
      <Container>
        <div className="max-w-3xl">
          <Eyebrow tone="dark">How it works</Eyebrow>

          <h2
            id="process-heading"
            className="mt-5 text-balance text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
          >
            From your goal to a live campaign.
          </h2>
        </div>

        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li key={step.number} className="border-t border-white/25 pt-6">
              <span className="text-sm font-bold tracking-[0.2em] text-brand-red-hot">{step.number}</span>
              <h3 className="mt-4 text-2xl font-bold uppercase leading-[0.98] tracking-[-0.01em] sm:text-[1.75rem]">
                {step.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-white/70">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
