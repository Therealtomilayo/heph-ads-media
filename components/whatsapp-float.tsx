import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import { WA_MESSAGES, waLink } from '@/lib/site'

export function WhatsAppFloat() {
  return (
    <a
      href={waLink(WA_MESSAGES.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Heph Ads Media on WhatsApp"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50 inline-flex h-14 items-center gap-2.5 bg-brand-red px-4 text-white shadow-[0_18px_40px_-16px_rgba(10,10,10,0.75)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-brand-red-hot focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink motion-reduce:transition-none sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="size-6" />
      <span className="hidden text-sm font-bold uppercase tracking-[0.1em] sm:inline">WhatsApp us</span>
    </a>
  )
}
