import { useEffect, useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import SearchInput from '../components/SearchInput'
import FilterChips from '../components/FilterChips'
import EmptyState from '../components/EmptyState'
import ReportCard from '../components/ReportCard'
import { useReports } from '../i18n/content'
import { useLocale } from '../i18n/LocaleProvider'
import { useMessages } from '../i18n/messages'
import { usePageMeta } from '../hooks/usePageMeta'
import { matchesSearch, uniqueSorted } from '../utils/filter'

export default function Reports() {
  const messages = useMessages()
  const locale = useLocale()
  const reports = useReports()
  usePageMeta({
    title: messages.reports.title,
    description: messages.reports.description,
    path: '/rapporter',
  })
  const [query, setQuery] = useState('')
  const [speciesFilter, setSpeciesFilter] = useState<string | null>(null)

  useEffect(() => {
    setQuery('')
    setSpeciesFilter(null)
  }, [locale])

  const speciesOptions = useMemo(
    () => uniqueSorted(reports.flatMap((report) => report.species)),
    [reports],
  )

  const filteredReports = useMemo(() => {
    return reports
      .filter((report) => {
        const matchesSpecies = !speciesFilter || report.species.includes(speciesFilter)
        const matchesQuery = matchesSearch(
          query,
          report.title,
          report.excerpt,
          report.description ?? '',
          report.location,
          report.author,
          ...report.species,
          ...(report.keywords ?? []),
        )
        return matchesSpecies && matchesQuery
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [query, speciesFilter, reports])

  function resetFilters() {
    setQuery('')
    setSpeciesFilter(null)
  }

  return (
    <>
      <PageHeader
        label={messages.reports.title}
        title={messages.reports.pageTitle}
        description={messages.reports.pageText}
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 grid gap-8 lg:grid-cols-[1fr_2fr]">
          <SearchInput
            id="reports-search"
            value={query}
            onChange={setQuery}
            placeholder={messages.reports.search}
          />
          <FilterChips
            label={messages.reports.filter}
            options={speciesOptions}
            active={speciesFilter}
            onChange={setSpeciesFilter}
          />
        </div>

        {filteredReports.length > 0 ? (
          <>
            <p className="mb-6 text-sm text-cream/40">
              {messages.reports.showing(filteredReports.length, reports.length)}
            </p>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredReports.map((report) => (
                <ReportCard key={report.id} report={report} />
              ))}
            </div>
          </>
        ) : (
          <EmptyState
            title={messages.reports.emptyTitle}
            description={messages.reports.emptyText}
            onReset={resetFilters}
          />
        )}
      </div>
    </>
  )
}
