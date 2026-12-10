import { useEffect, useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import SearchInput from '../components/SearchInput'
import FilterChips from '../components/FilterChips'
import EmptyState from '../components/EmptyState'
import WaterCard from '../components/WaterCard'
import { useWaters } from '../i18n/content'
import { useLocale } from '../i18n/LocaleProvider'
import { useMessages } from '../i18n/messages'
import { usePageMeta } from '../hooks/usePageMeta'
import { matchesSearch, uniqueSorted } from '../utils/filter'

export default function Waters() {
  const messages = useMessages()
  const locale = useLocale()
  const waters = useWaters()
  usePageMeta({
    title: messages.waters.title,
    description: messages.waters.description,
    path: '/fiskevatten',
  })
  const [query, setQuery] = useState('')
  const [speciesFilter, setSpeciesFilter] = useState<string | null>(null)

  useEffect(() => {
    setQuery('')
    setSpeciesFilter(null)
  }, [locale])

  const speciesOptions = useMemo(
    () => uniqueSorted(waters.flatMap((water) => water.species)),
    [waters],
  )

  const filteredWaters = useMemo(() => {
    return waters.filter((water) => {
      const matchesSpecies = !speciesFilter || water.species.includes(speciesFilter)
      const matchesQuery = matchesSearch(
        query,
        water.name,
        water.description,
        water.region,
        ...water.species,
      )
      return matchesSpecies && matchesQuery
    })
  }, [query, speciesFilter, waters])

  function resetFilters() {
    setQuery('')
    setSpeciesFilter(null)
  }

  return (
    <>
      <PageHeader
        label={messages.waters.title}
        title={messages.waters.pageTitle}
        description={messages.waters.description}
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 grid gap-8 lg:grid-cols-[1fr_2fr]">
          <SearchInput
            id="waters-search"
            value={query}
            onChange={setQuery}
            placeholder={messages.waters.search}
          />
          <FilterChips
            label={messages.waters.filter}
            options={speciesOptions}
            active={speciesFilter}
            onChange={setSpeciesFilter}
          />
        </div>

        {filteredWaters.length > 0 ? (
          <>
            <p className="mb-6 text-sm text-cream/40">
              {messages.waters.showing(filteredWaters.length, waters.length)}
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredWaters.map((water) => (
                <WaterCard key={water.id} water={water} />
              ))}
            </div>
          </>
        ) : (
          <EmptyState
            title={messages.waters.emptyTitle}
            description={messages.waters.emptyText}
            onReset={resetFilters}
          />
        )}
      </div>
    </>
  )
}
