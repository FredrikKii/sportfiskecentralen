import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { guides } from '../data/guides.ts'
import { reports } from '../data/reports.ts'
import { waterSeo } from '../data/waterSeo.ts'
import { contentFor } from '../i18n/copies.ts'
import { LOCALES, localeFromPath, localizePath, toSwedishPath, type Locale } from '../i18n/locale.ts'
import { applySeoToHtml } from './html.ts'
import { seoDocument } from './pages.ts'
import { buildRobotsTxt, buildSitemapXml, getSitemapEntries } from '../utils/sitemap.ts'

const LAKE_IDS = ['ringsjoarna', 'satoftasjon', 'dagstorpssjon', 'tjornarpssjon', 'vaxsjon', 'bosarpasjon'] as const
const SAMPLE_REPORT = '/rapporter/abborrfiske-ringsjon-hosten-2026'
const SAMPLE_WATER = '/fiskevatten/ringsjoarna'
const SAMPLE_GUIDE = '/guider/abborrfiske-skane'

describe('locale routing', () => {
  it('keeps Swedish URLs unprefixed and uses ISO 639-1 prefixes for the other languages', () => {
    assert.deepEqual(LOCALES, ['sv', 'en', 'de', 'da', 'nl'])
    assert.equal(localizePath(SAMPLE_REPORT, 'sv'), SAMPLE_REPORT)
    assert.equal(localizePath(SAMPLE_WATER, 'en'), '/en/waters/ringsjoarna')
    assert.equal(localizePath(SAMPLE_REPORT, 'de'), '/de/berichte/abborrfiske-ringsjon-hosten-2026')
    assert.equal(localizePath(SAMPLE_REPORT, 'da'), '/da/rapporter/abborrfiske-ringsjon-hosten-2026')
    assert.equal(localizePath(SAMPLE_REPORT, 'nl'), '/nl/verslagen/abborrfiske-ringsjon-hosten-2026')
    assert.equal(localizePath(SAMPLE_GUIDE, 'de'), '/de/anleitungen/abborrfiske-skane')
    assert.equal(localizePath('/', 'nl'), '/nl')
  })

  it('round-trips a language switch on the home page, a report and a water', () => {
    for (const swedish of ['/', SAMPLE_REPORT, SAMPLE_WATER, SAMPLE_GUIDE]) {
      for (const locale of LOCALES) {
        const localized = localizePath(swedish, locale)
        assert.equal(localeFromPath(localized), locale)
        assert.equal(toSwedishPath(localized), swedish)
        for (const next of LOCALES) {
          assert.equal(toSwedishPath(localizePath(localized, next)), swedish)
        }
      }
    }
  })

  it('does not treat an unknown path as the home page', () => {
    assert.equal(seoDocument('/saknas', 'de'), null)
    assert.equal(seoDocument('/rapporter/finns-inte', 'en'), null)
    assert.equal(seoDocument('/fiskevatten/okand', 'sv'), null)
  })
})

describe('hreflang, canonical and metadata', () => {
  it('gives every language a self-referencing canonical and a reciprocal hreflang set', () => {
    const documents = LOCALES.map((locale) => seoDocument(SAMPLE_REPORT, locale)!)
    const hrefs = documents[0].alternates.map((link) => `${link.hreflang} ${link.href}`).sort()

    for (const page of documents) {
      assert.equal(page.canonical, `https://sportfiskecentralen.se${page.path}`)
      if (page.locale !== 'sv') {
        assert.notEqual(page.canonical, `https://sportfiskecentralen.se${SAMPLE_REPORT}`)
      }
      assert.deepEqual(page.alternates.map((link) => `${link.hreflang} ${link.href}`).sort(), hrefs)
      assert.ok(page.alternates.some((link) => link.hreflang === page.locale && link.href === page.canonical))
      assert.ok(page.alternates.some((link) => link.hreflang === 'x-default' && link.href.endsWith(SAMPLE_REPORT)))
      assert.ok(!page.alternates.some((link) => link.href === 'https://sportfiskecentralen.se/' || link.href === 'https://sportfiskecentralen.se'))
    }
  })

  it('uses a distinct title and description per language', () => {
    const titles = new Set(LOCALES.map((locale) => seoDocument(SAMPLE_REPORT, locale)!.fullTitle))
    const descriptions = new Set(LOCALES.map((locale) => seoDocument(SAMPLE_REPORT, locale)!.description))
    assert.equal(titles.size, LOCALES.length)
    assert.equal(descriptions.size, LOCALES.length)
    assert.match(seoDocument(SAMPLE_REPORT, 'sv')!.fullTitle, /Abborrfiske i Ringsjön/)
    assert.match(seoDocument(SAMPLE_REPORT, 'de')!.fullTitle, /Barschangeln im Ringsjön/)
  })

  it('writes absolute hreflang, canonical, lang and JSON-LD into HTML', () => {
    const page = seoDocument(SAMPLE_WATER, 'da')!
    const html = applySeoToHtml('<!doctype html><html lang="sv"><head><title>Old</title></head><body></body></html>', page)
    assert.match(html, /<html lang="da"/)
    assert.match(html, new RegExp(`<link rel="canonical" href="${page.canonical}"`))
    assert.match(html, /hreflang="nl" href="https:\/\/sportfiskecentralen\.se\/nl\/wateren\/ringsjoarna"/)
    assert.match(html, /hreflang="x-default" href="https:\/\/sportfiskecentralen\.se\/fiskevatten\/ringsjoarna"/)
    assert.match(html, /"@type":"Place"/)
    assert.match(html, /"inLanguage":"da"/)
    assert.doesNotMatch(html, /<title>Old<\/title>/)
  })

  it('marks translated report schema with that language, not Swedish', () => {
    const page = seoDocument(SAMPLE_REPORT, 'nl')!
    assert.equal(page.ogType, 'article')
    assert.equal(page.jsonLd?.inLanguage, 'nl')
    assert.equal(page.jsonLd?.['@type'], 'BlogPosting')
    assert.equal(page.ogLocale, 'nl_NL')
    assert.ok(page.ogLocaleAlternate.includes('sv_SE'))
    assert.ok(!page.ogLocaleAlternate.includes('nl_NL'))
  })
})

