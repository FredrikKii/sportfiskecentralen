import { Link, useLocation } from 'react-router-dom'
import { localizePath, storeLocale, type Locale } from '../i18n/locale'
import { useLocale } from '../i18n/LocaleProvider'
import { useMessages } from '../i18n/messages'

const options: Locale[] = ['sv', 'en']

export default function LanguageSwitcher({ className = '' }: { className?: string }) {
  const locale = useLocale()
  const { pathname } = useLocation()
  const messages = useMessages()

  return (
    <div
      className={`flex items-center rounded-sm border border-white/10 p-0.5 ${className}`}
      role="group"
      aria-label={messages.language.label}
    >
      {options.map((code) => {
        const selected = locale === code
        return (
          <Link
            key={code}
            to={localizePath(pathname, code)}
            hrefLang={code}
            aria-label={messages.language[code]}
            aria-current={selected ? 'true' : undefined}
            onClick={() => storeLocale(code)}
            className={`rounded-sm px-2 py-1 text-xs font-semibold tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sand ${
              selected ? 'bg-sand text-charcoal' : 'text-cream/70 hover:text-cream'
            }`}
          >
            {code.toUpperCase()}
          </Link>
        )
      })}
    </div>
  )
}
