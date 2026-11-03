import { useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import SearchInput from '../components/SearchInput'
import FilterChips from '../components/FilterChips'
import EmptyState from '../components/EmptyState'
import ArticleCard from '../components/ArticleCard'
import { articles } from '../data/articles'
import { usePageMeta } from '../hooks/usePageMeta'
import { matchesSearch, uniqueSorted } from '../utils/filter'

export default function Articles() {
  usePageMeta({
    title: 'Artiklar',
    description:
      'Personliga fiskerapporter från Ringsjön och övriga Skåne – fångster, beten och vad som faktiskt hänt på passen.',
    path: '/artiklar',
  })
  const [query, setQuery] = useState('')
  const [speciesFilter, setSpeciesFilter] = useState<string | null>(null)

  const speciesOptions = useMemo(
    () => uniqueSorted(articles.flatMap((article) => article.species)),
    [],
  )

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesSpecies = !speciesFilter || article.species.includes(speciesFilter)
      const matchesQuery = matchesSearch(
        query,
        article.title,
        article.excerpt,
        article.description,
        article.location,
        article.author,
        ...article.species,
        ...article.keywords,
      )
      return matchesSpecies && matchesQuery
    })
  }, [query, speciesFilter])

  function resetFilters() {
    setQuery('')
    setSpeciesFilter(null)
  }

  return (
    <>
      <PageHeader
        label="Artiklar"
        title="Fiskerapporter från passen"
        description="Längre rapporter från egna fiskepass – fångstantal, beten och tider, utan att bli en allmän guide."
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 grid gap-8 lg:grid-cols-[1fr_2fr]">
          <SearchInput
            id="articles-search"
            value={query}
            onChange={setQuery}
            placeholder="Sök artikel, plats eller art..."
          />
          <FilterChips
            label="Filtrera på art"
            options={speciesOptions}
            active={speciesFilter}
            onChange={setSpeciesFilter}
          />
        </div>

        {filteredArticles.length > 0 ? (
          <>
            <p className="mb-6 text-sm text-cream/40">
              Visar {filteredArticles.length} av {articles.length} artiklar
            </p>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </>
        ) : (
          <EmptyState
            title="Inga artiklar matchar ditt filter"
            description="Prova att ändra sökord eller välj en annan art för att se fler artiklar."
            onReset={resetFilters}
          />
        )}
      </div>
    </>
  )
}
