import { useParams } from 'react-router-dom'
import BackLink from '../components/BackLink'
import PageHeader from '../components/PageHeader'
import ReportCard from '../components/ReportCard'
import { reports } from '../data/reports'
import type { ReportBlock } from '../data/reports'
import { reportImages } from '../data/reportImages'
import { getImageCredit } from '../data/imageCredits'
import { formatDate, getById } from '../utils/helpers'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'

function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={index} className="font-semibold text-cream">
              {part.slice(2, -2)}
            </strong>
          )
        }

        return <span key={index}>{part}</span>
      })}
    </>
  )
}

function ReportBlockContent({ block }: { block: ReportBlock }) {
  if (block.type === 'heading') {
    return <h2 className="font-serif text-2xl text-cream">{block.text}</h2>
  }

  if (block.type === 'image') {
    const credit = block.creditId ? getImageCredit(block.creditId) : undefined

    return (
      <figure className="mx-auto max-w-md">
        <img src={reportImages[block.imageKey]} alt={block.alt} className="w-full rounded-sm" />
        <figcaption className="mt-3 text-sm leading-relaxed text-cream/55">
          {block.caption}
          {credit && <span className="mt-1 block text-xs text-cream/35">Foto: {credit.author}</span>}
        </figcaption>
      </figure>
    )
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

export default function ReportDetail() {
  const { id } = useParams<{ id: string }>()
  const report = id ? getById(reports, id) : undefined

  usePageMeta({
    title: report?.seoTitle ?? report?.title ?? 'Rapport',
    description: report?.description ?? report?.excerpt,
    image: report?.imageKey ? reportImages[report.imageKey] : undefined,
    imageAlt: report?.imageAlt,
    keywords: report?.keywords,
    path: id ? `/rapporter/${id}` : undefined,
  })

  if (!report) return <NotFound />

  const relatedReports = reports.filter((item) => item.id !== report.id).slice(0, 2)

  return (
    <>
      <PageHeader
        label="Fiskerapport"
        title={report.title}
        description={report.blocks ? report.excerpt : undefined}
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <BackLink to="/rapporter" label="Alla rapporter" />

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

        {relatedReports.length > 0 && (
          <section className="mt-20" aria-labelledby="related-reports">
            <h2 id="related-reports" className="mb-8 font-serif text-2xl text-cream">
              Fler rapporter
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {relatedReports.map((related) => (
                <ReportCard key={related.id} report={related} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
