import { da as daPolicy, de as dePolicy, nl as nlPolicy } from './privacy-extra'
import type { Locale } from './locale'

export type PolicyBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }

export interface PolicySection {
  title: string
  blocks: PolicyBlock[]
}

const sv: PolicySection[] = [
  {
    title: '1. Vem ansvarar för dina uppgifter?',
    blocks: [
      {
        type: 'p',
        text: '{siteName} ({siteUrl}) är personuppgiftsansvarig för den behandling av personuppgifter som sker via denna webbplats.',
      },
      {
        type: 'p',
        text: 'Vid frågor om integritet eller för att utöva dina rättigheter, kontakta oss på [hej@sportfiskecentralen.se](mailto:hej@sportfiskecentralen.se).',
      },
    ],
  },
  {
    title: '2. Vilka uppgifter samlar vi in?',
    blocks: [
      { type: 'p', text: 'Vi samlar endast in personuppgifter när det behövs för att driva sidan:' },
      {
        type: 'ul',
        items: [
          '**Cookies och analys** – om du godkänner cookies använder vi Google Analytics för att förstå hur webbplatsen används (t.ex. vilka sidor som besöks). Ingen analys sker om du avvisar cookies.',
          '**Fiskerapporter** – om du skickar in en rapport via kontaktformuläret kan vi behandla namn, e-postadress, plats, art och rapporttext.',
          '**Nyhetsbrev** – om du anmäler dig till nyhetsbrev behandlar vi din e-postadress för att skicka uppdateringar.',
          '**Teknisk data** – webbläsare och server kan automatiskt logga teknisk information (t.ex. IP-adress) vid besök, särskilt om du godkänner analys-cookies.',
        ],
      },
    ],
  },
  {
    title: '3. Varför behandlar vi uppgifterna?',
    blocks: [
      { type: 'p', text: 'Vi behandlar personuppgifter med följande syften och rättsliga grunder:' },
      {
        type: 'ul',
        items: [
          '**Samtycke** – för analys-cookies (Google Analytics) när du klickar på "Acceptera cookies".',
          '**Berättigat intresse** – för att driva, förbättra och skydda webbplatsen samt hantera inkomna rapporter och frågor.',
          '**Avtal eller förfrågan** – när du själv kontaktar oss eller skickar in en rapport.',
        ],
      },
    ],
  },
  {
    title: '4. Cookies',
    blocks: [
      {
        type: 'p',
        text: 'Vi använder nödvändiga cookies/lokal lagring för att komma ihåg ditt val kring cookies. Analys-cookies via Google Analytics aktiveras endast efter ditt samtycke.',
      },
      {
        type: 'p',
        text: 'Du kan när som helst avvisa analys-cookies genom att rensa webbläsarens localStorage för denna webbplats och ladda om sidan, eller genom att blockera cookies i webbläsaren.',
      },
      {
        type: 'p',
        text: 'Läs mer om Googles behandling i [Googles integritetspolicy](https://policies.google.com/privacy).',
      },
    ],
  },
  {
    title: '5. Hur länge sparar vi uppgifter?',
    blocks: [
      {
        type: 'p',
        text: 'Cookie-val sparas lokalt i din webbläsare tills du rensar den. Analysdata hanteras av Google enligt deras egna lagringsperioder. Uppgifter från fiskerapporter och nyhetsbrev sparas så länge det behövs för att hantera ditt ärende eller din prenumeration, eller tills du ber oss radera dem.',
      },
    ],
  },
  {
    title: '6. Vem delar vi uppgifter med?',
    blocks: [
      {
        type: 'p',
        text: 'Vi säljer inte personuppgifter. Vi kan dela uppgifter med tjänsteleverantörer som hjälper oss driva webbplatsen, i första hand Google (Analytics) när du har gett samtycke. Dessa aktörer behandlar uppgifter enligt avtal och gällande lag.',
      },
    ],
  },
  {
    title: '7. Dina rättigheter',
    blocks: [
      { type: 'p', text: 'Enligt GDPR har du rätt att:' },
      {
        type: 'ul',
        items: [
          'få information om vilka uppgifter vi behandlar om dig',
          'begära rättelse eller radering av uppgifter',
          'invända mot viss behandling',
          'begära begränsning av behandling',
          'i vissa fall få ut dina uppgifter (dataportabilitet)',
          'återkalla samtycke (t.ex. för analys-cookies)',
        ],
      },
      {
        type: 'p',
        text: 'Kontakta oss på [hej@sportfiskecentralen.se](mailto:hej@sportfiskecentralen.se) om du vill utöva dina rättigheter. Du kan också lämna klagomål till Integritetsskyddsmyndigheten (IMY) på [imy.se](https://www.imy.se).',
      },
    ],
  },
  {
    title: '8. Ändringar',
    blocks: [
      {
        type: 'p',
        text: 'Vi kan uppdatera denna policy när webbplatsen utvecklas. Väsentliga ändringar meddelas på sidan och datumet ovan uppdateras.',
      },
    ],
  },
]

