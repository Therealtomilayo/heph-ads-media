import { ContactForm } from '@/components/contact/contact-form'
import { Container } from '@/components/container'
import { Eyebrow } from '@/components/eyebrow'
import { SITE } from '@/lib/site'

export function ContactEmail() {
  return (
    <section
      id="email"
      aria-labelledby="email-heading"
      className="border-t border-brand-ink/10 bg-background py-20 lg:py-28"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Eyebrow>The contact form</Eyebrow>

            <h2
              id="email-heading"
              className="mt-5 text-balance text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
            >
              Tell us in an email.
            </h2>
          </div>

          <p className="max-w-md text-lg leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-9 lg:pb-1">
            Fill in the form and your email app opens with the subject and message ready to send
            to <span className="font-semibold text-brand-ink">{SITE.email}</span>. Edit it there
            if you like, then send.
          </p>
        </div>

        <div className="mt-10 lg:mt-14">
          <ContactForm />
        </div>
      </Container>
    </section>
  )
}
