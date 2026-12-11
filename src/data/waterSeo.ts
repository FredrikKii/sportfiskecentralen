export const waterSeo = {
  ringsjoarna: {
    name: 'Ringsjöarna',
    description:
      'Ett av de mest spännande fiskevattnen i mellersta Skåne – grunda vassvikar, öppet vatten och djupare partier för abborre, gös och gädda.',
  },
  satoftasjon: {
    name: 'Sätoftasjön',
    description:
      'Del av Ringsjösystemet med djup på upp mot 17 meter – särskilt intressant för gös, abborre och gädda.',
  },
  dagstorpssjon: {
    name: 'Dagstorpssjön',
    description:
      'Populärt fiskevatten nära Höör med bra tillgång från land. Abborren är aktiv i vasskanter och gäddor jagar också aktivt längs vasslinjen.',
  },
  tjornarpssjon: {
    name: 'Tjörnarpssjön',
    description:
      'Mindre men givande sjö med tydlig struktur längs strandlinjen. Perfekt för kvällsfiske efter gädda och tidig vårfiske efter abborre.',
  },
  vaxsjon: {
    name: 'Vaxsjön',
    description:
      'Lugnt vatten med fina bottenstrukturer och vasszoner. Bra val för mete och lättare spinnfiske från bryggor och naturliga landningsplatser.',
  },
  bosarpasjon: {
    name: 'Bosarpasjön',
    description:
      'Näringsrik källsjö sydost om Sösdala, känd för sitt karpfiske och varierade bestånd av både rovfisk och vitfisk i en lugn skånsk sjömiljö.',
  },
  'lokala-avar': {
    name: 'Lokala åar och bäckar',
    description:
      'De mindre vattendragen runt Höör och Ringsjöbygden erbjuder stillsamt fiske med överraskande bra abborrbestånd – ofta bortglömda av de flesta.',
  },
} as const

export type WaterSeoId = keyof typeof waterSeo
