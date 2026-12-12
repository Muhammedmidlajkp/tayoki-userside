import type { MetadataRoute } from 'next';
import { collections, styles } from '@/data/products';
import { SITE_URL } from '@/lib/format';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', 'shop/', 'collections/', 'our-story/', 'size-guide/', 'shipping/', 'exchanges/', 'contact/'];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}/${p}` })),
    ...collections.map((c) => ({ url: `${SITE_URL}/collections/${c.slug}/` })),
    ...styles.map((s) => ({ url: `${SITE_URL}/products/${s.slug}/` })),
  ];
}
