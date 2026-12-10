import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import BackLink from '../components/BackLink'
import GuideCard from '../components/GuideCard'
import InlineText from '../components/InlineText'
import PageHeader from '../components/PageHeader'
import ReportCard from '../components/ReportCard'
import { absoluteUrl, SITE_NAME } from '../config/site'
import { useCredit, useGuides, useReports } from '../i18n/content'
import { useLocale } from '../i18n/LocaleProvider'
import { localizePath, schemaLanguage } from '../i18n/locale'
import { useMessages } from '../i18n/messages'
import type { Guide } from '../data/guides'
import { reportImages } from '../data/reportImages'
import type { Report, ReportBlock, ReportImage } from '../data/reports'
import { formatDate, getById } from '../utils/helpers'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'

function ReportFigure({ image, priority = false }: { image: ReportImage; priority?: boolean }) {
  const messages = useMessages()
  const credit = useCredit(image.creditId)

  return (
    <figure className={priority ? '' : 'mx-auto max-w-md'}>
      <img
        src={reportImages[image.imageKey]}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={priority ? 'aspect-video w-full rounded-sm object-cover' : 'h-auto w-full rounded-sm'}
      />
      <figcaption
        className={`mt-3 text-sm leading-relaxed text-cream/70 ${priority ? 'mx-auto max-w-3xl' : ''}`}
      >
        {image.caption}
        {credit && (
          <span className="mt-1 block text-xs text-cream/55">
            {messages.reports.photo(credit.author)}
          </span>
        )}
      </figcaption>
    </figure>
  )
}

function ReportBlockContent({ block }: { block: ReportBlock }) {
  if (block.type === 'heading') {
    return <h2 className="font-serif text-2xl text-cream">{block.text}</h2>
  }

  if (block.type === 'image') {
    return <ReportFigure image={block} />
  }

  return (
    <p
      className={`text-base leading-relaxed ${
        block.lead ? 'text-lg font-medium text-cream/90' : 'text-cream/75'
      }`}
    >
      <InlineText text={block.text} />
    </p>
  )
}

function relatedReportsFor(report: Report, reports: Report[]) {
  if (report.waterId) {
    return reports
      .filter((item) => item.id !== report.id && item.location.toLowerCase().includes('ringsj'))
      .slice(0, 2)
  }

  return reports.filter((item) => item.id !== report.id).slice(0, 2)
}

function relatedGuidesFor(report: Report, guides: Guide[]): Guide[] {
  return (report.relatedGuideIds ?? [])
    .map((guideId) => getById(guides, guideId))
    .filter((guide): guide is Guide => guide !== undefined)
}

export default function ReportDetail() {
  const { id } = useParams<{ id: string }>()
  const locale = useLocale()
  const messages = useMessages()
  const reports = useReports()
  const guides = useGuides()
  const report = id ? getById(reports, id) : undefined
  const hero = report?.hero

  usePageMeta({
    title: report?.seoTitle ?? report?.title ?? messages.reports.fallbackTitle,
    description: report?.description ?? report?.excerpt,
    image: hero
      ? reportImages[hero.imageKey]
      : report?.imageKey
        ? reportImages[report.imageKey]
        : undefined,
    imageAlt: hero?.alt ?? report?.imageAlt,
    imageWidth: hero?.width,
    imageHeight: hero?.height,
    keywords: report?.keywords,
    path: id ? `/rapporter/${id}` : undefined,
    canonical: Boolean(report),
    ogType: report?.blocks ? 'article' : undefined,
  })

  useEffect(() => {
    document.getElementById('report-jsonld')?.remove()
    if (!report?.blocks) return

    const images = [
      ...(report.hero ? [report.hero] : []),
      ...report.blocks.filter(
        (block): block is Extract<ReportBlock, { type: 'image' }> => block.type === 'image',
      ),
    ].map((image) => absoluteUrl(reportImages[image.imageKey]))

    const pageUrl = absoluteUrl(localizePath(`/rapporter/${report.id}`, locale))
    const data = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: report.title,
      description: report.description ?? report.excerpt,
      datePublished: report.date,
      dateModified: report.date,
      inLanguage: schemaLanguage(locale),
      author: {
        '@type': 'Person',
        name: report.author,
      },
      image: images,
      url: pageUrl,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': pageUrl,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
      },
    }

    const script = document.createElement('script')
    script.id = 'report-jsonld'
    script.type = 'application/ld+json'
    script.text = JSON.stringify(data)
    document.head.appendChild(script)

    return () => script.remove()
  }, [report, locale])

  if (!report) return <NotFound />

  const relatedReports = relatedReportsFor(report, reports)
  const relatedGuides = relatedGuidesFor(report, guides)
  const hasRelated = relatedReports.length > 0 || relatedGuides.length > 0

  return (
    <>
      <PageHeader
        label={messages.reports.label}
        title={report.title}
        description={report.blocks ? report.excerpt : undefined}
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <BackLink to="/rapporter" label={messages.reports.back} />

        {hero && (
          <div className="mb-12">
            <ReportFigure image={hero} priority />
          </div>
        )}

        <div className="mx-auto max-w-3xl">
          <div className="mb-10 flex flex-wrap items-center gap-4 border-b border-white/5 pb-8 text-sm text-cream/60">
            <time dateTime={report.date} className="font-medium text-sand">
              {formatDate(report.date, locale)}
            </time>
            <span aria-hidden="true">•</span>
            <span>{report.location}</span>
            <span aria-hidden="true">•</span>
            <span>{messages.reports.by(report.author)}</span>
          </div>

          <div className="mb-8 flex flex-wrap gap-2">
            {report.species.map((species) => (
              <span
                key={species}
                className="rounded-sm bg-forest/40 px-3 py-1 text-xs font-medium tracking-wide text-sand uppercase"
              >
                {species}
              </span>
            ))}
          </div>

          <article className="space-y-6">
            {report.blocks
              ? report.blocks.map((block, index) => <ReportBlockContent key={index} block={block} />)
              : report.content.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="text-base leading-relaxed text-cream/75">
                    {paragraph}
                  </p>
                ))}
          </article>
        </div>

        {hasRelated && (
          <section className="mt-20" aria-labelledby="related-reports">
            <h2 id="related-reports" className="mb-8 font-serif text-2xl text-cream">
              {relatedGuides.length > 0 ? messages.reports.moreReading : messages.reports.moreReports}
            </h2>
            <div
              className={`grid gap-6 ${
                relatedGuides.length > 0 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'
              }`}
            >
              {relatedReports.map((related) => (
                <ReportCard key={related.id} report={related} />
              ))}
              {relatedGuides.map((guide) => (
                <GuideCard key={guide.id} guide={guide} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
