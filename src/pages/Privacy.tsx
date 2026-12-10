import { type ReactNode } from 'react'
import PageHeader from '../components/PageHeader'
import InlineText, { fillSite } from '../components/InlineText'
import { SITE_NAME, SITE_URL } from '../config/site'
import { useLocale } from '../i18n/LocaleProvider'
import { useMessages } from '../i18n/messages'
import { privacyCopy, type PolicyBlock } from '../i18n/privacyCopy'
import { usePageMeta } from '../hooks/usePageMeta'

function PolicyText({ text }: { text: string }) {
  return <InlineText text={fillSite(text, SITE_NAME, SITE_URL)} />
}

function PolicyBlocks({ blocks }: { blocks: PolicyBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === 'ul') {
          return (
            <ul key={index} className="list-disc space-y-2 pl-5">
              {block.items.map((item) => (
                <li key={item}>
                  <PolicyText text={item} />
                </li>
              ))}
            </ul>
          )
        }

        return (
          <p key={index}>
            <PolicyText text={block.text} />
          </p>
        )
      })}
    </>
  )
}

function PolicySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-sm border border-white/5 bg-charcoal-light p-6 sm:p-8">
      <h2 className="font-serif text-xl text-cream">{title}</h2>
      <div className="mt-4 space-y-4 text-sm leading-relaxed text-cream/70">{children}</div>
    </section>
  )
}

export default function Privacy() {
  const locale = useLocale()
  const messages = useMessages()
  usePageMeta({
    title: messages.privacy.title,
    description: messages.privacy.description,
    path: '/integritet',
  })

  return (
    <>
      <PageHeader
        label={messages.privacy.label}
        title={messages.privacy.title}
        description={messages.privacy.intro}
      />

      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="mb-10 text-sm text-cream/40">{messages.privacy.updated}</p>

        <div className="space-y-6">
          {privacyCopy[locale].map((section) => (
            <PolicySection key={section.title} title={section.title}>
              <PolicyBlocks blocks={section.blocks} />
            </PolicySection>
          ))}
        </div>
      </div>
    </>
  )
}
