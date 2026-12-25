'use client'

import { useRef, useState, type FormEvent } from 'react'
import { ChevronDown, Mail } from 'lucide-react'

import {
  buildInquiryEmail,
  CONTACT_TOPICS,
  mailtoLink,
  type ContactEmailFields,
} from '@/lib/contact'
import { SITE } from '@/lib/site'
import { cn } from '@/lib/utils'

const FIELD_IDS = {
  name: 'email-name',
  email: 'email-address',
  brand: 'email-brand',
  phone: 'email-phone',
  topic: 'email-topic',
  message: 'email-message',
} as const

const inputClass =
  'mt-2 w-full border border-brand-ink/40 bg-background px-4 text-base text-brand-ink placeholder:text-brand-ink/60 transition-colors hover:border-brand-ink/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-red aria-[invalid=true]:border-brand-red'

const fieldLabelClass = 'block text-sm font-semibold text-brand-ink'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_MESSAGE_LENGTH = 800

type RequiredField = 'name' | 'email' | 'message'
type FormErrors = Partial<Record<RequiredField, string>>

const NEXT_STEPS = [
  {
    number: '01',
    title: 'Press send here',
    description: 'Your email app opens with the subject and message already filled in.',
  },
  {
    number: '02',
    title: 'Send it from your inbox',
    description: `The email lands with us at ${SITE.email}, and you keep a copy in your sent folder.`,
  },
  {
    number: '03',
    title: 'We reply by email',
    description: "We read it, ask for anything that's missing and suggest the channels that fit.",
  },
]

