import { absoluteUrl, SITE_NAME } from '../config/site'
import { guides } from '../data/guides'
import { reports, type Report } from '../data/reports'
import { waterSeo, type WaterSeoId } from '../data/waterSeo'
import { contentFor } from '../i18n/copies'
import {
  LOCALES,
  localizePath,
  ogLocale,
  schemaLanguage,
  type Locale,
} from '../i18n/locale'
import { messages } from '../i18n/messages'

export interface HreflangLink {
  hreflang: string
  href: string
}

export interface SeoDocument {
  path: string
  locale: Locale
  fullTitle: string
  description: string
  keywords?: string[]
  canonical: string
  index: boolean
  ogType: 'website' | 'article'
  imageAlt: string
  ogLocale: string
  ogLocaleAlternate: string[]
  alternates: HreflangLink[]
  jsonLd?: Record<string, unknown>
}

function fullTitle(title: string): string {
  return `${title} – ${SITE_NAME}`
}

function alternatesFor(swedishPath: string): HreflangLink[] {
  return [
    ...LOCALES.map((locale) => ({
      hreflang: locale,
      href: absoluteUrl(localizePath(swedishPath, locale)),
    })),
    { hreflang: 'x-default', href: absoluteUrl(swedishPath) },
  ]
}

function shell(locale: Locale, swedishPath: string, title: string, description: string): SeoDocument {
  return {
    path: localizePath(swedishPath, locale),
    locale,
    fullTitle: fullTitle(title),
    description,
    canonical: absoluteUrl(localizePath(swedishPath, locale)),
    index: true,
    ogType: 'website',
    imageAlt: messages[locale].meta.defaultImageAlt,
    ogLocale: ogLocale(locale),
    ogLocaleAlternate: LOCALES.filter((code) => code !== locale).map((code) => ogLocale(code)),
    alternates: alternatesFor(swedishPath),
  }
}

function localizeReport(report: Report, locale: Locale): Report {
  const copy = contentFor(locale)?.reportCopy[report.id]
  if (!copy) return report
  return {
    ...report,
    title: copy.title,
    seoTitle: copy.seoTitle ?? report.seoTitle,
    description: copy.description ?? report.description,
    keywords: copy.keywords ?? report.keywords,
    excerpt: copy.excerpt,
  }
}

export function reportJsonLd(report: Report, locale: Locale, imageUrls: string[] = []): Record<string, unknown> {
  const pageUrl = absoluteUrl(localizePath(`/rapporter/${report.id}`, locale))
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: report.title,
    description: report.description ?? report.excerpt,
    datePublished: report.date,
    dateModified: report.date,
    inLanguage: schemaLanguage(locale),
    author: { '@type': 'Person', name: report.author },
    ...(imageUrls.length > 0 ? { image: imageUrls } : {}),
    url: pageUrl,
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    publisher: { '@type': 'Organization', name: SITE_NAME },
  }
}

export function seoDocument(swedishPath: string, locale: Locale): SeoDocument | null {
  const path = swedishPath.split('?')[0].split('#')[0] || '/'
  const copy = messages[locale]

  if (path === '/') {
    const page = shell(locale, path, copy.home.title, copy.home.description)
    page.jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      url: page.canonical,
      description: page.description,
      inLanguage: schemaLanguage(locale),
    }
    return page
  }

  if (path === '/fiskevatten') return shell(locale, path, copy.waters.title, copy.waters.description)
  if (path === '/rapporter') return shell(locale, path, copy.reports.title, copy.reports.description)
  if (path === '/guider') return shell(locale, path, copy.guides.title, copy.guides.description)
  if (path === '/kontakt') return shell(locale, path, copy.contact.title, copy.contact.description)
  if (path === '/credits') return shell(locale, path, copy.credits.title, copy.credits.description)
  if (path === '/integritet') return shell(locale, path, copy.privacy.title, copy.privacy.description)

  const waterMatch = path.match(/^\/fiskevatten\/([^/]+)$/)
  if (waterMatch) {
    const id = waterMatch[1] as WaterSeoId
    const source = waterSeo[id]
    if (!source) return null
    const overlay = contentFor(locale)?.waterCopy[id]
    const name = overlay?.name ?? source.name
    const description = overlay?.description ?? source.description
    const page = shell(locale, path, name, description)
    page.jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Place',
      name,
      description,
      url: page.canonical,
      inLanguage: schemaLanguage(locale),
    }
    return page
  }

  const reportMatch = path.match(/^\/rapporter\/([^/]+)$/)
  if (reportMatch) {
    const source = reports.find((item) => item.id === reportMatch[1])
    if (!source) return null
    const report = localizeReport(source, locale)
    const page = shell(locale, path, report.seoTitle ?? report.title, report.description ?? report.excerpt)
    page.keywords = report.keywords
    page.ogType = 'article'
    page.jsonLd = reportJsonLd(report, locale)
    return page
  }

  const guideMatch = path.match(/^\/guider\/([^/]+)$/)
  if (guideMatch) {
    const source = guides.find((item) => item.id === guideMatch[1])
    if (!source) return null
    const overlay = contentFor(locale)?.guideCopy[source.id]
    const page = shell(
      locale,
      path,
      overlay?.seoTitle ?? source.seoTitle ?? overlay?.title ?? source.title,
      overlay?.description ?? source.description,
    )
    page.keywords = overlay?.keywords ?? source.keywords
    return page
  }

  return null
}
