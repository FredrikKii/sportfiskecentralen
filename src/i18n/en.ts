export interface TextPatch {
  text?: string
  alt?: string
  caption?: string
}

export interface ReportCopy {
  title: string
  seoTitle?: string
  description?: string
  keywords?: string[]
  location: string
  excerpt: string
  imageAlt?: string
  hero?: { alt: string; caption: string }
  content?: string[]
  blocks?: TextPatch[]
}

export interface SectionCopy {
  heading: string
  body?: string
  items?: string[]
  after?: string
  table?: { label: string; value: string }[]
}

export interface GuideCopy {
  title: string
  seoTitle?: string
  description: string
  keywords?: string[]
  intro?: string
  imageAlt?: string
  imageCaption?: string
  sections: SectionCopy[]
}

export interface WaterCopy {
  name?: string
  description: string
  region?: string
  bestSeason: string
  access: string
  content: string[]
  imageAlt?: string
  fishingPermitLabel?: string
}

export interface CreditCopy {
  title?: string
}

export const reportCopy: Record<string, ReportCopy> = {
  'abborrfiske-ringsjon-hosten-2026': {
    title: 'Perch fishing in Ringsjön – a summary of summer and autumn 2026',
    seoTitle: 'Perch fishing in Ringsjön – Autumn 2026',
    description:
      'Autumn perch fishing in Ringsjön has produced 20–50 perch per session. Read about free-rig, the baits that worked, and why dusk fished best.',
    keywords: ['perch fishing in Ringsjön', 'free-rig perch', 'perch fishing in Skåne'],
    location: 'Ringsjön, Skåne',
    excerpt:
      'On my recent sessions in Ringsjön I have landed 20–50 perch, mostly at dusk and mostly on a free-rig. The best fish has stayed at 36 centimetres.',
    imageAlt: 'Sunset over Ringsjön with an orange sky, a reflection on the water and birds above the treeline',
    hero: {
      alt: 'Sunset over Ringsjön with an orange sky, a reflection on the water and birds above the treeline',
      caption: 'Dusk over Ringsjön during the autumn perch sessions.',
    },
    blocks: [
      {
        text: 'Autumn has offered really good numbers of perch in [Ringsjön](/fiskevatten/ringsjoarna). On my latest sessions the catches have been between 20 and 50 perch a session, and dusk in particular has delivered. Free-rig has been the clear favourite.',
      },
      { text: 'Dusk has been the key' },
      {
        text: 'A clear pattern on the recent sessions is that the fishing has got much better towards evening. Even on days when it was slow, the perch started to show more activity as the light faded.',
      },
      {
        text: 'At times it has been proper numbers fishing, with many perch between 30 and 36 centimetres.',
      },
      {
        alt: 'Perch with red fins held up in front of Ringsjön in the evening light',
        caption: 'One of many perch from the autumn sessions on Ringsjön.',
      },
      {
        text: 'The bigger fish, though, have been missing. Despite plenty of fish caught, the best has stayed at 36 centimetres.',
      },
      { text: 'Free-rig has dominated' },
      {
        text: 'The method that has worked best for me this autumn is, without doubt, free-rigging for perch. Creature baits and crayfish imitations in particular have produced, and several colours have worked well.',
      },
      {
        text: '**X Zone Ned Zone**, rigged on a free-rig instead of a traditional ned head, has also turned out to be a very effective option.',
      },
      {
        text: 'With a free-rig I have been able to fish the baits slowly and close to the bottom, with clear pauses and a natural fall. Bites have come both as the bait sank and while it sat still.',
      },
      {
        alt: 'Yellow ribbed soft plastic on a free-rig hook, held over the water from a boat',
        caption: 'Nedworm on a free-rig, fished slowly close to the bottom.',
      },
      { text: 'Plenty of perch – but where are the big ones?' },
      {
        text: 'There is no doubt that Ringsjön can offer really enjoyable perch fishing. Landing 20–50 fish in a session is great fun, especially when many of them are 30–36 centimetres.',
      },
      {
        text: 'At the same time, the hunt for the bigger perch continues. Even though the numbers have been very good, no fish over 36 centimetres has come up on the recent sessions.',
      },
      { text: 'Looking ahead to the rest of the autumn' },
      {
        text: 'With the autumn results behind me, my plan is to keep exploring [Ringsjön](/fiskevatten/ringsjoarna) and try to find the bigger fish. Free-rig will definitely stay in the rotation, but I am also going to try other methods.',
      },
      {
        text: 'More on seasons and methods is in the guide to [perch fishing in Skåne](/guider/abborrfiske-skane).',
      },
      {
        text: 'One thing is certain: **Ringsjön has delivered really entertaining perch fishing through autumn 2026, and the hunt for the bigger fish goes on!**',
      },
    ],
  },
  'abborre-gamla-bo-kanalen': {
    title: 'Perch and pike in Gamla Bo-kanalen',
    location: 'Gamla Bo-kanalen, Ringsjöarna',
    excerpt:
      'Fished between Ringsjöarna and Gamla Bo-kanalen. Small perch chased baitfish towards the banks, while larger perch around 35 cm took in the middle of the canal, in the deep water, on a 5 cm Westin Shadteez.',
    content: [
      'Fished between Ringsjöarna and Gamla Bo-kanalen on 28 July. The fish seemed to move between the lakes at different times – now and then small perch were chasing small baitfish up towards the banks.',
      'The larger perch, around 35 cm, came in the middle of the canal in the deeper water. The best bait was a 5 cm Westin Shadteez with a 3.5 g head.',
      'When pike were the ones taking, the perch stayed away for about 30 minutes before they came back. A clear pattern worth keeping in mind when fishing the canal.',
    ],
  },
  'abborre-vaxsjon-juli': {
    title: 'Perch fishing from a jetty on Vaxsjön – a quiet day in July',
    location: 'Vaxsjön',
    excerpt:
      'Bank fishing for perch from the jetties at Vaxsjön outside Höör. Jigs of 5–7 cm, a jerkbait and a dropbite – but the fishing was completely dead that day.',
    content: [
      'On 20 July I fished for perch in Vaxsjön, in the middle of central Skåne between Frostavallen and Skånes Djurpark. The lake’s jetties sit conveniently along the shore and work well for bank fishing without a boat.',
      'I cast mostly from the jetties with 5–7 cm jigs, and also tried a jerkbait and a dropbite. Unfortunately it was completely dead – no bites or follows worth mentioning.',
      'Vaxsjön is still worth another visit. Next time I will try other stretches along the lake to see what the perch and pike fishing offers when the fish are more active.',
    ],
  },
  'abborre-tjornarpssjon-juli': {
    title: 'Small perch around the island in Tjörnarpssjön',
    location: 'Tjörnarpssjön',
    excerpt:
      'Fine, warm weather, and a boat hired through the fishery association. Small perch held both close to the reeds and out in the middle of the lake – the pike stayed away despite a Buster Jerk.',
    content: [
      'On 15 July the weather was fine and warm, so I hired a boat from Tjörnarpssjön’s fishery association (FVOF) – easy to arrange.',
      'I started close to the reeds and the lilies and quickly caught a bunch of small perch. When I then rowed a bit further out and made a few casts in the middle of nowhere, perch came there too.',
      'After that I rowed around the island and fished the small sounds and the fallen trees. It was slower there – the odd bite, but nothing more.',
      'I also had the pike rod with me and made a few casts with a favourite, the Buster Jerk, but the pike were not active that day.',
    ],
  },
  'abborre-ringsjon': {
    title: 'The perch are starting to move in Ringsjön',
    location: 'Ringsjöarna',
    excerpt:
      'The water temperature has risen and the perch are now gathering around shallow reed beds in the eastern part of the lake. Jigs in natural colours have worked best in a light wind.',
    content: [
      'After a cold spring the water temperature in Ringsjöarna has finally climbed to around 14 degrees in the shallow bays. The perch have been noticeably more active over the last few days, especially in the eastern part of the lake system.',
      'The best fishing has been in a light wind under cloud. Jigging with 7 cm jigs in green and brown has produced consistent catches. Fish slowly along the reed edge – the perch often hold only a metre out from the reeds.',
      'Larger perch seem to have gathered on deeper reed edges where the bottom drops from 1 to 3 metres. A larger jig with a light jig head has produced the best fish.',
      'The forecast for the coming week looks promising, with temperatures still rising. Expect even better fishing if the weather stays settled.',
    ],
  },
  'kvallsfiske-gadda': {
    title: 'Evening pike fishing along the reed edges',
    location: 'Dagstorpssjön',
    excerpt:
      'On recent evenings the pike have been hunting actively along the reed line. Surface fishing with spinners and jerkbaits between 8 and 10 pm has produced good follows and a few really nice fish.',
    content: [
      'Dagstorpssjön has delivered fine evenings over the past week. The pike hunt actively along the reed line as the sun goes down, and surface fishing has clearly been the best method.',
      'Between 8 and 10 pm the follows have been at their most intense. Spinners in copper and silver have produced quick takes, while jerkbaits in natural colours have tempted the larger fish.',
      'The northern reed edge has been the most productive, especially where the reeds meet open water of 1–2 metres. Fish slowly and give the bait time to work on the surface.',
      'Several anglers report pike over 80 cm in the past week. Come late – the last of the light often brings the best bites.',
    ],
  },
  'put-and-take-tips': {
    title: 'Put-and-take tips for the weekend',
    location: 'Central Skåne',
    excerpt:
      'Ahead of the weekend’s put-and-take season: choose the cooler morning hours, and fish deep with small spinners or Powerbait on the bottom. The latest stockings have been strong.',
    content: [
      'The put-and-take season is in full swing in central Skåne, and the latest stockings have been strong, with fine rainbow trout and brown trout.',
      'The morning hours give clearly the best results, especially on warm days. Rainbow trout often hold shallow early and move deeper as the sun warms the water.',
      'Powerbait on the bottom is the safest choice for beginners. More experienced anglers can try small spinners and light spin fishing along the reed edge.',
      'Remember to check the local rules and the fishing permit before you go. Dagstorpssjön and several waters in the region require a separate permit for put-and-take.',
    ],
  },
  'gos-ringsjoarna': {
    title: 'Zander fishing picks up in the deeper parts of Ringsjöarna',
    location: 'Ringsjöarna',
    excerpt:
      'The zander have become more active in the deeper areas around Östra Ringsjön. Vertical jigging with larger jigs has produced good catches early in the morning.',
    content: [
      'Zander fishing in Ringsjöarna has picked up over the past week. Anglers who have focused on vertical jigging in the deeper areas have done well, especially at dawn.',
      'The best depth has been between 5 and 8 metres, often right on the transition from shallower to deeper bottom. Larger jigs in silver and white have been the most productive.',
      'Trolling with deep-diving crankbaits has also produced from a boat, but bank anglers should focus on the reachable drop-offs along the eastern shore.',
      'The forecast looks good, with the weather staying settled. Early mornings give clearly the best chance.',
    ],
  },
  'mete-vaxsjon': {
    title: 'Good perch fishing with a float on Vaxsjön',
    location: 'Vaxsjön',
    excerpt:
      'Vaxsjön is producing steady float fishing along the reed edge. Worm and maggot have given fine perch, and bream have started to show in the warmth.',
    content: [
      'Vaxsjön is an excellent choice if you want a quieter session with a float rod. Over recent days the perch have held shallow along the reed edge, especially on the western shore.',
      'Worm and maggot on a simple float rig have produced consistent catches. The perch are usually between 20 and 30 cm, but a few better fish have also been reported.',
      'Bream have started to turn up in the warmth and respond well to the same approach. Fish shallow and give the bait time – bream can be cautious.',
      'A perfect place for a quiet morning’s fishing with the family. Come early for the best activity.',
    ],
  },
}

