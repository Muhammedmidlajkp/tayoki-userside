import type { Metadata } from 'next';
import { PageHead } from '@/components/Prose';
import { SizeGuideTable } from '@/components/product/SizeGuide';
import { MeasureDiagram } from '@/components/product/MeasureDiagram';

export const metadata: Metadata = { title: 'Size guide', description: 'Sizes S to XXL for TAYOKI knitted T-shirts and knit polos.', alternates: { canonical: '/size-guide/' } };

export default function SizeGuide() {
  return (
    <div className="wrap pb-[var(--section)]">
      <PageHead title="Size guide" intro="Every knit comes in S, M, L, XL and XXL. The shape is relaxed and boxy." />
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6 grid gap-10">
          <SizeGuideTable />
        </div>
        <div className="lg:col-span-5 lg:col-start-8 grid gap-8">
          <MeasureDiagram />
        <div className="prose">
          <h2>How to measure</h2>
          <p>Lay a T-shirt that fits you well flat on a table. Measure across the chest from armpit to armpit, and from the highest point of the shoulder to the hem for length. Compare with the table.</p>
        </div>
        </div>
      </div>
    </div>
  );
}
