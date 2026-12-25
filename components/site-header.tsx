'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'

import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import { Container } from '@/components/container'
import { NAV_LINKS, WA_MESSAGES, waLink } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-brand-ink/10 bg-background">
      <Container className="flex h-16 items-center justify-between gap-6 lg:h-20">
        <Link
          href="/"
          aria-label="Heph Ads Media home"
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
        >
          <Image
            src="/images/logo-heph.png"
            alt="Heph Ads Media"
            width={1200}
            height={467}
            priority
            className="h-9 w-auto sm:h-10 lg:h-12"
          />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8 xl:gap-9">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'group relative inline-flex py-2 text-sm font-semibold uppercase tracking-[0.12em] transition-colors hover:text-brand-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red',
                      active ? 'text-brand-red' : 'text-brand-ink',
                    )}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand-red transition-transform duration-200',
                        active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                      )}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <a
          href={waLink(WA_MESSAGES.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden h-11 items-center gap-2 bg-brand-ink px-5 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red lg:inline-flex"
        >
          <WhatsAppIcon className="size-4" />
          Chat on WhatsApp
          <span className="sr-only"> (opens in a new tab)</span>
        </a>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="-mr-2 inline-flex size-11 items-center justify-center text-brand-ink focus-visible:outline-2 focus-visible:outline-brand-red lg:hidden"
        >
          {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
        </button>
      </Container>

      {open && (
        <div id="mobile-nav" className="border-t border-brand-ink/10 bg-background lg:hidden">
          <Container className="pb-8 pt-2">
            <nav aria-label="Mobile">
              <ul className="divide-y divide-brand-ink/10">
                {NAV_LINKS.map((link) => {
                  const active = pathname === link.href

                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex items-center justify-between py-4 text-2xl font-bold uppercase tracking-tight focus-visible:outline-2 focus-visible:outline-brand-red',
                          active ? 'text-brand-red' : 'text-brand-ink',
                        )}
                      >
                        {link.label}
                        <ArrowUpRight className="size-5 text-brand-red" aria-hidden="true" />
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <a
              href={waLink(WA_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-14 w-full items-center justify-center gap-3 bg-brand-red px-6 text-lg font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-brand-red-hot focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink"
            >
              <WhatsAppIcon className="size-5" />
              Chat on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Container>
        </div>
      )}
    </header>
  )
}
