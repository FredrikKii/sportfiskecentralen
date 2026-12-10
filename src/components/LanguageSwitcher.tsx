import { useEffect, useId, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { LANGUAGE_NAMES, LOCALES, localizePath, storeLocale } from '../i18n/locale'
import { useLocale } from '../i18n/LocaleProvider'
import { useMessages } from '../i18n/messages'

export default function LanguageSwitcher({ className = '' }: { className?: string }) {
  const locale = useLocale()
  const { pathname } = useLocation()
  const messages = useMessages()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const listId = useId()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return

    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={messages.language.label}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex items-center gap-1 rounded-sm border border-white/10 px-2 py-1 text-xs font-semibold tracking-wide text-cream transition-colors hover:border-sand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sand"
      >
        <span className="rounded-sm bg-sand px-1.5 py-0.5 text-charcoal">{locale.toUpperCase()}</span>
        <svg className="h-3.5 w-3.5 text-cream/70" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-label={messages.language.label}
          className="absolute right-0 z-50 mt-2 min-w-40 overflow-hidden rounded-sm border border-white/10 bg-charcoal py-1 shadow-xl shadow-black/40"
        >
          {LOCALES.map((code) => {
            const selected = code === locale
            return (
              <li key={code} role="presentation">
                <Link
                  to={localizePath(pathname, code)}
                  hrefLang={code}
                  role="option"
                  aria-selected={selected}
                  onClick={() => storeLocale(code)}
                  className={`flex items-center justify-between gap-4 px-3 py-2 text-sm transition-colors ${
                    selected ? 'bg-sand/15 text-sand' : 'text-cream/80 hover:bg-white/5 hover:text-cream'
                  }`}
                >
                  <span>{LANGUAGE_NAMES[code]}</span>
                  <span className="text-[10px] font-semibold tracking-wide text-cream/40">{code.toUpperCase()}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
