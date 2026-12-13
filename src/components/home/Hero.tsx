'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { preload } from 'react-dom';
import { ArrowRight, ArrowDown, Pause, Play } from 'lucide-react';
import meta from '@/data/image-meta.json';
import { asset, formatINR } from '@/lib/format';
import { allVariants, productHref, styles, STORE, type Variant } from '@/data/products';

type Meta = { w: number; h: number; widths: number[] };
const M = meta as unknown as Record<string, Meta>;
const byNum = (n: string) => allVariants.find((v) => v.colour.images.detail === `${n}-detail`) as Variant;

const srcSet = (name: string, ext: string) => M[name].widths.map((w) => `${asset(`/images/products/${name}-${w}.${ext}`)} ${w}w`).join(', ');

/** A real product photo with only its background removed (tools/images/cutout.py). */
function Cutout({ name, alt, sizes, priority, className }: { name: string; alt: string; sizes: string; priority?: boolean; className?: string }) {
  const m = M[name];
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet(name, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(name, 'webp')} sizes={sizes} />
      <img
        src={asset(`/images/products/${name}-640.png`)}
        srcSet={srcSet(name, 'png')}
        sizes={sizes}
        alt={alt}
        width={m.w}
        height={m.h}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
      />
    </picture>
  );
}

const FRONT_SIZES = '(min-width: 960px) 36vw, 66vw';
const BACK_SIZES = '(min-width: 960px) 27vw, 46vw';

export function Hero() {
  const front = byNum('06'); // striped knit polo, cream & bottle green
  const back = byNum('01'); // floral jacquard tee, teal & coral
  const garments = [
    { v: back, name: '01-cut', cls: 'xhero-back', sizes: BACK_SIZES, priority: false },
    { v: front, name: '06-cut', cls: 'xhero-front', sizes: FRONT_SIZES, priority: true },
  ];
  const ticker = [`Free shipping over ${formatINR(STORE.freeShippingOver)}`, STORE.exchanges, STORE.dispatch];
  const colourCount = allVariants.length;

  // LCP: the front garment and the headline font start downloading with the HTML.
  preload(asset('/images/products/06-cut-640.avif'), { as: 'image', type: 'image/avif', imageSrcSet: srcSet('06-cut', 'avif'), imageSizes: FRONT_SIZES, fetchPriority: 'high' });
  preload(asset('/fonts/anton-400.woff2'), { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });

  const root = useRef<HTMLElement>(null);
  const cta = useRef<HTMLAnchorElement>(null);
  const [paused, setPaused] = useState(false);

  // Scroll-linked headline + pointer parallax + magnetic CTA. All off for reduced motion.
  useEffect(() => {
    const el = root.current;
    const btn = cta.current;
    if (!el || !btn) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fine = matchMedia('(pointer: fine)').matches;
    let raf = 0;
    let tx = 0, ty = 0, mx = 0, my = 0;
    const tick = () => {
      raf = 0;
      mx += (tx - mx) * 0.1;
      my += (ty - my) * 0.1;
      const sp = Math.min(1, Math.max(0, window.scrollY / el.offsetHeight));
      el.style.setProperty('--mx', mx.toFixed(4));
      el.style.setProperty('--my', my.toFixed(4));
      el.style.setProperty('--sp', sp.toFixed(4));
      if (Math.abs(tx - mx) > 0.001 || Math.abs(ty - my) > 0.001) kick();
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      kick();
    };
    const onLeave = () => {
      tx = ty = 0;
      kick();
    };
    const onBtnMove = (e: PointerEvent) => {
      const r = btn.getBoundingClientRect();
      btn.style.setProperty('--bx', `${((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1)}px`);
      btn.style.setProperty('--by', `${((e.clientY - r.top - r.height / 2) * 0.32).toFixed(1)}px`);
    };
    const onBtnLeave = () => {
      btn.style.setProperty('--bx', '0px');
      btn.style.setProperty('--by', '0px');
    };
    window.addEventListener('scroll', kick, { passive: true });
    if (fine) {
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      btn.addEventListener('pointermove', onBtnMove);
      btn.addEventListener('pointerleave', onBtnLeave);
    }
    kick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', kick);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      btn.removeEventListener('pointermove', onBtnMove);
      btn.removeEventListener('pointerleave', onBtnLeave);
    };
  }, []);

  return (
    <section ref={root} className="xhero" aria-label="Hero">
      <div className="xhero-stage">
        <div className="xhero-garments">
          {garments.map(({ v, name, cls, sizes, priority }) => (
            <div key={name} className={`xhero-g ${cls}`}>
              <Cutout name={name} sizes={sizes} priority={priority} alt={`${v.style.name} in ${v.colour.name}`} />
              {/* product chip, pinned to a point on the garment (desktop only) */}
              <Link href={productHref(v.style.slug, v.colour.slug)} className="xhero-chip">
                <span className="xhero-chip-name">{v.style.name}</span>
                <span className="xhero-chip-price">{formatINR(v.style.price)}</span>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="wrap xhero-copy">
        <p className="xhero-eyebrow">
          The knit edit — {styles.length} styles, {colourCount} colours
        </p>
        <h1 className="xhero-title">
          <span className="line-mask">
            <span>
              Knit <span className="xhero-accent">loud.</span>
            </span>
          </span>
          <span className="line-mask">
            <span>Wear easy.</span>
          </span>
        </h1>
        <p className="xhero-sub">Jacquard tees and knit polos with the pattern knitted in, not printed.</p>
        <div className="xhero-ctas">
          <Link ref={cta} href="/shop/" className="xhero-btn xhero-btn-primary">
            Shop new arrivals <ArrowRight aria-hidden="true" className="xhero-arrow" />
          </Link>
          <Link href="/collections/" className="xhero-btn xhero-btn-ghost">
            Explore collections
          </Link>
        </div>
      </div>

      <div className="xhero-foot">
        <div className="xhero-ticker" data-paused={paused || undefined}>
          <p className="sr-only">{ticker.join('. ')}.</p>
          <div className="xhero-track" aria-hidden="true">
            {[0, 1].map((copy) => (
              <span key={copy} className="xhero-run">
                {[...ticker, ...ticker].map((t, i) => (
                  <span key={i}>
                    {t}
                    <span className="xhero-dot">•</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
        <button type="button" className="xhero-pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Play scrolling text' : 'Pause scrolling text'}>
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </button>
        <a href="#new-in" className="xhero-scroll">
          Scroll <ArrowDown aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
