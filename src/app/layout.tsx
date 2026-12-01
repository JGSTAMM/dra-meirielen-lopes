import type { Metadata, Viewport } from 'next'
import './globals.css'
import { SITE_METADATA, SITE_URL } from '@/lib/site-data'

export const viewport: Viewport = {
  themeColor: '#0B0A09',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  applicationName: 'Dra. Meiriélen Lopes Odontologia',
  authors: [{ name: SITE_METADATA.fullName, url: SITE_URL }],
  generator: 'Next.js',
  keywords: [
    'Dentista em Torres RS',
    'Odontopediatra em Torres RS',
    'Dra Meiriélen Lopes',
    'Tia Meiri dentista Torres',
    'Aparelho na infância Torres RS',
    'Harmonização orofacial Torres RS',
    'Preenchimento labial Torres RS',
    'Botox Torres RS',
    'Clareamento dental Torres RS',
    'Dentista para crianças com autismo TEA Torres',
    'Laserterapia odontológica Torres',
    'Scanner intraoral 3D Torres',
  ],
  creator: 'Pixirica Tecnologias',
  publisher: 'Pixirica Tecnologias',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
    languages: {
      'pt-BR': '/',
      'x-default': '/',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE_URL,
    siteName: 'Dra. Meiriélen Lopes Odontologia',
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: [
      {
        url: '/images/og-cover.jpg',
        secureUrl: `${SITE_URL}/images/og-cover.jpg`,
        width: 1200,
        height: 630,
        alt: 'Dra. Meiriélen Lopes (CRO/RS 34.132) - Dentista, Odontopediatra e Harmonização Orofacial em Torres/RS',
        type: 'image/jpeg',
      },
      {
        url: '/images/og-square.jpg',
        secureUrl: `${SITE_URL}/images/og-square.jpg`,
        width: 600,
        height: 600,
        alt: 'Dra. Meiriélen Lopes - Odontopediatria, Ortodontia e Harmonização em Torres/RS',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: ['/images/og-cover.jpg'],
    creator: '@drameirielenlopes',
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  other: {
    'geo.region': SITE_METADATA.geo.region,
    'geo.placename': SITE_METADATA.geo.placename,
    'geo.position': `${SITE_METADATA.geo.latitude};${SITE_METADATA.geo.longitude}`,
    ICBM: `${SITE_METADATA.geo.latitude}, ${SITE_METADATA.geo.longitude}`,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-obsidian-950 text-marfim-50 selection:bg-ouro selection:text-obsidian-950">
        {children}
      </body>
    </html>
  )
}
