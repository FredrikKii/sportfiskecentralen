import type { Locale } from './locale'

const terms: Record<string, Record<Locale, string>> = {
  Abborre: { sv: 'Abborre', en: 'Perch', de: 'Barsch', da: 'Aborre', nl: 'Baars' },
  Gädda: { sv: 'Gädda', en: 'Pike', de: 'Hecht', da: 'Gedde', nl: 'Snoek' },
  Gös: { sv: 'Gös', en: 'Zander', de: 'Zander', da: 'Sandart', nl: 'Snoekbaars' },
  Mört: { sv: 'Mört', en: 'Roach', de: 'Rotauge', da: 'Skalle', nl: 'Blankvoorn' },
  Braxen: { sv: 'Braxen', en: 'Bream', de: 'Brassen', da: 'Brasen', nl: 'Brasem' },
  Björkna: { sv: 'Björkna', en: 'Silver bream', de: 'Güster', da: 'Flire', nl: 'Kolblei' },
  Sutare: { sv: 'Sutare', en: 'Tench', de: 'Schleie', da: 'Suder', nl: 'Zeelt' },
  Karp: { sv: 'Karp', en: 'Carp', de: 'Karpfen', da: 'Karpe', nl: 'Karper' },
  Regnbåge: { sv: 'Regnbåge', en: 'Rainbow trout', de: 'Regenbogenforelle', da: 'Regnbueørred', nl: 'Regenboogforel' },
  Öring: { sv: 'Öring', en: 'Brown trout', de: 'Bachforelle', da: 'Bækørred', nl: 'Beekforel' },
  Bäcköring: { sv: 'Bäcköring', en: 'Brook trout', de: 'Bachsaibling', da: 'Kildeørred', nl: 'Bronforel' },
  Spinnfiske: { sv: 'Spinnfiske', en: 'Spin fishing', de: 'Spinnfischen', da: 'Spinnefiskeri', nl: 'Spinnvissen' },
  Mete: { sv: 'Mete', en: 'Float fishing', de: 'Posenangeln', da: 'Flådfiskeri', nl: 'Dobbervissen' },
  Pimpelfiske: { sv: 'Pimpelfiske', en: 'Ice fishing', de: 'Eisangeln', da: 'Isfiskeri', nl: 'IJsvissen' },
  Isfiske: { sv: 'Isfiske', en: 'Ice fishing', de: 'Eisfischen', da: 'Isfiskeri', nl: 'IJsvissen' },
  Trolling: { sv: 'Trolling', en: 'Trolling', de: 'Trolling', da: 'Trolling', nl: 'Trollen' },
  Vertikalfiske: {
    sv: 'Vertikalfiske',
    en: 'Vertical jigging',
    de: 'Vertikalangeln',
    da: 'Vertikalfiskeri',
    nl: 'Verticaal vissen',
  },
  Flugfiske: { sv: 'Flugfiske', en: 'Fly fishing', de: 'Fliegenfischen', da: 'Fluefiskeri', nl: 'Vliegvissen' },
  Bombarda: { sv: 'Bombarda', en: 'Bombarda', de: 'Bombarda', da: 'Bombarda', nl: 'Bombarda' },
  Karpmete: { sv: 'Karpmete', en: 'Carp fishing', de: 'Karpfenangeln', da: 'Karpefiskeri', nl: 'Karpervissen' },
  Fiskevatten: { sv: 'Fiskevatten', en: 'Waters', de: 'Gewässer', da: 'Fiskevande', nl: 'Wateren' },
  Översikt: { sv: 'Översikt', en: 'Overview', de: 'Überblick', da: 'Overblik', nl: 'Overzicht' },
  'Put & take': { sv: 'Put & take', en: 'Put & take', de: 'Put & take', da: 'Put & take', nl: 'Put & take' },
  'Egen bild': { sv: 'Egen bild', en: 'Own photo', de: 'Eigenes Foto', da: 'Eget billede', nl: 'Eigen foto' },
  'Modifierad med AI': {
    sv: 'Modifierad med AI',
    en: 'Modified with AI',
    de: 'Mit KI bearbeitet',
    da: 'Ændret med AI',
    nl: 'Bewerkt met AI',
  },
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
