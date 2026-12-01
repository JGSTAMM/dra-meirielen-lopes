import { SITE_METADATA, SITE_URL, FAQS, PROCEDURES, Article } from './site-data'

export function generateHomeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}#organization`,
        name: SITE_METADATA.clinicName,
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/icon.png`,
        },
        sameAs: [SITE_METADATA.instagram, SITE_METADATA.googleMapsUrl],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: SITE_METADATA.phone,
          contactType: 'customer service',
          areaServed: ['BR-RS', 'BR-SC'],
          availableLanguage: 'Portuguese',
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE_METADATA.address.street,
          addressLocality: SITE_METADATA.address.city,
          addressRegion: SITE_METADATA.address.state,
          postalCode: SITE_METADATA.address.postalCode,
          addressCountry: SITE_METADATA.address.country,
        },
      },
      {
        '@type': 'Dentist',
        '@id': `${SITE_URL}#dentist`,
        name: SITE_METADATA.clinicName,
        alternateName: [
          'Dra. Meiriélen Lopes',
          'Dra. Meiriélen de Mello Lopes',
          'Tia Meiri Odontopediatra',
          'Dentista Meiriélen Lopes Torres',
        ],
        description: SITE_METADATA.description,
        url: SITE_URL,
        telephone: SITE_METADATA.phone,
        image: `${SITE_URL}/images/og-cover.jpg`,
        logo: `${SITE_URL}/icon.png`,
        priceRange: '$$',
        currenciesAccepted: 'BRL',
        paymentAccepted: 'Dinheiro, Cartão de Crédito, Cartão de Débito, PIX',
        hasMap: SITE_METADATA.googleMapsUrl,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: SITE_METADATA.rating.value,
          reviewCount: SITE_METADATA.rating.count,
          bestRating: 5,
          worstRating: 1,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE_METADATA.address.street,
          addressLocality: SITE_METADATA.address.city,
          addressRegion: SITE_METADATA.address.state,
          postalCode: SITE_METADATA.address.postalCode,
          addressCountry: SITE_METADATA.address.country,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: SITE_METADATA.geo.latitude,
          longitude: SITE_METADATA.geo.longitude,
        },
        areaServed: [
          {
            '@type': 'City',
            name: 'Torres',
            addressRegion: 'RS',
          },
          {
            '@type': 'City',
            name: 'Passo de Torres',
            addressRegion: 'SC',
          },
          {
            '@type': 'AdministrativeArea',
            name: 'Litoral Norte Gaúcho',
          },
          {
            '@type': 'AdministrativeArea',
            name: 'Extremo Sul Catarinense',
          },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
            ],
            opens: '08:00',
            closes: '20:00',
          },
        ],
        sameAs: [SITE_METADATA.instagram, SITE_METADATA.googleMapsUrl],
        founder: {
          '@id': `${SITE_URL}#doctor`,
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Especialidades e Tratamentos Odontológicos e Harmonização Orofacial',
          itemListElement: PROCEDURES.map((p, idx) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'MedicalProcedure',
              name: p.name,
              description: p.description,
            },
            position: idx + 1,
          })),
        },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}#doctor`,
        name: SITE_METADATA.fullName,
        alternateName: ['Dra. Meiriélen Lopes', 'Dra. Meiri', 'Tia Meiri'],
        jobTitle: 'Cirurgiã-Dentista',
        worksFor: {
          '@id': `${SITE_URL}#dentist`,
        },
        identifier: SITE_METADATA.cro,
        description:
          'Cirurgiã-Dentista (CRO/RS 34.132) em Torres/RS, especialista em atendimento humanizado com foco em Odontopediatria lúdica e inclusiva (TEA), Aparelho na Infância, Ortodontia, Harmonização Orofacial, Clareamento e Laserterapia.',
        image: `${SITE_URL}/images/dra-meirielen-avatar.jpg`,
        sameAs: SITE_METADATA.instagram,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        url: SITE_URL,
        name: SITE_METADATA.title,
        description: SITE_METADATA.description,
        inLanguage: 'pt-BR',
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_METADATA.developer.name,
          url: SITE_METADATA.developer.url,
        },
        creator: {
          '@type': 'Organization',
          name: SITE_METADATA.developer.name,
          url: SITE_METADATA.developer.url,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}#faq`,
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  }
}

export function generateArticleJsonLd(article: Article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/artigos/${article.slug}`,
    },
    headline: article.title,
    description: article.description,
    image: `${SITE_URL}/images/og-cover.jpg`,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    inLanguage: 'pt-BR',
    author: {
      '@type': 'Person',
      name: SITE_METADATA.fullName,
      jobTitle: 'Cirurgiã-Dentista',
      identifier: SITE_METADATA.cro,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_METADATA.clinicName,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/icon.png`,
      },
      creator: {
        '@type': 'Organization',
        name: SITE_METADATA.developer.name,
        url: SITE_METADATA.developer.url,
      },
    },
    creator: {
      '@type': 'Organization',
      name: SITE_METADATA.developer.name,
      url: SITE_METADATA.developer.url,
    },
  }
}
