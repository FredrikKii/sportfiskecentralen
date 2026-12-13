import { useParams } from 'react-router-dom'
import BackLink from '../components/BackLink'
import PageHeader from '../components/PageHeader'
import GuideCard from '../components/GuideCard'
import InlineText from '../components/InlineText'
import { useCredit, useGuides } from '../i18n/content'
import { useMessages } from '../i18n/messages'
import { guideImages } from '../data/guideImages'
import type { GuideImage, GuideSection } from '../data/guides'
import { getById } from '../utils/helpers'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'

function GuideParagraphs({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n\n+/).map((paragraph) => (
        <p key={paragraph} className="mb-4 text-base leading-relaxed text-cream/75 last:mb-0">
          <InlineText text={paragraph} />
        </p>
      ))}
    </>
  )
}

function GuideFigure({ image }: { image: GuideImage }) {
  const messages = useMessages()
  const credit = useCredit(image.creditId)

  return (
    <figure>
      <img
        src={guideImages[image.imageKey]}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
        className="h-auto w-full rounded-sm"
      />
      <figcaption className="mt-3 text-sm leading-relaxed text-cream/70">
        {image.caption}
        {credit && (
          <span className="mt-1 block text-xs text-cream/55">{messages.reports.photo(credit.author)}</span>
        )}
      </figcaption>
    </figure>
  )
}

function GuideSectionContent({ section }: { section: GuideSection }) {
  const messages = useMessages()

  return (
    <section>
      <h2 className="mb-4 font-serif text-2xl text-cream">{section.heading}</h2>

      {section.body && <GuideParagraphs text={section.body} />}

      {section.items && (
        <ul className="mt-4 space-y-2">
          {section.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-cream/75">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sand" aria-hidden="true" />
              <span>
                <InlineText text={item} />
              </span>
            </li>
          ))}
        </ul>
      )}

      {section.after && (
        <div className="mt-4">
          <GuideParagraphs text={section.after} />
        </div>
      )}

      {section.table && (
        <div className="mt-4 overflow-x-auto rounded-sm border border-white/5">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/5 bg-charcoal-light">
                <th className="px-4 py-3 font-semibold tracking-wide text-sand uppercase">
                  {messages.guides.month}
                </th>
                <th className="px-4 py-3 font-semibold tracking-wide text-sand uppercase">
                  {messages.guides.best}
                </th>
              </tr>
            </thead>
            <tbody>
              {section.table.map((row) => (
                <tr key={row.label} className="border-b border-white/5 last:border-0">
                  <td className="px-4 py-3 font-medium text-cream">{row.label}</td>
                  <td className="px-4 py-3 text-cream/75">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default function GuideDetail() {
  const { id } = useParams<{ id: string }>()
  const messages = useMessages()
  const guides = useGuides()
  const guide = id ? getById(guides, id) : undefined

  usePageMeta({
    title: guide ? (guide.seoTitle ?? guide.title) : messages.notFound.title,
    description: guide?.description ?? messages.notFound.description,
    image: guide?.image ? guideImages[guide.image.imageKey] : undefined,
    imageAlt: guide?.image?.alt,
    imageWidth: guide?.image?.width,
    imageHeight: guide?.image?.height,
    keywords: guide?.keywords,
    path: guide ? `/guider/${guide.id}` : undefined,
    index: Boolean(guide),
  })

  if (!guide) return <NotFound />

  const relatedGuides = guides.filter((item) => item.id !== guide.id).slice(0, 2)

  return (
    <>
      <PageHeader label={guide.category} title={guide.title} description={guide.description} />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <BackLink to="/guider" label={messages.guides.back} />

        <div className="mx-auto max-w-3xl">
          <article className="space-y-10">
            {guide.intro && <GuideParagraphs text={guide.intro} />}
            {guide.image && <GuideFigure image={guide.image} />}
            {guide.sections.map((section) => (
              <GuideSectionContent key={section.heading} section={section} />
            ))}
          </article>
        </div>

        {relatedGuides.length > 0 && (
          <section className="mt-20" aria-labelledby="related-guides">
            <h2 id="related-guides" className="mb-8 font-serif text-2xl text-cream">
              {messages.guides.more}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {relatedGuides.map((related) => (
                <GuideCard key={related.id} guide={related} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
