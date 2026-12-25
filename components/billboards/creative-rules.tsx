import { SampleBoard } from '@/components/billboards/sample-board'
import { Container } from '@/components/container'
import { Eyebrow } from '@/components/eyebrow'

const RULES = [
  {
    title: 'One idea',
    description:
      'A single message rather than a list. If the board tries to say everything, nothing lands.',
  },
  {
    title: 'Big and bold',
    description:
      'Short words, large type and strong contrast, so it still reads from across the road.',
  },
  {
    title: 'A clear next step',
    description:
      'What should someone do after seeing it: visit, call, order or message? Make it obvious.',
  },
]

export function CreativeRules() {
  return (
    <section
      aria-labelledby="creative-heading"
      className="border-t border-brand-ink/10 bg-background py-20 lg:py-28"
    >
      <Container>
        <div className="max-w-3xl">
          <Eyebrow>On the board</Eyebrow>

          <h2
            id="creative-heading"
            className="mt-5 text-balance text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
          >
            Built to be read in a glance.
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Nobody stops to study a billboard. They catch it from a moving car, a bus window or
            across the road, so the creative has one job: land fast. These are the three things we
            get right before anything goes up.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:items-start lg:gap-10">
          <ul className="order-2 border-t border-brand-ink/15 lg:order-1 lg:col-span-5">
            {RULES.map((rule) => (
              <li key={rule.title} className="border-b border-brand-ink/15 py-6">
                <h3 className="flex items-center gap-3 text-2xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] sm:text-[1.75rem]">
                  <span aria-hidden="true" className="hexagon size-3 shrink-0 bg-brand-red" />
                  {rule.title}
                </h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-brand-ink/80">
                  {rule.description}
                </p>
              </li>
            ))}
          </ul>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <SampleBoard />
          </div>
        </div>
      </Container>
    </section>
  )
}