export const guideCopy: Record<string, GuideCopy> = {
  isfiske: {
    title: 'Ice fishing 2026/2027 – how to prepare for the winter season',
    seoTitle: 'Ice fishing 2026/2027',
    description:
      'Prepare for ice fishing in 2026/2027. Jigging and deadbaiting for perch and pike, the kit you need, and how thick the ice should be.',
    keywords: [
      'Ice fishing',
      'Ice fishing 2027',
      'winter fishing',
      'ice jigging',
      'deadbaiting through the ice',
      'ice fishing for perch',
      'ice fishing for pike',
      'ice thickness',
    ],
    intro:
      'When the temperature drops and the lakes start to freeze, it is time to get out the ice rods, deadbait rods and the ice auger. For many anglers, winter is not the end of the season. It is the start of a new one.\n\nIce fishing lets you reach places that otherwise take a boat. Drop-offs, humps and other interesting bottom structure become reachable from the ice, which opens up exciting fishing for perch, pike and zander, among other species.',
    imageAlt: 'Perch on the ice beside an ice hole, with a coloured lure in its mouth',
    imageCaption: 'Perch caught on the ice, with the lure still in its mouth.',
    sections: [
      {
        heading: 'When does the 2026/2027 ice fishing season start?',
        body: 'The ice fishing season varies a great deal depending on where in Sweden you are. In northern Sweden the season can start as early as November, while anglers in southern Sweden often have to wait until January or February. In mild winters, ice fishing in the south may not be possible at all.\n\nSmaller, sheltered lakes often freeze earlier than larger, windswept waters. Several nights below freezing are still no guarantee that the ice is safe.\n\nAlways check the quality and thickness of the ice before you go out.',
      },
      {
        heading: 'Ice fishing for perch',
        body: 'Perch is one of the most popular species to fish for in winter. With fairly simple tackle you can have excellent fishing once you find an active shoal.\n\nThree effective methods are:',
        items: [
          'Vertical jig: A classic method that works well when you are searching for active perch.',
          'Balancing lure: A good choice when you want to imitate a baitfish and fish for larger fish.',
          'Mormyshka: A smaller, more delicate presentation that often works well when the perch are cautious.',
        ],
        after:
          'Look for drop-offs, humps and places where hard bottom turns into softer sediment. Start near the bottom, but remember that perch can also hunt higher in the water column.\n\nA portable fishfinder can be a useful aid for finding fish and seeing how they react to the lure.',
      },
      {
        heading: 'Deadbaiting for pike through the ice',
        body: 'If you are after larger predators, deadbaiting for pike through the ice is an exciting option. Unlike traditional ice jigging, it is a more stationary method, where the baitfish is presented at a chosen depth.\n\nPlaces worth checking:',
        items: [
          'Drop-off edges outside areas of vegetation.',
          'Shallow flats next to deeper water.',
          'Areas where the baitfish gather in winter.',
          'Underwater points and other clear bottom structure.',
        ],
        after:
          'Match the position of the baitfish to how active the fish are and to the character of the water. Pike do not always hunt close to the bottom, so a higher presentation can be effective.\n\nAlways check the rules for baitfish and for the number of rods on the water you are fishing.',
      },
      {
        heading: 'What tackle do you need for ice fishing?',
        body: 'You do not need to invest in advanced tackle to get started. For simpler ice jigging for perch, an ice rod, a few different jigs and an ice auger go a long way, together with the necessary safety kit.\n\nBefore the season, it is worth checking:',
        items: [
          'Ice auger and auger blades.',
          'Ice rods and deadbait rods.',
          'Fishing line, leaders and hooks.',
          'Vertical jigs, balancing lures and mormyshkas.',
          'Clothes and boots suited to winter.',
          'Batteries for the fishfinder and other electronics.',
        ],
        after: 'An ice sled can also make it easier to carry the tackle.',
      },
      {
        heading: 'How thick should the ice be for ice fishing?',
        body: 'The Swedish Ice Safety Council (Issäkerhetsrådet) recommends at least 10 centimetres of clear, solid ice (kärnis) for ice fishing. It is important to understand that the thickness can vary a great deal on the same lake, and that no natural ice is completely safe.\n\nTake particular care to avoid areas around inlets, outlets, narrows, bridges and other places where the water may be moving.\n\nAlways carry ice claws, an ice chisel, a throw rope, flotation, dry spare clothes and a mobile phone in a waterproof case. Fish with someone else, and keep checking the ice as you move.\n\nOther anglers being out on the ice does not mean that it is safe.',
      },
      {
        heading: 'Ice fishing in southern Sweden',
        body: 'In southern Sweden the ice fishing season is often shorter and less predictable. Changing temperatures, rain and wind can alter the conditions quickly.\n\nSkåne has several interesting waters with stocks of perch, pike and zander, including [Ringsjöarna](/fiskevatten/ringsjoarna) and [Sätoftasjön](/fiskevatten/satoftasjon). Smaller waters such as [Dagstorpssjön](/fiskevatten/dagstorpssjon) and [Tjörnarpssjön](/fiskevatten/tjornarpssjon) can also be worth looking at before winter.\n\nIt is important to check both the current ice conditions and the local fishing rules before you plan a session.',
      },
      {
        heading: 'Prepare now',
        body: 'Take the chance to study depth maps, go through your tackle and decide which waters you want to visit during the winter. If you prepare before the ice forms, you can spend more time fishing once the conditions allow it.\n\nThe 2026/2027 ice fishing season can offer many memorable sessions. Remember that no fish is worth risking your life for.\n\nTight lines, and look after each other on the ice.',
      },
    ],
  },
  'abborrfiske-skane': {
    title: 'Perch fishing in Skåne – a guide for beginners and experienced anglers',
    description:
      'Perch is one of Sweden’s most popular sport fish, and Skåne has plenty of water with a chance of really good fish – from the bank, a kayak or a boat.',
    sections: [
      {
        heading: 'Introduction',
        body: 'This guide covers when perch fishing is at its best, which methods work, and a few common mistakes worth avoiding.',
      },
      {
        heading: 'When is perch fishing at its best?',
        body: 'Perch can be caught all year, but some periods are much better than others.',
      },
      {
        heading: 'Spring',
        body: 'For many anglers, spring is the best perch period of the year. As the water starts to warm, the perch move into shallower areas and bays. The fish often gather ahead of spawning and can be very willing to bite. Smaller jigs and spinners often work very well in this period.',
        items: ['Shallow bays', 'Reed beds', 'Dark bottoms that warm up quickly', 'Sheltered areas'],
      },
      {
        heading: 'Summer',
        body: 'In summer the perch spread out more. Smaller fish can hold shallow, while the larger ones often move towards drop-offs, rocky areas and places where baitfish gather. Early mornings and late evenings are usually the most productive on warm days.',
      },
      {
        heading: 'Autumn',
        body: 'Autumn is a favourite among many perch anglers. The fish feed up for winter, and larger perch can be much more active than in summer. It is not unusual for the year’s biggest perch to be caught in autumn.',
        items: ['Drop-offs', 'Points', 'Areas with plenty of baitfish', 'Transitions between shallow and deep water'],
      },
      {
        heading: 'Jigging for perch',
        body: 'Jigging is probably the most popular method for perch today. For a beginner it is hard to find a more effective approach. Fish slowly and keep contact with the bottom – many bites come as the jig sinks.',
        items: [
          '5–8 cm jigs',
          'Natural colours in clear water',
          'Brighter colours in coloured water',
          'Jig heads of 5–15 grams, depending on the depth',
        ],
      },
      {
        heading: 'Spinners',
        body: 'Despite all the modern baits, a spinner is still one of the simplest and most effective perch baits. A classic Myran or a Vibrax still works very well in many Skåne lakes. It is an excellent bait when you want to cover a lot of water quickly.',
        items: ['In spring', 'In shallow water', 'For beginners', 'When fishing from the bank'],
      },
      {
        heading: 'Small hard baits',
        body: 'Small wobblers and crankbaits can be very effective when the perch are hunting actively. Many of today’s hard baits also cast a long way, which helps bank anglers.',
        items: ['In summer', 'When the perch are chasing small fish', 'Along reed edges', 'On rocky shores'],
      },
      {
        heading: 'Perch fishing from the bank',
        body: 'You do not need a boat to catch fine perch in Skåne. Move between spots if the fish are not active.',
        items: [
          'Points',
          'Reed edges',
          'Drop-offs that come close to shore',
          'Jetties and harbour areas where fishing is allowed',
          'Inlets and outlets',
        ],
      },
      {
        heading: 'Perch fishing from a kayak',
        body: 'Kayak fishing has become more and more popular in Skåne and suits perch fishing well. Do not forget a life jacket, and check the forecast before you head out.',
        items: [
          'You can reach areas that are hard to fish from the bank',
          'You can get close to the fish without disturbing them',
          'Lower cost than a boat',
        ],
      },
      {
        heading: 'Common mistakes',
        items: [
          'Baits that are too big – smaller jigs often work better, especially when the perch are cautious.',
          'Fishing too fast – perch do not always want to chase far; a slower pace often brings more bites.',
          'Staying too long – change spot if you are not getting contact, not only the bait.',
          'Ignoring the baitfish – if you find small fish on the surface or in shoals, perch are often nearby.',
        ],
      },
      {
        heading: 'Summary',
        body: 'Perch fishing in Skåne has something for everyone, whether you fish from the bank, a kayak or a boat. Spring and autumn are often the most productive periods, but with the right method you can catch perch all year. Start simply with smaller jigs or a classic spinner, get to know your water, and focus on areas where the baitfish gather. Sooner or later a big perch will take.',
      },
    ],
  },
  'fiske-ringsjoarna': {
    title: 'Fishing in Ringsjöarna – Skåne’s best all-round lake?',
    description:
      'Ringsjöarna are among the most popular lakes in Skåne for sport fishing. There are strong stocks of pike, perch and zander, which makes the lakes attractive all year. They are also among the largest in Skåne.',
    sections: [
      { heading: 'Target species', items: ['Pike', 'Perch', 'Zander'] },
      {
        heading: 'Tips',
        items: [
          'Fish for zander on warm summer evenings.',
          'Look for perch around reeds and drop-offs.',
          'Try large baits for autumn pike.',
        ],
      },
    ],
  },
  'vaxsjon-familj': {
    title: 'Vaxsjön – family-friendly fishing in the middle of Skåne',
    description:
      'Vaxsjön sits between Frostavallen and Skånes Djurpark and offers easy fishing with jetties, barbecue spots and paths around the lake. Perch, pike and zander are among the species here.',
    sections: [
      { heading: 'Target species', items: ['Perch', 'Pike', 'Zander'] },
      {
        heading: 'Tips',
        items: [
          'Perfect for bank fishing.',
          'Try jigs for perch in summer.',
          'Early mornings are often best for pike.',
        ],
      },
    ],
  },
  dagstorpssjon: {
    title: 'Dagstorpssjön – a hidden gem for perch and pike',
    description:
      'Dagstorpssjön lies near Norra Rörum and is a well-liked water for both pike and perch. A fishing permit is required.',
    sections: [
      { heading: 'Target species', items: ['Pike', 'Perch', 'Bream'] },
      {
        heading: 'Tips',
        items: [
          'Fish the reed edges carefully.',
          'Small jigs work well for perch.',
          'Autumn can produce really good pike.',
        ],
      },
    ],
  },
  tjorarpssjon: {
    title: 'Tjörnarpssjön – a lake with many species',
    description: 'Tjörnarpssjön offers varied fishing for pike, zander, perch and several coarse species.',
    sections: [
      { heading: 'Target species', items: ['Pike', 'Zander', 'Perch'] },
      {
        heading: 'Tips',
        items: [
          'Vertical jigging for zander can be effective.',
          'Large perch are often taken close to drop-offs.',
        ],
      },
    ],
  },
  'jakt-40-abborre': {
    title: 'The hunt for 40+ perch in Skåne',
    description:
      'Skåne has several waters with potential for big perch, especially Ringsjöarna, Vaxsjön and smaller pools.',
    sections: [
      {
        heading: 'Tactics',
        items: ['Fish dawn and dusk.', 'Use 5–10 cm jigs.', 'Look for drop-offs close to vegetation.'],
      },
    ],
  },
  'gaddfiske-land': {
    title: 'Pike fishing from the bank – how to succeed',
    description: 'You do not need a boat to catch a big pike.',
    sections: [
      { heading: 'Best places', items: ['Reed bays', 'Points', 'Inlets and outlets'] },
      { heading: 'Best period', items: ['March–May', 'September–November'] },
    ],
  },
  'gosfiske-skane': {
    title: 'Zander fishing in central Skåne',
    description:
      'Zander thrive in deeper, warmer water. Ringsjöarna and Tjörnarpssjön are popular zander waters.',
    sections: [
      {
        heading: 'Tips',
        items: ['Fish late in the evening.', 'Use a jig or a crankbait close to the bottom.'],
      },
    ],
  },
  'put-and-take-skane': {
    title: 'Put-and-take in Skåne – perfect for beginners',
    description: 'Put-and-take fisheries offer stocked rainbow trout and sometimes brown trout.',
    sections: [
      {
        heading: 'Advantages',
        items: ['A high chance of a catch', 'Suits families', 'Often needs only a simple fishing permit'],
      },
    ],
  },
  'hostfiske-gadda': {
    title: 'Autumn pike fishing – the best time of the year',
    description: 'Many anglers consider autumn the best pike season.',
    sections: [
      {
        heading: 'Why?',
        items: ['Pike feed up ahead of winter.', 'The fish gather around baitfish.'],
      },
      { heading: 'Best baits', items: ['Large soft baits', 'Jerkbaits', 'Spinners'] },
    ],
  },
  'fiskearet-skane': {
    title: 'The fishing year in Skåne – month by month',
    description:
      'Skåne offers fishing all year – from sea trout along the coast to zander in the lakes and classic pike fishing in autumn.',
    sections: [
      {
        heading: 'Best fishing by month',
        table: [
          { label: 'Jan–Feb', value: 'Pike' },
          { label: 'Mar–Apr', value: 'Pike, sea trout' },
          { label: 'May–Jun', value: 'Perch' },
          { label: 'Jul–Aug', value: 'Zander' },
          { label: 'Sep–Oct', value: 'Perch, pike' },
          { label: 'Nov–Dec', value: 'Pike' },
        ],
      },
    ],
  },
}

