import Script from 'next/script';
import { siteConfig } from '@/lib/content';

export function LocalBusinessSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ConstructionBusiness',
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address,
      addressLocality: 'Auckland',
      addressRegion: 'Auckland',
      addressCountry: 'NZ'
    },
    areaServed: 'New Zealand',
    foundingDate: '2015',
    description: siteConfig.description,
    sameAs: []
  };

  return <Script id="local-business-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

