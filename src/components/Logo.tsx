import { asset } from '@/lib/format';

// The supplied logo cropped to the TAYOKI wordmark (LOGO_MODE = wordmark-only): same pixels, scaled proportionally.
const RATIO = 1685 / 254;

export function Logo({ height = 30, className, size = 480, priority = false }: { height?: number; className?: string; size?: 240 | 480 | 960; priority?: boolean }) {
  return (
    <picture className={className}>
      <source type="image/webp" srcSet={`${asset(`/images/brand/logo-${size}.webp`)} 1x, ${asset(`/images/brand/logo-${Math.min(960, size * 2)}.webp`)} 2x`} />
      <img
        src={asset(`/images/brand/logo-${size}.png`)}
        alt="TAYOKI"
        width={Math.round(height * RATIO)}
        height={height}
        style={{ height, width: 'auto' }}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
    </picture>
  );
}
