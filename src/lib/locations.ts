import { whatsappHref } from './whatsapp'

function mapsSearch(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

// The studio is shown by area only, never by street address.
export const STUDIO_AREA_MAPS_URL = mapsSearch('Umm Suqeim 1, Dubai')
export const NOOR_MAPS_URL = mapsSearch('Noor Royal Gallery, Jumeirah 2, Dubai')

export const STUDIO_VISIT_WHATSAPP = {
  en: whatsappHref('Hello Fabian, I would like to visit your studio.'),
  fr: whatsappHref('Bonjour Fabian, j’aimerais visiter votre atelier.'),
} as const
