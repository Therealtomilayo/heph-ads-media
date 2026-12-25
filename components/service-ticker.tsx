import { SERVICES } from '@/lib/site'

export function ServiceTicker({ items }: { items?: readonly string[] }) {
  const labels = items ?? SERVICES.map((service) => service.name)

  return (
    <div aria-hidden="true" className="overflow-hidden bg-brand-ink py-4 text-white">
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {labels.map((label) => (
              <span key={label} className="flex items-center">
                <span className="px-6 text-sm font-bold uppercase tracking-[0.18em] sm:px-8 sm:text-base">
                  {label}
                </span>
                <span className="hexagon size-2.5 shrink-0 bg-brand-red" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
