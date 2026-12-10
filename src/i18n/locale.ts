export const LOCALES = ['sv', 'en'] as const

export type Locale = (typeof LOCALES)[number]

export const LOCALE_STORAGE_KEY = 'sfc-locale'

const SECTIONS: ReadonlyArray<readonly [swedish: string, english: string]> = [
  ['/fiskevatten', '/waters'],
  ['/rapporter', '/reports'],
  ['/guider', '/guides'],
  ['/kontakt', '/contact'],
  ['/integritet', '/privacy'],
  ['/credits', '/credits'],
]

export function isLocale(value: string | null): value is Locale {
  return value === 'sv' || value === 'en'
}

export function localeFromPath(pathname: string): Locale {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'sv'
}

export function toSwedishPath(pathname: string): string {
  const path = pathname.split('?')[0].split('#')[0] || '/'
  const locale = localeFromPath(path)
  const rest = locale === 'en' ? (path === '/en' ? '/' : path.slice(3)) : path

  if (locale === 'sv') return rest || '/'
  if (rest === '/') return '/'

  for (const [swedish, english] of SECTIONS) {
    if (rest === english || rest.startsWith(`${english}/`)) {
      return swedish + rest.slice(english.length)
    }
  }

  return rest
}

export function localizePath(path: string, locale: Locale): string {
  const swedish = toSwedishPath(path)

  if (locale === 'sv') return swedish
  if (swedish === '/') return '/en'

  for (const [section, english] of SECTIONS) {
    if (swedish === section || swedish.startsWith(`${section}/`)) {
      return `/en${english}${swedish.slice(section.length)}`
    }
  }

  return `/en${swedish.startsWith('/') ? swedish : `/${swedish}`}`
}

export function htmlLang(locale: Locale): string {
  return locale === 'en' ? 'en' : 'sv'
}

export function ogLocale(locale: Locale): string {
  return locale === 'en' ? 'en_GB' : 'sv_SE'
}

export function schemaLanguage(locale: Locale): string {
  return locale === 'en' ? 'en' : 'sv-SE'
}

export function readStoredLocale(): Locale | null {
  try {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY)
    return isLocale(stored) ? stored : null
  } catch {
    return null
  }
}

export function storeLocale(locale: Locale) {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch {
    // Preference is optional. The URL remains the source of truth.
  }
}
