import HeroBackground from './HeroBackground'
import { LocaleLink } from './LocaleLink'
import { useMessages } from '../i18n/messages'

export default function Footer() {
  const messages = useMessages()
  const footerLinks = [
    { to: '/', label: messages.nav.home },
    { to: '/fiskevatten', label: messages.nav.waters },
    { to: '/rapporter', label: messages.nav.reports },
    { to: '/guider', label: messages.nav.guides },
    { to: '/kontakt', label: messages.nav.contact },
    { to: '/credits', label: messages.footer.credits },
    { to: '/integritet', label: messages.footer.privacy },
  ]

  return (
    <footer className="relative overflow-hidden border-t border-white/5">
      <HeroBackground />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="font-serif text-2xl text-cream">Sportfiskecentralen</p>
            <p className="mt-3 text-sm leading-relaxed text-cream/50">{messages.footer.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed text-cream/40">{messages.footer.blurb}</p>
          </div>

          <nav aria-label={messages.footer.navLabel}>
            <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-sand uppercase">
              {messages.footer.navTitle}
            </p>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <LocaleLink
                    to={link.to}
                    className="text-sm text-cream/60 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 border-t border-white/5 pt-8">
          <p className="text-center text-xs text-cream/30">
            © {new Date().getFullYear()} Sportfiskecentralen. {messages.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  )
}
