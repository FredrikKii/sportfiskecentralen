import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { absoluteUrl, DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, SITE_NAME } from '../config/site'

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

function setCanonical(href: string | null) {
  const selector = 'link[rel="canonical"]'
  const existing = document.querySelector<HTMLLinkElement>(selector)

  if (!href) {
    existing?.remove()
    return
  }

  const element = existing ?? document.createElement('link')
  element.rel = 'canonical'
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
}: PageMetaOptions) {
  const location = useLocation()
  const pagePath = path ?? `${location.pathname}${location.search}`
  const pageDescription = description ?? DEFAULT_DESCRIPTION
  const pageImage = image ?? DEFAULT_OG_IMAGE
  const pageImageAlt = imageAlt ?? `${SITE_NAME} – sportfiske i centrala Skåne`
  const pageKeywords = keywords?.join(', ')
  const pageOgType = ogType ?? 'website'

  useEffect(() => {
    const fullTitle = `${title} – ${SITE_NAME}`
    const pageUrl = `${window.location.origin}${pagePath}`
    const imageUrl = absoluteUrl(pageImage)

    document.title = fullTitle
    setMetaTag('name', 'description', pageDescription)
    if (pageKeywords) {
      setMetaTag('name', 'keywords', pageKeywords)
    } else {
      removeMetaTag('name', 'keywords')
    }
    setCanonical(canonical ? absoluteUrl(pagePath) : null)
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
    setMetaTag('property', 'og:url', pageUrl)
    setMetaTag('property', 'og:type', pageOgType)
    setMetaTag('property', 'og:site_name', SITE_NAME)
    setMetaTag('property', 'og:locale', 'sv_SE')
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
  ])
}
