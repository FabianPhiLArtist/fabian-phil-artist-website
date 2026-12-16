import React from 'react'
import { notFound } from 'next/navigation'
import DubaiPage from '@/components/DubaiPage'
import { frenchStaticPage } from '@/i18n/fr/content'
import { frDubaiCopy } from '@/i18n/fr/dubai'

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (locale !== 'fr') {
    return <DubaiPage />
  }
  if (!frenchStaticPage('dubai')) {
    notFound()
  }
  return <DubaiPage locale="fr" copy={frDubaiCopy} />
}
