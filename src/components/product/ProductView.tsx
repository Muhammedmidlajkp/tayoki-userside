'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useQuery } from '@/lib/query';
import { Heart, Minus, Plus } from 'lucide-react';
import { Img } from '../Img';
import { ProductCard } from '../ProductCard';
import { Accordion, Overlay, Price, SizeSelector, Swatch } from '../ui';
import { SizeGuideTable } from './SizeGuide';
import { useShop } from '@/lib/store';
import { allVariants, getCollection, getVariant, isAvailable, STORE, type Style } from '@/data/products';

export function ProductView({ style }: { style: Style }) {
  const params = useQuery();
  const router = useRouter();
  const path = usePathname();
  const v = getVariant(style.slug, params.get('colour'))!;
  const { colour } = v;
  const id = `${style.slug}/${colour.slug}`;
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');
  const [guide, setGuide] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const buyRef = useRef<HTMLButtonElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(1);
  const imageCount = colour.images.packshot ? 1 + [colour.images.detail, ...colour.images.crops].filter(Boolean).length : 1;
  const onGalleryScroll = () => {
    const el = galleryRef.current;
    if (el && el.scrollWidth > el.clientWidth) setSlide(Math.round(el.scrollLeft / el.clientWidth) + 1);
  };
  const add = useShop((s) => s.add);
  const wished = useShop((s) => s.wishlist.includes(id));
  const toggleWish = useShop((s) => s.toggleWish);
  const viewed = useShop((s) => s.viewed);
  const recent = useShop((s) => s.recent);
  const collection = getCollection(style.collection)!;
  const selected = colour.sizes.find((s) => s.label === size);
  const soldOut = selected ? !isAvailable(selected) : false;

  useEffect(() => {
    viewed(id);
    setSize(null);
    setError('');
  }, [id, viewed]);

  useEffect(() => {
    // Show the sticky bar only once the in-page Add to bag button has scrolled above the viewport.
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = buyRef.current;
      setShowBar(!!el && el.getBoundingClientRect().bottom < 0);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  const addToBag = () => {
    if (!size) {
      setError('Choose a size first.');
      document.getElementById('size-group')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      (document.querySelector('#size-group [role=radio]') as HTMLElement | null)?.focus();
      return;
    }
    add(style.slug, colour.slug, size, qty);
  };

  const selectColour = (slug: string) => router.replace(`${path}?colour=${slug}`, { scroll: false });

  const completeLook = allVariants.filter((x) => x.style.slug !== style.slug && x.colour.images.packshot).filter((_, i) => i % 2 === 0).slice(0, 4);
  const alsoLike = style.colourways.filter((c) => c.slug !== colour.slug).map((c) => ({ style, colour: c }));
  const recentVariants = recent
    .filter((r) => r !== id)
    .map((r) => getVariant(r.split('/')[0], r.split('/')[1]))
    .filter((x): x is NonNullable<typeof x> => !!x)
    .slice(0, 4);

  return (
    <>
      <div className="wrap pt-6 lg:pt-10 pb-[var(--section)] pdp-page">
        <nav aria-label="Breadcrumb" className="small muted mb-6">
          <ol className="flex flex-wrap gap-2">
            <li><Link href="/shop/">Shop</Link> <span aria-hidden="true">/</span></li>
            <li><Link href={`/collections/${collection.slug}/`}>{collection.name}</Link> <span aria-hidden="true">/</span></li>
            <li aria-current="page" className="text-[var(--ink)]">{style.name}</li>
          </ol>
        </nav>
        <div className="pdp">
          <div className="pdp-media relative">
            <div className="pdp-gallery" aria-label="Product images" tabIndex={0} ref={galleryRef} onScroll={onGalleryScroll}>
              {colour.images.packshot ? (
                <>
                  <div className="plate ratio-45 wide"><Img name={colour.images.packshot} alt={`${style.name} in ${colour.name}, front, laid flat`} sizes="(min-width: 960px) 58vw, 100vw" priority /></div>
                  {[colour.images.detail, ...colour.images.crops].filter((x): x is string => !!x).map((n, i) => (
                    <div key={n} className="plate ratio-45">
                      <Img name={n} alt={`${['Close-up of the knit', 'Collar and ribbing', 'Sleeve and cuff', 'Hem'][i] ?? 'Detail'}: ${style.name} in ${colour.name}`} sizes="(min-width: 960px) 29vw, 100vw" />
                    </div>
                  ))}
                </>
              ) : (
                <div className="plate ratio-45 wide soon">
                  <p>
                    <span className="h-sans block mb-2">{colour.photoNote}</span>
                    <span className="small">We’re photographing this colourway. You can still order it, or choose another colour.</span>
                  </p>
                </div>
              )}
            </div>
            {imageCount > 1 && (
              <p className="show-sm absolute right-3 bottom-3 bg-[var(--paper)] px-2 py-1 small tabular-nums" aria-live="polite">
                {slide} / {imageCount}
              </p>
            )}
          </div>

          <div className="pdp-info">
            <div className="pdp-sticky grid gap-7">
              <div>
                <h1 className="display text-[clamp(2.5rem,1.8rem+2.4vw,3.5rem)] leading-[1]">{style.name}</h1>
                <p className="mt-3 muted">{colour.name}</p>
                <p className="mt-4 text-[1.125rem]"><Price value={style.price} /></p>
              </div>

              <div>
                <p className="small mb-2"><span className="font-medium">Colour:</span> {colour.name}</p>
                <div role="radiogroup" aria-label="Colour" className="flex flex-wrap -ml-2.5">
                  {style.colourways.map((c) => (
                    <button key={c.slug} type="button" role="radio" aria-checked={c.slug === colour.slug} aria-label={c.name} className="swatch-btn" onClick={() => selectColour(c.slug)}>
                      <Swatch colours={c.swatch} size={26} />
                    </button>
                  ))}
                </div>
              </div>

              <div id="size-group">
                <div className="flex justify-between items-baseline mb-2">
                  <p className="small font-medium" id="size-label">Size{size ? `: ${size}` : ''}</p>
                  <button type="button" className="small link min-h-[var(--tap)]" onClick={() => setGuide(true)} aria-haspopup="dialog">Size guide</button>
                </div>
                <SizeSelector sizes={colour.sizes} value={size} onChange={(s) => { setSize(s); setError(''); }} describedBy={error ? 'size-error' : undefined} />
                <p id="size-error" role="alert" className="field-error mt-2 empty:hidden">{error}</p>
              </div>

              <div className="buy-row">
                <div className="flex items-center border border-[var(--line-strong)] qty" role="group" aria-label="Quantity">
                  <button type="button" className="icon-btn" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1}><Minus aria-hidden="true" /></button>
                  <span className="w-7 text-center tabular-nums" aria-live="polite">{qty}</span>
                  <button type="button" className="icon-btn" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(10, q + 1))} disabled={qty >= 10}><Plus aria-hidden="true" /></button>
                </div>
                {soldOut ? (
                  <Link href="/contact/" className="btn buy">Notify me</Link>
                ) : (
                  <button ref={buyRef} type="button" className="btn buy whitespace-nowrap" onClick={addToBag}>Add to bag <span aria-hidden="true">—</span> <Price value={style.price * qty} /></button>
                )}
                <button type="button" className="icon-btn border border-[var(--line-strong)] w-[3.25rem] h-[3.25rem] wish" aria-pressed={wished} aria-label={wished ? 'Remove from wishlist' : 'Save to wishlist'} onClick={() => toggleWish(id)}>
                  <Heart aria-hidden="true" fill={wished ? 'currentColor' : 'none'} />
                </button>
              </div>

              <p className="small muted">{STORE.dispatch}. Free shipping over ₹999.</p>

              <div>
                <Accordion title="Description" open>
                  <p>{style.description}</p>
                  <ul className="mt-3 list-disc pl-5 grid gap-1">
                    {style.details.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                </Accordion>
                <Accordion title="Fabric and care">
                  <p>{style.fabric ?? 'Fabric composition and care instructions are being added.'}</p>
                  {style.care && <p className="mt-2">{style.care}</p>}
                </Accordion>
                <Accordion title="Fit">
                  <p>{style.fit ?? 'A relaxed, boxy shape with short sleeves. Exact measurements for each size are coming to the size guide.'}</p>
                </Accordion>
                <Accordion title="Shipping">
                  <p>{STORE.dispatch}. {STORE.delivery}. Free shipping on orders above ₹999; ₹99 below that.</p>
                </Accordion>
                <Accordion title="Exchanges">
                  <p>{STORE.exchanges}. <Link href="/exchanges/" className="link">How exchanges work</Link>.</p>
                </Accordion>
              </div>
            </div>
          </div>
        </div>
      </div>

      {alsoLike.length > 0 && (
        <section className="wrap pb-[var(--section)]" aria-labelledby="other-colours">
          <h2 id="other-colours" className="h-sans mb-8">Also in {alsoLike.length === 1 ? 'one other colour' : `${alsoLike.length} other colours`}</h2>
          <div className="grid-products">{alsoLike.map((x) => <ProductCard key={x.colour.sku} v={x} showSiblings={false} />)}</div>
        </section>
      )}
      <section className="band-bone section" aria-labelledby="complete-look">
        <div className="wrap">
          <h2 id="complete-look" className="h-sans mb-8">More knits</h2>
          <div className="grid-products">{completeLook.map((x) => <ProductCard key={x.colour.sku} v={x} />)}</div>
        </div>
      </section>
      {recentVariants.length > 0 && (
        <section className="wrap section" aria-labelledby="recent">
          <h2 id="recent" className="h-sans mb-8">Recently viewed</h2>
          <div className="grid-products">{recentVariants.map((x) => <ProductCard key={x.colour.sku} v={x} showSiblings={false} />)}</div>
        </section>
      )}

      <div className="buybar" data-show={showBar} aria-hidden={!showBar} inert={!showBar}>
        <div className="min-w-0">
          <p className="font-medium truncate small">{style.name}</p>
          <p className="small muted truncate">{colour.name}{size ? ` / ${size}` : ''} — <Price value={style.price} /></p>
        </div>
        <button type="button" className="btn shrink-0" onClick={addToBag}>{size ? 'Add to bag' : 'Choose size'}</button>
      </div>

      <Overlay open={guide} onClose={() => setGuide(false)} title="Size guide">
        <SizeGuideTable withDiagram />
      </Overlay>
    </>
  );
}
