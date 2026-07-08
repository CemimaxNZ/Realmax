import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/content';

const routes = ['', '/about', '/services', '/projects', '/why-realmax', '/contact', '/careers', '/blog'];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: new URL(route, siteConfig.siteUrl).toString(),
    lastModified: new Date()
  }));
}