describe('sitemap and robots', () => {
  const entries = getSitemapEntries()

  it('lists every published language version once, with matching alternates', () => {
    const swedish = entries.filter((entry) => !entry.path.startsWith('/en') && !entry.path.startsWith('/de') && !entry.path.startsWith('/da') && !entry.path.startsWith('/nl'))
    assert.equal(entries.length, swedish.length * LOCALES.length)
    assert.equal(swedish.length, 1 + 1 + Object.keys(waterSeo).length + 1 + reports.length + 1 + guides.length + 3)
    const paths = new Set(entries.map((entry) => entry.path))
    assert.equal(paths.size, entries.length)

    for (const entry of entries) {
      const langs = entry.alternates?.map((item) => item.hreflang).sort()
      assert.deepEqual(langs, ['da', 'de', 'en', 'nl', 'sv', 'x-default'])
      for (const alternate of entry.alternates ?? []) {
        if (alternate.hreflang === 'x-default') {
          assert.equal(alternate.path.startsWith('/en') || alternate.path.startsWith('/de') || alternate.path.startsWith('/da') || alternate.path.startsWith('/nl'), false)
        } else {
          assert.equal(localizePath(toSwedishPath(entry.path), alternate.hreflang as Locale), alternate.path)
        }
      }
    }
  })

  it('omits 404s, query strings and the retired article paths', () => {
    for (const entry of entries) {
      assert.equal(entry.path.includes('?'), false)
      assert.equal(entry.path.includes('/artiklar'), false)
      assert.notEqual(seoDocument(toSwedishPath(entry.path), localeFromPath(entry.path)), null)
    }
  })

  it('points robots.txt at the production sitemap and allows the language prefixes', () => {
    const robots = buildRobotsTxt('https://sportfiskecentralen.se')
    assert.match(robots, /Allow: \/\n/)
    assert.match(robots, /Sitemap: https:\/\/sportfiskecentralen\.se\/sitemap\.xml/)
    assert.doesNotMatch(robots, /Disallow: \/(en|de|da|nl)/)
    const xml = buildSitemapXml('https://sportfiskecentralen.se', entries)
    assert.match(xml, /hreflang="de" href="https:\/\/sportfiskecentralen\.se\/de\/berichte\/abborrfiske-ringsjon-hosten-2026"/)
  })
})

describe('translations', () => {
  const locales: Locale[] = ['en', 'de', 'da', 'nl']

  it('has an overlay for every report, guide and water', () => {
    for (const locale of locales) {
      const bundle = contentFor(locale)
      assert.ok(bundle)
      for (const report of reports) assert.ok(bundle.reportCopy[report.id], `${locale} report ${report.id}`)
      for (const guide of guides) {
        const copy = bundle.guideCopy[guide.id]
        assert.ok(copy, `${locale} guide ${guide.id}`)
        assert.equal(copy.sections.length, guide.sections.length, `${locale} ${guide.id} sections`)
      }
      for (const id of Object.keys(waterSeo)) {
        const copy = bundle.waterCopy[id]
        assert.ok(copy, `${locale} water ${id}`)
      }
    }
  })

  it('keeps Swedish lake names and does not translate product names away', () => {
    for (const locale of locales) {
      const bundle = contentFor(locale)!
      for (const id of LAKE_IDS) assert.equal(bundle.waterCopy[id].name, undefined)
      const text = JSON.stringify(bundle)
      assert.match(text, /Ringsjön/)
      assert.match(text, /Sätoftasjön/)
      assert.match(text, /Dagstorpssjön/)
      assert.match(text, /Tjörnarpssjön/)
      assert.match(text, /Nedworm/)
      assert.match(text, /Myran/)
      assert.doesNotMatch(text, /Mepps|dropshot|Dropshot/)
    }
  })
})
