import Link from 'next/link';
import { Logo } from './Logo';
import { STORE } from '@/data/products';
import { Newsletter } from './Newsletter';

export function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="wrap pt-[var(--section)] pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="display h2 max-w-[18ch]">Knitted tees for warm days and easy evenings.</p>
            <div className="mt-8 max-w-md">
              <Newsletter inverse />
            </div>
          </div>
          <nav aria-label="Footer" className="lg:col-span-6 lg:col-start-7 grid grid-cols-2 sm:grid-cols-3 gap-8 small">
            <div>
              <h2 className="label mb-4">Shop</h2>
              <ul className="grid gap-2.5">
                <li><Link href="/shop/">All knits</Link></li>
                <li><Link href="/collections/floral-jacquard/">Floral jacquard</Link></li>
                <li><Link href="/collections/leopard-jacquard/">Leopard jacquard</Link></li>
                <li><Link href="/collections/knit-polos/">Knit polos</Link></li>
                <li><Link href="/collections/colour-block/">Colour block</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="label mb-4">Help</h2>
              <ul className="grid gap-2.5">
                <li><Link href="/size-guide/">Size guide</Link></li>
                <li><Link href="/shipping/">Shipping</Link></li>
                <li><Link href="/exchanges/">Exchanges</Link></li>
                <li><Link href="/contact/">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="label mb-4">TAYOKI</h2>
              <ul className="grid gap-2.5">
                <li><Link href="/our-story/">Our story</Link></li>
                <li><Link href="/wishlist/">Wishlist</Link></li>
                <li><Link href="/account/">Account</Link></li>
              </ul>
            </div>
          </nav>
        </div>
        <ul className="service mt-[var(--section)] small" aria-label="Delivery and exchanges">
          <li className="pt-6 pb-2 pr-6 border-t border-[var(--line-inverse)]"><strong className="font-medium block mb-1">Free shipping over ₹999</strong><span className="muted">₹99 below that, across India.</span></li>
          <li className="pt-6 pb-2 pr-6 border-t border-[var(--line-inverse)]"><strong className="font-medium block mb-1">{STORE.dispatch}</strong><span className="muted">{STORE.delivery}.</span></li>
          <li className="pt-6 pb-2 pr-6 border-t border-[var(--line-inverse)]"><strong className="font-medium block mb-1">{STORE.exchanges}</strong><Link href="/exchanges/" className="muted underline underline-offset-4">How exchanges work</Link></li>
        </ul>
        <div className="footer-logo mt-16">
          <Logo height={110} size={960} className="max-w-full [&_img]:!h-auto" />
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-4 small muted">
          <p>© {new Date().getFullYear()} TAYOKI. Prices in Indian rupees.</p>
          <p>
            <Link href="/shipping/">Shipping</Link> <span aria-hidden="true">/</span> <Link href="/exchanges/">Exchanges</Link> <span aria-hidden="true">/</span> <Link href="/contact/">Contact</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
