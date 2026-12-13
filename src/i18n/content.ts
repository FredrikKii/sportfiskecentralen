import { useMemo } from 'react'
import type { Guide, GuideSection } from '../data/guides'
import { guides } from '../data/guides'
import type { ImageCreditData } from '../data/imageCredits'
import { imageCredits } from '../data/imageCredits'
import type { Report, ReportBlock } from '../data/reports'
import { reports } from '../data/reports'
import type { Water } from '../data/waters'
import { waters } from '../data/waters'
import { contentFor, type SectionCopy, type TextPatch } from './copies'
import { translateTerm } from './glossary'
import { localizePath, type Locale } from './locale'
import { useLocale } from './LocaleProvider'

function patchBlock(block: ReportBlock, patch?: TextPatch): ReportBlock {
  if (!patch) return block
  if (block.type === 'image') {
    return {
      ...block,
      alt: patch.alt ?? block.alt,
      caption: patch.caption ?? block.caption,
    }
  }
  return { ...block, text: patch.text ?? block.text }
}

export function localizeReport(report: Report, locale: Locale): Report {
  const reportCopy = contentFor(locale)?.reportCopy
  if (!reportCopy) return report
  const copy = reportCopy[report.id]
  if (!copy) return report

  return {
    ...report,
    title: copy.title,
    seoTitle: copy.seoTitle ?? report.seoTitle,
    description: copy.description ?? report.description,
    keywords: copy.keywords ?? report.keywords,
    location: copy.location,
    species: report.species.map((species) => translateTerm(species, locale)),
    excerpt: copy.excerpt,
    imageAlt: copy.imageAlt ?? report.imageAlt,
    hero: report.hero && copy.hero ? { ...report.hero, ...copy.hero } : report.hero,
    content: copy.content ?? report.content,
    blocks: report.blocks?.map((block, index) => patchBlock(block, copy.blocks?.[index])),
  }
}

function patchSection(section: GuideSection, copy?: SectionCopy): GuideSection {
  if (!copy) return section
  return {
    heading: copy.heading,
    body: copy.body ?? section.body,
    items: copy.items ?? section.items,
    after: copy.after ?? section.after,
    table: copy.table ?? section.table,
  }
}

export function localizeGuide(guide: Guide, locale: Locale): Guide {
  const guideCopy = contentFor(locale)?.guideCopy
  if (!guideCopy) return guide
  const copy = guideCopy[guide.id]
  if (!copy) return guide

  return {
    ...guide,
    title: copy.title,
    seoTitle: copy.seoTitle ?? guide.seoTitle,
    description: copy.description,
    keywords: copy.keywords ?? guide.keywords,
    intro: copy.intro ?? guide.intro,
    category: translateTerm(guide.category, locale),
    image: guide.image
      ? {
          ...guide.image,
          alt: copy.imageAlt ?? guide.image.alt,
          caption: copy.imageCaption ?? guide.image.caption,
        }
      : guide.image,
    sections: guide.sections.map((section, index) => patchSection(section, copy.sections[index])),
  }
}

export function localizeWater(water: Water, locale: Locale): Water {
  const waterCopy = contentFor(locale)?.waterCopy
  if (!waterCopy) return water
  const copy = waterCopy[water.id]
  if (!copy) return water

  return {
    ...water,
    name: copy.name ?? water.name,
    description: copy.description,
    region: copy.region ?? water.region,
    bestSeason: copy.bestSeason,
    access: copy.access,
    fishingPermitLabel: copy.fishingPermitLabel ?? water.fishingPermitLabel,
    species: water.species.map((species) => translateTerm(species, locale)),
    techniques: water.techniques.map((technique) => translateTerm(technique, locale)),
    content: copy.content,
    image: water.image ? { ...water.image, alt: copy.imageAlt ?? water.image.alt } : water.image,
  }
}

export function localizeCredit(
  credit: ImageCreditData,
  locale: Locale,
  localize: (path: string) => string,
): ImageCreditData {
  const copy = contentFor(locale)?.creditCopy[credit.id]
  return {
    ...credit,
    title: copy?.title ?? credit.title,
    license: translateTerm(credit.license, locale),
    sourceUrl: credit.sourceUrl.startsWith('/') ? localize(credit.sourceUrl) : credit.sourceUrl,
    licenseUrl: credit.licenseUrl.startsWith('/') ? localize(credit.licenseUrl) : credit.licenseUrl,
  }
}

export function useReports(): Report[] {
  const locale = useLocale()
  return useMemo(() => reports.map((report) => localizeReport(report, locale)), [locale])
}

export function useGuides(): Guide[] {
  const locale = useLocale()
  return useMemo(() => guides.map((guide) => localizeGuide(guide, locale)), [locale])
}

export function useWaters(): Water[] {
  const locale = useLocale()
  return useMemo(() => waters.map((water) => localizeWater(water, locale)), [locale])
}

export function useCredits(): ImageCreditData[] {
  const locale = useLocale()
  return useMemo(
    () =>
      imageCredits.map((credit) =>
        localizeCredit(credit, locale, (path) => localizePath(path, locale)),
      ),
    [locale],
  )
}

export function useCredit(id?: string): ImageCreditData | undefined {
  const credits = useCredits()
  if (!id) return undefined
  return credits.find((credit) => credit.id === id)
}
