import type { MetadataRoute } from 'next';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/services/', '/projects/', '/our-story/', '/contact/'].map(path => ({ url: `https://suremechanical.com${path}` }));
}
