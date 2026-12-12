import Link from 'next/link';
import { SIZES } from '@/data/products';
import { MeasureDiagram } from './MeasureDiagram';

// TODO_OWNER: real garment measurements (chest, length, shoulder, sleeve) per size, in cm.
export function SizeGuideTable({ withDiagram = false }: { withDiagram?: boolean }) {
  return (
    <div className="grid gap-4">
      {withDiagram && <MeasureDiagram />}
      <table className="table">
        <caption className="sr-only">Garment measurements in centimetres</caption>
        <thead>
          <tr>
            <th scope="col">Size</th>
            <th scope="col">Chest</th>
            <th scope="col">Length</th>
            <th scope="col">Shoulder</th>
          </tr>
        </thead>
        <tbody>
          {SIZES.map((s) => (
            <tr key={s}>
              <th scope="row">{s}</th>
              <td className="muted">—</td>
              <td className="muted">—</td>
              <td className="muted">—</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small muted">Measurements for each size are being added. Until then, <Link href="/contact/" className="link">message us</Link> and we’ll help you choose.</p>
    </div>
  );
}
