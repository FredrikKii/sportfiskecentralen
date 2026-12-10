import { useState } from 'react'
import { LocaleNavLink } from './LocaleLink'
import LanguageSwitcher from './LanguageSwitcher'
import { useMessages } from '../i18n/messages'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const messages = useMessages()
  const navLinks = [
    { to: '/', label: messages.nav.home, end: true },
    { to: '/fiskevatten', label: messages.nav.waters },
    { to: '/rapporter', label: messages.nav.reports },
    { to: '/guider', label: messages.nav.guides },
    { to: '/kontakt', label: messages.nav.contact },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-charcoal/90 backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"
        aria-label={messages.nav.main}
      >
        <LocaleNavLink
          to="/"
          end
          className="min-w-0 truncate font-serif text-lg tracking-tight text-cream transition-colors hover:text-sand sm:text-2xl"
        >
          Sportfiskecentralen
        </LocaleNavLink>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.to}>
              <LocaleNavLink
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `text-sm font-medium tracking-wide uppercase transition-colors ${
                    isActive ? 'text-sand' : 'text-cream/70 hover:text-cream'
                  }`
                }
              >
                {link.label}
              </LocaleNavLink>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-cream md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? messages.nav.close : messages.nav.open}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-white/5 bg-charcoal md:hidden">
          <ul className="flex flex-col px-4 py-4">
            {navLinks.map((link) => (
              <li key={link.to}>
                <LocaleNavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `block py-3 text-sm font-medium tracking-wide uppercase transition-colors ${
                      isActive ? 'text-sand' : 'text-cream/70 hover:text-cream'
                    }`
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </LocaleNavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
