import type { Metadata } from 'next';
import Link from 'next/link';
import { Img } from '@/components/Img';
import { PageHead } from '@/components/Prose';
import { collections, getVariant } from '@/data/products';

export const metadata: Metadata = {
  title: 'Our story',
  description: 'TAYOKI makes knitted T-shirts for warm days: jacquard patterns, ribbed trims and a relaxed, boxy cut.',
  alternates: { canonical: '/our-story/' },
};

export default function OurStory() {
  return (
    <>
      <div className="wrap">
        <PageHead title="Our story" intro="One interesting piece that carries the outfit." />
      </div>
      <div className="wrap grid gap-12 lg:grid-cols-12 pb-[var(--section)]">
        <div className="lg:col-span-5 grid grid-cols-2 gap-[2px] self-start">
          <div className="plate ratio-45 col-span-2"><Img name="03-detail" alt="Close-up of the navy and ivory floral jacquard knit" sizes="(min-width: 1024px) 40vw, 100vw" priority /></div>
          <div className="plate ratio-45"><Img name="07-detail" alt="Close-up of the cream and brown leopard jacquard knit" sizes="(min-width: 1024px) 20vw, 50vw" /></div>
          <div className="plate ratio-45"><Img name="10-detail" alt="Close-up of the cobalt knit with its orange shoulder panel" sizes="(min-width: 1024px) 20vw, 50vw" /></div>
        </div>
        <div className="prose lg:col-span-6 lg:col-start-7">
          <p className="!text-[var(--ink)] text-[1.25rem] leading-relaxed">TAYOKI makes knitted T-shirts for warm days and easy evenings: textured, pattern-led pieces that look considered without trying too hard.</p>
          <h2>The knit is the design</h2>
          <p>Most T-shirts are plain jersey with a print on top. Ours start from the knit. Florals and leopard spots are worked into the fabric as jacquard, stripes run the length of a polo, and colour blocks sit in the panels themselves.</p>
          <p>Collars, cuffs and hems are ribbed, and the shape is relaxed and boxy, so it sits easily over trousers or shorts.</p>
          <h2>Made for warm weather</h2>
          <p>We design for the places we wear them: weekend lunches, beach towns, travel days and dinners that run late. One knit, plain trousers, and you’re dressed.</p>
          <p className="mt-8"><Link href="/shop/" className="btn">Shop the knits</Link></p>
        </div>
      </div>
      <section className="band-bone section" aria-labelledby="four-knits">
        <div className="wrap">
          <h2 id="four-knits" className="display h2 mb-10">The four knits</h2>
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-[var(--gap)]">
            {collections.map((c) => {
              const v = getVariant(c.cover.style, c.cover.colour)!;
              return (
                <li key={c.slug}>
                  <Link href={`/collections/${c.slug}/`} className="group grid gap-3">
                    <span className="plate ratio-45 block bg-[var(--paper)]">{v.colour.images.packshot && <Img name={v.colour.images.packshot} alt="" sizes="(min-width: 1024px) 24vw, 48vw" />}</span>
                    <span className="h-sans group-hover:underline underline-offset-4 decoration-1">{c.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
