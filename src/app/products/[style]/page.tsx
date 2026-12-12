import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductView } from '@/components/product/ProductView';
import { getStyle, styles } from '@/data/products';
import { SITE_URL } from '@/lib/format';

export const dynamicParams = false;
export function generateStaticParams() {
  return styles.map((s) => ({ style: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ style: string }> }): Promise<Metadata> {
  const s = getStyle((await params).style);
  if (!s) return {};
  const first = s.colourways.find((c) => c.images.packshot);
  return {
    title: s.name,
    description: `${s.description} Available in ${s.colourways.length} ${s.colourways.length === 1 ? 'colourway' : 'colourways'}, sizes S to XXL.`,
    alternates: { canonical: `/products/${s.slug}/` },
    openGraph: first ? { images: [{ url: `${SITE_URL}/images/products/${first.images.packshot}-1080.jpg`, width: 1080, height: 1350 }] } : undefined,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ style: string }> }) {
  const style = getStyle((await params).style);
  if (!style) notFound();
  // Real values only: no price/offer until the owner confirms prices (TODO_OWNER), no ratings, no materials.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProductGroup',
    name: style.name,
    description: style.description,
    brand: { '@type': 'Brand', name: 'TAYOKI' },
    url: `${SITE_URL}/products/${style.slug}/`,
    productGroupID: style.slug,
    variesBy: ['https://schema.org/color', 'https://schema.org/size'],
    hasVariant: style.colourways.map((c) => ({
      '@type': 'Product',
      name: `${style.name} — ${c.name}`,
      color: c.name,
      url: `${SITE_URL}/products/${style.slug}/?colour=${c.slug}`,
      ...(c.images.packshot ? { image: `${SITE_URL}/images/products/${c.images.packshot}-1080.jpg` } : {}),
    })),
  };
  return (
    <>
      <ProductView style={style} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
