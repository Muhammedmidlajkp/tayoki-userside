'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { Overlay, Price } from './ui';
import { Img } from './Img';
import { useShop, useTotals, type Line } from '@/lib/store';
import { getVariant, productHref } from '@/data/products';
import { formatINR } from '@/lib/format';

export function LineItem({ line, editable = true }: { line: Line; editable?: boolean }) {
  const v = getVariant(line.style, line.colour);
  const setQty = useShop((s) => s.setQty);
  const remove = useShop((s) => s.remove);
  const openBag = useShop((s) => s.openBag);
  if (!v) return null;
  const name = `${v.style.name}, ${v.colour.name}, size ${line.size}`;
  return (
    <li className="grid grid-cols-[5.5rem_1fr] gap-4 py-4 border-b border-[var(--line)]">
      <Link href={productHref(v.style.slug, v.colour.slug)} onClick={() => openBag(false)} className="plate ratio-45 block" tabIndex={-1} aria-hidden="true">
        {v.colour.images.packshot ? <Img name={v.colour.images.packshot} alt="" sizes="88px" /> : <span className="soon fill text-[0.6875rem]">{v.colour.photoNote}</span>}
      </Link>
      <div className="flex flex-col gap-1">
        <div className="flex justify-between gap-3">
          <Link href={productHref(v.style.slug, v.colour.slug)} onClick={() => openBag(false)} className="font-medium leading-snug">
            {v.style.name}
          </Link>
          <Price value={v.style.price * line.qty} className="small" />
        </div>
        <p className="small muted">
          {v.colour.name} / {line.size}
        </p>
        {editable ? (
          <div className="mt-auto flex items-center justify-between">
            <div className="flex items-center border border-[var(--line-strong)]" role="group" aria-label={`Quantity for ${name}`}>
              <button type="button" className="icon-btn" aria-label="Decrease quantity" onClick={() => setQty(line.key, line.qty - 1)}>
                <Minus aria-hidden="true" />
              </button>
              <span className="w-6 text-center small tabular-nums" aria-live="polite">
                {line.qty}
              </span>
              <button type="button" className="icon-btn" aria-label="Increase quantity" onClick={() => setQty(line.key, line.qty + 1)} disabled={line.qty >= 10}>
                <Plus aria-hidden="true" />
              </button>
            </div>
            <button type="button" className="small link min-h-[var(--tap)]" onClick={() => remove(line.key)} aria-label={`Remove ${name}`}>
              Remove
            </button>
          </div>
        ) : (
          <p className="small muted">Qty {line.qty}</p>
        )}
      </div>
    </li>
  );
}

export function Summary({ showCoupon = true }: { showCoupon?: boolean }) {
  const t = useTotals();
  const coupon = useShop((s) => s.coupon);
  const apply = useShop((s) => s.applyCoupon);
  const clear = useShop((s) => s.clearCoupon);
  const [msg, setMsg] = useState('');
  return (
    <div className="grid gap-3 small">
      {showCoupon && (
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const code = String(new FormData(e.currentTarget).get('code') ?? '');
            setMsg(apply(code) ? '' : 'That code isn’t valid. Check the spelling and try again.');
          }}
        >
          <label className="sr-only" htmlFor="coupon">
            Discount code
          </label>
          <input id="coupon" name="code" className="input min-h-[var(--tap)]" placeholder="Discount code" defaultValue={coupon ?? ''} autoComplete="off" aria-describedby={msg ? 'coupon-msg' : undefined} />
          <button className="btn btn-ghost min-h-[var(--tap)] px-5">Apply</button>
        </form>
      )}
      <p id="coupon-msg" role="status" className="field-error empty:hidden">
        {msg}
      </p>
      <dl className="grid grid-cols-[1fr_auto] gap-y-1.5">
        <dt className="muted">Subtotal</dt>
        <dd className="tabular-nums">{formatINR(t.subtotal)}</dd>
        {t.discount > 0 && (
          <>
            <dt className="muted">
              {coupon} (10% off){' '}
              <button type="button" className="link ml-1" onClick={clear}>
                Remove
              </button>
            </dt>
            <dd className="tabular-nums">−{formatINR(t.discount)}</dd>
          </>
        )}
        <dt className="muted">Shipping</dt>
        <dd className="tabular-nums">{t.subtotal === 0 ? '—' : t.shipping === 0 ? 'Free' : formatINR(t.shipping)}</dd>
        <dt className="font-medium pt-2 border-t border-[var(--line)] mt-1">Total</dt>
        <dd className="font-medium pt-2 border-t border-[var(--line)] mt-1 tabular-nums">{formatINR(t.total)}</dd>
      </dl>
    </div>
  );
}

export function FreeShipping() {
  const t = useTotals();
  if (t.subtotal === 0) return null;
  const pct = Math.min(100, ((t.freeOver - t.toFree) / t.freeOver) * 100);
  return (
    <div className="grid gap-2 mb-2">
      <p className="small">{t.toFree > 0 ? `${formatINR(t.toFree)} more for free shipping.` : 'Your order ships free.'}</p>
      <div className="progress" role="progressbar" aria-label="Progress to free shipping" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}>
        <span style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function BagDrawer() {
  const open = useShop((s) => s.bagOpen);
  const openBag = useShop((s) => s.openBag);
  const lines = useShop((s) => s.lines);
  const t = useTotals();
  return (
    <Overlay
      open={open}
      onClose={() => openBag(false)}
      title={`Bag (${t.count})`}
      footer={
        lines.length > 0 && (
          <div className="grid gap-4">
            <Summary />
            <Link href="/checkout/" className="btn btn-block" onClick={() => openBag(false)}>
              Checkout
            </Link>
          </div>
        )
      }
    >
      {lines.length === 0 ? (
        <div className="grid gap-5 py-10">
          <p className="h-sans">Your bag is empty.</p>
          <p className="muted">Start with the floral jacquards: five colourways, knitted in.</p>
          <Link href="/shop/" className="btn justify-self-start" onClick={() => openBag(false)}>
            Shop the knits
          </Link>
        </div>
      ) : (
        <>
          <FreeShipping />
          <ul>{lines.map((l) => <LineItem key={l.key} line={l} />)}</ul>
        </>
      )}
    </Overlay>
  );
}
