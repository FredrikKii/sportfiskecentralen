# Internationell SEO-granskning

Granskning av Sportfiskecentralens fem språk (sv, en, de, da, nl) den 11 december 2026. Svenska URL:er är oförändrade. Inga nya paket har lagts till.

## Så är sajten byggd

Sajten är en Vite- och React-app. Språket styrs av URL:en: svenska utan prefix, övriga språk med `/en`, `/de`, `/da` och `/nl`. Översättningarna ligger som överlägg på det svenska innehållet och saknad text faller tillbaka till svenska. Internlänkar skrivs som svenska sökvägar och skrivs om till aktivt språk i `LocaleLink` och `InlineText`.

Det som redan stämde:

- Unika, delbara URL:er med språkkoderna sv, en, de, da och nl.
- Befintliga svenska sökvägar (`/fiskevatten`, `/rapporter`, `/guider`) är kvar.
- Direktlänkar fungerar i produktion genom Vercels omskrivning till `index.html`, och React Router tar sedan rätt sida.
- Språkväxlaren byter språk på samma undersida och sparar valet. Bara startsidan följer ett sparat språk. Webbläsarens språk och besökarens land styr inte omdirigering.
- Hreflang i klienten och i `sitemap.xml` pekar på samma sida på alla språk, inklusive en självreferens och `x-default` mot svenska.
- Canonical i klienten är självrefererande per språk, inte pekande mot svenska.
- `robots.txt` tillåter hela sajten och pekar på `https://sportfiskecentralen.se/sitemap.xml`. Nya rapporter, guider och vatten kommer med automatiskt, eftersom sitemapen byggs från datakällorna.
- Sjönamn, produktnamn och fångstfakta översätts inte bort. Myran, Nedworm, dropbite, Westin Shadteez, Buster Jerk och Powerbait står kvar.

## Identifierade problem

### Critical

Statisk HTML var alltid den svenska startsidans title, description, canonical och Open Graph. Övriga språk och undersidor sattes först i `useEffect` efter att JavaScript körts. Google kan köra skript, men långsammare och mindre tillförlitligt. Bing, Slack och flera sociala crawlers läser den första HTML-filen. Det är den viktigaste SEO-bristen i en flerspråkig SPA.

### High

- `og:url` byggdes från `window.location.origin`. På en förhandsvisning eller en annan värd skilde den sig från canonical, som redan använde produktionsadressen.
- En saknad rapport, guide eller sjö, och 404-sidan, kunde ändå få hreflang mot adresser som inte finns. För en okänd rapport vann dessutom detaljsidans metadata över 404-texten.
- `/artiklar` skickades vidare bara i webbläsaren. En sökmotor som inte kör JavaScript såg ingen 301.
- Google Analytics skickade två `page_view` vid första laddningen: en från `gtag` när mätningen startade, och en från sidnavigeringen.
- Språkmenyns länkar monterades bara när menyn var öppen, så de fanns inte i HTML förrän ett klick.

### Medium

- `og:image:alt` i den statiska mallen var svensk på alla språk.
- Nederländska kallade fiskekort för *visvergunning*, som på nederländska ligger närmare det nationella fiskekortet än en sjös fiskekort.
- Alt-texten för Tjörnarpssjön stavade sjön `Tjörnarpasjön`.
- All översättningstext ligger i samma JavaScript-fil (cirka 541 kB, 163 kB gzip). Det är inte en egen request per språk.
- Vattenbilderna `dagstorpssjon-sommar`, `sätoftasjön` och `backocha` är 2,6–3,6 MB. Det är äldre bildvikt, inte en följd av språken, men det påverkar LCP.

### Low

- Strukturerad data fanns bara som `BlogPosting` på höstrapporten från Ringsjön. Övriga rapporter, startsidan och sjösidorna hade inget schema, trots att sidan visar titel, datum, författare eller plats.
- Det finns ingen brödsmulestig, bara en länk tillbaka. `BreadcrumbList` skulle beskriva något sidan inte visar.
- Tyska använder ordet *Session* på några ställen. Predatorfiskare använder det, men *Angeleinheit* eller *Ausflug* är tydligare för en del läsare. Inget fakta ändrades.

## Genomförda förbättringar

URL:erna är desamma. Bygget skriver nu, efter Vite, en egen `index.html` per publicerad sida (170 sidor). Filen innehåller rätt `lang`, title, description, keywords, canonical, hreflang för sv, en, de, da, nl och x-default, Open Graph, Twitter Card och JSON-LD. JavaScript-paketet är oförändrat i beteende och tar över head när sidan har laddats, så klientnavigering fortfarande stämmer.

- Canonical och `og:url` är absoluta produktionsadresser och självrefererande. Översatta sidor canonicaliseras inte till svenska.
- 404 och saknade poster får `noindex` och ingen hreflang.
- JSON-LD: `WebSite` på startsidan, `BlogPosting` på varje rapport, `Place` på varje sjö. `inLanguage` följer sidans språk. Inga koordinater eller brödsmulor har hittats på.
- Permanenta redirects i `vercel.json` från `/artiklar` till rapporterna, på svenska och på varje språkprefix. `trailingSlash: false` samlar `/de/` och `/de` till varianten utan avslutande snedstreck.
- Språkmenyn är riktiga länkar även när den är stängd (`hidden`).
- GA4 startar utan automatisk sidvisning. Appen skickar en `page_view`, med parametern `content_language` (`sv`, `en`, `de`, `da` eller `nl`). Samtycket och mät-id `G-MHVJB7W8B6` är oförändrade.
- Nederländska fiskekort kallas nu *vispas* / *dagpas*. Sjönamnen är kvar.

