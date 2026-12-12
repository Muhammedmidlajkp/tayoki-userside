'use client';
// URL query state without making whole pages client-only.
// <QuerySync/> (inside its own <Suspense>) is the only component that calls useSearchParams;
// everything else reads the query through useQuery(), so shop and product pages still prerender their HTML.
import { useEffect, useSyncExternalStore } from 'react';
import { useSearchParams } from 'next/navigation';

let current = '';
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

export function QuerySync() {
  const sp = useSearchParams();
  const qs = sp.toString();
  useEffect(() => {
    current = qs;
    listeners.forEach((l) => l());
  }, [qs]);
  return null;
}

export function useQuery(): URLSearchParams {
  const qs = useSyncExternalStore(subscribe, () => current, () => '');
  return new URLSearchParams(qs);
}
