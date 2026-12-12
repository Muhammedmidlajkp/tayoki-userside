/** Line drawing of a flat T-shirt showing where to measure. A diagram, not a product image. */
export function MeasureDiagram() {
  return (
    <figure className="grid gap-3">
      <svg viewBox="0 0 400 360" role="img" aria-labelledby="measure-title measure-desc" className="w-full max-w-md text-[var(--ink)]">
        <title id="measure-title">How to measure a T-shirt</title>
        <desc id="measure-desc">A T-shirt laid flat. Chest is measured straight across from armpit to armpit. Length is measured from the highest point of the shoulder to the hem. Shoulder is measured from seam to seam.</desc>
        <path d="M160 52 Q200 70 240 52 L300 60 L366 120 L332 168 L300 146 L300 322 L100 322 L100 146 L68 168 L34 120 L100 60 Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M160 52 Q200 84 240 52" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <line x1="100" y1="60" x2="100" y2="146" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
        <line x1="300" y1="60" x2="300" y2="146" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
        <g stroke="var(--forest)" strokeWidth="1.5" fill="var(--forest)">
          <line x1="104" y1="170" x2="296" y2="170" />
          <polygon points="104,170 112,166 112,174" />
          <polygon points="296,170 288,166 288,174" />
          <line x1="230" y1="58" x2="230" y2="320" />
          <polygon points="230,58 226,66 234,66" />
          <polygon points="230,320 226,312 234,312" />
          <line x1="100" y1="30" x2="300" y2="30" />
          <polygon points="100,30 108,26 108,34" />
          <polygon points="300,30 292,26 292,34" />
        </g>
        <g fontFamily="var(--font-sans)" fontSize="13" fill="currentColor">
          <text x="160" y="162" textAnchor="middle">Chest</text>
          <text x="246" y="250" transform="rotate(90 246 250)" textAnchor="middle">Length</text>
          <text x="200" y="20" textAnchor="middle">Shoulder (seam to seam)</text>
        </g>
      </svg>
      <figcaption className="small muted">Lay the T-shirt flat and measure straight across.</figcaption>
    </figure>
  );
}