## Ändrade filer

- `src/seo/pages.ts`, `src/seo/html.ts`, `src/seo/seo.test.ts` – gemensam beskrivning av title, canonical, hreflang och schema, plus testerna.
- `scripts/prerender-html.ts`, `package.json` – prerender i bygget och `npm test`.
- `src/hooks/usePageMeta.ts` – produktions-URL, noindex, ett JSON-LD-block.
- `src/pages/Home.tsx`, `ReportDetail.tsx`, `WaterDetail.tsx`, `GuideDetail.tsx`, `NotFound.tsx`.
- `src/utils/analytics.ts`, `src/components/GoogleAnalytics.tsx`, `src/components/CookieBanner.tsx`.
- `src/components/LanguageSwitcher.tsx`.
- `src/data/waterSeo.ts`, `src/data/waters.ts` – sjönamn och beskrivning på ett ställe, rättad alt-text.
- `src/i18n/nl.ts`, `src/i18n/extra-messages.ts`.
- `src/config/site.ts` – säker läsning av sajtadressen även utanför Vite.
- `vercel.json`, `tsconfig.json`, `public/sitemap.xml` (omgenererad, samma 170 adresser).

## Testresultat

Inget lint-skript finns i projektet.

- `npm test`: 12 tester, alla gröna. De täcker routing och språkbyte för start, rapport, guide och sjö, ömsesidig hreflang, självrefererande canonical, HTML-head, sitemap, robots, saknade översättningar och att sjönamn och produktnamn står kvar.
- `tsc --noEmit`: grön.
- `npm run build`: grön. Sitemap 170 URL:er. Prerender skrev 170 HTML-filer. Stickprov: tysk rapport har `lang="de"`, tysk title och description, canonical mot `/de/berichte/abborrfiske-ringsjon-hosten-2026`, hreflang till alla fem språk plus x-default mot den svenska rapporten, och `BlogPosting` med `inLanguage` `de`. Svensk rapport canonicaliseras fortfarande till `/rapporter/abborrfiske-ringsjon-hosten-2026`.

## Kvarstående problem

- Unika delningsbilder (rapportens hero) sätts när JavaScript körs, eftersom Vite ger bilderna hashade filnamn. Den statiska HTML:en använder sajtens gemensamma `og-image.png`. Google som kör skript ser den specifika bilden. En crawler som inte kör skript ser standardbilden.
- Översättningarna laddas inte separat per språk. Att dela upp dem kräver asynkron laddning och ett tomt tillstånd. Det har inte gjorts, för att undvika en blinkning av svensk text.
- De tre stora PNG-bilderna är kvar.
- Enstaka tyska formuleringar (*Session*) kan putsas senare utan att fakta ändras.
- Search Console och GA4 kan inte verifieras härifrån. Se nedan.

## Manuella kontroller efter deployment

1. Öppna en publicerad tysk rapport och välj Visa källa, inte bara inspektera DOM. Title, canonical och hreflang ska vara tyska respektive peka på alla språk innan sidans skript har körts.
2. Ladda om `/en/waters/ringsjoarna`, `/da/rapporter/...` och `/nl/verslagen/...` direkt. Ingen svensk title i källan, och sidan ska inte hoppa till startsidan.
3. Byt språk på en rapport, en sjö och en guide, på smal och bred skärm. Adressen ska byta prefix och behålla samma id.
4. Besök `/artiklar/abborrfiske-ringsjon-hosten-2026` och `/de/artiklar/abborrfiske-ringsjon-hosten-2026`. Svaret ska vara 301, inte en JavaScript-omdirigering.
5. I GA4 DebugView: en sidvisning per navigering, och parametern `content_language`. Registrera den som händelsebaserad anpassad dimension om den ska synas i rapporter.
6. Kontrollera att cookie-nej fortfarande blockerar GA4.

## Rekommenderade åtgärder i Google Search Console

En domänegenskap, eller en URL-prefix-egenskap på `https://sportfiskecentralen.se/`, täcker alla språk. Separata egenskaper per språk behövs inte. Googles gamla inställning för internationell inriktning finns inte kvar. Hreflang är signalen.

1. Skicka in `https://sportfiskecentralen.se/sitemap.xml` på nytt efter deploy.
2. URL-inspektion på den svenska Ringsjö-rapporten, plus en `/en`, `/de`, `/da` och `/nl`-variant. Bekräfta att Google ser rätt canonical och att hreflang-paren är ömsesidiga.
3. Inspektera den gamla `/artiklar`-adressen och kontrollera att den redovisas som en permanent omdirigering till `/rapporter`.
4. Begär indexering för startsidan och höstrapporten på varje språk efter att källan ser rätt ut. Indexera inte 404-sidor.
5. Låt bli geografiska eller webbläsarbaserade omdirigeringar. De skulle krocka med hreflang och med det sparade språkvalet, som bara gäller startsidan.
