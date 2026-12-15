import { artworks, isInSeries, type Artwork } from './artworks'

export type CollectionSlug = 'signature-works' | 'pop-glasses' | 'wanted' | 'f1-motorsport' | 'panda-zen' | 'toon-clash'

export interface Collection {
  slug: CollectionSlug
  name: string
  seoTitle: string
  description: string
  intro: string
  includes: (artwork: Artwork) => boolean
  order?: number[]
}

const signatureWorkIds = [8, 10, 11, 12, 7, 6, 5, 13, 9, 14]
const toonClashIds = [33, 30, 32, 31, 26, 27]
// "Wanted…" titles that are not Wanted works: 34 (Pop Glasses), 31 Monza (F1 + Toon Clash only).
const wantedExcludedIds = [34, 31]

export const collections: Collection[] = [
  {
    slug: 'signature-works',
    name: 'Signature Works',
    seoTitle: "Signature Works | Kinetic Pop Art Portraits by Fabian PhiL",
    description:
      'Explore signature works by Dubai-based French contemporary artist Fabian PhiL, including layered portraits, Pop Art icons and kinetic plexiglass artworks.',
    intro:
      "A curated selection of works that define Fabian PhiL’s visual language—from the first layered experiments to expressive portraits, pop icons and large triptychs.",
    includes: (artwork) => signatureWorkIds.includes(artwork.id),
    order: signatureWorkIds,
  },
  {
    slug: 'pop-glasses',
    name: 'Pop Glasses',
    seoTitle: "Pop Art Glasses Portraits | Original Kinetic Art, Dubai",
    description:
      'Pop art portraits with fluorescent glasses: Angelina Jolie, Emma Stone, Gigi Hadid, Beyoncé and more, on layered plexiglass that shifts as you move. Original 1/1 works by Fabian PhiL, Dubai.',
    intro:
      "Pop Glasses is one of Fabian PhiL’s most recognisable visual languages, combining expressive portraiture, fluorescent colour and layered movement that changes with the viewer. The series includes Hollywood actresses Angelina Jolie, Emma Stone and Lucy Liu, alongside models Gigi Hadid and Kate Upton.",
    includes: (artwork) => isInSeries(artwork, 'Pop glasses Collection'),
  },
  {
    slug: 'wanted',
    name: 'Wanted',
    seoTitle: "Mugshot Pop Art | Wanted Celebrity Portraits by Fabian PhiL",
    description:
      'Celebrity mugshot pop art: Brad Pitt, Woody Allen, Steve McQueen, Hrithik Roshan and more, as Wanted portraits on layered plexiglass that change as you move. Original 1/1 works, Dubai.',
    intro:
      "Wanted brings together Fabian PhiL’s portrait and mugshot language, combining expressive faces, text and humorous or provocative titles that turn each subject into a character.",
    includes: (artwork) =>
      (isInSeries(artwork, 'Mugshot Collection') || artwork.title.startsWith('Wanted')) &&
      !isInSeries(artwork, 'Panda Pop Collection') &&
      !wantedExcludedIds.includes(artwork.id),
  },
  {
    slug: 'f1-motorsport',
    name: 'F1 / Motorsport',
    seoTitle: "F1 Pop Art | Original Leclerc & Senna Paintings | Fabian PhiL",
    description:
      'Original F1 pop art by Dubai-based artist Fabian PhiL: Charles Leclerc in Monaco and Monza, Ayrton Senna, hand-painted on layered plexiglass that moves as you walk past. Unique 1/1 works.',
    intro:
      "Fabian PhiL’s Formula 1 (F1) and motorsport works translate racing personalities and visual culture into layered pop compositions that shift with the viewer.",
    includes: (artwork) => isInSeries(artwork, 'F1 Collection'),
    order: [32, 31, 4],
  },
  {
    slug: 'panda-zen',
    name: 'Panda / Zen',
    seoTitle: "Panda Pop Art | Original Zen Panda Paintings | Fabian PhiL",
    description:
      'Panda artworks by Fabian PhiL: playful panda imagery and zen landscapes on layered plexiglass, a quieter counterpoint to his portrait practice.',
    intro:
      "The Panda / Zen works bring a quieter, playful counterpoint to Fabian PhiL’s portrait practice, combining panda imagery, layered depth, calm landscapes and pop-art humour.",
    includes: (artwork) => isInSeries(artwork, 'Panda Pop Collection'),
  },
  {
    slug: 'toon-clash',
    name: 'Toon Clash',
    seoTitle: "Toon Clash | Pop Art & Cartoon Art by Fabian PhiL",
    description:
      'Toon Clash by Fabian PhiL: pop portraits meeting cartoon characters, combining paint and digital design printed across layered acrylic sheets.',
    intro:
      "Toon Clash brings together portraits, cartoons and pop-cultural references in layered compositions built around humour, confrontation and movement.",
    includes: (artwork) => toonClashIds.includes(artwork.id),
    order: toonClashIds,
  },
]

export function findCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug)
}

export function collectionArtworks(collection: Collection): Artwork[] {
  const members = artworks.filter(collection.includes)
  const order = collection.order
  if (!order) return members
  const rank = (id: number) => (order.includes(id) ? order.indexOf(id) : order.length)
  return [...members].sort((a, b) => rank(a.id) - rank(b.id))
}

export function collectionsForArtwork(artwork: Artwork): Collection[] {
  return collections.filter((collection) => collection.includes(artwork))
}
