import type { Metadata } from 'next';
import { PageHead } from '@/components/Prose';

export const metadata: Metadata = { title: 'Contact', description: 'Get in touch with TAYOKI about sizing, orders and exchanges.', alternates: { canonical: '/contact/' } };

// TODO_OWNER: real email address, WhatsApp/phone number and business hours.
export default function Contact() {
  return (
    <div className="wrap pb-[var(--section)]">
      <PageHead title="Contact" intro="Questions about sizing, an order or an exchange? We’re happy to help." />
      <div className="prose">
        <p>Our email address and WhatsApp number will be listed here when the store opens.</p>
        <p>For an exchange, include your order number and the size you’d like.</p>
      </div>
    </div>
  );
}
