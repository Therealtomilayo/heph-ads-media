'use client'

import { useId, useRef, useState, type Ref } from 'react'
import Link from 'next/link'
import { ArrowUpRight, RotateCcw } from 'lucide-react'

import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import {
  BRIEF_GOALS,
  BRIEF_PLACES,
  getBriefChannels,
  getBriefMessage,
  type BriefGoalId,
  type BriefPlaceId,
} from '@/lib/about'
import { waLink } from '@/lib/site'
import { cn } from '@/lib/utils'

type ChoiceProps = {
  name: string
  value: string
  checked: boolean
  label: string
  hint: string
  onSelect: () => void
  inputRef?: Ref<HTMLInputElement>
}

function Choice({ name, value, checked, label, hint, onSelect, inputRef }: ChoiceProps) {
  return (
    <label className="relative block cursor-pointer">
      <input
        ref={inputRef}
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onSelect}
        className="peer sr-only"
      />
      <span
        className={cn(
          'flex h-full flex-col gap-1.5 p-4 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-[-2px] peer-focus-visible:outline-brand-red sm:p-5',
          checked ? 'bg-brand-ink text-white' : 'bg-background text-brand-ink hover:bg-muted',
        )}
      >
        <span className="flex items-start gap-2.5 text-base font-bold uppercase leading-[1.1] tracking-[-0.01em]">
          <span
            aria-hidden="true"
            className={cn('hexagon mt-1 size-2.5 shrink-0', checked ? 'bg-brand-red' : 'bg-brand-ink/30')}
          />
          {label}
        </span>
        <span
          className={cn(
            'pl-5 text-sm leading-snug',
            checked ? 'text-white/70' : 'text-muted-foreground',
          )}
        >
          {hint}
        </span>
      </span>
    </label>
  )
}

export function BriefBuilder() {
  const goalGroup = useId()
  const placeGroup = useId()
  const firstGoalRef = useRef<HTMLInputElement>(null)

  const [goalId, setGoalId] = useState<BriefGoalId | null>(null)
  const [placeId, setPlaceId] = useState<BriefPlaceId>('anywhere')

  const goal = goalId ? (BRIEF_GOALS.find((item) => item.id === goalId) ?? null) : null
  const place = BRIEF_PLACES.find((item) => item.id === placeId) ?? BRIEF_PLACES[BRIEF_PLACES.length - 1]
  const channels = goal ? getBriefChannels(goal.id, place.id) : []
  const message = goal ? getBriefMessage(goal, place, channels) : ''

  const reset = () => {
    setGoalId(null)
    setPlaceId('anywhere')
    firstGoalRef.current?.focus()
  }

  return (
    <div className="grid border border-brand-ink/15 lg:grid-cols-12">
      <div className="bg-background p-5 sm:p-8 lg:col-span-7 lg:p-10">
        <fieldset>
          <legend className="w-full">
            <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-brand-ink/60">
              01 / The goal
            </span>
            <span className="mt-2 block text-2xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] sm:text-3xl">
              What should the ad do?
            </span>
          </legend>

          <div className="mt-6 grid gap-px border border-brand-ink/15 bg-brand-ink/15 sm:grid-cols-2">
            {BRIEF_GOALS.map((option, index) => (
              <Choice
                key={option.id}
                name={goalGroup}
                value={option.id}
                checked={goalId === option.id}
                label={option.label}
                hint={option.hint}
                onSelect={() => setGoalId(option.id)}
                inputRef={index === 0 ? firstGoalRef : undefined}
              />
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-9 border-t border-brand-ink/15 pt-8">
          <legend className="w-full">
            <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-brand-ink/60">
              02 / The place
            </span>
            <span className="mt-2 block text-2xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] sm:text-3xl">
              Where should we reach them?
            </span>
          </legend>

          <div className="mt-6 grid gap-px border border-brand-ink/15 bg-brand-ink/15 sm:grid-cols-2">
            {BRIEF_PLACES.map((option) => (
              <Choice
                key={option.id}
                name={placeGroup}
                value={option.id}
                checked={placeId === option.id}
                label={option.label}
                hint={option.hint}
                onSelect={() => setPlaceId(option.id)}
              />
            ))}
          </div>
        </fieldset>
      </div>

      <div className="flex flex-col bg-brand-ink p-5 text-white sm:p-8 lg:col-span-5 lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <p className="flex items-center gap-2.5 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
            <span aria-hidden="true" className="hexagon size-2.5 shrink-0 bg-brand-red" />
            Your starting point
          </p>

          {goal && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 whitespace-nowrap py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/60 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Start over
            </button>
          )}
        </div>

        <div
          aria-live="polite"
          className={cn('mt-6 flex flex-1 flex-col', goal ? 'pb-2' : 'justify-center')}
        >
          {goal ? (
            <div key={`${goal.id}-${place.id}`} className="fade-in">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                The brief so far
              </p>

              <dl className="mt-3 flex flex-col gap-1 text-base">
                <div className="flex flex-wrap gap-x-2">
                  <dt className="text-white/55">Goal:</dt>
                  <dd className="font-semibold">{goal.label}</dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="text-white/55">Where:</dt>
                  <dd className="font-semibold">{place.label}</dd>
                </div>
              </dl>

              <h3 className="mt-7 text-2xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em]">
                We&apos;d start with
              </h3>

              <ul className="mt-3">
                {channels.map((channel) => (
                  <li key={channel.slug} className="border-t border-white/15 py-4">
                    <Link
                      href={`/services#${channel.slug}`}
                      className="group inline-flex items-start gap-1.5 text-xl font-bold uppercase leading-[1.05] tracking-[-0.01em] underline decoration-white/25 decoration-2 underline-offset-[6px] transition-colors hover:text-brand-red-hot hover:decoration-brand-red-hot focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red-hot"
                    >
                      {channel.name}
                      <ArrowUpRight
                        className="mt-1 size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">
                      {channel.description}
                    </p>
                  </li>
                ))}
              </ul>

              <p className="mt-2 text-sm leading-relaxed text-white/55">
                A starting point, not a fixed plan. The mix can change once we know your audience
                and budget.
              </p>
            </div>
          ) : (
            <div>
              <h3 className="text-2xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] sm:text-3xl">
                Pick a goal to see where we&apos;d start.
              </h3>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-white/70">
                Choose what the ad should do and we&apos;ll suggest a channel or two, then put it
                all into a WhatsApp message you can edit before sending.
              </p>
            </div>
          )}
        </div>

        {goal && (
          <div className="mt-6">
            <a
              href={waLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 w-full items-center justify-center gap-2.5 bg-brand-red px-4 py-3 text-center text-base font-bold uppercase leading-tight tracking-[0.04em] text-white transition-colors hover:bg-brand-red-hot focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:gap-3 sm:px-5 sm:text-lg sm:tracking-[0.06em]"
            >
              <WhatsAppIcon className="size-5 shrink-0" />
              Send brief on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p className="mt-3 text-xs leading-relaxed text-white/55">
              Opens WhatsApp with your answers filled in. Nothing is sent until you press send.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
