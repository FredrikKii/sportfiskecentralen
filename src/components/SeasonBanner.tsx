import { useReports } from '../i18n/content'
import { useMessages } from '../i18n/messages'
import { LocaleLink } from './LocaleLink'

export default function SeasonBanner() {
  const messages = useMessages()
  const latestReport = [...useReports()].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )[0]

  return (
    <div className="border-b border-white/5 bg-forest-dark/80">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-3 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p className="text-sm text-cream/80">
          <span className="font-semibold text-sand">{messages.season.label}</span>
          {' · '}
          {latestReport ? (
            <LocaleLink
              to={`/rapporter/${latestReport.id}`}
              className="transition-colors hover:text-cream"
            >
              {latestReport.title}
            </LocaleLink>
          ) : (
            messages.season.empty
          )}
        </p>
        <p className="text-xs tracking-wide text-cream/40 uppercase">{messages.season.updated}</p>
      </div>
    </div>
  )
}
