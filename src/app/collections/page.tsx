import type { Metadata } from 'next';
import Link from 'next/link';
import { Img } from '@/components/Img';
import { Swatch } from '@/components/ui';
import { collections, getVariant, productHref, styles } from '@/data/products';

export const metadata: Metadata = {
  title: 'Collections',
  description: 'Floral jacquard, leopard jacquard, knit polos and colour block: the four TAYOKI collections.',
  alternates: { canonical: '/collections/' },
};

export default function CollectionsPage() {
  return (
    <div className="wrap pt-10 lg:pt-16 pb-[var(--section)]">
      <h1 className="display h1 mb-12 lg:mb-20">Collections</h1>
      <ul className="grid gap-y-[var(--section)]">
        {collections.map((c, i) => {
          const v = getVariant(c.cover.style, c.cover.colour)!;
          const colourways = styles.filter((s) => s.collection === c.slug).flatMap((s) => s.colourways.map((colour) => ({ style: s, colour })));
          const flip = i % 2 === 1;
          return (
            <li key={c.slug} className="grid gap-8 lg:grid-cols-12 items-center">
              <Link href={`/collections/${c.slug}/`} tabIndex={-1} aria-hidden="true" className={`grid grid-cols-2 gap-[2px] lg:col-span-7 ${flip ? 'lg:col-start-6 lg:order-2' : ''}`}>
                <span className="plate ratio-45 block">{v.colour.images.packshot && <Img name={v.colour.images.packshot} alt="" sizes="(min-width: 1024px) 29vw, 50vw" priority={i === 0} />}</span>
                <span className="plate ratio-45 block">{v.colour.images.detail && <Img name={v.colour.images.detail} alt="" sizes="(min-width: 1024px) 29vw, 50vw" />}</span>
              </Link>
              <div className={`lg:col-span-4 ${flip ? 'lg:col-start-1 lg:order-1' : 'lg:col-start-9'}`}>
                <h2 className="display h2">{c.name}</h2>
                <p className="h-sans mt-5">{c.line}</p>
                <p className="lead mt-5">{c.intro}</p>
                <ul className="flex flex-wrap -ml-2.5 mt-6" aria-label={`${colourways.length} ${colourways.length === 1 ? 'colourway' : 'colourways'}`}>
                  {colourways.map((x) => (
                    <li key={x.colour.slug}>
                      <Link href={productHref(x.style.slug, x.colour.slug)} className="swatch-btn" aria-label={x.colour.name}>
                        <Swatch colours={x.colour.swatch} size={20} />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={`/collections/${c.slug}/`} className="link font-medium inline-flex items-center min-h-[var(--tap)] mt-4">
                  Shop {c.name.toLowerCase()} ({colourways.length})
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
