import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { Container } from '@/components/container'
import { Eyebrow } from '@/components/eyebrow'

const FACTS = [
  { term: 'Based in', detail: 'Nigeria' },
  { term: 'What we do', detail: 'Digital marketing and advertising' },
  {
    term: 'The channels',
    detail: 'Digital display billboards, display ads, Snapchat ads, search ads and radio ads',
  },
  { term: 'The first step', detail: 'A message on WhatsApp' },
]

export function AboutStory() {
  return (
    <section aria-labelledby="story-heading" className="bg-background py-20 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Eyebrow>Who we are</Eyebrow>

            <h2
              id="story-heading"
              className="mt-5 text-balance text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
            >
              An ad agency that thinks before it places.
            </h2>

            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground sm:text-xl">
              We help brands in Nigeria reach the people who matter to them, through five channels
              that cover the street, the screen and the airwaves.
            </p>

            <Link
              href="/services"
              className="group mt-8 inline-flex items-center gap-2 text-base font-semibold text-brand-ink underline decoration-brand-ink/25 decoration-2 underline-offset-8 transition-colors hover:text-brand-red hover:decoration-brand-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
            >
              Explore the five services
              <ArrowUpRight
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-lg leading-relaxed text-brand-ink/85 sm:text-xl">
              We don&apos;t begin with a media list. We begin with a question: what do you want
              people to do? Once that is clear, the rest follows: which channels fit, what the
              creative should say, where it should run and when.
            </p>

            <p className="mt-5 text-base leading-relaxed text-brand-ink/80 sm:text-lg">
              Then we stay close to it. Campaigns are checked while they run and reported back in
              plain language, so you always know what your brand is doing out there, and what we
              are doing about it.
            </p>

            <dl className="mt-10 border-t border-brand-ink/15">
              {FACTS.map((fact) => (
                <div
                  key={fact.term}
                  className="grid gap-1 border-b border-brand-ink/15 py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-6 sm:py-5"
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-ink/60 sm:pt-1">
                    {fact.term}
                  </dt>
                  <dd className="text-base leading-relaxed text-brand-ink sm:text-lg">
                    {fact.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  )
}
