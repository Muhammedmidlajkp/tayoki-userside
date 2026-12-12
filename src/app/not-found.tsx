import Link from 'next/link';
import { Img } from '@/components/Img';

export default function NotFound() {
  return (
    <div className="wrap py-[var(--section)] grid gap-10 md:grid-cols-12 items-center">
      <div className="md:col-span-6 grid gap-6 justify-items-start">
        <h1 className="display h1">This page has unravelled.</h1>
        <p className="lead">The link may be old or mistyped. The knits are all still here.</p>
        <div className="flex flex-wrap gap-6 items-center">
          <Link href="/shop/" className="btn">Shop the knits</Link>
          <Link href="/" className="link font-medium">Go to the home page</Link>
        </div>
      </div>
      <div className="md:col-span-4 md:col-start-9 plate ratio-45"><Img name="04-detail" alt="" sizes="(min-width: 768px) 33vw, 100vw" /></div>
    </div>
  );
}
