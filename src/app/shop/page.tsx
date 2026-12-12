import type { Metadata } from 'next';
import { ShopView } from '@/components/shop/ShopView';

export const metadata: Metadata = {
  title: 'Shop all knits',
  description: 'All TAYOKI knits: floral and leopard jacquard tees, striped knit polos and the colour-block knit tee. Sizes S to XXL.',
  alternates: { canonical: '/shop/' },
};

export default function ShopPage() {
  return (
    <ShopView heading="All knits" intro="Four styles, eleven colourways. Every pattern is knitted in." />
  );
}
