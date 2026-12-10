import type { Locale } from './locale'

const terms: Record<string, Record<Locale, string>> = {
  Abborre: { sv: 'Abborre', en: 'Perch' },
  Gädda: { sv: 'Gädda', en: 'Pike' },
  Gös: { sv: 'Gös', en: 'Zander' },
  Mört: { sv: 'Mört', en: 'Roach' },
  Braxen: { sv: 'Braxen', en: 'Bream' },
  Björkna: { sv: 'Björkna', en: 'Silver bream' },
  Sutare: { sv: 'Sutare', en: 'Tench' },
  Karp: { sv: 'Karp', en: 'Carp' },
  Regnbåge: { sv: 'Regnbåge', en: 'Rainbow trout' },
  Öring: { sv: 'Öring', en: 'Brown trout' },
  Bäcköring: { sv: 'Bäcköring', en: 'Brook trout' },
  Spinnfiske: { sv: 'Spinnfiske', en: 'Spin fishing' },
  Mete: { sv: 'Mete', en: 'Float fishing' },
  Pimpelfiske: { sv: 'Pimpelfiske', en: 'Ice fishing' },
  Trolling: { sv: 'Trolling', en: 'Trolling' },
  Vertikalfiske: { sv: 'Vertikalfiske', en: 'Vertical jigging' },
  Flugfiske: { sv: 'Flugfiske', en: 'Fly fishing' },
  Bombarda: { sv: 'Bombarda', en: 'Bombarda' },
  Karpmete: { sv: 'Karpmete', en: 'Carp fishing' },
  Fiskevatten: { sv: 'Fiskevatten', en: 'Waters' },
  Översikt: { sv: 'Översikt', en: 'Overview' },
  'Put & take': { sv: 'Put & take', en: 'Put & take' },
  'Egen bild': { sv: 'Egen bild', en: 'Own photo' },
  'Modifierad med AI': { sv: 'Modifierad med AI', en: 'Modified with AI' },
}

export function translateTerm(value: string, locale: Locale): string {
  return terms[value]?.[locale] ?? value
}

export const reportSpeciesValues = [
  'Abborre',
  'Gädda',
  'Gös',
  'Regnbåge',
  'Bäcköring',
  'Öring',
  'Mört',
  'Braxen',
] as const
