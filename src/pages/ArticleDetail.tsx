import { useParams } from 'react-router-dom'
import BackLink from '../components/BackLink'
import PageHeader from '../components/PageHeader'
import ArticleCard from '../components/ArticleCard'
import { articles } from '../data/articles'
import type { ArticleBlock } from '../data/articles'
import { articleImages } from '../data/articleImages'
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

function ArticleBlockContent({ block }: { block: ArticleBlock }) {
  if (block.type === 'heading') {
    return <h2 className="font-serif text-2xl text-cream">{block.text}</h2>
  }

  if (block.type === 'image') {
    const credit = block.creditId ? getImageCredit(block.creditId) : undefined

    return (
      <figure className="mx-auto max-w-md">
        <img src={articleImages[block.imageKey]} alt={block.alt} className="w-full rounded-sm" />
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

export default function ArticleDetail() {
  const { id } = useParams<{ id: string }>()
  const article = id ? getById(articles, id) : undefined

  usePageMeta({
    title: article?.seoTitle ?? 'Artikel',
    description: article?.description,
    image: article ? articleImages[article.imageKey] : undefined,
    imageAlt: article?.imageAlt,
    keywords: article?.keywords,
    path: id ? `/artiklar/${id}` : undefined,
  })

  if (!article) return <NotFound />

  const relatedArticles = articles.filter((item) => item.id !== article.id).slice(0, 2)

  return (
    <>
      <PageHeader label="Fiskerapport" title={article.title} description={article.excerpt} />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <BackLink to="/artiklar" label="Alla artiklar" />

        <div className="mx-auto max-w-3xl">
          <div className="mb-10 flex flex-wrap items-center gap-4 border-b border-white/5 pb-8 text-sm text-cream/60">
            <time dateTime={article.date} className="font-medium text-sand">
              {formatDate(article.date)}
            </time>
            <span aria-hidden="true">•</span>
            <span>{article.location}</span>
            <span aria-hidden="true">•</span>
            <span>Av {article.author}</span>
          </div>

          <div className="mb-8 flex flex-wrap gap-2">
            {article.species.map((species) => (
              <span
                key={species}
                className="rounded-sm bg-forest/40 px-3 py-1 text-xs font-medium tracking-wide text-sand uppercase"
              >
                {species}
              </span>
            ))}
          </div>

          <article className="space-y-6">
            {article.blocks.map((block, index) => (
              <ArticleBlockContent key={index} block={block} />
            ))}
          </article>
        </div>

        {relatedArticles.length > 0 && (
          <section className="mt-20" aria-labelledby="related-articles">
            <h2 id="related-articles" className="mb-8 font-serif text-2xl text-cream">
              Fler artiklar
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {relatedArticles.map((related) => (
                <ArticleCard key={related.id} article={related} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
