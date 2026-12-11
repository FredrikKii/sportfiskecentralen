import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { localeFromPath, toSwedishPath } from '../src/i18n/locale.ts'
import { applySeoToHtml } from '../src/seo/html.ts'
import { seoDocument } from '../src/seo/pages.ts'
import { getSitemapEntries } from '../src/utils/sitemap.ts'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const template = readFileSync(resolve(dist, 'index.html'), 'utf8')

let written = 0
for (const entry of getSitemapEntries()) {
  const swedish = toSwedishPath(entry.path)
  const locale = localeFromPath(entry.path)
  const page = seoDocument(swedish, locale)
  if (!page) throw new Error(`No SEO document for ${entry.path}`)
  if (page.path !== entry.path) throw new Error(`Path mismatch for ${entry.path}: ${page.path}`)

  const html = applySeoToHtml(template, page)
  const file = entry.path === '/' ? resolve(dist, 'index.html') : resolve(dist, entry.path.slice(1), 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  written += 1
}

console.log(`Prerendered SEO head for ${written} pages`)
