import { cn } from '@/lib/utils'

export function Eyebrow({
  children,
  tone = 'light',
  className,
}: {
  children: React.ReactNode
  tone?: 'light' | 'dark'
  className?: string
}) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]',
        tone === 'light' ? 'text-brand-ink/70' : 'text-white/70',
        className,
      )}
    >
      <span aria-hidden="true" className="hexagon size-2.5 shrink-0 bg-brand-red" />
      {children}
    </p>
  )
}
