const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
export const formatINR = (n: number) => inr.format(n);
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
/** Prefix a public/ path with the deploy base path (GitHub Pages lives under /tayoki-userside). */
export const asset = (p: string) => `${BASE}${p.startsWith('/') ? p : `/${p}`}`;
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? '';
export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');
