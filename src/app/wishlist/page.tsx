'use client';
import Link from 'next/link';
import { useShop } from '@/lib/store';
import { getVariant } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { PageHead } from '@/components/Prose';
import { StartWith } from '@/components/suggest/StartWith';

export default function Wishlist() {
  const ids = useShop((s) => s.wishlist);
  const items = ids.map((id) => getVariant(id.split('/')[0], id.split('/')[1])).filter((v): v is NonNullable<typeof v> => !!v);
  return (
    <div className="wrap pb-[var(--section)]">
      <PageHead title="Wishlist" intro={items.length ? `${items.length} saved ${items.length === 1 ? 'knit' : 'knits'}. Saved on this device.` : undefined} />
      {items.length === 0 ? (
        <div className="grid gap-5 justify-items-start">
          <p className="lead">Nothing saved yet. Tap the heart on any knit to keep it here.</p>
          <Link href="/shop/" className="btn">Shop the knits</Link>
          <div className="w-full"><StartWith /></div>
        </div>
      ) : (
        <><h2 className="sr-only">Saved knits</h2><div className="grid-products">{items.map((v) => <ProductCard key={v.colour.sku} v={v} />)}</div></>
      )}
    </div>
  );
}
