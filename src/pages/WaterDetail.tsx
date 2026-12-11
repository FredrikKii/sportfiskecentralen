import BackLink from '../components/BackLink'
import PageHeader from '../components/PageHeader'
import WaterCard from '../components/WaterCard'
import { LocaleLink } from '../components/LocaleLink'
import { useReports, useWaters } from '../i18n/content'
import { useLocale } from '../i18n/LocaleProvider'
import { localizePath, schemaLanguage } from '../i18n/locale'
import { useMessages } from '../i18n/messages'
import { getById } from '../utils/helpers'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'
import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { absoluteUrl } from '../config/site'

export default function WaterDetail() {
  const { id } = useParams<{ id: string }>()
  const locale = useLocale()
  const messages = useMessages()
  const waters = useWaters()
  const reports = useReports()
  const water = id ? getById(waters, id) : undefined

  const jsonLd = useMemo(() => {
    if (!water) return null
    return {
      '@context': 'https://schema.org',
      '@type': 'Place',
      name: water.name,
      description: water.description,
      url: absoluteUrl(localizePath(`/fiskevatten/${water.id}`, locale)),
      inLanguage: schemaLanguage(locale),
    }
  }, [water, locale])

  usePageMeta({
    title: water?.name ?? messages.notFound.title,
    description: water?.description ?? messages.notFound.description,
    image: water?.image?.src,
    path: water ? `/fiskevatten/${water.id}` : undefined,
    index: Boolean(water),
    jsonLd,
  })

  if (!water) return <NotFound />

  const relatedWaters = waters.filter((item) => item.id !== water.id).slice(0, 2)
  const waterReports = reports.filter((report) => report.waterId === water.id)

  return (
    <>
      <PageHeader
        label={messages.waters.title}
        title={water.name}
        description={water.description}
        gradient={water.gradient}
        image={water.image}
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <BackLink to="/fiskevatten" label={messages.waters.back} />

        <div className="grid gap-12 lg:grid-cols-3">
          <article className="lg:col-span-2">
            <div className="prose-custom space-y-6">
              {water.content.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-base leading-relaxed text-cream/75">
                  {paragraph}
                </p>
              ))}
            </div>
          </article>

          <aside className="space-y-6">
            <div className="rounded-sm border border-white/5 bg-charcoal-light p-6">
              <h2 className="mb-4 font-serif text-xl text-cream">{messages.waters.facts}</h2>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="font-semibold tracking-wide text-sand uppercase">{messages.waters.region}</dt>
                  <dd className="mt-1 text-cream/70">{water.region}</dd>
                </div>
                <div>
                  <dt className="font-semibold tracking-wide text-sand uppercase">{messages.waters.season}</dt>
                  <dd className="mt-1 text-cream/70">{water.bestSeason}</dd>
                </div>
                <div>
                  <dt className="font-semibold tracking-wide text-sand uppercase">{messages.waters.access}</dt>
                  <dd className="mt-1 text-cream/70">{water.access}</dd>
                </div>
                {water.fishingPermitUrl && (
                  <div>
                    <dt className="font-semibold tracking-wide text-sand uppercase">{messages.waters.permit}</dt>
                    <dd className="mt-1 text-cream/70">
                      {messages.waters.permitRequired}{' '}
                      <a
                        href={water.fishingPermitUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sand underline decoration-sand/40 underline-offset-2 transition-colors hover:text-cream"
                      >
                        {water.fishingPermitLabel ?? messages.waters.permitDefault}
                      </a>
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="font-semibold tracking-wide text-sand uppercase">{messages.waters.species}</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {water.species.map((species) => (
                      <span
                        key={species}
                        className="rounded-sm bg-forest/40 px-2.5 py-1 text-xs font-medium text-sand uppercase"
                      >
                        {species}
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold tracking-wide text-sand uppercase">{messages.waters.techniques}</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {water.techniques.map((technique) => (
                      <span
                        key={technique}
                        className="rounded-sm border border-white/10 px-2.5 py-1 text-xs text-cream/70"
                      >
                        {technique}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>

            {waterReports.length > 0 && (
              <div className="rounded-sm border border-white/5 bg-charcoal-light p-6">
                <h2 className="mb-4 font-serif text-xl text-cream">{messages.waters.reports}</h2>
                <ul className="space-y-3">
                  {waterReports.map((report) => (
                    <li key={report.id}>
                      <LocaleLink
                        to={`/rapporter/${report.id}`}
                        className="text-sm leading-relaxed text-sand underline decoration-sand/40 underline-offset-2 transition-colors hover:text-cream"
                      >
                        {report.title}
                      </LocaleLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-sm border border-forest/30 bg-forest/10 p-6">
              <h2 className="mb-2 font-serif text-lg text-cream">{messages.waters.relatedGuides}</h2>
              <p className="mb-4 text-sm text-cream/60">{messages.waters.relatedGuidesText}</p>
              <LocaleLink
                to="/guider"
                className="text-sm font-semibold tracking-wide text-sand uppercase transition-colors hover:text-cream"
              >
                {messages.waters.exploreGuides}
              </LocaleLink>
            </div>
          </aside>
        </div>

        {relatedWaters.length > 0 && (
          <section className="mt-20" aria-labelledby="related-waters">
            <h2 id="related-waters" className="mb-8 font-serif text-2xl text-cream">
              {messages.waters.more}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {relatedWaters.map((related) => (
                <WaterCard key={related.id} water={related} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
