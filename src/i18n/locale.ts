export const LOCALES = ['sv', 'en', 'de', 'da', 'nl'] as const

export type Locale = (typeof LOCALES)[number]

export const LOCALE_STORAGE_KEY = 'sfc-locale'

export const LANGUAGE_NAMES: Record<Locale, string> = {
  sv: 'Svenska',
  en: 'English',
  de: 'Deutsch',
  da: 'Dansk',
  nl: 'Nederlands',
}

type SectionKey = 'waters' | 'reports' | 'guides' | 'contact' | 'privacy' | 'credits'

export const sections: Record<SectionKey, Record<Locale, string>> = {
  waters: {
    sv: '/fiskevatten',
    en: '/waters',
    de: '/gewaesser',
    da: '/fiskevande',
    nl: '/wateren',
  },
  reports: {
    sv: '/rapporter',
    en: '/reports',
    de: '/berichte',
    da: '/rapporter',
    nl: '/verslagen',
  },
  guides: {
    sv: '/guider',
    en: '/guides',
    de: '/anleitungen',
    da: '/guider',
    nl: '/gidsen',
  },
  contact: {
    sv: '/kontakt',
    en: '/contact',
    de: '/kontakt',
    da: '/kontakt',
    nl: '/contact',
  },
  privacy: {
    sv: '/integritet',
    en: '/privacy',
    de: '/datenschutz',
    da: '/privatliv',
    nl: '/privacy',
  },
  credits: {
    sv: '/credits',
    en: '/credits',
    de: '/credits',
    da: '/credits',
    nl: '/credits',
  },
}

const SECTION_KEYS = Object.keys(sections) as SectionKey[]

export function isLocale(value: string | null): value is Locale {
  return LOCALES.some((locale) => locale === value)
}

export function localeFromPath(pathname: string): Locale {
  const path = pathname.split('?')[0].split('#')[0] || '/'
  for (const locale of LOCALES) {
    if (locale === 'sv') continue
    if (path === `/${locale}` || path.startsWith(`/${locale}/`)) return locale
  }
  return 'sv'
}

export function localePrefix(locale: Locale): string {
  return locale === 'sv' ? '' : `/${locale}`
}

function stripLocale(pathname: string, locale: Locale): string {
  if (locale === 'sv') return pathname || '/'
  if (pathname === `/${locale}`) return '/'
  return pathname.slice(locale.length + 1) || '/'
}

export function toSwedishPath(pathname: string): string {
  const path = pathname.split('?')[0].split('#')[0] || '/'
  const locale = localeFromPath(path)
  const rest = stripLocale(path, locale)

  if (locale === 'sv') return rest || '/'
  if (rest === '/') return '/'

  for (const key of SECTION_KEYS) {
    const local = sections[key][locale]
    if (rest === local || rest.startsWith(`${local}/`)) {
      return sections[key].sv + rest.slice(local.length)
    }
  }

  return rest
}

export function localizePath(path: string, locale: Locale): string {
  const swedish = toSwedishPath(path)

  if (locale === 'sv') return swedish
  if (swedish === '/') return `/${locale}`

  for (const key of SECTION_KEYS) {
    const source = sections[key].sv
    if (swedish === source || swedish.startsWith(`${source}/`)) {
      return `/${locale}${sections[key][locale]}${swedish.slice(source.length)}`
    }
  }

  return `/${locale}${swedish.startsWith('/') ? swedish : `/${swedish}`}`
}

export function htmlLang(locale: Locale): string {
  return locale
}

const OPEN_GRAPH_LOCALES: Record<Locale, string> = {
  sv: 'sv_SE',
  en: 'en_GB',
  de: 'de_DE',
  da: 'da_DK',
  nl: 'nl_NL',
}

const SCHEMA_LANGUAGES: Record<Locale, string> = {
  sv: 'sv-SE',
  en: 'en',
  de: 'de',
  da: 'da',
  nl: 'nl',
}

export const DATE_LOCALES: Record<Locale, string> = {
  sv: 'sv-SE',
  en: 'en-GB',
  de: 'de-DE',
  da: 'da-DK',
  nl: 'nl-NL',
}

export function ogLocale(locale: Locale): string {
  return OPEN_GRAPH_LOCALES[locale]
}

export function schemaLanguage(locale: Locale): string {
  return SCHEMA_LANGUAGES[locale]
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
