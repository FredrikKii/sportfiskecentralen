import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { absoluteUrl, DEFAULT_OG_IMAGE, SITE_NAME } from '../config/site'
import { LOCALES, localeFromPath, localizePath, ogLocale, toSwedishPath } from '../i18n/locale'
import { messages } from '../i18n/messages'

export interface PageMetaOptions {
  title: string
  description?: string
  image?: string
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
  keywords?: string[]
  path?: string
  canonical?: boolean
  ogType?: string
  index?: boolean
  jsonLd?: Record<string, unknown> | null
}

function setMetaTag(attribute: 'name' | 'property', key: string, content: string) {
  const selector = `meta[${attribute}="${key}"]`
  let element = document.querySelector<HTMLMetaElement>(selector)

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }

  element.content = content
}

function removeMetaTag(attribute: 'name' | 'property', key: string) {
  document.querySelector(`meta[${attribute}="${key}"]`)?.remove()
}

function setLink(rel: string, href: string | null, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`
  const existing = document.querySelector<HTMLLinkElement>(selector)

  if (!href) {
    existing?.remove()
    return
  }

  const element = existing ?? document.createElement('link')
  element.rel = rel
  if (hreflang) element.hreflang = hreflang
  element.href = href
  if (!existing) document.head.appendChild(element)
}

export function usePageMeta({
  title,
  description,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  keywords,
  path,
  canonical,
  ogType,
  index = true,
  jsonLd,
}: PageMetaOptions) {
  const location = useLocation()
  const locale = localeFromPath(location.pathname)
  const copy = messages[locale]
  const pagePath = path ? localizePath(path, locale) : `${location.pathname}${location.search}`
  const pageDescription = description ?? copy.meta.defaultDescription
  const pageImage = image ?? DEFAULT_OG_IMAGE
  const pageImageAlt = imageAlt ?? copy.meta.defaultImageAlt
  const pageKeywords = keywords?.join(', ')
  const pageOgType = ogType ?? 'website'
  const swedishPath = toSwedishPath(pagePath.split('?')[0])
  const localizedPaths = LOCALES.map((code) => localizePath(swedishPath, code)).join('|')

  const jsonLdText = jsonLd ? JSON.stringify(jsonLd) : ''

  useEffect(() => {
    const fullTitle = `${title} – ${SITE_NAME}`
    const canonicalPath = pagePath.split('?')[0]
    const canonicalUrl = absoluteUrl(canonicalPath)
    const imageUrl = absoluteUrl(pageImage)

    document.title = fullTitle
    document.documentElement.lang = locale
    setMetaTag('name', 'description', pageDescription)
    if (pageKeywords) {
      setMetaTag('name', 'keywords', pageKeywords)
    } else {
      removeMetaTag('name', 'keywords')
    }
    if (index) {
      removeMetaTag('name', 'robots')
    } else {
      setMetaTag('name', 'robots', 'noindex, follow')
    }
    setLink('canonical', index && canonical !== false ? canonicalUrl : null)
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((node) => node.remove())
    document.querySelectorAll('meta[property="og:locale:alternate"]').forEach((node) => node.remove())
    if (index) {
      for (const code of LOCALES) {
        setLink('alternate', absoluteUrl(localizePath(swedishPath, code)), code)
      }
      setLink('alternate', absoluteUrl(swedishPath), 'x-default')
      for (const code of LOCALES) {
        if (code === locale) continue
        const element = document.createElement('meta')
        element.setAttribute('property', 'og:locale:alternate')
        element.content = ogLocale(code)
        document.head.appendChild(element)
      }
    }
    setMetaTag('property', 'og:title', fullTitle)
    setMetaTag('property', 'og:description', pageDescription)
    setMetaTag('property', 'og:image', imageUrl)
    setMetaTag('property', 'og:image:width', String(imageWidth ?? 1024))
    setMetaTag('property', 'og:image:height', String(imageHeight ?? 537))
    setMetaTag('property', 'og:image:alt', pageImageAlt)
    setMetaTag('name', 'twitter:card', 'summary_large_image')
    setMetaTag('name', 'twitter:title', fullTitle)
    setMetaTag('name', 'twitter:description', pageDescription)
    setMetaTag('name', 'twitter:image', imageUrl)
    setMetaTag('property', 'og:url', canonicalUrl)
    setMetaTag('property', 'og:type', pageOgType)
    setMetaTag('property', 'og:site_name', SITE_NAME)
    setMetaTag('property', 'og:locale', ogLocale(locale))

    const existingJsonLd = document.getElementById('seo-jsonld')
    if (!index || !jsonLdText) {
      existingJsonLd?.remove()
    } else if (existingJsonLd) {
      existingJsonLd.textContent = jsonLdText
    } else {
      const script = document.createElement('script')
      script.id = 'seo-jsonld'
      script.type = 'application/ld+json'
      script.text = jsonLdText
      document.head.appendChild(script)
    }
  }, [
    title,
    pageDescription,
    pageImage,
    pageImageAlt,
    imageWidth,
    imageHeight,
    pageKeywords,
    pagePath,
    canonical,
    pageOgType,
    locale,
    swedishPath,
    localizedPaths,
    index,
    jsonLdText,
  ])
}
