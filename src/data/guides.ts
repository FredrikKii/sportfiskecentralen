export interface GuideTableRow {
  label: string
  value: string
}

export interface GuideSection {
  heading: string
  body?: string
  items?: string[]
  after?: string
  table?: GuideTableRow[]
}

export interface GuideImage {
  imageKey: string
  alt: string
  caption: string
  creditId?: string
  width: number
  height: number
}

export interface Guide {
  id: string
  title: string
  seoTitle?: string
  description: string
  keywords?: string[]
  category: string
  intro?: string
  image?: GuideImage
  sections: GuideSection[]
}

export const guides: Guide[] = [
  {
    id: 'isfiske',
    title: 'Isfiske 2026/2027 – så förbereder du dig inför vinterns fiske',
    seoTitle: 'Isfiske 2026/2027',
    description:
      'Förbered isfisket 2026/2027. Om pimpelfiske och ismete efter abborre och gädda, utrustning och hur tjock isen bör vara.',
    keywords: [
      'Isfiske',
      'Isfiske 2027',
      'vinterfiske',
      'pimpelfiske',
      'ismete',
      'isfiske abborre',
      'isfiske gädda',
      'istjocklek',
    ],
    category: 'Isfiske',
    intro:
      'När temperaturen sjunker och sjöarna börjar frysa är det dags att plocka fram pimpelspön, ismetespön och isborr. För många sportfiskare innebär vintern inte slutet på fiskesäsongen, utan början på en helt ny.\n\nIsfiske ger oss möjlighet att nå platser som annars kräver tillgång till båt. Djupbranter, grundtoppar och andra intressanta bottenstrukturer blir tillgängliga från isen, vilket öppnar upp för ett spännande fiske efter bland annat abborre, gädda och gös.',
    image: {
      imageKey: 'abborre-is',
      alt: 'Abborre på isen intill ett ishål, med ett färgat bete i munnen',
      caption: 'Abborre tagen på isen, med betet kvar i munnen.',
      creditId: 'abborre-isfiske-2026',
      width: 1024,
      height: 682,
    },
    sections: [
      {
        heading: 'När börjar isfiskesäsongen 2026/2027?',
        body: 'Isfiskesäsongen varierar kraftigt beroende på var i Sverige du befinner dig. I norra Sverige kan säsongen börja redan under november, medan sportfiskare i södra Sverige ofta får vänta till januari eller februari. Under milda vintrar kan möjligheterna till isfiske i söder utebli helt.\n\nMindre och skyddade sjöar fryser ofta tidigare än större, vindutsatta vatten. Däremot är flera dygn med minusgrader ingen garanti för att isen är säker.\n\nKontrollera alltid isens kvalitet och tjocklek innan du ger dig ut.',
      },
      {
        heading: 'Isfiske efter abborre',
        body: 'Abborren är en av våra mest populära arter att fiska efter under vintern. Med relativt enkel utrustning kan du uppleva ett fantastiskt fiske när du väl hittar ett aktivt stim.\n\nTre effektiva metoder är:',
        items: [
          'Vertikalpirk: En klassisk metod som lämpar sig väl för att söka efter aktiv abborre.',
          'Balanspirk: Ett bra alternativ när du vill imitera en betesfisk och rikta fisket mot större individer.',
          'Mormyska: En mindre och mer finstämd presentation som ofta fungerar bra när abborren är försiktig.',
        ],
        after:
          'Leta efter djupbranter, grundtoppar och områden där hård botten övergår till mjukare sediment. Börja gärna nära botten, men glöm inte att abborren även kan jaga högre upp i vattenmassan.\n\nEtt portabelt ekolod kan vara ett värdefullt hjälpmedel för att hitta fisk och se hur den reagerar på betet.',
      },
      {
        heading: 'Ismete efter gädda',
        body: 'För dig som är ute efter större rovfisk är ismete efter gädda ett spännande alternativ. Till skillnad från traditionellt pimpelfiske är ismete en mer stationär metod där betesfisken presenteras på ett utvalt djup.\n\nIntressanta platser att undersöka är:',
        items: [
          'Djupkanter utanför vegetationsområden.',
          'Grundflak i anslutning till djupare vatten.',
          'Områden där betesfisken samlas under vintern.',
          'Undervattensuddar och andra tydliga bottenstrukturer.',
        ],
        after:
          'Anpassa betesfiskens placering efter fiskens aktivitet och vattnets karaktär. Gäddan jagar inte alltid nära botten, och en högre presentation kan därför vara effektiv.\n\nKontrollera alltid vilka regler som gäller för betesfisk och antal spön i det aktuella vattnet.',
      },
      {
        heading: 'Vilken utrustning behöver man för isfiske?',
        body: 'Du behöver inte investera i avancerad utrustning för att komma igång. För ett enklare pimpelfiske efter abborre räcker det långt med ett pimpelspö, några olika pirkar och en isborr, utöver den nödvändiga säkerhetsutrustningen.\n\nInför säsongen är det bra att kontrollera:',
        items: [
          'Isborr och borrskär.',
          'Pimpelspön och ismetespön.',
          'Fiskelinor, tafsar och krokar.',
          'Vertikalpirkar, balanspirkar och mormyskor.',
          'Vinteranpassade kläder och skor.',
          'Batterier till ekolod och annan elektronik.',
        ],
        after: 'En fiskepulka kan också underlätta transporten av utrustningen.',
      },
      {
        heading: 'Hur tjock ska isen vara vid isfiske?',
        body: 'Issäkerhetsrådet rekommenderar minst 10 centimeter kärnis för isfiske. Det är dock viktigt att förstå att istjockleken kan variera kraftigt inom samma sjö och att ingen naturis är helt säker.\n\nUndvik särskilt områden kring inlopp, utlopp, sund, broar och andra platser där vattnet kan vara i rörelse.\n\nHa alltid med dig isdubbar, ispik, räddningslina, flythjälp, torra reservkläder och en mobiltelefon i vattentätt fodral. Fiska tillsammans med någon och kontrollera isen kontinuerligt under förflyttning.\n\nAtt andra fiskare befinner sig på isen betyder inte att den är säker.',
      },
      {
        heading: 'Isfiske i södra Sverige',
        body: 'I södra Sverige är isfiskesäsongen ofta kortare och mer oförutsägbar. Växlande temperaturer, regn och vind kan snabbt förändra förutsättningarna.\n\nI Skåne finns flera intressanta fiskevatten med bestånd av abborre, gädda och gös, bland annat [Ringsjöarna](/fiskevatten/ringsjoarna) och [Sätoftasjön](/fiskevatten/satoftasjon). Mindre vatten som [Dagstorpssjön](/fiskevatten/dagstorpssjon) och [Tjörnarpssjön](/fiskevatten/tjornarpssjon) kan också vara intressanta att undersöka inför vintern.\n\nDet är dock viktigt att kontrollera både aktuella isförhållanden och lokala fiskeregler innan ett fiskepass planeras.',
      },
      {
        heading: 'Förbered dig redan nu',
        body: 'Passa på att studera djupkartor, se över utrustningen och planera vilka vatten du vill besöka under vintern. Genom att förbereda dig innan isarna lägger sig kan du lägga mer tid på själva fisket när förhållandena väl tillåter det.\n\nIsfiskesäsongen 2026/2027 kan bjuda på många minnesvärda fiskepass. Men kom ihåg att ingen fisk är värd att riskera livet för.\n\nSkitfiske och ta hand om er på isarna!',
      },
    ],
  },
  {
    id: 'abborrfiske-skane',
    title: 'Abborrfiske i Skåne – en guide för nybörjare och erfarna sportfiskare',
    description:
      'Abborren är en av Sveriges mest populära sportfiskar, och i Skåne finns det gott om vatten med chans på riktigt fina fiskar – från land, kajak eller båt.',
    category: 'Abborre',
    sections: [
      {
        heading: 'Introduktion',
        body: 'I den här guiden går vi igenom när abborrfisket är som bäst, vilka metoder som fungerar och några vanliga misstag som kan vara bra att undvika.',
      },
      {
        heading: 'När är abborrfisket som bäst?',
        body: 'Abborre kan fångas året runt, men vissa perioder är betydligt bättre än andra.',
      },
      {
        heading: 'Vår',
        body: 'Våren är för många årets bästa abborrperiod. När vattnet börjar värmas upp söker sig abborrarna in mot grundare områden och vikar. Fiskarna samlas ofta inför leken och kan vara mycket huggvilliga. Mindre jiggar och spinnare fungerar ofta mycket bra under denna period.',
        items: [
          'Grunda vikar',
          'Vassområden',
          'Mörk botten som värms upp snabbt',
          'Vindskyddade områden',
        ],
      },
      {
        heading: 'Sommar',
        body: 'Under sommaren sprider abborrarna ut sig mer. Mindre fisk kan stå grunt medan de större individerna ofta söker sig mot djupkanter, stenpartier och områden där betesfisken samlas. Tidiga morgnar och sena kvällar brukar vara mest produktiva under varma dagar.',
      },
      {
        heading: 'Höst',
        body: 'Hösten är en favorit bland många abborrfiskare. Fisken äter upp sig inför vintern och större abborrar kan vara betydligt mer aktiva än under sommaren. Det är inte ovanligt att årets största abborrar fångas under hösten.',
        items: [
          'Djupbranter',
          'Uddar',
          'Områden med mycket betesfisk',
          'Övergångar mellan grunt och djupt vatten',
        ],
      },
      {
        heading: 'Jiggfiske efter abborre',
        body: 'Jiggfiske är sannolikt den mest populära metoden för abborrfiske idag. För nybörjare är det svårt att hitta en mer effektiv metod. Fiska långsamt och håll kontakt med botten – många hugg kommer när jiggen sjunker.',
        items: [
          '5–8 cm jiggar',
          'Naturliga färger i klart vatten',
          'Starkare färger i grumligt vatten',
          'Jigghuvuden mellan 5–15 gram beroende på djup',
        ],
      },
      {
        heading: 'Spinnare',
        body: 'Trots alla moderna beten är spinnaren fortfarande ett av de enklaste och mest effektiva abborrbetena. En klassisk Myrans eller Vibrax fungerar fortfarande utmärkt i många skånska sjöar. Det är ett utmärkt bete när man vill täcka mycket vatten på kort tid.',
        items: [
          'På våren',
          'I grunt vatten',
          'För nybörjare',
          'Vid fiske från land',
        ],
      },
      {
        heading: 'Små hårdbeten',
        body: 'Små wobblers och crankbaits kan vara mycket effektiva när abborrarna jagar aktivt. Många av dagens hårdbeten kastar dessutom långt, vilket är en fördel för landfiskare.',
        items: [
          'Under sommaren',
          'När abborrarna jagar småfisk',
          'Längs vasskanter',
          'Vid steniga stränder',
        ],
      },
      {
        heading: 'Abborrfiske från land',
        body: 'Du behöver inte båt för att fånga fina abborrar i Skåne. Rör dig gärna mellan olika platser om fisken inte är aktiv.',
        items: [
          'Uddar',
          'Vasskanter',
          'Djupbranter som når nära land',
          'Bryggor och hamnområden där fiske är tillåtet',
          'In- och utlopp',
        ],
      },
      {
        heading: 'Abborrfiske från kajak',
        body: 'Kajakfiske har blivit allt populärare i Skåne och passar perfekt för abborrfiske. Glöm inte flytväst och kontrollera väderprognosen innan du ger dig ut.',
        items: [
          'Du når områden som är svåra från land',
          'Du kommer nära fisken utan att störa den',
          'Låga kostnader jämfört med båt',
        ],
      },
      {
        heading: 'Vanliga misstag',
        items: [
          'För stora beten – mindre jiggar fungerar ofta bättre, särskilt när abborrarna är försiktiga.',
          'För snabbt fiske – abborren vill inte alltid jaga långt; ett långsammare tempo ger ofta fler hugg.',
          'Att stanna för länge – byt plats om du inte får kontakt, inte bara bete.',
          'Att ignorera betesfisken – hittar du småfisk i ytan eller i stim finns abborrar ofta i närheten.',
        ],
      },
      {
        heading: 'Sammanfattning',
        body: 'Abborrfiske i Skåne erbjuder något för alla, oavsett om du fiskar från land, kajak eller båt. Våren och hösten är ofta de mest produktiva perioderna, men med rätt metod går det att fånga abborre under hela året. Börja enkelt med mindre jiggar eller en klassisk spinnare, lär känna ditt vatten och fokusera på områden där betesfisken samlas. Förr eller senare kommer storabborren att hugga.',
      },
    ],
  },
  {
    id: 'fiske-ringsjoarna',
    title: 'Fiske i Ringsjöarna – Skånes bästa allroundsjö?',
    description:
      'Ringsjöarna är några av Skånes mest populära insjöar för sportfiske. Här finns starka bestånd av gädda, abborre och gös, vilket gör sjön attraktiv året runt. Sjön är dessutom en av Skånes största.',
    category: 'Fiskevatten',
    sections: [
      {
        heading: 'Målarter',
        items: ['Gädda', 'Abborre', 'Gös'],
      },
      {
        heading: 'Tips',
        items: [
          'Fiska gös under varma sommarkvällar.',
          'Leta abborre kring vass och branter.',
          'Prova stora beten efter höstgädda.',
        ],
      },
    ],
  },
  {
    id: 'vaxsjon-familj',
    title: 'Vaxsjön – familjevänligt fiske mitt i Skåne',
    description:
      'Vaxsjön ligger mellan Frostavallen och Skånes Djurpark och erbjuder lättillgängligt fiske med bryggor, grillplatser och stigar runt sjön. Här finns bland annat abborre, gädda och gös.',
    category: 'Fiskevatten',
    sections: [
      {
        heading: 'Målarter',
        items: ['Abborre', 'Gädda', 'Gös'],
      },
      {
        heading: 'Tips',
        items: [
          'Perfekt för landfiske.',
          'Testa jigg efter abborre under sommaren.',
          'Tidiga morgnar är ofta bäst för gädda.',
        ],
      },
    ],
  },
  {
    id: 'dagstorpssjon',
    title: 'Dagstorpssjön – dold pärla för abborre och gädda',
    description:
      'Dagstorpssjön ligger nära Norra Rörum och är ett uppskattat fiskevatten för både gädda och abborre. Fiskekort krävs.',
    category: 'Fiskevatten',
    sections: [
      {
        heading: 'Målarter',
        items: ['Gädda', 'Abborre', 'Braxen'],
      },
      {
        heading: 'Tips',
        items: [
          'Fiska av vasskanter noggrant.',
          'Små jiggar fungerar bra på abborre.',
          'Hösten kan ge riktigt fin gädda.',
        ],
      },
    ],
  },
  {
    id: 'tjorarpssjon',
    title: 'Tjörnarpssjön – sjön med många arter',
    description:
      'Tjörnarpssjön erbjuder ett varierat fiske med gädda, gös, abborre och flera vitfiskarter.',
    category: 'Fiskevatten',
    sections: [
      {
        heading: 'Målarter',
        items: ['Gädda', 'Gös', 'Abborre'],
      },
      {
        heading: 'Tips',
        items: [
          'Vertikalfiske efter gös kan vara effektivt.',
          'Stora abborrar tas ofta nära djupkanter.',
        ],
      },
    ],
  },
  {
    id: 'jakt-40-abborre',
    title: 'Jakten på 40+ abborrar i Skåne',
    description:
      'Skåne har flera vatten med potential för stor abborre, särskilt Ringsjöarna, Vaxsjön och mindre gölar.',
    category: 'Abborre',
    sections: [
      {
        heading: 'Taktik',
        items: [
          'Fiska gryning och skymning.',
          'Använd 5–10 cm jiggar.',
          'Leta efter djupbranter nära vegetation.',
        ],
      },
    ],
  },
  {
    id: 'gaddfiske-land',
    title: 'Gäddfiske från land – så lyckas du',
    description: 'Du behöver inte båt för att fånga stor gädda.',
    category: 'Gädda',
    sections: [
      {
        heading: 'Bästa platser',
        items: ['Vassvikar', 'Uddar', 'In- och utlopp'],
      },
      {
        heading: 'Bästa period',
        items: ['Mars–maj', 'September–november'],
      },
    ],
  },
  {
    id: 'gosfiske-skane',
    title: 'Gösfiske i mellersta Skåne',
    description:
      'Gösen trivs i djupare och varmare vatten. Ringsjöarna och Tjörnarpssjön är populära gösvatten.',
    category: 'Gös',
    sections: [
      {
        heading: 'Tips',
        items: [
          'Fiska sent på kvällen.',
          'Använd jigg eller wobbler nära botten.',
        ],
      },
    ],
  },
  {
    id: 'put-and-take-skane',
    title: 'Put and take i Skåne – perfekt för nybörjare',
    description:
      'Put and take-anläggningar erbjuder inplanterad regnbåge och ibland öring.',
    category: 'Put & take',
    sections: [
      {
        heading: 'Fördelar',
        items: [
          'Hög fångstchans',
          'Passar barnfamiljer',
          'Kräver ofta enkelt fiskekort',
        ],
      },
    ],
  },
  {
    id: 'hostfiske-gadda',
    title: 'Höstfiske efter gädda – årets bästa tid',
    description:
      'Många sportfiskare anser att hösten är den bästa gäddsäsongen.',
    category: 'Gädda',
    sections: [
      {
        heading: 'Varför?',
        items: [
          'Gäddan äter upp sig inför vintern.',
          'Fiskarna samlas kring betesfisk.',
        ],
      },
      {
        heading: 'Bästa beten',
        items: ['Stora gummibeten', 'Jerkbaits', 'Spinnare'],
      },
    ],
  },
  {
    id: 'fiskearet-skane',
    title: 'Fiskeåret i Skåne – månad för månad',
    description:
      'Skåne erbjuder fiske året runt – från havsöring längs kusten till gös i insjöarna och klassiskt gäddfiske under hösten.',
    category: 'Översikt',
    sections: [
      {
        heading: 'Bästa fiske per månad',
        table: [
          { label: 'Jan–Feb', value: 'Gädda' },
          { label: 'Mar–Apr', value: 'Gädda, havsöring' },
          { label: 'Maj–Jun', value: 'Abborre' },
          { label: 'Jul–Aug', value: 'Gös' },
          { label: 'Sep–Okt', value: 'Abborre, gädda' },
          { label: 'Nov–Dec', value: 'Gädda' },
        ],
      },
    ],
  },
]
