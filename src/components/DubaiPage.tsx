import React from 'react'
import Image from 'next/image'
import { MapPin } from 'lucide-react'
import { artworks } from '@/data/artworks'
import LocaleLink from '@/components/LocaleLink'
import type { Locale } from '@/i18n/locales'
import { frenchArtwork } from '@/i18n/fr/content'
import { artworkPriceLabel } from '@/lib/price'
import { NOOR_MAPS_URL, STUDIO_AREA_MAPS_URL, STUDIO_VISIT_WHATSAPP } from '@/lib/locations'
import { PRICE_WHATSAPP } from '@/lib/whatsapp'

const featuredIds = [9, 36, 8, 17, 3, 12]

export type DubaiCopy = {
  heading: string
  lead: string
  intro: string
  seeHeading: string
  onShow: string
  galleryArea: string
  directions: string
  studio: string
  studioArea: string
  studioNote: string
  studioWhatsapp: string
  areaMap: string
  worksHeading: string
  allArtworks: string
  priceCopy: { priceOnRequest: string; sold: string; priceFormat: string; noorEnquire: string }
  collectHeading: string
  collectText: string
  steps: { title: string; text: string }[]
  abroadHeading: string
  abroadText: string
  shownHeading: string
  exhibitions: { title: string; place: string; date: string }[]
  allExhibitions: string
  aboutHeading: string
  aboutText: string
  enquire: string
  enquireHref: string
  aboutLink: string
}

export const englishDubaiCopy: DubaiCopy = {
  heading: 'Contemporary art in Dubai',
  lead: 'Pop art that moves, painted in Dubai by French artist Fabian PhiL.',
  intro:
    'Each work is built from two layers of plexiglass, the front layer painted. As you walk past, the portrait shifts and its expression changes, so no photograph can fully show it. That is why the best way to discover the work is in person, in Dubai.',
  seeHeading: 'Where to see the work in Dubai',
  onShow: 'On show',
  galleryArea: 'Jumeirah 2, Dubai',
  directions: 'Get directions',
  studio: 'Studio',
  studioArea: 'Umm Suqeim 1, near Al Manara Road',
  studioNote: 'Dubai · visits by appointment',
  studioWhatsapp: 'WhatsApp to visit',
  areaMap: 'Area map',
  worksHeading: 'Available in Dubai',
  allArtworks: 'All artworks →',
  priceCopy: {
    priceOnRequest: 'Price upon inquiry',
    sold: 'SOLD',
    priceFormat: 'AED {amount} · ≈ USD {usd}',
    noorEnquire: 'At Noor Royal Gallery · price on request',
  },
  collectHeading: 'Buying art in Dubai',
  collectText:
    'Collect directly from the artist, with no middleman, or through Noor Royal Gallery for the works on show there.',
  steps: [
    { title: 'Choose a work', text: 'Every original is a unique 1/1. Prices are shown on each artwork page.' },
    { title: 'See it in person', text: 'At Noor Royal Gallery, Jumeirah 2, or at the studio in Umm Suqeim 1 by appointment.' },
    { title: 'Collect', text: 'Wood frame and signed certificate of authenticity included. Delivery within Dubai is arranged with the artist.' },
  ],
  abroadHeading: 'Collectors in France and Europe',
  abroadText:
    'Works travel. Originals are shipped internationally by DHL; a recent work was delivered to a collector in Zurich, Switzerland. Packing, delivery time and cost are confirmed with you before you buy.',
  shownHeading: 'Exhibited in Dubai',
  exhibitions: [
    { title: 'Noor Royal Gallery', place: 'Jumeirah 2', date: 'March – December 2026' },
    { title: 'Beyond the Gaze', place: 'Alliance Française Dubai', date: '30 September – 14 October 2026' },
    { title: 'DIFC Art Night 2025', place: 'Dubai International Financial Centre', date: 'January 2025' },
    { title: 'World Art Dubai 2024', place: 'Dubai World Trade Centre', date: 'May 2024' },
  ],
  allExhibitions: 'All exhibitions →',
  aboutHeading: 'About the artist',
  aboutText:
    'Fabian PhiL is a French artist based in Dubai. Since his first layered work in 2011, he has created pop art that moves: portraits of film stars, racing drivers, musicians and icons, including Sheikh Zayed bin Sultan Al Nahyan, where two painted layers realign as the viewer moves.',
  enquire: 'Enquire on WhatsApp →',
  enquireHref: PRICE_WHATSAPP,
  aboutLink: 'About Fabian PhiL →',
}

const label = 'text-[11px] tracking-[0.16em] uppercase text-gray-500'
const link = 'inline-flex items-center text-xs tracking-[0.18em] uppercase text-gray-900 border-b border-gray-900 pb-0.5 hover:text-gray-600 hover:border-gray-600 transition-colors'

