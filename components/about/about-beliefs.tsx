import { Container } from '@/components/container'
import { Eyebrow } from '@/components/eyebrow'
import { BELIEFS } from '@/lib/about'

export function AboutBeliefs() {
  return (
    <section
      id="beliefs"
      aria-labelledby="beliefs-heading"
      className="bg-brand-ink py-20 text-white lg:py-28"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Eyebrow tone="dark">What we believe</Eyebrow>

            <h2
              id="beliefs-heading"
              className="mt-5 text-balance text-4xl font-extrabold uppercase leading-[0.9] tracking-[-0.03em] sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              Think Ads! Think Heph Ads Media!
            </h2>
          </div>

          <p className="max-w-md text-lg leading-relaxed text-white/75 lg:col-span-4 lg:col-start-9 lg:pb-2">
            It&apos;s more than a tagline. It&apos;s the order we work in: think first, then
            advertise. Four beliefs sit under everything we make.
          </p>
        </div>

        <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:gap-x-16">
          {BELIEFS.map((belief) => (
            <li key={belief.title} className="border-t border-white/25 pt-6">
              <h3 className="flex items-start gap-3 text-2xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] sm:text-3xl">
                <span aria-hidden="true" className="hexagon mt-1.5 size-3 shrink-0 bg-brand-red" />
                {belief.title}
              </h3>
              <p className="mt-3.5 max-w-lg pl-6 text-base leading-relaxed text-white/70 sm:text-lg">
                {belief.description}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
