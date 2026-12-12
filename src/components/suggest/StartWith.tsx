'use client';
import { ProductCard } from '../ProductCard';
import { shopVariants } from '@/data/products';

/** A short row of real products for empty states (bag, wishlist, checkout). */
export function StartWith({ title = 'Start with these' }: { title?: string }) {
  return (
    <section aria-labelledby="start-with" className="mt-14">
      <h2 id="start-with" className="h-sans mb-6">{title}</h2>
      <div className="grid-products">
        {shopVariants.slice(0, 4).map((v) => (
          <ProductCard key={v.colour.sku} v={v} sizes="(min-width: 960px) 22vw, 50vw" />
        ))}
      </div>
    </section>
  );
}