export default function DubaiPage({ locale = 'en', copy = englishDubaiCopy }: { locale?: Locale; copy?: DubaiCopy }) {
  const works = featuredIds
    .map((id) => artworks.find((artwork) => artwork.id === id))
    .filter((artwork): artwork is NonNullable<typeof artwork> => Boolean(artwork && artwork.available))

  return (
    <div className="min-h-screen bg-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl mb-14">
          <h1 className="text-xs tracking-[0.24em] uppercase text-gray-900 mb-6">{copy.heading}</h1>
          <p className="text-2xl md:text-3xl font-light text-gray-900 leading-snug mb-6">{copy.lead}</p>
          <p className="text-base text-gray-600 font-light leading-relaxed">{copy.intro}</p>
        </header>

        <section aria-labelledby="see" className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <h2 id="see" className="sr-only">{copy.seeHeading}</h2>
          <div className="border border-gray-200 p-6">
            <p className={`${label} mb-3`}>{copy.onShow}</p>
            <p className="text-lg text-gray-900 font-light">Noor Royal Gallery</p>
            <p className="text-gray-600 font-light mb-4">{copy.galleryArea}</p>
            <a href={NOOR_MAPS_URL} target="_blank" rel="noopener noreferrer" className={link}>
              <MapPin size={14} strokeWidth={1.5} className="mr-1.5" aria-hidden="true" />
              {copy.directions}
            </a>
          </div>
          <div className="border border-gray-200 p-6">
            <p className={`${label} mb-3`}>{copy.studio}</p>
            <p className="text-lg text-gray-900 font-light">{copy.studioArea}</p>
            <p className="text-gray-600 font-light mb-4">{copy.studioNote}</p>
            <div className="flex flex-wrap gap-6">
              <a href={STUDIO_VISIT_WHATSAPP[locale]} target="_blank" rel="noopener noreferrer" className={link}>
                {copy.studioWhatsapp}
              </a>
              <a href={STUDIO_AREA_MAPS_URL} target="_blank" rel="noopener noreferrer" className={link}>
                <MapPin size={14} strokeWidth={1.5} className="mr-1.5" aria-hidden="true" />
                {copy.areaMap}
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="works" className="mb-20">
          <div className="flex items-end justify-between gap-6 mb-8">
            <h2 id="works" className="text-xs tracking-[0.24em] uppercase text-gray-900">{copy.worksHeading}</h2>
            <LocaleLink locale={locale} route="gallery" className={link}>
              {copy.allArtworks}
            </LocaleLink>
          </div>
          <ul className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {works.map((artwork) => {
              const fr = locale === 'fr' ? frenchArtwork(artwork.id) : undefined
              return (
                <li key={artwork.id}>
                  <LocaleLink locale={locale} route="artwork" options={{ id: artwork.id }} className="group block">
                    <div className="relative aspect-square bg-gray-50 overflow-hidden mb-3">
                      <Image
                        src={artwork.cardImage ?? artwork.image}
                        alt={fr?.imageAlt ?? artwork.imageAlt ?? `${artwork.title}, layered plexiglass artwork by Fabian PhiL`}
                        fill
                        sizes="(min-width: 1024px) 33vw, 50vw"
                        className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    </div>
                    <p className="text-sm text-gray-900">{artwork.title}</p>
                    <p className="text-xs text-gray-500 font-light">
                      {fr?.size ?? artwork.size} · {artworkPriceLabel(artwork, locale, copy.priceCopy)}
                    </p>
                  </LocaleLink>
                </li>
              )
            })}
          </ul>
        </section>

        <section aria-labelledby="collect" className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-4">
            <h2 id="collect" className="text-xs tracking-[0.24em] uppercase text-gray-900 mb-4">{copy.collectHeading}</h2>
            <p className="text-gray-600 font-light leading-relaxed">{copy.collectText}</p>
          </div>
          <ol className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {copy.steps.map((step, index) => (
              <li key={step.title}>
                <p className={`${label} mb-2`}>{index + 1}</p>
                <p className="text-gray-900 mb-1">{step.title}</p>
                <p className="text-sm text-gray-600 font-light leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="abroad" className="max-w-3xl mb-20 border-l-2 border-gray-900 pl-6">
          <h2 id="abroad" className="text-xs tracking-[0.24em] uppercase text-gray-900 mb-3">{copy.abroadHeading}</h2>
          <p className="text-base text-gray-600 font-light leading-relaxed">{copy.abroadText}</p>
        </section>

        <section aria-labelledby="shown" className="mb-20">
          <h2 id="shown" className="text-xs tracking-[0.24em] uppercase text-gray-900 mb-6">{copy.shownHeading}</h2>
          <ul className="divide-y divide-gray-100 border-y border-gray-100">
            {copy.exhibitions.map((item) => (
              <li key={item.title} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-4">
                <span className="text-gray-900">{item.title}</span>
                <span className="text-sm text-gray-500 font-light">
                  {item.place} · {item.date}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4">
            <LocaleLink locale={locale} route="exhibitions" className={link}>
              {copy.allExhibitions}
            </LocaleLink>
          </p>
        </section>

        <section className="max-w-3xl">
          <h2 className="text-xs tracking-[0.24em] uppercase text-gray-900 mb-4">{copy.aboutHeading}</h2>
          <p className="text-base text-gray-600 font-light leading-relaxed mb-8">{copy.aboutText}</p>
          <div className="flex flex-col sm:flex-row gap-5 sm:gap-10">
            <a href={copy.enquireHref} target="_blank" rel="noopener noreferrer" className={link}>
              {copy.enquire}
            </a>
            <LocaleLink locale={locale} route="about" className={link}>
              {copy.aboutLink}
            </LocaleLink>
          </div>
        </section>
      </div>
    </div>
  )
}
