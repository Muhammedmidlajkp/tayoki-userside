'use client';
import { useEffect } from 'react';
import { useShop } from '@/lib/store';
import { BagDrawer } from './BagDrawer';

export function ShopProvider() {
  const toast = useShop((s) => s.toast);
  useEffect(() => {
    void useShop.persist.rehydrate();
  }, []);
  return (
    <>
      <BagDrawer />
      <div aria-live="polite" role="status" className="sr-only-container">
        {toast && <div className="toast">{toast}</div>}
      </div>
    </>
  );
}
