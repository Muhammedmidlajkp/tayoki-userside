'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Field } from '@/components/ui';
import { LineItem, Summary, FreeShipping } from '@/components/BagDrawer';
import { useShop, useTotals } from '@/lib/store';
import { formatINR } from '@/lib/format';
import { StartWith } from '@/components/suggest/StartWith';

const STATES = ['Select a state', 'Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chandigarh', 'Chhattisgarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'];

type Errors = Partial<Record<'email' | 'phone' | 'name' | 'address' | 'city' | 'pin' | 'state', string>>;

export function CheckoutView() {
  const router = useRouter();
  const lines = useShop((s) => s.lines);
  const placeOrder = useShop((s) => s.placeOrder);
  const t = useTotals();
  const [pay, setPay] = useState<'online' | 'cod'>('online');
  const [errors, setErrors] = useState<Errors>({});

  if (lines.length === 0) {
    return (
      <div className="wrap py-[var(--section)] grid gap-6 justify-items-start">
        <h1 className="display h2">Your bag is empty.</h1>
        <p className="lead">Add a knit or two, then come back to check out.</p>
        <Link href="/shop/" className="btn">Shop the knits</Link>
        <div className="w-full"><StartWith /></div>
      </div>
    );
  }

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? '').trim();
    const er: Errors = {};
    if (!/^\S+@\S+\.\S+$/.test(v('email'))) er.email = 'Enter an email address like name@example.com.';
    const phone = v('phone').replace(/[\s-]/g, '').replace(/^(\+91|91|0)/, '');
    if (!/^[6-9]\d{9}$/.test(phone)) er.phone = 'Enter a 10-digit Indian mobile number.';
    if (!v('name')) er.name = 'Enter your full name.';
    if (!v('address')) er.address = 'Enter your house number and street.';
    if (!v('city')) er.city = 'Enter your town or city.';
    if (!/^[1-9]\d{5}$/.test(v('pin'))) er.pin = 'Enter a 6-digit PIN code.';
    if (!v('state')) er.state = 'Choose your state.';
    setErrors(er);
    const first = Object.keys(er)[0];
    if (first) {
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    placeOrder({ email: v('email'), name: v('name'), pay, total: t.total, items: t.count });
    router.push('/checkout/confirmation/');
  };

  return (
    <form className="wrap pt-8 lg:pt-14 pb-[var(--section)] grid gap-12 lg:grid-cols-12" onSubmit={submit} noValidate>
      <div className="lg:col-span-7 grid gap-12">
        <div>
          <nav aria-label="Breadcrumb" className="small muted mb-4"><Link href="/shop/">Shop</Link> <span aria-hidden="true">/</span> <span className="text-[var(--ink)]">Checkout</span></nav>
          <h1 className="display h2">Checkout</h1>
          <p className="muted mt-3">Checking out as a guest.</p>
          <details className="acc lg:hidden mt-6">
            <summary>
              <span>Order summary ({t.count}) <span className="muted font-normal">· {formatINR(t.total)}</span></span>
              <span className="plus" aria-hidden="true" />
            </summary>
            <div className="acc-body !text-[var(--ink)]">
              <ul>{lines.map((l) => <LineItem key={l.key} line={l} editable={false} />)}</ul>
              <div className="mt-4"><Summary showCoupon={false} /></div>
            </div>
          </details>
        </div>
        <fieldset className="grid gap-5">
          <legend className="h-sans mb-5">1. Contact</legend>
          <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} hint="For your order confirmation." />
          <Field label="Mobile number" name="phone" type="tel" autoComplete="tel" inputMode="tel" error={errors.phone} hint="For delivery updates." />
        </fieldset>
        <fieldset className="grid gap-5">
          <legend className="h-sans mb-5">2. Delivery address</legend>
          <Field label="Full name" name="name" autoComplete="name" error={errors.name} />
          <Field label="House number and street" name="address" autoComplete="address-line1" error={errors.address} />
          <Field label="Area or landmark (optional)" name="address2" autoComplete="address-line2" />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Town or city" name="city" autoComplete="address-level2" error={errors.city} />
            <Field label="PIN code" name="pin" inputMode="numeric" autoComplete="postal-code" maxLength={6} error={errors.pin} />
          </div>
          <Field label="State" name="state" as="select" options={STATES} autoComplete="address-level1" error={errors.state} defaultValue="" />
        </fieldset>
        <fieldset className="grid gap-3">
          <legend className="h-sans mb-5">3. Payment</legend>
          <p className="small border border-[var(--line-strong)] p-4 bg-[var(--bone)]">
            <strong className="font-medium">Demo checkout.</strong> Payments aren’t connected yet, so no money is taken and no order is sent.
          </p>
          <label className="choice">
            <input type="radio" name="pay" value="online" checked={pay === 'online'} onChange={() => setPay('online')} />
            <span><span className="font-medium block">Pay online</span><span className="small muted">UPI, cards and netbanking (coming soon)</span></span>
          </label>
          <label className="choice">
            <input type="radio" name="pay" value="cod" checked={pay === 'cod'} onChange={() => setPay('cod')} />
            <span><span className="font-medium block">Cash on delivery</span><span className="small muted">Pay when your order arrives</span></span>
          </label>
        </fieldset>
        <button className="btn btn-block">{pay === 'cod' ? 'Place order' : `Pay ${formatINR(t.total)}`}</button>
      </div>
      <aside className="lg:col-span-4 lg:col-start-9" aria-labelledby="summary-title">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] grid gap-4">
          <h2 id="summary-title" className="label">Order summary ({t.count})</h2>
          <FreeShipping />
          <ul>{lines.map((l) => <LineItem key={l.key} line={l} editable={false} />)}</ul>
          <Summary />
        </div>
      </aside>
    </form>
  );
}