export function ContactForm() {
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [brand, setBrand] = useState('')
  const [phone, setPhone] = useState('')
  const [topicId, setTopicId] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [draftHref, setDraftHref] = useState<string | null>(null)

  const clearError = (field: RequiredField) => {
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: FormErrors = {}
    if (!name.trim()) nextErrors.name = 'Please add your name.'
    if (!email.trim()) nextErrors.email = 'Please add your email address.'
    else if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Check the email address. It does not look complete.'
    }
    if (!message.trim()) nextErrors.message = 'Tell us a little about what you need.'

    setErrors(nextErrors)

    const firstInvalid = (['name', 'email', 'message'] as const).find(
      (field) => nextErrors[field],
    )

    if (firstInvalid) {
      setDraftHref(null)
      const refs = { name: nameRef, email: emailRef, message: messageRef }
      refs[firstInvalid].current?.focus()
      return
    }

    const fields: ContactEmailFields = {
      name,
      email,
      brand,
      phone,
      topicId,
      message,
    }
    const { subject, body } = buildInquiryEmail(fields)
    const href = mailtoLink(SITE.email, subject, body)

    setDraftHref(href)
    window.location.href = href
  }

  return (
    <div className="grid lg:grid-cols-12">
      <form
        noValidate
        onSubmit={handleSubmit}
        aria-label="Email inquiry form"
        className="border border-brand-ink/15 bg-background p-5 sm:p-8 lg:col-span-7 lg:p-10"
      >
        <p className="text-sm leading-relaxed text-brand-ink/70">
          Fields marked with an asterisk are required. When you press send, your email app opens
          with the message addressed to us.
        </p>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={FIELD_IDS.name} className={fieldLabelClass}>
              Your name{' '}
              <span aria-hidden="true" className="text-brand-red">
                *
              </span>
            </label>
            <input
              ref={nameRef}
              id={FIELD_IDS.name}
              name="name"
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value)
                clearError('name')
              }}
              required
              autoComplete="name"
              maxLength={80}
              placeholder="e.g. Ada"
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? `${FIELD_IDS.name}-error` : undefined}
              className={cn(inputClass, 'h-12')}
            />
            {errors.name && (
              <p id={`${FIELD_IDS.name}-error`} className="mt-1.5 text-sm font-medium text-brand-red">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={FIELD_IDS.email} className={fieldLabelClass}>
              Email address{' '}
              <span aria-hidden="true" className="text-brand-red">
                *
              </span>
            </label>
            <input
              ref={emailRef}
              id={FIELD_IDS.email}
              name="email"
              type="email"
              inputMode="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                clearError('email')
              }}
              required
              autoComplete="email"
              maxLength={120}
              placeholder="you@yourbrand.com"
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? `${FIELD_IDS.email}-error` : undefined}
              className={cn(inputClass, 'h-12')}
            />
            {errors.email && (
              <p id={`${FIELD_IDS.email}-error`} className="mt-1.5 text-sm font-medium text-brand-red">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={FIELD_IDS.brand} className={fieldLabelClass}>
              Brand or business
            </label>
            <input
              id={FIELD_IDS.brand}
              name="brand"
              type="text"
              value={brand}
              onChange={(event) => setBrand(event.target.value)}
              autoComplete="organization"
              maxLength={80}
              placeholder="e.g. Ada's Kitchen"
              className={cn(inputClass, 'h-12')}
            />
          </div>

          <div>
            <label htmlFor={FIELD_IDS.phone} className={fieldLabelClass}>
              Phone or WhatsApp
            </label>
            <input
              id={FIELD_IDS.phone}
              name="phone"
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              autoComplete="tel"
              maxLength={30}
              placeholder="e.g. 0803 000 0000"
              className={cn(inputClass, 'h-12')}
            />
          </div>
        </div>

        <div className="mt-5">
          <label htmlFor={FIELD_IDS.topic} className={fieldLabelClass}>
            What do you need?
          </label>
          <div className="relative">
            <select
              id={FIELD_IDS.topic}
              name="topic"
              value={topicId ?? ''}
              onChange={(event) => setTopicId(event.target.value || null)}
              className={cn(inputClass, 'h-12 appearance-none pr-11')}
            >
              <option value="">Choose a service (optional)</option>
              {CONTACT_TOPICS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 right-4 size-4 text-brand-ink/60"
            />
          </div>
        </div>

        <div className="mt-5">
          <label htmlFor={FIELD_IDS.message} className={fieldLabelClass}>
            Your message{' '}
            <span aria-hidden="true" className="text-brand-red">
              *
            </span>
          </label>
          <textarea
            ref={messageRef}
            id={FIELD_IDS.message}
            name="message"
            rows={5}
            value={message}
            onChange={(event) => {
              setMessage(event.target.value)
              clearError('message')
            }}
            required
            maxLength={MAX_MESSAGE_LENGTH}
            placeholder="e.g. We're opening a new store in Lagos next month and want people nearby to come in."
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={
              errors.message
                ? `${FIELD_IDS.message}-hint ${FIELD_IDS.message}-error`
                : `${FIELD_IDS.message}-hint`
            }
            className={cn(inputClass, 'min-h-36 resize-y py-3 leading-relaxed')}
          />
          <div className="mt-2 flex items-baseline justify-between gap-4">
            <p id={`${FIELD_IDS.message}-hint`} className="text-xs leading-relaxed text-brand-ink/65">
              What you&apos;re promoting, who you want to reach, and any date or budget in mind.
            </p>
            <p aria-hidden="true" className="shrink-0 text-xs tabular-nums text-brand-ink/65">
              {message.length}/{MAX_MESSAGE_LENGTH}
            </p>
          </div>
          {errors.message && (
            <p id={`${FIELD_IDS.message}-error`} className="mt-1.5 text-sm font-medium text-brand-red">
              {errors.message}
            </p>
          )}
        </div>

        <div className="mt-8 border-t border-brand-ink/15 pt-7">
          <button
            type="submit"
            className="inline-flex h-14 w-full items-center justify-center gap-3 bg-brand-red px-7 text-lg font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-brand-red-hot focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink sm:w-auto"
          >
            <Mail className="size-5" aria-hidden="true" />
            Send inquiry
          </button>
          <p className="mt-4 text-sm leading-relaxed text-brand-ink/70">
            Nothing leaves this page until you press send in your own email app.
          </p>

          <div aria-live="polite">
            {draftHref && (
              <p className="mt-5 bg-muted px-4 py-3 text-base leading-relaxed text-brand-ink">
                Your email app should now be open with the message ready to send. If nothing
                happened,{' '}
                <a
                  href={draftHref}
                  className="font-semibold underline decoration-brand-ink/30 decoration-2 underline-offset-4 transition-colors hover:text-brand-red hover:decoration-brand-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
                >
                  open the email again
                </a>{' '}
                or write to{' '}
                <a
                  href={`mailto:${SITE.email}`}
                  className="font-semibold underline decoration-brand-ink/30 decoration-2 underline-offset-4 transition-colors hover:text-brand-red hover:decoration-brand-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
                >
                  {SITE.email}
                </a>
                .
              </p>
            )}
          </div>
        </div>
      </form>

      <aside
        aria-label="What happens next"
        className="flex flex-col border border-t-0 border-brand-ink/15 bg-brand-ink p-5 text-white sm:p-8 lg:sticky lg:top-24 lg:col-span-5 lg:self-start lg:border-l-0 lg:border-t lg:p-10"
      >
        <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
          <span aria-hidden="true" className="hexagon size-2.5 shrink-0 bg-brand-red" />
          What happens next
        </p>

        <ol className="mt-6 divide-y divide-white/15 border-y border-white/15">
          {NEXT_STEPS.map((step) => (
            <li key={step.number} className="flex gap-4 py-5">
              <span className="pt-0.5 text-sm font-bold tracking-[0.2em] text-brand-red-hot">
                {step.number}
              </span>
              <div>
                <h3 className="text-lg font-bold uppercase leading-[1.05] tracking-[-0.01em]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/65">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-8 border-t border-white/15 pt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
            Or write to us directly
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-3 inline-block break-all text-[1.6rem] font-extrabold leading-tight tracking-[-0.025em] underline decoration-white/25 decoration-2 underline-offset-8 transition-colors hover:text-brand-red-hot hover:decoration-brand-red-hot focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-[1.85rem]"
          >
            <span className="sr-only">Email Heph Ads Media at </span>
            {SITE.email}
          </a>
        </div>

        <p className="mt-8 text-sm leading-relaxed text-white/65">
          Rather talk it through?{' '}
          <a
            href="#message"
            className="font-semibold text-white underline decoration-white/30 decoration-2 underline-offset-4 transition-colors hover:text-brand-red-hot hover:decoration-brand-red-hot focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red-hot"
          >
            Build a WhatsApp message
          </a>{' '}
          instead.
        </p>
      </aside>
    </div>
  )
}
