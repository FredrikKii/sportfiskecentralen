import type { Locale } from './locale'
import {
  creditCopy as enCredit,
  guideCopy as enGuide,
  reportCopy as enReport,
  waterCopy as enWater,
  type CreditCopy,
  type GuideCopy,
  type ReportCopy,
  type SectionCopy,
  type TextPatch,
  type WaterCopy,
} from './en'
import { creditCopy as deCredit, guideCopy as deGuide, reportCopy as deReport, waterCopy as deWater } from './de'
import { creditCopy as daCredit, guideCopy as daGuide, reportCopy as daReport, waterCopy as daWater } from './da'
import { creditCopy as nlCredit, guideCopy as nlGuide, reportCopy as nlReport, waterCopy as nlWater } from './nl'

export type { CreditCopy, GuideCopy, ReportCopy, SectionCopy, TextPatch, WaterCopy }

export interface ContentBundle {
  reportCopy: Record<string, ReportCopy>
  guideCopy: Record<string, GuideCopy>
  waterCopy: Record<string, WaterCopy>
  creditCopy: Record<string, CreditCopy>
}

const bundles: Partial<Record<Locale, ContentBundle>> = {
  en: { reportCopy: enReport, guideCopy: enGuide, waterCopy: enWater, creditCopy: enCredit },
  de: { reportCopy: deReport, guideCopy: deGuide, waterCopy: deWater, creditCopy: deCredit },
  da: { reportCopy: daReport, guideCopy: daGuide, waterCopy: daWater, creditCopy: daCredit },
  nl: { reportCopy: nlReport, guideCopy: nlGuide, waterCopy: nlWater, creditCopy: nlCredit },
}

export function contentFor(locale: Locale): ContentBundle | undefined {
  return bundles[locale]
}
