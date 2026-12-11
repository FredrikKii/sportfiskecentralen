import type { SeoDocument } from './pages'

function escapeAttribute(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
}

function metaName(name: string, content: string): string {
  return `<meta name="${name}" content="${escapeAttribute(content)}" />`
}

function metaProperty(property: string, content: string): string {
  return `<meta property="${property}" content="${escapeAttribute(content)}" />`
}

function removeTags(html: string, pattern: RegExp): string {
  return html.replace(pattern, '')
}

export function applySeoToHtml(html: string, page: SeoDocument): string {
  let next = html.replace(/<html(\s[^>]*?)?\slang="[^"]*"/i, `<html lang="${page.locale}"`)
  if (!/<html[^>]*\slang=/.test(next)) {
    next = next.replace(/<html/i, `<html lang="${page.locale}"`)
  }

  const removals = [
    /<title>[\s\S]*?<\/title>/gi,
    /<meta\s[^>]*name=["']description["'][^>]*>/gi,
    /<meta\s[^>]*name=["']keywords["'][^>]*>/gi,
    /<meta\s[^>]*name=["']robots["'][^>]*>/gi,
    /<meta\s[^>]*property=["']og:(?:title|description|url|type|locale|image:alt)["'][^>]*>/gi,
    /<meta\s[^>]*property=["']og:locale:alternate["'][^>]*>/gi,
    /<meta\s[^>]*name=["']twitter:(?:title|description)["'][^>]*>/gi,
    /<link\s[^>]*rel=["']canonical["'][^>]*>/gi,
    /<link\s[^>]*rel=["']alternate["'][^>]*>/gi,
    /<script[^>]*id=["']seo-jsonld["'][^>]*>[\s\S]*?<\/script>/gi,
  ]
  for (const pattern of removals) next = removeTags(next, pattern)

  const tags = [
    `<title>${escapeAttribute(page.fullTitle)}</title>`,
    metaName('description', page.description),
    page.keywords?.length ? metaName('keywords', page.keywords.join(', ')) : '',
    page.index ? '' : metaName('robots', 'noindex, follow'),
    `<link rel="canonical" href="${escapeAttribute(page.canonical)}" />`,
    ...page.alternates.map(
      (alternate) =>
        `<link rel="alternate" hreflang="${alternate.hreflang}" href="${escapeAttribute(alternate.href)}" />`,
    ),
    metaProperty('og:title', page.fullTitle),
    metaProperty('og:description', page.description),
    metaProperty('og:url', page.canonical),
    metaProperty('og:type', page.ogType),
    metaProperty('og:locale', page.ogLocale),
    metaProperty('og:image:alt', page.imageAlt),
    ...page.ogLocaleAlternate.map((locale) => metaProperty('og:locale:alternate', locale)),
    metaName('twitter:title', page.fullTitle),
    metaName('twitter:description', page.description),
    page.jsonLd
      ? `<script id="seo-jsonld" type="application/ld+json">${JSON.stringify(page.jsonLd).replaceAll('<', '\\u003c')}</script>`
      : '',
  ].filter(Boolean)

  const block = `    ${tags.join('\n    ')}\n`
  if (!next.includes('</head>')) return next
  return next.replace('</head>', `${block}  </head>`)
}