const en: PolicySection[] = [
  {
    title: '1. Who is responsible for your data?',
    blocks: [
      {
        type: 'p',
        text: '{siteName} ({siteUrl}) is the controller for the personal data processed through this website.',
      },
      {
        type: 'p',
        text: 'For privacy questions, or to use your rights, contact us at [hej@sportfiskecentralen.se](mailto:hej@sportfiskecentralen.se).',
      },
    ],
  },
  {
    title: '2. What data do we collect?',
    blocks: [
      { type: 'p', text: 'We only collect personal data when it is needed to run the site:' },
      {
        type: 'ul',
        items: [
          '**Cookies and analytics** – if you accept cookies, we use Google Analytics to understand how the website is used (for example which pages are visited). No analytics run if you reject cookies.',
          '**Fishing reports** – if you send a report through the contact form, we may process your name, email address, place, species and the report text.',
          '**Newsletter** – if you sign up for the newsletter, we process your email address so we can send updates.',
          '**Technical data** – the browser and server may automatically log technical information (for example an IP address) when you visit, especially if you accept analytics cookies.',
        ],
      },
    ],
  },
  {
    title: '3. Why do we process the data?',
    blocks: [
      { type: 'p', text: 'We process personal data for the following purposes and legal bases:' },
      {
        type: 'ul',
        items: [
          '**Consent** – for analytics cookies (Google Analytics) when you click "Accept cookies".',
          '**Legitimate interest** – to run, improve and protect the website, and to handle reports and questions that come in.',
          '**Contract or request** – when you contact us yourself or send in a report.',
        ],
      },
    ],
  },
  {
    title: '4. Cookies',
    blocks: [
      {
        type: 'p',
        text: 'We use necessary cookies and local storage to remember your cookie choice. Analytics cookies via Google Analytics are only switched on after you consent.',
      },
      {
        type: 'p',
        text: 'You can reject analytics cookies at any time by clearing this website’s local storage and reloading the page, or by blocking cookies in the browser.',
      },
      {
        type: 'p',
        text: 'Read more about Google’s processing in [Google’s privacy policy](https://policies.google.com/privacy).',
      },
    ],
  },
  {
    title: '5. How long do we keep data?',
    blocks: [
      {
        type: 'p',
        text: 'The cookie choice is stored locally in your browser until you clear it. Analytics data is handled by Google according to their own retention periods. Details from fishing reports and the newsletter are kept for as long as needed to handle your message or subscription, or until you ask us to delete them.',
      },
    ],
  },
  {
    title: '6. Who do we share data with?',
    blocks: [
      {
        type: 'p',
        text: 'We do not sell personal data. We may share data with providers that help us run the website, first of all Google (Analytics) when you have given consent. Those providers process data under contract and applicable law.',
      },
    ],
  },
  {
    title: '7. Your rights',
    blocks: [
      { type: 'p', text: 'Under the GDPR you have the right to:' },
      {
        type: 'ul',
        items: [
          'be told what data we process about you',
          'ask for data to be corrected or deleted',
          'object to certain processing',
          'ask for processing to be restricted',
          'in some cases receive your data (data portability)',
          'withdraw consent (for example for analytics cookies)',
        ],
      },
      {
        type: 'p',
        text: 'Contact us at [hej@sportfiskecentralen.se](mailto:hej@sportfiskecentralen.se) if you want to use your rights. You can also complain to the Swedish Authority for Privacy Protection (IMY) at [imy.se](https://www.imy.se).',
      },
    ],
  },
  {
    title: '8. Changes',
    blocks: [
      {
        type: 'p',
        text: 'We may update this policy as the website develops. Significant changes are noted on the page, and the date above is updated.',
      },
    ],
  },
]

export const privacyCopy: Record<Locale, PolicySection[]> = {
  sv,
  en,
  de: dePolicy,
  da: daPolicy,
  nl: nlPolicy,
}
