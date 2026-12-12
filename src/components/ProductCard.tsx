'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Heart } from 'lucide-react';
import { Img } from './Img';
import { Price, Swatch } from './ui';
import { useShop } from '@/lib/store';
import { productHref, isAvailable, type Variant } from '@/data/products';
import { cx } from '@/lib/format';

export function ProductCard({ v, sizes, priority = false, showSiblings = true, leadWithColour = false }: { v: Variant; sizes?: string; priority?: boolean; showSiblings?: boolean; leadWithColour?: boolean }) {
  const { style, colour } = v;
  const id = `${style.slug}/${colour.slug}`;
  const wished = useShop((s) => s.wishlist.includes(id));
  const toggleWish = useShop((s) => s.toggleWish);
  const add = useShop((s) => s.add);
  const href = productHref(style.slug, colour.slug);
  const label = `${style.name}, ${colour.name}`;
  // The hover close-up is only fetched once someone can actually see it (pointer over or keyboard focus).
  const [wantAlt, setWantAlt] = useState(false);
  const armAlt = () => setWantAlt(true);

  return (
    <article className="card" onPointerEnter={armAlt} onFocus={armAlt}>
      <div className="relative">
        <Link href={href} className="card-media plate ratio-45" aria-label={colour.images.packshot ? label : `${label}, ${colour.photoNote}`}>
          {colour.images.packshot ? (
            <>
              <Img name={colour.images.packshot} alt={`${style.name} in ${colour.name}, laid flat`} sizes={sizes} priority={priority} />
              {wantAlt && colour.images.detail && (
                <span className="alt-img" aria-hidden="true">
                  <Img name={colour.images.detail} alt="" sizes={sizes} />
                </span>
              )}
            </>
          ) : (
            <span className="soon fill small" aria-hidden="true">{colour.photoNote}</span>
          )}
        </Link>
        <button type="button" className="icon-btn card-wish" aria-pressed={wished} aria-label={wished ? `Remove ${label} from wishlist` : `Save ${label} to wishlist`} onClick={() => toggleWish(id)}>
          <Heart aria-hidden="true" fill={wished ? 'currentColor' : 'none'} />
        </button>
        <div className="card-quick" role="group" aria-label={`Quick add ${label}`}>
          <p className="label mb-1.5 text-[0.6875rem]">Quick add</p>
          <div className="size-grid">
            {colour.sizes.map((s) => (
              <button key={s.label} type="button" className="size" disabled={!isAvailable(s)} aria-label={`Add size ${s.label} to bag`} onClick={() => add(style.slug, colour.slug, s.label)}>
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="grid gap-1.5 min-w-0">
        <div className="card-meta">
          <h3 className="card-title">
            <Link href={href}>{leadWithColour ? colour.name : style.name}</Link>
          </h3>
          <Price value={style.price} className="small" />
        </div>
        <p className="small muted">{leadWithColour ? style.name : colour.name}</p>
        {showSiblings && (
          <>
            <ul className="hide-sm flex flex-wrap -ml-2.5 -my-1" aria-label={`${style.colourways.length} colours`}>
              {style.colourways.map((c) => (
                <li key={c.slug}>
                  <Link href={productHref(style.slug, c.slug)} className={cx('swatch-btn')} aria-current={c.slug === colour.slug} aria-label={`${c.name}`}>
                    <Swatch colours={c.swatch} size={20} />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="show-sm flex items-center gap-1.5 small muted">
              <span className="flex gap-1" aria-hidden="true">
                {style.colourways.map((c) => <Swatch key={c.slug} colours={c.swatch} size={12} />)}
              </span>
              {style.colourways.length} {style.colourways.length === 1 ? 'colour' : 'colours'}
            </p>
          </>
        )}
      </div>
    </article>
  );
}
