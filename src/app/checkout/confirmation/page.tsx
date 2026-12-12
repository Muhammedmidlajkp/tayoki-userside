'use client';
import Link from 'next/link';
import { useShop } from '@/lib/store';
import { formatINR } from '@/lib/format';
import { STORE } from '@/data/products';

export default function ConfirmationPage() {
  const order = useShop((s) => s.lastOrder);
  return (
    <div className="wrap py-[var(--section)] grid gap-6 justify-items-start max-w-3xl">
      <p className="small muted">{order ? `Order ${order.id}` : 'Order'}</p>
      <h1 className="display h1">Thank you{order ? `, ${order.name.split(' ')[0]}` : ''}.</h1>
      {order ? (
        <div className="grid gap-4 lead">
          <p>
            {order.items} {order.items === 1 ? 'knit' : 'knits'}, {formatINR(order.total)}, {order.pay === 'cod' ? 'cash on delivery' : 'paid online'}.
          </p>
          <p className="small border border-[var(--line-strong)] p-4 bg-[var(--bone)] text-[var(--ink)]">
            This was a demo order. Payments and order emails aren’t connected yet, so nothing was charged and nothing will be sent to {order.email}.
          </p>
          <p className="small">Once the store is live: {STORE.dispatch.toLowerCase()}, {STORE.delivery.toLowerCase()}.</p>
        </div>
      ) : (
        <p className="lead">There’s no recent order on this device.</p>
      )}
      <Link href="/shop/" className="btn mt-4">Continue shopping</Link>
    </div>
  );
}
