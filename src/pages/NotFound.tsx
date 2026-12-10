import { LocaleLink } from '../components/LocaleLink'
import { useMessages } from '../i18n/messages'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFound() {
  const messages = useMessages()
  usePageMeta({
    title: messages.notFound.title,
    description: messages.notFound.description,
    canonical: false,
  })

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-32 text-center">
      <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-sand uppercase">404</p>
      <h1 className="font-serif text-4xl text-cream sm:text-5xl">{messages.notFound.title}</h1>
      <p className="mt-4 max-w-md text-cream/60">{messages.notFound.text}</p>
      <LocaleLink
        to="/"
        className="mt-8 inline-flex items-center justify-center rounded-sm bg-forest px-8 py-3.5 text-sm font-semibold tracking-wide text-cream uppercase transition-colors hover:bg-forest-light"
      >
        {messages.notFound.home}
      </LocaleLink>
    </div>
  )
}
