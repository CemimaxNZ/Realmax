import { siteConfig } from '@/lib/content';

export function createMetadata({
  title,
  description,
  path
}: {
  title: string;
  description?: string;
  path?: string;
}) {
  const fullTitle = title.includes(siteConfig.name) ? title : `${title} | ${siteConfig.name}`;
  const url = path ? new URL(path, siteConfig.siteUrl).toString() : siteConfig.siteUrl;

  return {
    title: fullTitle,
    description: description ?? siteConfig.description,
    metadataBase: new URL(siteConfig.siteUrl),
    alternates: {
      canonical: url
    },
    openGraph: {
      title: fullTitle,
      description: description ?? siteConfig.description,
      url,
      siteName: siteConfig.name,
      locale: 'en_NZ',
      type: 'website',
      images: ['/opengraph-image']
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: description ?? siteConfig.description,
      images: ['/twitter-image']
    }
  };
}

