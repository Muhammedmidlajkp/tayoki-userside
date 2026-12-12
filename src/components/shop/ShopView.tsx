'use client';
import { useMemo, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useQuery } from '@/lib/query';
import { SlidersHorizontal } from 'lucide-react';
import { ProductCard } from '../ProductCard';
import { Img } from '../Img';
import { Overlay, Swatch } from '../ui';
import { collections, COLOUR_FAMILIES, SIZES, shopVariants, type CollectionSlug, type Variant } from '@/data/products';
import { cx, formatINR } from '@/lib/format';

const PRICES = [
  { id: 'under-1800', label: `Under ${formatINR(1800)}`, test: (p: number) => p < 1800 },
  { id: '1800-2000', label: `${formatINR(1800)} – ${formatINR(2000)}`, test: (p: number) => p >= 1800 && p <= 2000 },
  { id: 'over-2000', label: `Over ${formatINR(2000)}`, test: (p: number) => p > 2000 },
];
const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price, low to high' },
  { id: 'price-desc', label: 'Price, high to low' },
  { id: 'name', label: 'Name, A to Z' },
];

const list = (v: string | null) => (v ? v.split(',').filter(Boolean) : []);

export function ShopView({ fixedCollection, heading, intro }: { fixedCollection?: CollectionSlug; heading: string; intro?: string }) {
  const params = useQuery();
  const router = useRouter();
  const path = usePathname();
  const [sheet, setSheet] = useState(false);
  const [cols, setCols] = useState<2 | 3 | 4>(4);

  const sel = {
    style: fixedCollection ? [fixedCollection] : list(params.get('style')),
    colour: list(params.get('colour')),
    size: list(params.get('size')),
    price: list(params.get('price')),
    type: params.get('type'),
    sort: params.get('sort') ?? 'featured',
  };

  const update = (key: string, value: string | null, multi = true) => {
    const p = new URLSearchParams(params.toString());
    if (multi && value) {
      const cur = list(p.get(key));
      const next = cur.includes(value) ? cur.filter((x) => x !== value) : [...cur, value];
      if (next.length) p.set(key, next.join(','));
      else p.delete(key);
    } else if (value) p.set(key, value);
    else p.delete(key);
    const qs = p.toString();
    router.replace(`${path}${qs ? `?${qs}` : ''}`, { scroll: false });
  };
  const clearAll = () => router.replace(path, { scroll: false });

  const items = useMemo(() => {
    let r: Variant[] = shopVariants.filter((v) => {
      if (sel.style.length && !sel.style.includes(v.style.collection)) return false;
      if (sel.type === 'tee' && v.style.type !== 'Knit tee') return false;
      if (sel.type === 'polo' && v.style.type !== 'Knit polo') return false;
      if (sel.colour.length && !sel.colour.some((c) => COLOUR_FAMILIES.find((f) => f.name === c)?.match.includes(v.colour.slug))) return false;
      if (sel.size.length && !sel.size.some((s) => v.colour.sizes.find((x) => x.label === s && (x.stock === null || x.stock > 0)))) return false;
      if (sel.price.length && !sel.price.some((id) => PRICES.find((p) => p.id === id)?.test(v.style.price))) return false;
      return true;
    });
    if (sel.sort === 'price-asc') r = [...r].sort((a, b) => a.style.price - b.style.price);
    if (sel.sort === 'price-desc') r = [...r].sort((a, b) => b.style.price - a.style.price);
    if (sel.sort === 'name') r = [...r].sort((a, b) => `${a.style.name} ${a.colour.name}`.localeCompare(`${b.style.name} ${b.colour.name}`));
    return r;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.toString(), fixedCollection]);

  const active = (fixedCollection ? 0 : sel.style.length) + sel.colour.length + sel.size.length + sel.price.length + (sel.type ? 1 : 0);

  const Filters = (
    <div className="grid gap-8">
      {!fixedCollection && (
        <fieldset>
          <legend className="label mb-3">Style</legend>
          <div className="flex flex-wrap gap-2">
            {collections.map((c) => (
              <button key={c.slug} type="button" className="chip" aria-pressed={sel.style.includes(c.slug)} onClick={() => update('style', c.slug)}>
                {c.name}
              </button>
            ))}
            {sel.type && (
              <button type="button" className="chip" aria-pressed="true" onClick={() => update('type', null, false)}>
                {sel.type === 'tee' ? 'Knit tees' : 'Knit polos'} <span aria-hidden="true">×</span>
              </button>
            )}
          </div>
        </fieldset>
      )}
      <fieldset>
        <legend className="label mb-3">Colour</legend>
        <div className="flex flex-wrap gap-2">
          {COLOUR_FAMILIES.map((f) => (
            <button key={f.name} type="button" className="chip" aria-pressed={sel.colour.includes(f.name)} onClick={() => update('colour', f.name)}>
              <Swatch colours={[f.hex]} size={14} /> {f.name}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="label mb-3">Size</legend>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((s) => (
            <button key={s} type="button" className="chip min-w-[3.25rem] justify-center" aria-pressed={sel.size.includes(s)} onClick={() => update('size', s)}>
              {s}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="label mb-3">Price</legend>
        <div className="flex flex-wrap gap-2">
          {PRICES.map((p) => (
            <button key={p.id} type="button" className="chip" aria-pressed={sel.price.includes(p.id)} onClick={() => update('price', p.id)}>
              {p.label}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );

  return (
    <>
      <div className="wrap pt-10 pb-8 lg:pt-16">
        <h1 className="display h1">{heading}</h1>
        {intro && <p className="lead mt-5">{intro}</p>}
      </div>
      <div className="filterbar">
        <div className="wrap flex items-center justify-between gap-4 min-h-[3.75rem]">
          <div className="flex items-center gap-4">
            <button type="button" className="chip" onClick={() => setSheet(true)} aria-haspopup="dialog">
              <SlidersHorizontal aria-hidden="true" className="w-4 h-4" strokeWidth={1.5} /> Filter{active ? ` (${active})` : ''}
            </button>
            <p className="small muted" aria-live="polite">
              {items.length} {items.length === 1 ? 'knit' : 'knits'}
            </p>
            {active > 0 && (
              <button type="button" className="small link hide-sm" onClick={clearAll}>
                Clear all
              </button>
            )}
          </div>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 small">
              <span className="hide-sm muted">Sort</span>
              <select className="input min-h-[var(--tap)] w-auto py-0 text-[0.875rem]" value={sel.sort} onChange={(e) => update('sort', e.target.value === 'featured' ? null : e.target.value, false)} aria-label="Sort by">
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
            <div className="hide-sm flex items-center" role="group" aria-label="Columns">
              <span className="small muted mr-1">Columns</span>
              {([2, 3, 4] as const).map((n) => (
                <button key={n} type="button" className={cx('icon-btn small', cols === n ? 'font-semibold underline underline-offset-4' : 'muted')} aria-pressed={cols === n} aria-label={`${n} columns`} onClick={() => setCols(n)}>
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="wrap py-10 lg:py-14">
        {items.length === 0 ? (
          <div className="py-20 grid gap-5 justify-items-start">
            <p className="h-sans">No knits match those filters.</p>
            <p className="muted">Remove a filter or two to see more.</p>
            <button type="button" className="btn" onClick={clearAll}>
              Clear filters
            </button>
          </div>
        ) : (
          <>
          <h2 className="sr-only">Products</h2>
          <div className="grid-products" style={{ ['--cols' as string]: cols }}>
            {items.map((v, i) => (
              <ProductCard key={v.colour.sku} v={v} leadWithColour={!!fixedCollection} showSiblings={!fixedCollection} priority={i < 2} sizes={`(min-width: 960px) ${Math.round(100 / cols)}vw, 50vw`} />
            ))}
            {fixedCollection && items.length % cols !== 0 && items[0]?.colour.images.detail && (
              <figure className="fill-tile plate hide-sm" style={{ gridColumn: `span ${cols - (items.length % cols)}` }}>
                <Img name={items[0].colour.images.detail} alt="" sizes="50vw" />
                <figcaption className="h-sans">{collections.find((c) => c.slug === fixedCollection)?.line}</figcaption>
              </figure>
            )}
          </div>
          </>
        )}
      </div>
      <Overlay
        open={sheet}
        onClose={() => setSheet(false)}
        title="Filter"
        kind="sheet"
        footer={
          <div className="flex gap-3">
            <button type="button" className="btn btn-ghost flex-1" onClick={clearAll}>
              Clear all
            </button>
            <button type="button" className="btn flex-1" onClick={() => setSheet(false)}>
              Show {items.length} {items.length === 1 ? 'knit' : 'knits'}
            </button>
          </div>
        }
      >
        {Filters}
      </Overlay>
    </>
  );
}
