import Image from 'next/image'
import Link from 'next/link'

import { Container } from '@/components/container'
import { NAV_LINKS, SERVICES, SITE, WA_MESSAGES, waLink } from '@/lib/site'

const footerLinkClass =
  'inline-flex py-1 text-sm text-white/70 transition-[color,transform] duration-200 ease-out hover:translate-x-1 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red-hot'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-brand-ink text-white">
      <Container className="pb-28 pt-16 lg:pb-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="Heph Ads Media home"
              className="inline-block transition-opacity duration-200 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red-hot"
            >
              <Image
                src="/images/logo-footer.png"
                alt="Heph Ads Media"
                width={1268}
                height={488}
                className="h-14 w-auto sm:h-16"
              />
            </Link>

            <p className="mt-8 max-w-md text-3xl font-extrabold uppercase leading-[0.95] tracking-[-0.025em] sm:text-4xl">
              Think Ads! Think Heph Ads Media!
            </p>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              Digital marketing and advertising for brands in {SITE.country}.
            </p>
          </div>

          <nav aria-label="Pages" className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-white/50">Pages</h2>
            <ul className="mt-5 flex flex-col items-start">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-white/50">Services</h2>
            <ul className="mt-5 flex flex-col items-start">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services#${service.slug}`} className={footerLinkClass}>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-white/50">Contact</h2>
            <ul className="mt-5 flex flex-col items-start">
              <li>
                <a
                  href={waLink(WA_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLinkClass}
                >
                  WhatsApp us
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${SITE.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className={footerLinkClass}>
                  {SITE.whatsappDisplay}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className={footerLinkClass}>
                  {SITE.email}
                </a>
              </li>
              <li className="py-1 text-sm text-white/70">{SITE.country}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-6 text-sm text-white/50">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  )
}
