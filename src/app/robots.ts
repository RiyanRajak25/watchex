import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/'],
        disallow: [
          '/api/',
          '/auth/',
          '/dashboard',
          '/history',
          '/watchlists',
          '/login',
          '/discover?*',
        ],
      },
      {
        userAgent: [
          'AhrefsBot',
          'SemrushBot',
          'Bytespider',
          'MJ12bot',
          'DotBot',
          'GPTBot',
          'CCBot',
          'ClaudeBot',
          'Amazonbot',
          'PetalBot',
        ],
        disallow: '/',
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
