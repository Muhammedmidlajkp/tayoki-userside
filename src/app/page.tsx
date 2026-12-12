import Link from 'next/link';
import { Img } from '@/components/Img';
import { ProductCard } from '@/components/ProductCard';
import { Swatch } from '@/components/ui';
import { collections, getVariant, shopVariants, productHref, COLOUR_FAMILIES, allVariants } from '@/data/products';

const variantByNum = (n: string) => allVariants.find((v) => v.colour.images.detail === `${n}-detail`)!;

export default function Home() {
  const newIn = shopVariants.filter((v) => v.colour.images.packshot).slice(0, 6);
  const edit = shopVariants.slice(0, 8);
  return (
    <>
      {/* 3. Hero: the knit is the image */}
      <section className="wrap hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title" className="display h1">
            <span className="line-mask"><span>Knit for</span></span>
            <span className="line-mask"><span>warm days.</span></span>
          </h1>
          <p className="lead mt-6">Jacquard tees and knit polos with the pattern knitted in, not printed. Relaxed, boxy shapes finished with ribbed trims.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/shop/" className="btn">Shop the knits</Link>
            <Link href="/collections/" className="link font-medium min-h-[var(--tap)] inline-flex items-center">Explore collections</Link>
          </div>
        </div>
        <div className="hero-media">
          {(() => {
            const main = variantByNum('05');
            return (
              <Link href={productHref(main.style.slug, main.colour.slug)} className="plate ratio-45 hero-main" aria-label={`${main.style.name}, ${main.colour.name}`}>
                <Img name="05-pack" alt={`${main.style.name} in ${main.colour.name}, laid flat`} sizes="(min-width: 960px) 38vw, 64vw" priority />
              </Link>
            );
          })()}
          <div className="hero-side">
            {['07', '03'].map((n) => {
              const v = variantByNum(n);
              return (
                <Link key={n} href={productHref(v.style.slug, v.colour.slug)} className="plate ratio-45" aria-label={`${v.style.name}, ${v.colour.name}`}>
                  <Img name={`${n}-detail`} alt="" sizes="(min-width: 960px) 19vw, 32vw" />
                  <span className="tile-name" aria-hidden="true">{v.colour.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. New in */}
      <section className="wrap pb-[var(--section)]" aria-labelledby="new-in">
        <div className="section-head">
          <h2 id="new-in" className="display h2">New in</h2>
          <Link href="/shop/" className="link font-medium shrink-0">View all knits</Link>
        </div>
        <div className="rail" tabIndex={0} aria-label="New in, scroll sideways">
          {newIn.map((v) => (
            <ProductCard key={v.style.slug + v.colour.slug} v={v} sizes="(min-width: 960px) 22vw, 72vw" />
          ))}
        </div>
      </section>

      {/* 5. Collections */}
      <section className="band-bone section" aria-labelledby="collections">
        <div className="wrap">
          <div className="section-head">
            <h2 id="collections" className="display h2">Four ways to knit a tee</h2>
          </div>
          <ul className="grid gap-[var(--gap)] grid-cols-2 lg:grid-cols-4">
            {collections.map((c) => {
              const v = getVariant(c.cover.style, c.cover.colour)!;
              return (
                <li key={c.slug}>
                  <Link href={`/collections/${c.slug}/`} className="group grid gap-4">
                    <span className="plate ratio-45 block bg-[var(--paper)]">
                      {v.colour.images.packshot && <Img name={v.colour.images.packshot} alt="" sizes="(min-width: 1024px) 24vw, 48vw" />}
                    </span>
                    <span>
                      <span className="h-sans block group-hover:underline underline-offset-4 decoration-1">{c.name}</span>
                      <span className="small muted">{c.line}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 6. The knit */}
      <section className="band-forest on-dark section" aria-labelledby="the-knit">
        <div className="wrap grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 grid grid-cols-[2fr_1fr] gap-[2px]">
            <div className="plate ratio-45"><Img name="05-detail" alt="Close-up of the forest green floral jacquard: beige flowers knitted into the green fabric" sizes="(min-width: 1024px) 26vw, 64vw" /></div>
            <div className="grid grid-rows-2 gap-[2px]">
              <div className="plate"><Img name="11-detail" alt="Close-up of the black, tan and brown leopard jacquard knit" sizes="(min-width: 1024px) 13vw, 32vw" /></div>
              <div className="plate"><Img name="06-hem" alt="The striped knit polo's wide ribbed hem band in bottle green" sizes="(min-width: 1024px) 13vw, 32vw" /></div>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 id="the-knit" className="display h2">Texture, not noise.</h2>
            <div className="mt-8 grid gap-5 lead max-w-[32rem]">
              <p>A jacquard is knitted, not printed. The pattern is built row by row from coloured yarns, so the flower or the spot is part of the fabric rather than sitting on top of it.</p>
              <p>Up close you see the stitch. From across the room you see the pattern. Ribbed collars, cuffs and hems keep the shape clean.</p>
            </div>
            <Link href="/our-story/" className="btn btn-inverse mt-10">Read our story</Link>
          </div>
        </div>
      </section>

      {/* 7. Lookbook / swatch book */}
      <section className="section" aria-labelledby="swatch-book">
        <div className="wrap section-head">
          <div>
            <h2 id="swatch-book" className="display h2">The swatch book</h2>
            <p className="lead mt-4">Every colourway, up close. Pick a texture and shop the piece.</p>
          </div>
        </div>
        <div className="wrap">
          <div className="rail" tabIndex={0} aria-label="Swatch book, scroll sideways">
            {shopVariants
              .filter((v) => v.colour.images.detail)
              .map((v) => (
                <figure key={v.colour.sku} className="grid gap-3">
                  <div className="plate ratio-45"><Img name={v.colour.images.detail!} alt={`Close-up of the ${v.style.name} in ${v.colour.name}`} sizes="(min-width: 960px) 22vw, 72vw" /></div>
                  <figcaption className="flex justify-between gap-4 small">
                    <span><span className="font-medium block">{v.colour.name}</span><span className="muted">{v.style.name}</span></span>
                    <Link href={productHref(v.style.slug, v.colour.slug)} className="link shrink-0 font-medium">Shop the piece</Link>
                  </figcaption>
                </figure>
              ))}
          </div>
        </div>
      </section>

      {/* 8. Shop by colour */}
      <section className="wrap pb-[var(--section)]" aria-labelledby="by-colour">
        <h2 id="by-colour" className="h-sans mb-8">Shop by colour</h2>
        <ul className="flex flex-wrap gap-x-8 gap-y-4">
          {COLOUR_FAMILIES.map((f) => (
            <li key={f.name}>
              <Link href={`/shop/?colour=${encodeURIComponent(f.name)}`} className="inline-flex items-center gap-3 min-h-[var(--tap)] group">
                <Swatch colours={[f.hex]} size={36} />
                <span className="font-medium group-hover:underline underline-offset-4">{f.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 9. The edit */}
      <section className="wrap pb-[var(--section)] hairline pt-[var(--section)]" aria-labelledby="the-edit">
        <div className="section-head">
          <h2 id="the-edit" className="display h2">The edit</h2>
          <Link href="/shop/" className="link font-medium shrink-0">Shop all</Link>
        </div>
        <div className="grid-products">
          {edit.map((v) => (
            <ProductCard key={v.colour.sku} v={v} />
          ))}
        </div>
      </section>
    </>
  );
}
