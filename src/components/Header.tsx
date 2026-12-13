'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { Menu, Search, User, Heart, ShoppingBag } from 'lucide-react';
import { Logo } from './Logo';
import { Overlay } from './ui';
import { Img } from './Img';
import { useShop } from '@/lib/store';
import { useQuery } from '@/lib/query';
import { collections, getVariant, STORE, shopVariants, productHref } from '@/data/products';

export const NAV = [
  { href: '/shop/', label: 'Shop' },
  { href: '/shop/?type=tee', label: 'Knit Tees' },
  { href: '/collections/knit-polos/', label: 'Polos' },
  { href: '/collections/', label: 'Collections' },
  { href: '/our-story/', label: 'Our Story' },
];

export function Header() {
  const path = usePathname();
  const query = useQuery();
  const isCurrent = (href: string) => {
    const [p, qs] = href.split('?');
    if (p !== path) return false;
    const want = new URLSearchParams(qs ?? '');
    if (!qs) return !query.get('type');
    return [...want].every(([k, v]) => query.get(k) === v);
  };
  const router = useRouter();
  const lines = useShop((s) => s.lines);
  const wish = useShop((s) => s.wishlist.length);
  const openBag = useShop((s) => s.openBag);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState('');
  // Home: header sits transparent over the hero, then turns solid (with blur) once the page scrolls.
  const home = path === '/';
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!home) return;
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [home]);

  useEffect(() => {
    setMenu(false);
    setSearch(false);
  }, [path]);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (t.length < 2) return [];
    return shopVariants.filter(({ style, colour }) => `${style.name} ${colour.name} ${style.collection} ${style.type}`.toLowerCase().includes(t)).slice(0, 6);
  }, [q]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <p className="announce">
        {STORE.announcement}
      </p>
      <header className="header" data-hero={home ? (scrolled ? 'solid' : 'over') : undefined}>
        <div className="wrap header-inner">
          <div className="flex items-center">
            <button type="button" className="icon-btn show-sm -ml-3" aria-label="Open menu" aria-expanded={menu} onClick={() => setMenu(true)}>
              <Menu aria-hidden="true" />
            </button>
            <nav aria-label="Main" className="nav">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} aria-current={isCurrent(n.href) ? 'page' : undefined}>
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
          <Link href="/" className="header-logo" aria-label="TAYOKI home">
            <Logo height={27} size={480} priority className="header-logo-img" />
          </Link>
          <div className="header-tools -mr-3">
            <button type="button" className="icon-btn" aria-label="Search" aria-expanded={search} onClick={() => setSearch(true)}>
              <Search aria-hidden="true" />
            </button>
            <Link href="/account/" className="icon-btn hide-sm" aria-label="Account">
              <User aria-hidden="true" />
            </Link>
            <Link href="/wishlist/" className="icon-btn" aria-label={`Wishlist, ${wish} saved`}>
              <Heart aria-hidden="true" />
              {wish > 0 && <span className="count" aria-hidden="true">{wish}</span>}
            </Link>
            <button type="button" className="icon-btn" aria-label={`Bag, ${count} ${count === 1 ? 'item' : 'items'}`} onClick={() => openBag(true)}>
              <ShoppingBag aria-hidden="true" />
              {count > 0 && <span className="count" aria-hidden="true">{count}</span>}
            </button>
          </div>
        </div>
      </header>

      <Overlay open={menu} onClose={() => setMenu(false)} title="Menu" side="left">
        <nav aria-label="Mobile">
          <ul className="grid gap-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="display text-[2.5rem] leading-[1.15] block py-1">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="label mt-10 mb-4 muted">Collections</p>
          <ul className="grid grid-cols-2 gap-3">
            {collections.map((c) => {
              const v = getVariant(c.cover.style, c.cover.colour)!;
              return (
                <li key={c.slug}>
                  <Link href={`/collections/${c.slug}/`} className="grid gap-2">
                    <span className="plate ratio-45 block">{v.colour.images.packshot && <Img name={v.colour.images.packshot} alt="" sizes="45vw" />}</span>
                    <span className="small font-medium">{c.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className="grid gap-3 mt-10 small">
            <li><Link href="/account/">Account</Link></li>
            <li><Link href="/shipping/">Shipping</Link></li>
            <li><Link href="/exchanges/">Exchanges</Link></li>
            <li><Link href="/contact/">Contact</Link></li>
          </ul>
        </nav>
      </Overlay>

      <Overlay open={search} onClose={() => setSearch(false)} title="Search">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            router.push(`/search/?q=${encodeURIComponent(q)}`);
          }}
        >
          <label htmlFor="site-search" className="sr-only">
            Search knits
          </label>
          <input id="site-search" data-autofocus className="input" type="search" placeholder="Try ‘leopard’ or ‘green’" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" />
        </form>
        <div aria-live="polite" className="mt-6">
          {q.trim().length >= 2 && (
            <p className="small muted mb-4">
              {results.length} {results.length === 1 ? 'result' : 'results'}
            </p>
          )}
          <ul className="grid gap-4">
            {results.map(({ style, colour }) => (
              <li key={style.slug + colour.slug}>
                <Link href={productHref(style.slug, colour.slug)} className="grid grid-cols-[4rem_1fr] gap-4 items-center">
                  <span className="plate ratio-45 block">{colour.images.packshot && <Img name={colour.images.packshot} alt="" sizes="64px" />}</span>
                  <span>
                    <span className="block font-medium">{style.name}</span>
                    <span className="small muted">{colour.name}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {q.trim().length < 2 && (
            <div className="grid gap-2">
              <p className="small muted mb-2">Popular</p>
              {['Floral', 'Leopard', 'Polo', 'Green', 'Navy'].map((t) => (
                <button key={t} type="button" className="text-left h-sans py-1.5" onClick={() => setQ(t)}>
                  {t}
                </button>
              ))}
            </div>
          )}
        </div>
      </Overlay>
    </>
  );
}
