import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/zox', '/kiv', '/work-with-us', '/contact', '/privacy', '/terms']
  return pages.map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: 'monthly',
    priority: p === '' ? 1 : p === '/privacy' || p === '/terms' ? 0.3 : 0.8,
  }))
}
