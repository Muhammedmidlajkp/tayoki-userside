import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHead } from '@/components/Prose';

export const metadata: Metadata = { title: 'Exchanges', description: 'Exchanges within 7 days of delivery.', alternates: { canonical: '/exchanges/' } };

export default function Exchanges() {
  return (
    <div className="wrap pb-[var(--section)]">
      <PageHead title="Exchanges" intro="Wrong size? Exchange it within 7 days of delivery." />
      <div className="prose">
        <h2>How to exchange</h2>
        <ul>
          <li>Get in touch within 7 days of delivery with your order number and the size you’d like instead.</li>
          <li>We’ll reply with the next steps.</li>
        </ul>
        <p><Link href="/contact/" className="link">Contact us to start an exchange</Link>.</p>
      </div>
    </div>
  );
}
