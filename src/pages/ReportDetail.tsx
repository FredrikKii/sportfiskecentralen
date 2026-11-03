import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import BackLink from '../components/BackLink'
import GuideCard from '../components/GuideCard'
import PageHeader from '../components/PageHeader'
import ReportCard from '../components/ReportCard'
import { absoluteUrl, SITE_NAME } from '../config/site'
import { guides } from '../data/guides'
import type { Guide } from '../data/guides'
import { getImageCredit } from '../data/imageCredits'
import { reportImages } from '../data/reportImages'
import { reports } from '../data/reports'
import type { Report, ReportBlock, ReportImage } from '../data/reports'
import { formatDate, getById } from '../utils/helpers'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'

function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={index} className="font-semibold text-cream">
              {part.slice(2, -2)}
            </strong>
          )
        }

        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (link && link[2].startsWith('/')) {
          return (
            <Link
              key={index}
              to={link[2]}
              className="text-sand underline decoration-sand/40 underline-offset-2 transition-colors hover:text-cream"
            >
              {link[1]}
            </Link>
          )
        }

        return <span key={index}>{part}</span>
      })}
    </>
  )
}

function ReportFigure({ image, priority = false }: { image: ReportImage; priority?: boolean }) {
  const credit = image.creditId ? getImageCredit(image.creditId) : undefined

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
        className={
          priority
            ? 'aspect-video w-full rounded-sm object-cover'
            : 'h-auto w-full rounded-sm'
        }
      />
      <figcaption
        className={`mt-3 text-sm leading-relaxed text-cream/70 ${priority ? 'mx-auto max-w-3xl' : ''}`}
      >
        {image.caption}
        {credit && <span className="mt-1 block text-xs text-cream/55">Foto: {credit.author}</span>}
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
      <RichText text={block.text} />
    </p>
  )
}

function relatedReportsFor(report: Report) {
  if (report.waterId) {
    return reports
      .filter((item) => item.id !== report.id && item.location.toLowerCase().includes('ringsj'))
      .slice(0, 2)
  }

  return reports.filter((item) => item.id !== report.id).slice(0, 2)
}

function relatedGuidesFor(report: Report): Guide[] {
  return (report.relatedGuideIds ?? [])
    .map((guideId) => getById(guides, guideId))
    .filter((guide): guide is Guide => guide !== undefined)
}

export default function ReportDetail() {
  const { id } = useParams<{ id: string }>()
  const report = id ? getById(reports, id) : undefined
  const hero = report?.hero

  usePageMeta({
    title: report?.seoTitle ?? report?.title ?? 'Rapport',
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
    canonical: Boolean(report?.seoTitle),
    ogType: report?.blocks ? 'article' : undefined,
  })

  useEffect(() => {
    document.getElementById('report-jsonld')?.remove()
    if (!report?.blocks) return

    const images = [
      ...(report.hero ? [report.hero] : []),
      ...report.blocks.filter((block): block is Extract<ReportBlock, { type: 'image' }> => block.type === 'image'),
    ].map((image) => absoluteUrl(reportImages[image.imageKey]))

    const pageUrl = absoluteUrl(`/rapporter/${report.id}`)
    const data = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: report.title,
      description: report.description ?? report.excerpt,
      datePublished: report.date,
      dateModified: report.date,
      inLanguage: 'sv-SE',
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
  }, [report])

  if (!report) return <NotFound />

  const relatedReports = relatedReportsFor(report)
  const relatedGuides = relatedGuidesFor(report)
  const hasRelated = relatedReports.length > 0 || relatedGuides.length > 0

  return (
    <>
      <PageHeader
        label="Fiskerapport"
        title={report.title}
        description={report.blocks ? report.excerpt : undefined}
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <BackLink to="/rapporter" label="Alla rapporter" />

        {hero && (
          <div className="mb-12">
            <ReportFigure image={hero} priority />
          </div>
        )}

        <div className="mx-auto max-w-3xl">
          <div className="mb-10 flex flex-wrap items-center gap-4 border-b border-white/5 pb-8 text-sm text-cream/60">
            <time dateTime={report.date} className="font-medium text-sand">
              {formatDate(report.date)}
            </time>
            <span aria-hidden="true">•</span>
            <span>{report.location}</span>
            <span aria-hidden="true">•</span>
            <span>Av {report.author}</span>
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
              {relatedGuides.length > 0 ? 'Mer att läsa' : 'Fler rapporter'}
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
