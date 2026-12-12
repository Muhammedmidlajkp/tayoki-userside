import meta from '@/data/image-meta.json';
import { asset } from '@/lib/format';

type Meta = { w: number; h: number; widths: number[]; color: string };
const M = meta as unknown as Record<string, Meta>;

/** Responsive <picture> (AVIF > WebP > JPEG) for images built by tools/images/build-images.mjs. */
export function Img({
  name,
  alt,
  sizes = '(min-width: 960px) 25vw, 50vw',
  priority = false,
  className,
}: {
  name: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const m = M[name];
  if (!m) return null;
  const set = (ext: string) => m.widths.map((w) => `${asset(`/images/products/${name}-${w}.${ext}`)} ${w}w`).join(', ');
  const fallback = asset(`/images/products/${name}-${m.widths.find((w) => w >= 768) ?? m.widths[m.widths.length - 1]}.jpg`);
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={fallback}
        alt={alt}
        width={m.w}
        height={m.h}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
        className="fill"
      />
    </picture>
  );
}
