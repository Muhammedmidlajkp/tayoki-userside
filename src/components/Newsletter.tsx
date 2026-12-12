'use client';
import { useId, useState } from 'react';
import { cx } from '@/lib/format';

// TODO_OWNER: connect an email provider (e.g. Mailchimp, Klaviyo, Shopify Email). Nothing is stored yet,
// so the confirmation only shows the welcome code and never claims the address was saved.
export function Newsletter({ inverse = false }: { inverse?: boolean }) {
  const id = useId();
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle');
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const email = String(new FormData(e.currentTarget).get('email') ?? '');
        setState(/^\S+@\S+\.\S+$/.test(email) ? 'done' : 'error');
      }}
    >
      <label htmlFor={id} className="block font-medium mb-2">
        Letters from TAYOKI, and 10% off your first order
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className={cx('input', inverse && 'border-[var(--line-inverse)] placeholder:text-[var(--paper-60)]')}
          aria-invalid={state === 'error'}
          aria-describedby={`${id}-msg`}
        />
        <button className={cx('btn shrink-0', inverse && 'btn-inverse')}>Sign up</button>
      </div>
      <p id={`${id}-msg`} role="status" className={cx('small mt-2 min-h-[1.5em]', state === 'error' ? 'field-error' : 'muted')}>
        {state === 'error' && 'Enter an email address like name@example.com.'}
        {state === 'done' && 'Your code is WELCOME10. Use it at checkout for 10% off.'}
      </p>
    </form>
  );
}