export const waterCopy: Record<string, WaterCopy> = {
  ringsjoarna: {
    description:
      'One of the most interesting waters in central Skåne – shallow reed bays, open water and deeper areas for perch, zander and pike.',
    bestSeason: 'April–October',
    access:
      'Several slipways and natural launching spots along the shore. Good access from the bank in the eastern and southern parts.',
    imageAlt: 'Blue hour at Ringsjöarna',
    content: [
      'Ringsjöarna are without doubt one of the most interesting waters in central Skåne. The system is made up of Östra and Västra Ringsjön and offers everything from shallow reed bays to open water and deeper areas. Whether you fish from the bank, a kayak or a boat, there is plenty of water to explore.',
      'Perch is the species I come across most often here. In spring it moves into the shallow bays where the water warms first. The fishing can then be very good with smaller jigs in natural colours. As the temperature rises you often find the fish along reed edges, drop-offs and areas where baitfish gather.',
      'For anyone targeting zander, Östra Ringsjön in particular is worth the time. In summer the fish often hold deeper, and both vertical jigging and trolling work well. Evenings with a light wind can produce really good fish, especially in the warmer months.',
      'Pike are found through much of the system and can turn up almost anywhere. I usually look along reed beds, sounds and drop-offs where the baitfish gather. Pike fishing is often at its best in autumn, and larger jigs, jerkbaits and other baits fished slowly can be very effective. When the water is warm, a surface bait can give some of the year’s most explosive takes, but handle pike carefully on the hottest days, when they recover more slowly after being caught.',
      'What makes Ringsjöarna so interesting is the variety. There is plenty of water to explore, and it feels as if you can always find new places and new fish, whether the target is perch, zander or pike. If you want to keep it simple, a classic Myran spinner still works very well and has probably caught more pike in Ringsjöarna than many of today’s modern baits.',
    ],
  },
  satoftasjon: {
    description:
      'Part of the Ringsjö system, with depths down to about 17 metres – especially interesting for zander, perch and pike.',
    bestSeason: 'April–October',
    access:
      'Fishing from the bank and from a boat. Part of Ringsjön FVOF – the same fishing permit covers the rest of Ringsjöarna.',
    imageAlt: 'Illustrative image of Sätoftasjön, modified with AI.',
    content: [
      'Sätoftasjön is part of the Ringsjö system and connects with Östra Ringsjön. It is not the largest part of the system, but it is well worth a visit, not least because some of Ringsjön’s deepest water is here, down to about 17 metres. That makes the lake especially interesting if you want to target zander.',
      'Perch are a common catch in Sätoftasjön, and in spring they often move into the shallower bays where the water warms first. The fishing can then be very good with smaller jigs in natural colours. In summer you often find the fish along reed edges, drop-offs and areas where baitfish gather.',
      'For anyone targeting zander, Sätoftasjön is one of the most interesting areas in the Ringsjö system. In summer the zander often hold deep, and both vertical jigging and trolling work very well. Calm evenings and nights can be especially rewarding, and it is not unusual for the bigger fish to be caught then.',
      'Pike are found through much of the lake and like to hunt along reed beds, drop-offs and the transitions between shallow and deep water. Pike fishing is usually at its best in autumn, and larger jigs, jerkbaits and other baits fished slowly can be very effective. When the water is at its warmest in summer, handle pike gently and return them as quickly as possible.',
      'What makes Sätoftasjön so interesting is the mix of deep water and shallow bays. There is a real chance of perch, zander and pike, and the lake suits both someone exploring a new water and someone targeting a specific species.',
    ],
  },
  dagstorpssjon: {
    description:
      'A popular water near Höör with good access from the bank. Perch are active along the reed edges, and pike hunt there too.',
    bestSeason: 'March–November',
    access: 'Good parking, and bank fishing along much of the lake. There is an accessible jetty.',
    imageAlt: 'Illustrative image of Dagstorpssjön, modified with AI.',
    content: [
      'Dagstorpssjön lies just outside Höör and is one of the most visited waters in the area. The lake is a comfortable size to explore on foot along the shore, with clear features such as reeds, jetties and natural bays.',
      'Perch are active through most of the season. The reed edges in the northern part of the lake are especially productive in spring and early summer. Light spinning tackle with small jigs and spinners works well.',
      'Rainbow trout are stocked during the put-and-take season and draw many families and beginners. Morning hours and cooler water give the best chance. Powerbait, spinners and small flies are proven choices.',
      'Pike are present in good numbers and often hunt close to reeds and jetties. Evening fishing with surface baits can produce good follows in summer.',
    ],
  },
  tjornarpssjon: {
    description:
      'A smaller but rewarding lake with clear structure along the shore. A good choice for evening pike and early-spring perch.',
    bestSeason: 'April–September',
    access: 'Tracks along the shore. Parking is limited – come early at weekends.',
    imageAlt: 'Tjörnarpssjön on a summer day',
    content: [
      'Tjörnarpssjön is a smaller lake with surprisingly good fishing. The clear shoreline structure makes the fish easier to find, and the water is often calmer than on the larger lakes in the region.',
      'Perch gather in the shallow bays early in spring. Ice fishing works very well in late winter and early spring when the perch hold shallow. Jigging along the reed edge is productive through the summer.',
      'Pike hunt aggressively along the reed line, especially at dawn and dusk. Spinners and jerkbaits in natural colours are good choices. Surface fishing with buzzbaits can produce spectacular takes on warm summer evenings.',
      'Zander are in the lake but more particular than perch and pike. Vertical jigging in the deeper water towards the middle gives the best chance in high summer.',
    ],
  },
  vaxsjon: {
    description:
      'A quiet water with good bottom structure and reed zones. A solid choice for float fishing and lighter spin fishing from jetties and natural spots.',
    bestSeason: 'May–October',
    access: 'Jetties and natural fishing spots along the western shore. Easy to reach from the parking.',
    imageAlt: 'Vaxsjön on a summer day',
    content: [
      'Vaxsjön is a calm water for anyone who wants a quieter session. The bottom, with sand, gravel and reeds, suits both predators and coarse fish.',
      'Perch are present in good numbers and respond well to float fishing with worm or maggot close to reeds and jetties. Light spin fishing with small jigs also works very well.',
      'Bream are common and can give good catches on the float in summer. Fish shallow with a float close to the reed edge on warm days.',
      'Pike are here, but they are not the water’s main attraction. Evening fishing along the reed line can still produce good fish, especially in autumn.',
    ],
  },
  bosarpasjon: {
    description:
      'A nutrient-rich spring-fed lake southeast of Sösdala, known for its carp fishing and a varied stock of both predators and coarse fish in a quiet Skåne setting.',
    region: 'Hässleholm / Sösdala',
    bestSeason: 'May–October',
    access:
      'A private water with a limited number of day tickets. Fishing from the bank and from a boat – respect the local rules and property boundaries.',
    fishingPermitLabel: 'Permit and rules',
    imageAlt: 'Bosarpasjön on a summer day',
    content: [
      'Bosarpasjön lies just under ten kilometres southeast of Sösdala in Hässleholm municipality. It is a nutrient-rich spring-fed lake with varied structure – shallow reed bays, deeper areas and clear bottom habitats that suit both carp and predators.',
      'Coarse fish dominate the stock, with species such as bream, roach, tench and carp. The lake is especially known for carp fishing, but perch, zander and pike are here too. Float fishing and carp fishing are natural choices when you are looking for larger coarse fish in shallow, weedy areas.',
      'Predator fishing can be rewarding, with spin fishing and vertical jigging for zander and perch. Pike are present but the stock is thin – fish methodically along reed lines and on the transitions between shallow and deep water, especially at dawn and dusk.',
      'A limited number of permits are sold to the public. Day tickets require catch-and-release for predators, and there are specific rules on closed periods and returning fish – always read the current regulations from Bosarpasjön’s fishery association before you fish.',
    ],
  },
  'lokala-avar': {
    name: 'Local rivers and streams',
    description:
      'The smaller waters around Höör and the Ringsjö district offer quiet fishing and surprisingly good perch stocks – often overlooked.',
    region: 'Höör / Ringsjö district',
    bestSeason: 'April–October',
    access: 'Varies by water. Respect private land and the local fishing rules.',
    imageAlt: 'Illustrative image of local rivers and streams, modified with AI.',
    content: [
      'The smaller rivers and streams around Höör and the Ringsjö district are often overlooked, but they can offer fine fishing for anyone who takes the time to explore. The waters have clear current structure, with deeper holes, runs and slower stretches.',
      'Perch hold in the quieter sections and behind natural cover such as trees and stones. Light spin fishing with small jigs and spinners works well. Fish slowly and methodically along the banks.',
      'Pike lie in the deeper holes and at confluences. Jerkbaits and spinners work well, especially in spring and autumn when the water is cooler.',
      'Some of the waters hold trout, especially where colder spring water comes in. Fly fishing with nymphs and small streamers can produce good catches in spring.',
    ],
  },
}

export const creditCopy: Record<string, CreditCopy> = {
  'lokala-avar-hero': { title: 'Local rivers and streams' },
  'solnedgang-ringsjon-hosten-2026': { title: 'Dusk over Ringsjön' },
  'abborre-ringsjon-hosten-2026': { title: 'Perch from Ringsjön' },
  'maskjigg-ringsjon-hosten-2026': { title: 'Soft plastic on a free-rig' },
  'abborre-isfiske-2026': { title: 'Perch on the ice' },
}
