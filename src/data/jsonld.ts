// Structured data for both homepages. One builder so the two languages cannot
// drift on facts (address, credentials, rating count).
import { testimonials } from './testimonials';
import { youtubeChannelUrl } from './show';
import { site, type Lang } from '../i18n/ui';

const text = {
  de: {
    person:
      'Ausgebildeter Traumdeuter nach der Aisling-Methode. Arbeitet seit 2011 mit Träumen und deutet sie live in seiner wöchentlichen Sendung, auf Deutsch und Englisch.',
    business:
      'Traumdeutung live, von einem Menschen: Träume einsenden und in der wöchentlichen Sendung gedeutet bekommen. Auf Wunsch als schriftliche Deutung.',
    service: 'Schriftliche Traumdeutung',
    offer: '§19 UStG, keine Umsatzsteuer.',
  },
  en: {
    person:
      'Trained dream interpreter (Aisling Method). Has worked with dreams since 2011 and interprets them live on his weekly show, in German and English.',
    business:
      'Dream interpretation, live, by a real person: send in your dream and have it read on the weekly show. A written interpretation is available on request.',
    service: 'Written dream interpretation',
    offer: 'Small business under §19 UStG, so no VAT is charged.',
  },
};

export function homeJsonLd(lang: Lang) {
  const t = text[lang];
  const home = lang === 'de' ? `${site}/` : `${site}/en/`;
  return [
    {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Person',
          '@id': `${site}/#person`,
          name: 'Mark Anthony Irwin',
          givenName: 'Mark',
          familyName: 'Irwin',
          jobTitle: lang === 'de' ? 'Traumdeuter' : 'Dream interpreter',
          description: t.person,
          image: `${site}/assets/mark-portrait.png`,
          url: home,
          email: 'mark@traum-theater.de',
          telephone: '+4915150317725',
          knowsLanguage: ['de', 'en'],
          hasCredential: [
            {
              '@type': 'EducationalOccupationalCredential',
              credentialCategory: 'certification',
              name: 'Aisling School Channel',
              dateCreated: '2024-12',
              recognizedBy: { '@type': 'Organization', name: 'Aisling School' },
            },
            {
              '@type': 'EducationalOccupationalCredential',
              credentialCategory: 'certification',
              name: 'Aisling-Method — Certified Dream Interpreter',
              dateCreated: '2026-04',
              recognizedBy: { '@type': 'Organization', name: 'Aisling School' },
            },
          ],
          sameAs: ['https://www.provenexpert.com/mark-anthony-irwin/', youtubeChannelUrl].filter(Boolean),
          worksFor: { '@id': `${site}/#business` },
        },
        {
          '@type': 'ProfessionalService',
          '@id': `${site}/#business`,
          name: 'Traumtheater',
          description: t.business,
          ...(youtubeChannelUrl && { sameAs: [youtubeChannelUrl] }),
          image: `${site}/assets/logo.png`,
          url: home,
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Parkstraße 15',
            addressLocality: 'Kempen',
            postalCode: '47906',
            addressCountry: 'DE',
          },
          // Legal contact. Client communication goes to mark@ (Person node).
          email: 'kontakt@traum-theater.de',
          telephone: '+4915150317725',
          priceRange: '€0–€29',
          founder: { '@id': `${site}/#person` },
          areaServed: [
            { '@type': 'Country', name: 'Germany' },
            { '@type': 'Country', name: 'Austria' },
            { '@type': 'Country', name: 'Switzerland' },
          ],
          availableLanguage: ['de', 'en'],
          makesOffer: {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: t.service,
              serviceType: 'Dream interpretation',
              provider: { '@id': `${site}/#person` },
            },
            price: '29.00',
            priceCurrency: 'EUR',
            description: t.offer,
            availability: 'https://schema.org/InStock',
          },
          review: testimonials.slice(0, 3).map(([name, body]) => ({
            '@type': 'Review',
            author: { '@type': 'Person', name },
            reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
            reviewBody: body.replace(/[„“]/g, ''),
          })),
          // Keep in step with ProvenExpert (12 five-star reviews, December 2026).
          aggregateRating: { '@type': 'AggregateRating', ratingValue: '5', reviewCount: '12', bestRating: '5' },
        },
      ],
    },
  ];
}
