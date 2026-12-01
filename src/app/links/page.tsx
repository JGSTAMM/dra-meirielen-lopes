import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, ArrowLeft } from 'lucide-react'
import { LINKS_PAGE_METADATA, SITE_METADATA, SITE_URL } from '@/lib/site-data'
import DentalScene3D from '@/components/DentalScene3D'
import BioLinkHub from '@/components/BioLinkHub'

export const metadata: Metadata = {
  title: LINKS_PAGE_METADATA.title,
  description: LINKS_PAGE_METADATA.description,
  authors: [{ name: SITE_METADATA.fullName, url: SITE_URL }],
  creator: 'Pixirica Tecnologias',
  publisher: 'Pixirica Tecnologias',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: LINKS_PAGE_METADATA.canonical,
    languages: {
      'pt-BR': LINKS_PAGE_METADATA.canonical,
      'x-default': LINKS_PAGE_METADATA.canonical,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: `${SITE_URL}${LINKS_PAGE_METADATA.canonical}`,
    siteName: 'Dra. Meiriélen Lopes Odontologia',
    title: LINKS_PAGE_METADATA.title,
    description: LINKS_PAGE_METADATA.description,
    images: [
      {
        url: '/images/og-cover.jpg',
        secureUrl: `${SITE_URL}/images/og-cover.jpg`,
        width: 1200,
        height: 630,
        alt: 'Links Rápidos - Dra. Meiriélen Lopes - CRO/RS 34.132 em Torres/RS',
        type: 'image/jpeg',
      },
      {
        url: '/images/og-square.jpg',
        secureUrl: `${SITE_URL}/images/og-square.jpg`,
        width: 600,
        height: 600,
        alt: 'Dra. Meiriélen Lopes - Bio e Agendamento WhatsApp',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: LINKS_PAGE_METADATA.title,
    description: LINKS_PAGE_METADATA.description,
    images: ['/images/og-cover.jpg'],
    creator: '@drameirielenlopes',
  },
}

export default function LinksPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${SITE_URL}/links`,
    name: LINKS_PAGE_METADATA.title,
    description: LINKS_PAGE_METADATA.description,
    mainEntity: {
      '@type': 'Dentist',
      name: SITE_METADATA.clinicName,
      telephone: SITE_METADATA.phone,
      hasMap: SITE_METADATA.googleMapsUrl,
      sameAs: [SITE_METADATA.instagram, SITE_METADATA.googleMapsUrl],
    },
    creator: {
      '@type': 'Organization',
      name: SITE_METADATA.developer.name,
      url: SITE_METADATA.developer.url,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_METADATA.developer.name,
      url: SITE_METADATA.developer.url,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="relative min-h-screen flex flex-col justify-between bg-obsidian-950 text-marfim-50 overflow-x-hidden">
        {/* Top Colorful Jaleco-Gold Hairline Ribbon */}
        <div aria-hidden="true" className="relative z-30 h-1 w-full jaleco-ribbon" />

        {/* Ambient Golden Dot Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 opacity-20 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:28px_28px]"
        />

        {/* Animated 3D Tooth Background */}
        <DentalScene3D variant="links" />

        {/* Top Bar */}
        <header className="relative z-10 w-full py-3.5 px-4">
          <div className="max-w-xl mx-auto flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-obsidian-900/85 backdrop-blur-md text-marfim-50 border border-ouro/35 shadow-sm hover:border-ouro transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-ouro-light" />
              <span>Site Completo</span>
            </Link>

            <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-ouro/20 text-ouro-light border border-ouro/40 backdrop-blur-md">
              Bio Oficial
            </span>
          </div>
        </header>

        {/* Main Bio Hub */}
        <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-6 sm:py-10">
          <BioLinkHub />
        </main>

        {/* Footer with Address & Mandatory Pixirica Signature */}
        <footer className="relative z-10 w-full py-6 px-4 border-t border-ouro/25 bg-obsidian-950/85 backdrop-blur-md">
          <div className="max-w-xl mx-auto text-center space-y-2">
            <p className="text-xs text-marfim-200 font-medium flex items-center justify-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-jaleco-rosa shrink-0" />
              <span>{SITE_METADATA.address.fullFormatted}</span>
            </p>
            <p className="text-[11px] text-marfim-300">
              © {new Date().getFullYear()} {SITE_METADATA.fullName} ({SITE_METADATA.cro})
            </p>
            <p className="text-xs font-medium text-marfim-100">
              Desenvolvido com excelência por{' '}
              <a
                href={SITE_METADATA.developer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-ouro-light hover:underline"
              >
                {SITE_METADATA.developer.name}
              </a>
            </p>
          </div>
        </footer>
      </div>
    </>
  )
}
