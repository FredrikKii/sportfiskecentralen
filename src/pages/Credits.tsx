import PageHeader from '../components/PageHeader'
import { useCredits } from '../i18n/content'
import { useMessages } from '../i18n/messages'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Credits() {
  const messages = useMessages()
  const imageCredits = useCredits()
  usePageMeta({
    title: messages.credits.title,
    description: messages.credits.description,
    path: '/credits',
  })

  return (
    <>
      <PageHeader
        label={messages.credits.title}
        title={messages.credits.title}
        description={messages.credits.description}
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {imageCredits.map((credit) => (
            <article
              key={credit.id}
              className="rounded-sm border border-white/5 bg-charcoal-light p-6 sm:p-8"
            >
              <h2 className="font-serif text-xl text-cream">{credit.title}</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="font-semibold tracking-wide text-sand uppercase">
                    {messages.credits.photographer}
                  </dt>
                  <dd className="mt-1 text-cream/70">
                    {credit.authorUrl ? (
                      <a
                        href={credit.authorUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sand underline decoration-sand/40 underline-offset-2 transition-colors hover:text-cream"
                      >
                        {credit.author}
                      </a>
                    ) : (
                      credit.author
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold tracking-wide text-sand uppercase">
                    {messages.credits.source}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={credit.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sand underline decoration-sand/40 underline-offset-2 transition-colors hover:text-cream"
                    >
                      {credit.sourceName}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold tracking-wide text-sand uppercase">
                    {messages.credits.license}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={credit.licenseUrl}
                      {...(credit.licenseUrl.startsWith('http')
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="text-sand underline decoration-sand/40 underline-offset-2 transition-colors hover:text-cream"
                    >
                      {credit.license}
                    </a>
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </>
  )
}
