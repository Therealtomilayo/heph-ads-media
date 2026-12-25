import { SpotExplorer } from '@/components/billboards/spot-explorer'
import { Container } from '@/components/container'
import { Eyebrow } from '@/components/eyebrow'

export function BoardsSection() {
  return (
    <section id="boards" aria-labelledby="boards-heading" className="bg-background py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-2xl">
            <Eyebrow>The boards</Eyebrow>

            <h2
              id="boards-heading"
              className="mt-5 text-balance text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.03em] sm:text-5xl xl:text-6xl"
            >
              Where billboards do their work.
            </h2>
          </div>

          <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg lg:max-w-sm lg:pb-1 xl:max-w-md">
            A billboard is only as good as the spot it stands on. Pick a kind of place below to see
            what it is best at, then tell us which one sounds like your campaign.
          </p>
        </div>

        <div className="mt-10 lg:mt-14">
          <SpotExplorer />
        </div>
      </Container>
    </section>
  )
}
