'use client';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@/lib/query';
import { shopVariants } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';

export default function SearchPage() {
  const params = useQuery();
  const router = useRouter();
  const initial = params.get('q') ?? '';
  const [q, setQ] = useState(initial);
  useEffect(() => setQ(initial), [initial]);
  const term = q.trim().toLowerCase();
  const results = useMemo(
    () => (term.length < 2 ? [] : shopVariants.filter(({ style, colour }) => `${style.name} ${colour.name} ${style.collection} ${style.type}`.toLowerCase().includes(term))),
    [term]
  );
  return (
    <div className="wrap pt-10 lg:pt-16 pb-[var(--section)]">
      <h1 className="display h1 mb-10">Search</h1>
      <form role="search" className="max-w-xl" onSubmit={(e) => { e.preventDefault(); router.replace(`/search/?q=${encodeURIComponent(q)}`, { scroll: false }); }}>
        <label htmlFor="q" className="sr-only">Search knits</label>
        <input id="q" type="search" className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try ‘floral’, ‘polo’ or ‘navy’" autoComplete="off" />
      </form>
      <p className="small muted mt-6 mb-10" aria-live="polite">
        {term.length < 2 ? 'Type at least two letters.' : `${results.length} ${results.length === 1 ? 'result' : 'results'} for “${q.trim()}”`}
      </p>
      {results.length > 0 && <><h2 className="sr-only">Results</h2><div className="grid-products">{results.map((v) => <ProductCard key={v.colour.sku} v={v} />)}</div></>}
    </div>
  );
}
