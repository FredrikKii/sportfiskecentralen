import { useEffect, useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import SearchInput from '../components/SearchInput'
import FilterChips from '../components/FilterChips'
import EmptyState from '../components/EmptyState'
import GuideCard from '../components/GuideCard'
import { useGuides } from '../i18n/content'
import { useLocale } from '../i18n/LocaleProvider'
import { useMessages } from '../i18n/messages'
import { usePageMeta } from '../hooks/usePageMeta'
import { matchesSearch, uniqueSorted } from '../utils/filter'

export default function Guides() {
  const messages = useMessages()
  const locale = useLocale()
  const guides = useGuides()
  usePageMeta({
    title: messages.guides.title,
    description: messages.guides.description,
    path: '/guider',
  })
  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null)

  useEffect(() => {
    setQuery('')
    setCategoryFilter(null)
  }, [locale])

  const categoryOptions = useMemo(
    () => uniqueSorted(guides.map((guide) => guide.category)),
    [guides],
  )

  const filteredGuides = useMemo(() => {
    return guides.filter((guide) => {
      const matchesCategory = !categoryFilter || guide.category === categoryFilter
      const matchesQuery = matchesSearch(query, guide.title, guide.description, guide.category)
      return matchesCategory && matchesQuery
    })
  }, [query, categoryFilter, guides])

  function resetFilters() {
    setQuery('')
    setCategoryFilter(null)
  }

  return (
    <>
      <PageHeader
        label={messages.guides.title}
        title={messages.guides.pageTitle}
        description={messages.guides.pageText}
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 grid gap-8 lg:grid-cols-[1fr_2fr]">
          <SearchInput
            id="guides-search"
            value={query}
            onChange={setQuery}
            placeholder={messages.guides.search}
          />
          <FilterChips
            label={messages.guides.filter}
            options={categoryOptions}
            active={categoryFilter}
            onChange={setCategoryFilter}
          />
        </div>

        {filteredGuides.length > 0 ? (
          <>
            <p className="mb-6 text-sm text-cream/40">
              {messages.guides.showing(filteredGuides.length, guides.length)}
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredGuides.map((guide) => (
                <GuideCard key={guide.id} guide={guide} />
              ))}
            </div>
          </>
        ) : (
          <EmptyState
            title={messages.guides.emptyTitle}
            description={messages.guides.emptyText}
            onReset={resetFilters}
          />
        )}
      </div>
    </>
  )
}
