import { DATE_LOCALES, type Locale } from '../i18n/locale'

export function formatDate(dateString: string, locale: Locale = 'sv'): string {
  return new Date(dateString).toLocaleDateString(DATE_LOCALES[locale], {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function getById<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id)
}
