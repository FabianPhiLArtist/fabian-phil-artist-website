import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { isLocale } from '@/i18n/locales'
import { pageMetadata } from '@/i18n/seo'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale: localeParam } = await params
  const locale = isLocale(localeParam) ? localeParam : 'en'
  return pageMetadata({
    locale,
    route: 'dubai',
    title: 'Contemporary Art in Dubai | Fabian PhiL, Dubai Pop Artist',
    description:
      'Original contemporary pop art by Fabian PhiL, a French artist in Dubai: kinetic portraits on layered plexiglass. See them at Noor Royal Gallery, Jumeirah 2, or his Umm Suqeim studio.',
  })
}

export default function DubaiLayout({ children }: { children: ReactNode }) {
  return children
}
