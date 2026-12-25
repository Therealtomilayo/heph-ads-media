import { ContactComposer } from '@/components/contact/contact-composer'
import { Container } from '@/components/container'
import { Eyebrow } from '@/components/eyebrow'

export function MessageBuilder() {
  return (
    <section
      id="message"
      aria-labelledby="message-heading"
      className="border-t border-brand-ink/10 bg-muted py-20 lg:py-28"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Eyebrow>The WhatsApp builder</Eyebrow>

            <h2
              id="message-heading"
              className="mt-5 text-balance text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
            >
              Put your message together.
            </h2>
          </div>

          <p className="max-w-md text-lg leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-9 lg:pb-1">
            Rather chat on WhatsApp? Fill in as much as you like and we&apos;ll turn it into a
            WhatsApp message. You can edit it in WhatsApp before you send.
          </p>
        </div>

        <div className="mt-10 lg:mt-14">
          <ContactComposer />
        </div>
      </Container>
    </section>
  )
}
