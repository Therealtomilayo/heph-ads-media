'use client'

import { useId, useState } from 'react'

const MAX_LENGTH = 14

export function SampleBoard() {
  const [brand, setBrand] = useState('')
  const inputId = useId()
  const hintId = useId()
  const typedBrand = brand.trim()

  return (
    <div>
      <figure>
        <div className="bg-brand-ink px-5 py-6 text-white sm:px-8 sm:py-8 lg:px-10 lg:py-9">
          <div className="flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.2em]">
            <span className="flex items-center gap-2.5">
              <span aria-hidden="true" className="hexagon size-2.5 shrink-0 bg-brand-red" />
              Sample board
            </span>
            <span className="text-white/60">Billboard layout</span>
          </div>

          <div className="flex min-h-[9.5rem] items-center py-8 sm:min-h-[13rem] lg:min-h-[15rem] lg:py-10">
            <p className="w-full text-balance text-[clamp(2.5rem,6.4vw,5.25rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.035em] [overflow-wrap:anywhere]">
              {typedBrand || 'Your brand here.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">
              Your logo
            </span>
            <span className="bg-brand-red px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white">
              Your next step
            </span>
          </div>
        </div>

        <figcaption className="mt-3 flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-brand-ink/65">
          <span aria-hidden="true" className="hexagon size-2 shrink-0 bg-brand-red" />
          A sample layout, not a live campaign
        </figcaption>
      </figure>

      <div className="mt-6 border-t border-brand-ink/15 pt-5">
        <label
          htmlFor={inputId}
          className="text-sm font-bold uppercase tracking-[0.08em] text-brand-ink"
        >
          See your name on the board
        </label>
        <p id={hintId} className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          Type a brand name, up to {MAX_LENGTH} characters, to try it on.
        </p>
        <input
          id={inputId}
          type="text"
          value={brand}
          onChange={(event) => setBrand(event.target.value)}
          maxLength={MAX_LENGTH}
          autoComplete="off"
          spellCheck={false}
          placeholder="Type a brand name"
          aria-describedby={hintId}
          className="mt-3 h-12 w-full border border-brand-ink/20 bg-background px-4 text-base font-semibold text-brand-ink transition-colors placeholder:font-normal placeholder:text-brand-ink/45 focus:border-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red sm:max-w-sm"
        />
      </div>
    </div>
  )
}
