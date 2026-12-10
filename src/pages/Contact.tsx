import PageHeader from '../components/PageHeader'
import ReportForm from '../components/ReportForm'
import Newsletter from '../components/Newsletter'
import { useMessages } from '../i18n/messages'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Contact() {
  const messages = useMessages()
  usePageMeta({
    title: messages.contact.title,
    description: messages.contact.description,
    path: '/kontakt',
  })

  return (
    <>
      <PageHeader
        label={messages.contact.title}
        title={messages.contact.pageTitle}
        description={messages.contact.pageText}
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <section aria-labelledby="report-form-heading">
            <h2 id="report-form-heading" className="mb-2 font-serif text-2xl text-cream">
              {messages.contact.formTitle}
            </h2>
            <p className="mb-8 text-sm leading-relaxed text-cream/60">{messages.contact.formText}</p>
            <ReportForm />
          </section>

          <aside className="space-y-6">
            <div className="rounded-sm border border-white/5 bg-charcoal-light p-8">
              <h3 className="mb-4 font-serif text-xl text-cream">{messages.contact.generalTitle}</h3>
              <p className="text-sm leading-relaxed text-cream/60">{messages.contact.generalText}</p>
              <p className="mt-4 text-sm text-sand">hej@sportfiskecentralen.se</p>
            </div>

            <div className="rounded-sm border border-white/5 bg-charcoal-light p-8">
              <h3 className="mb-4 font-serif text-xl text-cream">{messages.contact.emailTitle}</h3>
              <p className="text-sm leading-relaxed text-cream/60">{messages.contact.emailText}</p>
              <p className="mt-4 text-sm text-sand">rapporter@sportfiskecentralen.se</p>
            </div>

            <div className="rounded-sm border border-forest/30 bg-forest/10 p-8">
              <h3 className="mb-2 font-serif text-lg text-cream">{messages.contact.partnersTitle}</h3>
              <p className="text-sm leading-relaxed text-cream/60">{messages.contact.partnersText}</p>
            </div>
          </aside>
        </div>
      </div>

      <Newsletter />
    </>
  )
}
