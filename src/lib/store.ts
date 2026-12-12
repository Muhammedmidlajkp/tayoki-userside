'use client';
// Cart, wishlist, coupon and recently viewed. Logic carried over from the old site:
// - adding opens the bag drawer; lines keyed by style|colour|size
// - WELCOME10 = 10% off the subtotal
// - free shipping when (subtotal - discount) >= ₹999, else ₹99; no shipping on an empty bag
import { create } from 'zustand';
import { persist, createJSONStorage, type StateStorage } from 'zustand/middleware';
import { STORE, getVariant } from '@/data/products';

export type Line = { key: string; style: string; colour: string; size: string; qty: number };
export type Order = { id: string; email: string; name: string; pay: 'online' | 'cod'; total: number; items: number };

type State = {
  lines: Line[];
  wishlist: string[]; // "style/colour"
  coupon: string | null;
  recent: string[]; // "style/colour", newest first
  bagOpen: boolean;
  toast: string | null;
  lastOrder: Order | null;
  add: (style: string, colour: string, size: string, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  toggleWish: (id: string) => void;
  applyCoupon: (code: string) => boolean;
  clearCoupon: () => void;
  viewed: (id: string) => void;
  openBag: (open: boolean) => void;
  flash: (msg: string | null) => void;
  placeOrder: (o: Omit<Order, 'id'>) => Order;
};

// localStorage can throw (private mode, quota, disabled storage): never let that break the shop.
// Writes are ignored until the saved state has been read back, so an early update (e.g. "recently viewed"
// firing on page load) can never overwrite the saved bag with an empty one.
let hydrated = false;
const safeStorage: StateStorage = {
  getItem: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  setItem: (k, v) => { if (!hydrated) return; try { localStorage.setItem(k, v); } catch { /* ignore */ } },
  removeItem: (k) => { try { localStorage.removeItem(k); } catch { /* ignore */ } },
};

let toastTimer: ReturnType<typeof setTimeout> | undefined;

export const useShop = create<State>()(
  persist(
    (set, get) => ({
      lines: [],
      wishlist: [],
      coupon: null,
      recent: [],
      bagOpen: false,
      toast: null,
      lastOrder: null,
      add: (style, colour, size, qty = 1) => {
        const key = `${style}|${colour}|${size}`;
        set((s) => {
          const ex = s.lines.find((l) => l.key === key);
          const lines = ex ? s.lines.map((l) => (l.key === key ? { ...l, qty: Math.min(10, l.qty + qty) } : l)) : [...s.lines, { key, style, colour, size, qty }];
          return { lines, bagOpen: true };
        });
      },
      setQty: (key, qty) => set((s) => ({ lines: qty < 1 ? s.lines.filter((l) => l.key !== key) : s.lines.map((l) => (l.key === key ? { ...l, qty: Math.min(10, qty) } : l)) })),
      remove: (key) => set((s) => ({ lines: s.lines.filter((l) => l.key !== key) })),
      toggleWish: (id) => {
        const has = get().wishlist.includes(id);
        set((s) => ({ wishlist: has ? s.wishlist.filter((w) => w !== id) : [id, ...s.wishlist] }));
        get().flash(has ? 'Removed from your wishlist' : 'Saved to your wishlist');
      },
      applyCoupon: (code) => {
        const c = code.trim().toUpperCase();
        if (STORE.coupons[c]) { set({ coupon: c }); return true; }
        return false;
      },
      clearCoupon: () => set({ coupon: null }),
      viewed: (id) => set((s) => ({ recent: [id, ...s.recent.filter((r) => r !== id)].slice(0, 8) })),
      openBag: (open) => set({ bagOpen: open }),
      flash: (msg) => {
        clearTimeout(toastTimer);
        set({ toast: msg });
        if (msg) toastTimer = setTimeout(() => set({ toast: null }), 2600);
      },
      placeOrder: (o) => {
        const order = { ...o, id: 'TY' + Math.floor(100000 + Math.random() * 899999) };
        set({ lastOrder: order, lines: [], coupon: null, bagOpen: false });
        return order;
      },
    }),
    {
      name: 'tayoki-shop-v1',
      storage: createJSONStorage(() => safeStorage),
      onRehydrateStorage: () => () => { hydrated = true; },
      skipHydration: true, // rehydrated after mount in <ShopProvider> to avoid hydration mismatches
      partialize: (s) => ({ lines: s.lines, wishlist: s.wishlist, coupon: s.coupon, recent: s.recent, lastOrder: s.lastOrder }),
    }
  )
);

export type Totals = { count: number; subtotal: number; discount: number; shipping: number; total: number; freeOver: number; toFree: number };

export function computeTotals(lines: Line[], coupon: string | null): Totals {
  const subtotal = lines.reduce((sum, l) => sum + (getVariant(l.style, l.colour)?.style.price ?? 0) * l.qty, 0);
  const c = coupon ? STORE.coupons[coupon] : null;
  const discount = c ? Math.round((subtotal * c.value) / 100) : 0;
  const after = subtotal - discount;
  const shipping = subtotal === 0 || after >= STORE.freeShippingOver ? 0 : STORE.shippingFee;
  return {
    count: lines.reduce((n, l) => n + l.qty, 0),
    subtotal,
    discount,
    shipping,
    total: after + shipping,
    freeOver: STORE.freeShippingOver,
    toFree: Math.max(0, STORE.freeShippingOver - after),
  };
}

export const useTotals = () => {
  const lines = useShop((s) => s.lines);
  const coupon = useShop((s) => s.coupon);
  return computeTotals(lines, coupon);
};
