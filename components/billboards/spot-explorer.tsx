'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

import { BILLBOARD_SPOTS, waLink } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SpotExplorer() {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const onTabListKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const lastIndex = BILLBOARD_SPOTS.length - 1
    let nextIndex: number

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        nextIndex = activeIndex === lastIndex ? 0 : activeIndex + 1
        break
      case 'ArrowLeft':
      case 'ArrowUp':
        nextIndex = activeIndex === 0 ? lastIndex : activeIndex - 1
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = lastIndex
        break
      default:
        return
    }

    event.preventDefault()
    setActiveIndex(nextIndex)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div
        role="tablist"
        aria-label="Kinds of billboard spots"
        onKeyDown={onTabListKeyDown}
        className="grid grid-cols-2 gap-px bg-brand-ink/15 lg:col-span-4 lg:flex lg:flex-col lg:gap-0 lg:border-t lg:border-brand-ink/15 lg:bg-transparent"
      >
        {BILLBOARD_SPOTS.map((spot, index) => {
          const active = index === activeIndex

          return (
            <button
              key={spot.id}
              ref={(node) => {
                tabRefs.current[index] = node
              }}
              type="button"
              role="tab"
              id={`spot-tab-${spot.id}`}
              aria-selected={active}
              aria-controls={`spot-panel-${spot.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              className={cn(
                'flex flex-col items-start gap-1.5 px-4 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-red last:col-span-2 sm:px-5 lg:last:col-span-1 lg:border-b lg:border-brand-ink/15 lg:py-5',
                active
                  ? 'bg-brand-ink text-white hover:bg-brand-ink'
                  : 'bg-background text-brand-ink hover:bg-muted',
              )}
            >
              <span className="flex items-center gap-2.5 text-base font-bold uppercase leading-none tracking-[-0.01em] sm:text-lg">
                <span
                  aria-hidden="true"
                  className={cn(
                    'hexagon size-2.5 shrink-0',
                    active ? 'bg-brand-red' : 'bg-brand-ink/30',
                  )}
                />
                {spot.label}
              </span>
              <span
                className={cn(
                  'hidden pl-5 text-sm leading-snug lg:block',
                  active ? 'text-white/70' : 'text-muted-foreground',
                )}
              >
                {spot.summary}
              </span>
            </button>
          )
        })}
      </div>

      <div className="lg:col-span-8">
        {BILLBOARD_SPOTS.map((spot, index) => {
          const active = index === activeIndex

          return (
            <div
              key={spot.id}
              id={`spot-panel-${spot.id}`}
              role="tabpanel"
              aria-labelledby={`spot-tab-${spot.id}`}
              hidden={!active}
              className="fade-in"
            >
              <figure>
                <div className="relative aspect-[3/2] overflow-hidden bg-brand-ink">
                  <Image
                    src={spot.image.src}
                    alt={spot.image.alt}
                    fill
                    sizes="(min-width: 1024px) 62vw, 100vw"
                    className="object-cover object-[50%_70%]"
                  />
                </div>
                <figcaption className="mt-3 flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-brand-ink/65">
                  <span aria-hidden="true" className="hexagon size-2 shrink-0 bg-brand-red" />
                  {spot.image.caption}
                </figcaption>
              </figure>

              <div className="mt-6 grid gap-x-10 gap-y-6 border-t border-brand-ink/15 pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-2xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] sm:text-3xl">
                    {spot.label}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-brand-ink/80">
                    {spot.description}
                  </p>
                </div>

                <div className="flex flex-col items-start">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-ink/70">
                    Good for
                  </h4>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {spot.goodFor.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-base leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="hexagon mt-2 size-2.5 shrink-0 bg-brand-red"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={waLink(spot.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-6 inline-flex items-center gap-1.5 text-base font-semibold text-brand-ink underline decoration-brand-ink/25 decoration-2 underline-offset-[6px] transition-colors hover:text-brand-red hover:decoration-brand-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
                  >
                    Ask about this spot
                    <ArrowUpRight
                      className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span className="sr-only">
                      {' '}
                      for {spot.label.toLowerCase()} (opens WhatsApp in a new tab)
                    </span>
                  </a>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
