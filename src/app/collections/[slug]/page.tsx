import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ShopView } from '@/components/shop/ShopView';
import { collections, getCollection } from '@/data/products';

export const dynamicParams = false;
export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCollection((await params).slug);
  if (!c) return {};
  return { title: `${c.name} knits`, description: c.intro, alternates: { canonical: `/collections/${c.slug}/` } };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCollection((await params).slug);
  if (!c) notFound();
  return (
    <ShopView fixedCollection={c.slug} heading={c.name} intro={c.intro} />
  );
}
