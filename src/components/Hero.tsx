import HeroBackground from './HeroBackground'
import { LocaleLink } from './LocaleLink'
import { useMessages } from '../i18n/messages'

export default function Hero() {
  const messages = useMessages()

  return (
    <section
      className="relative flex min-h-[90vh] items-center overflow-hidden pt-20"
      aria-labelledby="hero-heading"
    >
      <HeroBackground />

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-sand uppercase">
          {messages.home.eyebrow}
        </p>
        <h1
          id="hero-heading"
          className="max-w-3xl font-serif text-5xl leading-[1.1] text-cream sm:text-6xl lg:text-7xl"
        >
          {messages.home.title}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/75 sm:text-xl">
          {messages.home.heroText}
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <LocaleLink
            to="/fiskevatten"
            className="inline-flex items-center justify-center rounded-sm bg-forest px-8 py-3.5 text-sm font-semibold tracking-wide text-cream uppercase transition-all hover:bg-forest-light hover:shadow-lg hover:shadow-forest/20"
          >
            {messages.home.exploreWaters}
          </LocaleLink>
          <LocaleLink
            to="/rapporter"
            className="inline-flex items-center justify-center rounded-sm border border-cream/20 px-8 py-3.5 text-sm font-semibold tracking-wide text-cream uppercase transition-all hover:border-sand/40 hover:bg-white/5"
          >
            {messages.home.latestReports}
          </LocaleLink>
        </div>
      </div>
    </section>
  )
}
