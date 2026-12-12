import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHead } from '@/components/Prose';

export const metadata: Metadata = { title: 'Account', robots: { index: false } };

// TODO_OWNER: customer accounts (e.g. Shopify customer accounts) are not set up.
export default function Account() {
  return (
    <div className="wrap pb-[var(--section)]">
      <PageHead title="Account" intro="You can check out as a guest. Customer accounts are on the way." />
      <div className="flex flex-wrap gap-6 items-center">
        <Link href="/wishlist/" className="btn">View your wishlist</Link>
        <Link href="/shop/" className="link font-medium">Shop the knits</Link>
      </div>
    </div>
  );
}
