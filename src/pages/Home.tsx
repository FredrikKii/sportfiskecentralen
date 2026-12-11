import Hero from '../components/Hero'
import SeasonBanner from '../components/SeasonBanner'
import SectionTitle from '../components/SectionTitle'
import WaterCard from '../components/WaterCard'
import ReportCard from '../components/ReportCard'
import GuideCard from '../components/GuideCard'
import Newsletter from '../components/Newsletter'
import { LocaleLink } from '../components/LocaleLink'
import { useMemo } from 'react'
import { SITE_NAME, absoluteUrl } from '../config/site'
import { useGuides, useReports, useWaters } from '../i18n/content'
import { useLocale } from '../i18n/LocaleProvider'
import { localizePath, schemaLanguage } from '../i18n/locale'
import { useMessages } from '../i18n/messages'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Home() {
  const locale = useLocale()
  const messages = useMessages()
  const waters = useWaters()
  const guides = useGuides()
  const reports = useReports()
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      url: absoluteUrl(localizePath('/', locale)),
      description: messages.home.description,
      inLanguage: schemaLanguage(locale),
    }),
    [locale, messages.home.description],
  )

  usePageMeta({
    title: messages.home.title,
    description: messages.home.description,
    path: '/',
    jsonLd,
  })

  const featuredWaters = waters.slice(0, 6)
  const featuredGuides = guides.slice(0, 8)
  const latestReports = [...reports]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3)

  return (
    <>
      <Hero />
      <SeasonBanner />

      <section className="py-20" aria-labelledby="waters-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            id="waters-heading"
            label={messages.home.watersLabel}
            title={messages.home.watersTitle}
            description={messages.home.watersText}
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredWaters.map((water) => (
              <WaterCard key={water.id} water={water} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <LocaleLink
              to="/fiskevatten"
              className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-sand uppercase transition-colors hover:text-cream"
            >
              {messages.home.allWaters}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </LocaleLink>
          </div>
        </div>
      </section>

      <section className="bg-charcoal-light/50 py-20" aria-labelledby="reports-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            id="reports-heading"
            label={messages.home.reportsLabel}
            title={messages.home.reportsTitle}
            description={messages.home.reportsText}
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestReports.map((report) => (
              <ReportCard key={report.id} report={report} />
            ))}
          </div>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <LocaleLink
              to="/rapporter"
              className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-sand uppercase transition-colors hover:text-cream"
            >
              {messages.home.allReports}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </LocaleLink>
            <LocaleLink
              to="/kontakt"
              className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-cream/50 uppercase transition-colors hover:text-cream"
            >
              {messages.home.sendReport}
            </LocaleLink>
          </div>
        </div>
      </section>

      <section className="py-20" aria-labelledby="guides-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            id="guides-heading"
            label={messages.home.guidesLabel}
            title={messages.home.guidesTitle}
            description={messages.home.guidesText}
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredGuides.map((guide) => (
              <GuideCard key={guide.id} guide={guide} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <LocaleLink
              to="/guider"
              className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-sand uppercase transition-colors hover:text-cream"
            >
              {messages.home.allGuides}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </LocaleLink>
          </div>
        </div>
      </section>

      <Newsletter />

      <section className="py-20" aria-labelledby="about-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionTitle
              id="about-heading"
              label={messages.home.aboutLabel}
              title={messages.home.aboutTitle}
              align="center"
            />
            <p className="text-lg leading-relaxed text-cream/70">{messages.home.aboutText}</p>
          </div>
        </div>
      </section>
    </>
  )
}
