'use client'

import { useId, useRef, useState } from 'react'
import Link from 'next/link'
import { RotateCcw } from 'lucide-react'

import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import { buildContactMessage, CONTACT_TOPICS } from '@/lib/contact'
import { waLink } from '@/lib/site'
import { cn } from '@/lib/utils'

const inputClass =
  'mt-2 w-full border border-brand-ink/40 bg-background px-4 text-base text-brand-ink placeholder:text-brand-ink/60 transition-colors hover:border-brand-ink/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-red'

const fieldLabelClass = 'block text-sm font-semibold text-brand-ink'

export function ContactComposer() {
  const topicGroup = useId()
  const nameRef = useRef<HTMLInputElement>(null)

  const [name, setName] = useState('')
  const [brand, setBrand] = useState('')
  const [topicId, setTopicId] = useState<string | null>(null)
  const [details, setDetails] = useState('')

  const isDirty = Boolean(name || brand || topicId || details)
  const message = buildContactMessage({ name, brand, topicId, details })

  const reset = () => {
    setName('')
    setBrand('')
    setTopicId(null)
    setDetails('')
    nameRef.current?.focus()
  }

  return (
    <div className="grid lg:grid-cols-12">
      <div className="border border-brand-ink/15 bg-background p-5 sm:p-8 lg:col-span-7 lg:p-10">
        <p className="text-sm leading-relaxed text-brand-ink/70">
          Every question here is optional. Fill in what you know and we&apos;ll take it from there.
        </p>

        <div className="mt-7">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-ink/60">
            01 / About you
          </p>
          <h3 className="mt-2 text-2xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] sm:text-3xl">
            Who&apos;s talking?
          </h3>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className={fieldLabelClass}>
                Your name
              </label>
              <input
                ref={nameRef}
                id="contact-name"
                name="name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                maxLength={60}
                placeholder="e.g. Ada"
                className={cn(inputClass, 'h-12')}
              />
            </div>

            <div>
              <label htmlFor="contact-brand" className={fieldLabelClass}>
                Brand or business
              </label>
              <input
                id="contact-brand"
                name="brand"
                type="text"
                value={brand}
                onChange={(event) => setBrand(event.target.value)}
                autoComplete="organization"
                maxLength={60}
                placeholder="e.g. Ada's Kitchen"
                className={cn(inputClass, 'h-12')}
              />
            </div>
          </div>
        </div>

        <fieldset className="mt-9 border-t border-brand-ink/15 pt-8">
          <legend className="w-full">
            <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-brand-ink/60">
              02 / The channel
            </span>
            <span className="mt-2 block text-2xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] sm:text-3xl">
              What do you need?
            </span>
          </legend>

          <p className="mt-3 text-sm leading-relaxed text-brand-ink/70">
            Pick one, or choose Not sure yet and let the goal decide.
          </p>

          <div className="mt-6 grid gap-px border border-brand-ink/15 bg-brand-ink/15 sm:grid-cols-2">
            {CONTACT_TOPICS.map((option) => {
              const checked = topicId === option.id

              return (
                <label key={option.id} className="relative block cursor-pointer">
                  <input
                    type="radio"
                    name={topicGroup}
                    value={option.id}
                    checked={checked}
                    onChange={() => setTopicId(option.id)}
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
                        className={cn(
                          'hexagon mt-1 size-2.5 shrink-0',
                          checked ? 'bg-brand-red' : 'bg-brand-ink/30',
                        )}
                      />
                      {option.label}
                    </span>
                    <span
                      className={cn(
                        'pl-5 text-sm leading-snug',
                        checked ? 'text-white/70' : 'text-muted-foreground',
                      )}
                    >
                      {option.hint}
                    </span>
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>

        <div className="mt-9 border-t border-brand-ink/15 pt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-ink/60">
            03 / The gist
          </p>
          <label
            htmlFor="contact-details"
            className="mt-2 block text-2xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] sm:text-3xl"
          >
            Anything else we should know?
          </label>
          <textarea
            id="contact-details"
            name="details"
            rows={4}
            value={details}
            onChange={(event) => setDetails(event.target.value)}
            maxLength={500}
            placeholder="e.g. We're opening a new store in Lagos next month and want people nearby to come in."
            className={cn(inputClass, 'min-h-32 resize-y py-3 leading-relaxed')}
          />
          <div className="mt-2 flex items-baseline justify-between gap-4">
            <p className="text-xs leading-relaxed text-brand-ink/65">
              A date, a location, a budget range: whatever you already know.
            </p>
            <p aria-hidden="true" className="shrink-0 text-xs tabular-nums text-brand-ink/65">
              {details.length}/500
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col border border-t-0 border-brand-ink/15 bg-brand-ink p-5 text-white sm:p-8 lg:sticky lg:top-24 lg:col-span-5 lg:self-start lg:border-t lg:border-l-0 lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <p className="flex items-center gap-2.5 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
            <span aria-hidden="true" className="hexagon size-2.5 shrink-0 bg-brand-red" />
            Your message
          </p>

          {isDirty && (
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

        <div className="mt-6 flex flex-1 flex-col">
          <div className="border border-white/15 bg-white text-brand-ink">
            <div className="flex items-center justify-between gap-4 border-b border-brand-ink/10 px-4 py-3 sm:px-5">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink/70">
                <span aria-hidden="true" className="hexagon size-2 shrink-0 bg-brand-red" />
                To Heph Ads Media
              </p>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
                Draft
              </span>
            </div>
            <p
              id="contact-draft"
              className="whitespace-pre-wrap break-words px-4 py-4 text-base leading-relaxed sm:px-5 sm:py-5"
            >
              {message}
            </p>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-white/60">
            This updates as you fill in the form. Nothing is sent until you press send in WhatsApp.
          </p>
        </div>

        <div className="mt-6">
          <a
            href={waLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-describedby="contact-draft contact-draft-note"
            className="flex min-h-14 w-full items-center justify-center gap-2.5 bg-brand-red px-4 py-3 text-center text-base font-bold uppercase leading-tight tracking-[0.04em] text-white transition-colors hover:bg-brand-red-hot focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:gap-3 sm:px-5 sm:text-lg sm:tracking-[0.06em]"
          >
            <WhatsAppIcon className="size-5 shrink-0" />
            Send on WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <p id="contact-draft-note" className="mt-3 text-xs leading-relaxed text-white/60">
            Opens WhatsApp with this draft filled in. You can edit it there before you send.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/65">
            Not sure what to say yet?{' '}
            <Link
              href="/about#approach"
              className="font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-brand-red-hot hover:decoration-brand-red-hot focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red-hot"
            >
              Try the quick brief
            </Link>{' '}
            and we&apos;ll suggest a starting point.
          </p>
        </div>
      </div>
    </div>
  )
}
