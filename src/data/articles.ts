export type ArticleBlock =
  | { type: 'paragraph'; text: string; lead?: boolean }
  | { type: 'heading'; text: string }
  | { type: 'image'; imageKey: string; alt: string; caption: string; creditId?: string }

export interface Article {
  id: string
  title: string
  seoTitle: string
  description: string
  keywords: string[]
  date: string
  location: string
  waterId?: string
  species: string[]
  author: string
  excerpt: string
  imageKey: string
  imageAlt: string
  blocks: ArticleBlock[]
}

export const articles: Article[] = [
  {
    id: 'abborrfiske-ringsjon-hosten-2026',
    title: 'Abborrfisket i Ringsjön – summering av sommaren och hösten 2026',
    seoTitle: 'Abborrfiske i Ringsjön – Hösten 2026',
    description:
      'Höstens abborrfiske i Ringsjön har levererat 20–50 abborrar per pass. Läs om free-rig, heta beten och varför skymningen fiskat bäst.',
    keywords: [
      'Abborrfiske Ringsjön',
      'Free-rig abborre',
      'abborrfiske Skåne',
      'höstfiske abborre',
    ],
    date: '2026-11-03',
    location: 'Ringsjön, Skåne',
    waterId: 'ringsjoarna',
    species: ['Abborre'],
    author: 'Fredrik Eriksson',
    excerpt:
      'Under mina senaste pass i Ringsjön har jag landat 20–50 abborrar, mest i skymningen och mest på free-rig. Toppfisken har stannat på 36 centimeter.',
    imageKey: 'abborre',
    imageAlt: 'Abborre hållen upp framför Ringsjön i kvällsljus',
    blocks: [
      {
        type: 'paragraph',
        lead: true,
        text: 'Hösten har bjudit på riktigt bra mängdfiske efter abborre i Ringsjön. Under mina senaste fiskepass har fångsterna legat på mellan 20 och 50 abborrar per pass, där framför allt skymningen har levererat. Free-rig har varit den klart hetaste metoden.',
      },
      {
        type: 'heading',
        text: 'Skymningen har varit nyckeln',
      },
      {
        type: 'paragraph',
        text: 'En tydlig trend under de senaste passen är att fisket blivit betydligt bättre framåt kvällen. Även under dagar då fisket varit trögt har abborrarna börjat visa större aktivitet när ljuset avtagit.',
      },
      {
        type: 'paragraph',
        text: 'Det har stundtals varit riktigt bra mängdfiske, med många abborrar i storlekar mellan 30 och 36 centimeter.',
      },
      {
        type: 'image',
        imageKey: 'abborre',
        alt: 'Abborre hållen upp framför Ringsjön i kvällsljus',
        caption: 'En av många abborrar från höstens fiskepass i Ringsjön.',
        creditId: 'abborre-ringsjon-hosten-2026',
      },
      {
        type: 'paragraph',
        text: 'Däremot har de större individerna lyst med sin frånvaro. Trots många fångade fiskar har toppnoteringen stannat på 36 centimeter.',
      },
      {
        type: 'heading',
        text: 'Free-rig har dominerat',
      },
      {
        type: 'paragraph',
        text: 'Den metod som fungerat allra bäst för mig under hösten är utan tvekan free-rig efter abborre. Framför allt har olika creature-baits och kräftimitationer levererat, och flera olika färger har fungerat bra.',
      },
      {
        type: 'paragraph',
        text: 'Även **X Zone Ned Zone**, riggad på free-rig istället för en traditionell ned-skalle, har visat sig vara ett riktigt effektivt alternativ.',
      },
      {
        type: 'paragraph',
        text: 'Med free-rig har jag kunnat fiska betena långsamt och nära botten, med tydliga pauser och ett naturligt fall. Huggen har kommit både när betet sjunkit mot botten och när det legat stilla.',
      },
      {
        type: 'heading',
        text: 'Gott om abborre – men var är de stora?',
      },
      {
        type: 'paragraph',
        text: 'Det råder ingen tvekan om att Ringsjön kan bjuda på ett riktigt roligt abborrfiske. Att landa 20–50 fiskar under ett pass är förstås fantastiskt kul, särskilt när många håller en storlek på 30–36 centimeter.',
      },
      {
        type: 'paragraph',
        text: 'Samtidigt återstår jakten på de större abborrarna. Trots att mängdfisket varit väldigt bra har ingen fisk över 36 centimeter kommit upp under de senaste passen.',
      },
      {
        type: 'heading',
        text: 'Inför det fortsatta höstfisket',
      },
      {
        type: 'paragraph',
        text: 'Med höstens resultat i ryggen är min plan att fortsätta utforska Ringsjön och försöka hitta de större individerna. Free-rig kommer definitivt att få fortsatt förtroende, men jag ska också testa andra metoder.',
      },
      {
        type: 'paragraph',
        text: 'En sak är säker: **Ringsjön har levererat ett riktigt underhållande abborrfiske under hösten 2026, och jakten på de större fiskarna fortsätter!**',
      },
    ],
  },
]
