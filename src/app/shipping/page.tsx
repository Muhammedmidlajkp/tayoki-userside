import type { Metadata } from 'next';
import { PageHead } from '@/components/Prose';
import { STORE } from '@/data/products';

export const metadata: Metadata = { title: 'Shipping', description: 'Free shipping across India on orders above ₹999. Dispatched in 1–2 working days, delivered in 3–7 days.', alternates: { canonical: '/shipping/' } };

export default function Shipping() {
  return (
    <div className="wrap pb-[var(--section)]">
      <PageHead title="Shipping" intro="We ship across India." />
      <div className="prose">
        <table className="table mb-10">
          <tbody>
            <tr><th scope="row">Orders above ₹999</th><td>Free</td></tr>
            <tr><th scope="row">Orders up to ₹999</th><td>₹99</td></tr>
            <tr><th scope="row">Dispatch</th><td>1–2 working days</td></tr>
            <tr><th scope="row">Delivery</th><td>3–7 days across India</td></tr>
          </tbody>
        </table>
        <h2>When your order ships</h2>
        <p>{STORE.dispatch}. {STORE.delivery}, depending on your PIN code.</p>
        <p>The free-shipping threshold is checked after any discount code is applied.</p>
      </div>
    </div>
  );
}
