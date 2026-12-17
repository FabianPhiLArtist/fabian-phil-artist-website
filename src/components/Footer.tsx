import React from 'react'
import type { Locale } from '@/i18n/locales'
import { englishNavLabels, type NavKey } from '@/i18n/navigation'
import LocaleLink from '@/components/LocaleLink'
import { PRESS_KIT_PDF, PRESS_KIT_PDF_FR, PORTFOLIO_PDF } from '@/lib/downloads'
import { MapPin } from 'lucide-react'
import { NOOR_MAPS_URL, STUDIO_AREA_MAPS_URL, STUDIO_VISIT_WHATSAPP } from '@/lib/locations'

export type FooterCopy = {
  labels: Record<NavKey, string>
  tagline: string
  location: string
  navLabel: string
  studio: string
  studioNote: string
  whatsapp: string
  gallery: string
  directions: string
  dubaiPage: string
  pressKit: string
  portfolio: string
}

const englishCopy: FooterCopy = {
  labels: englishNavLabels,
  tagline: 'Kinetic pop art on layered plexiglass.',
  location: 'Dubai, UAE.',
  navLabel: 'Footer',
  studio: 'Studio · Umm Suqeim 1, Dubai',
  studioNote: 'By appointment',
  whatsapp: 'WhatsApp',
  gallery: 'On show at Noor Royal Gallery, Jumeirah 2',
  directions: 'Directions',
  dubaiPage: 'Contemporary art in Dubai',
  pressKit: 'Press & gallery kit (PDF)',
  portfolio: 'Portfolio (PDF)',
}

const footerKeys: NavKey[] = ['gallery', 'about', 'exhibitions', 'collaborations', 'price-inquiry', 'contact', 'faq']

const Footer = ({ locale, copy = englishCopy }: { locale: Locale; copy?: FooterCopy }) => {
  return (
    <footer className="bg-[#fafafa] border-t border-gray-200 text-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <p className="text-sm tracking-[0.18em] uppercase text-gray-900 mb-3">
              Fabian PhiL
            </p>
            <p className="text-sm font-light text-gray-600 leading-relaxed">
              {copy.tagline}
              <br />
              {copy.location}
            </p>
            <ul className="mt-5 space-y-2 text-sm font-light text-gray-600">
              <li className="flex items-start gap-2">
                <a href={STUDIO_AREA_MAPS_URL} target="_blank" rel="noopener noreferrer" aria-label={copy.studio} className="mt-0.5 text-gray-900 hover:text-gray-500 transition-colors">
                  <MapPin size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <span>
                  {copy.studio} · {copy.studioNote} ·{' '}
                  <a href={STUDIO_VISIT_WHATSAPP[locale === 'fr' ? 'fr' : 'en']} target="_blank" rel="noopener noreferrer" className="text-gray-900 underline underline-offset-2 hover:text-gray-500">
                    {copy.whatsapp}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <a href={NOOR_MAPS_URL} target="_blank" rel="noopener noreferrer" aria-label={copy.gallery} className="mt-0.5 text-gray-900 hover:text-gray-500 transition-colors">
                  <MapPin size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <span>
                  {copy.gallery} ·{' '}
                  <a href={NOOR_MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-gray-900 underline underline-offset-2 hover:text-gray-500">
                    {copy.directions}
                  </a>
                </span>
              </li>
            </ul>
            <div className="mt-5 space-y-2">
              <a
                href="https://instagram.com/fabianphilartist"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-xs tracking-[0.16em] uppercase text-gray-900 hover:text-gray-500 transition-colors"
              >
                Instagram
              </a>
              <LocaleLink
                locale={locale}
                route="contact"
                className="block text-xs tracking-[0.16em] uppercase text-gray-900 hover:text-gray-500 transition-colors"
              >
                {copy.labels.contact}
              </LocaleLink>
              <LocaleLink
                locale={locale}
                route="dubai"
                className="block text-xs tracking-[0.16em] uppercase text-gray-900 hover:text-gray-500 transition-colors"
              >
                {copy.dubaiPage}
              </LocaleLink>
              <a
                href={locale === 'fr' ? PRESS_KIT_PDF_FR : PRESS_KIT_PDF}
                target="_blank"
                rel="noopener"
                className="block text-xs tracking-[0.16em] uppercase text-gray-900 hover:text-gray-500 transition-colors"
              >
                {copy.pressKit}
              </a>
              <a
                href={PORTFOLIO_PDF}
                target="_blank"
                rel="noopener"
                className="block text-xs tracking-[0.16em] uppercase text-gray-900 hover:text-gray-500 transition-colors"
              >
                {copy.portfolio}
              </a>
            </div>
          </div>

          <nav aria-label={copy.navLabel}>
            <ul className="space-y-2">
              {footerKeys.map((key) => (
                <li key={copy.labels[key]}>
                  <LocaleLink
                    locale={locale}
                    route={key}
                    className="text-xs tracking-[0.16em] uppercase text-gray-900 hover:text-gray-500 transition-colors"
                  >
                    {copy.labels[key]}
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200">
          <p className="text-xs tracking-wide text-gray-500">
            © {new Date().getFullYear()} Fabian PhiL
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
