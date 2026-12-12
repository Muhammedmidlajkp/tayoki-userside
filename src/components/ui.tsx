'use client';
import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { formatINR, cx } from '@/lib/format';
import type { Size } from '@/data/products';
import { isAvailable } from '@/data/products';

export function Price({ value, compareAt, className }: { value: number; compareAt?: number; className?: string }) {
  return (
    <span className={cx('tabular-nums', className)}>
      {compareAt && compareAt > value ? (
        <>
          <span className="sr-only">Sale price </span>
          {formatINR(value)}{' '}
          <s className="muted">
            <span className="sr-only">was </span>
            {formatINR(compareAt)}
          </s>
        </>
      ) : (
        formatINR(value)
      )}
    </span>
  );
}

export function Swatch({ colours, size = 24, className }: { colours: string[]; size?: number; className?: string }) {
  return (
    <span className={cx('swatch', className)} style={{ ['--s' as string]: `${size}px` }} aria-hidden="true">
      {colours.map((c) => (
        <span key={c} style={{ background: c }} />
      ))}
    </span>
  );
}

export function SizeSelector({
  sizes,
  value,
  onChange,
  name = 'Size',
  describedBy,
}: {
  sizes: Size[];
  value: string | null;
  onChange: (label: string) => void;
  name?: string;
  describedBy?: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (i: number, dir: number) => {
    const n = sizes.length;
    const next = (i + dir + n) % n;
    refs.current[next]?.focus();
    onChange(sizes[next].label);
  };
  return (
    <div role="radiogroup" aria-label={name} aria-describedby={describedBy} className="size-grid">
      {sizes.map((s, i) => {
        const checked = value === s.label;
        const out = !isAvailable(s);
        return (
          <button
            key={s.label}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked || (!value && i === 0) ? 0 : -1}
            data-soldout={out}
            aria-label={out ? `${s.label}, sold out` : s.label}
            className="size"
            onClick={() => onChange(s.label)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); move(i, 1); }
              if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); move(i, -1); }
            }}
          >
            {s.label}
          </button>
        );
      })}
    </div>
  );
}

export function Accordion({ title, children, open = false }: { title: string; children: ReactNode; open?: boolean }) {
  return (
    <details className="acc" open={open}>
      <summary>
        {title}
        <span className="plus" aria-hidden="true" />
      </summary>
      <div className="acc-body">{children}</div>
    </details>
  );
}

export function Field({
  label,
  name,
  error,
  hint,
  as = 'input',
  options,
  ...rest
}: {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  as?: 'input' | 'select';
  options?: string[];
} & React.InputHTMLAttributes<HTMLInputElement> & React.SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId();
  const errId = `${id}-err`;
  const hintId = `${id}-hint`;
  const describedBy = [error ? errId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {as === 'select' ? (
        <select id={id} name={name} className="input" aria-invalid={!!error} aria-describedby={describedBy} {...(rest as React.SelectHTMLAttributes<HTMLSelectElement>)}>
          {options?.map((o) => (
            <option key={o} value={o === 'Select a state' ? '' : o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input id={id} name={name} className="input" aria-invalid={!!error} aria-describedby={describedBy} {...(rest as React.InputHTMLAttributes<HTMLInputElement>)} />
      )}
      {hint && !error && (
        <span id={hintId} className="small muted">
          {hint}
        </span>
      )}
      {error && (
        <span id={errId} className="field-error">
          {error}
        </span>
      )}
    </div>
  );
}

/** Modal side drawer / bottom sheet with focus trap, Escape to close and focus restore. */
export function Overlay({
  open,
  onClose,
  title,
  children,
  footer,
  kind = 'drawer',
  side = 'right',
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  kind?: 'drawer' | 'sheet';
  side?: 'right' | 'left';
}) {
  const panel = useRef<HTMLDivElement>(null);
  const restore = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    restore.current = document.activeElement as HTMLElement;
    const el = panel.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => el?.querySelector<HTMLElement>('[data-autofocus], button, a, input')?.focus(), 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current();
      if (e.key !== 'Tab' || !el) return;
      const f = [...el.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      restore.current?.focus?.();
    };
  }, [open]);

  return (
    <>
      <div className="scrim" data-open={open} hidden={!open} onClick={onClose} aria-hidden="true" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cx(kind, kind === 'drawer' && side === 'left' && 'drawer-left')}
        data-open={open}
        inert={!open}
        style={{ visibility: open ? 'visible' : 'hidden', transitionProperty: 'transform, visibility', transitionDuration: 'var(--dur-2)' }}
      >
        <div className="panel-head">
          <h2 id={titleId} className="label">
            {title}
          </h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={`Close ${title.toLowerCase()}`}>
            <X aria-hidden="true" />
          </button>
        </div>
        <div className="panel-body">{children}</div>
        {footer && <div className="panel-foot">{footer}</div>}
      </div>
    </>
  );
}
