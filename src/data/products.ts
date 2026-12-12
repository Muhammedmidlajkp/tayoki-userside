// TAYOKI catalogue — single source of truth for products.
// Facts we don't know yet are marked TODO_OWNER (see docs/OWNER-TODO.md). Never fill them with guesses.

export type SizeLabel = 'S' | 'M' | 'L' | 'XL' | 'XXL';
export const SIZES: SizeLabel[] = ['S', 'M', 'L', 'XL', 'XXL'];

export type Size = {
  label: SizeLabel;
  /** null = stock not supplied yet (TODO_OWNER). Treated as available. 0 = sold out (shows "Notify me"). */
  stock: number | null;
};

export type Colourway = {
  slug: string;
  name: string;
  /** Swatch colours, main colour first (sampled from the real photo). */
  swatch: string[];
  /** Image keys in public/images/products (see src/data/image-meta.json). null = photo not available. */
  images: { packshot: string | null; detail: string | null; crops: string[]; onModel: string[] };
  /** Raw photo this colourway comes from (assets/products/raw). */
  photo: string;
  sizes: Size[];
  /** Provisional internal code. TODO_OWNER: replace with your real SKU. */
  sku: string;
  /** TODO_OWNER: set true only for genuinely new arrivals. */
  isNew: boolean;
  /** Shown instead of a photo when we have no usable photo. */
  photoNote?: string;
};

export type Style = {
  slug: string;
  name: string;
  type: 'Knit tee' | 'Knit polo';
  collection: CollectionSlug;
  /** TODO_OWNER: placeholder preview price in INR from the brief. Confirm before launch. */
  price: number;
  priceIsPlaceholder: boolean;
  /** Describes only what is visible in the photos. */
  description: string;
  details: string[];
  fabric: string | null; // TODO_OWNER
  care: string | null; // TODO_OWNER
  fit: string | null; // TODO_OWNER
  colourways: Colourway[];
};

export type CollectionSlug = 'floral-jacquard' | 'leopard-jacquard' | 'knit-polos' | 'colour-block';

export type Collection = {
  slug: CollectionSlug;
  name: string;
  line: string;
  intro: string;
  /** Colourway shown on the collection tile: style/colour */
  cover: { style: string; colour: string };
};

const sizes = (): Size[] => SIZES.map((label) => ({ label, stock: null }));
const img = (n: string) => ({ packshot: `${n}-pack`, detail: `${n}-detail`, crops: [`${n}-collar`, `${n}-sleeve`, `${n}-hem`], onModel: [] as string[] });

export const collections: Collection[] = [
  {
    slug: 'floral-jacquard',
    name: 'Floral jacquard',
    line: 'Big blooms, knitted in.',
    intro: 'Flowers and leaves worked into the knit itself, scaled large across the body and running onto the sleeves. Colourways run from ivory on navy to coral on cream.',
    cover: { style: 'floral-jacquard-knit-tee', colour: 'forest-beige' },
  },
  {
    slug: 'leopard-jacquard',
    name: 'Leopard jacquard',
    line: 'A loud print, said quietly.',
    intro: 'An all-over leopard knitted into the fabric, finished with a contrast ribbed collar and cuffs.',
    cover: { style: 'leopard-jacquard-knit-tee', colour: 'black-tan-brown' },
  },
  {
    slug: 'knit-polos',
    name: 'Knit polos',
    line: 'Stripes that run the length.',
    intro: 'Three-button knit polos with bold vertical stripes and a wide ribbed hem.',
    cover: { style: 'striped-knit-polo', colour: 'cream-bottle-green' },
  },
  {
    slug: 'colour-block',
    name: 'Colour block',
    line: 'One colour, one flash.',
    intro: 'A solid knit tee with contrast panels over the shoulders and down the sleeves.',
    cover: { style: 'colour-block-knit-tee', colour: 'cobalt-orange' },
  },
];

export const styles: Style[] = [
  {
    slug: 'floral-jacquard-knit-tee',
    name: 'Floral Jacquard Knit Tee',
    type: 'Knit tee',
    collection: 'floral-jacquard',
    price: 1899,
    priceIsPlaceholder: true,
    description:
      'A crew-neck knitted T-shirt with large flowers and leaves knitted into the fabric, placed across the chest, body and sleeves. Ribbed collar, ribbed cuffs and a ribbed hem. A relaxed, boxy short-sleeve shape.',
    details: ['Jacquard floral knitted in, not printed', 'Ribbed crew neck', 'Ribbed short-sleeve cuffs and hem', 'Relaxed, boxy shape'],
    fabric: null,
    care: null,
    fit: null,
    colourways: [
      { slug: 'teal-coral', name: 'Teal & Coral', swatch: ['#ebe3d2', '#d8644b', '#1f6b66'], images: img('01'), photo: '01-floral-jacquard-tee-teal-coral.jpg', sizes: sizes(), sku: 'TY-FJ-01', isNew: false },
      { slug: 'cream-peach-powder-blue', name: 'Cream, Peach & Powder Blue', swatch: ['#ece4d2', '#efb193', '#9db7d6'], images: img('02'), photo: '02-floral-jacquard-tee-cream-peach-powder-blue.jpg', sizes: sizes(), sku: 'TY-FJ-02', isNew: false },
      { slug: 'navy-ivory', name: 'Navy & Ivory', swatch: ['#1d2440', '#ece6d6'], images: img('03'), photo: '03-floral-jacquard-tee-navy-ivory.jpg', sizes: sizes(), sku: 'TY-FJ-03', isNew: false },
      { slug: 'cream-sage-green', name: 'Cream & Sage Green', swatch: ['#e3dfd2', '#7d8571'], images: img('04'), photo: '04-floral-jacquard-tee-cream-sage-green.jpg', sizes: sizes(), sku: 'TY-FJ-04', isNew: false },
      { slug: 'forest-beige', name: 'Forest Green & Beige', swatch: ['#1f4430', '#e3d8bf'], images: img('05'), photo: '05-floral-jacquard-tee-forest-green-beige.jpg', sizes: sizes(), sku: 'TY-FJ-05', isNew: false },
    ],
  },
  {
    slug: 'leopard-jacquard-knit-tee',
    name: 'Leopard Jacquard Knit Tee',
    type: 'Knit tee',
    collection: 'leopard-jacquard',
    price: 1999,
    priceIsPlaceholder: true,
    description:
      'A crew-neck knitted T-shirt with an all-over leopard pattern knitted into the fabric. Ribbed collar and cuffs in a contrast colour. A relaxed, boxy short-sleeve shape.',
    details: ['All-over leopard jacquard', 'Contrast ribbed crew neck', 'Ribbed short-sleeve cuffs and hem', 'Relaxed, boxy shape'],
    fabric: null,
    care: null,
    fit: null,
    colourways: [
      { slug: 'cream-brown', name: 'Cream & Brown', swatch: ['#eadfc7', '#7a5230'], images: img('07'), photo: '07-leopard-jacquard-tee-cream-brown.jpg', sizes: sizes(), sku: 'TY-LJ-07', isNew: false },
      { slug: 'forest-olive-black', name: 'Forest Green, Olive & Black', swatch: ['#1f4a30', '#8a9a5a', '#151515'], images: img('08'), photo: '08-leopard-jacquard-tee-forest-olive-black.jpg', sizes: sizes(), sku: 'TY-LJ-08', isNew: false },
      { slug: 'black-tan-brown', name: 'Black, Tan & Dark Brown', swatch: ['#161412', '#c48a55', '#4a2e1c'], images: img('11'), photo: '11-leopard-jacquard-tee-black-tan-brown.jpg', sizes: sizes(), sku: 'TY-LJ-11', isNew: false },
    ],
  },
  {
    slug: 'striped-knit-polo',
    name: 'Striped Knit Polo',
    type: 'Knit polo',
    collection: 'knit-polos',
    price: 2199,
    priceIsPlaceholder: true,
    description:
      'A knitted polo with a three-button placket and a soft knit collar. Broad vertical stripes run from shoulder to hem, finished with ribbed cuffs and a wide ribbed hem band.',
    details: ['Three-button placket', 'Knitted polo collar', 'Vertical stripes, shoulder to hem', 'Wide ribbed hem band'],
    fabric: null,
    care: null,
    fit: null,
    colourways: [
      { slug: 'cream-bottle-green', name: 'Cream & Bottle Green', swatch: ['#eee6d4', '#0f4b38'], images: img('06'), photo: '06-striped-knit-polo-cream-bottle-green.jpg', sizes: sizes(), sku: 'TY-SP-06', isNew: false },
      {
        slug: 'black-white',
        name: 'Black & White',
        swatch: ['#141414', '#f2f0ea'],
        images: { packshot: null, detail: null, crops: [], onModel: [] },
        photo: '09-striped-knit-polo-black-white.jpg',
        sizes: sizes(),
        sku: 'TY-SP-09',
        isNew: false,
        photoNote: 'Photo coming soon',
      },
    ],
  },
  {
    slug: 'colour-block-knit-tee',
    name: 'Colour-Block Knit Tee',
    type: 'Knit tee',
    collection: 'colour-block',
    price: 1699,
    priceIsPlaceholder: true,
    description:
      'A crew-neck knitted T-shirt in a solid colour, with contrast panels running over the shoulders and down the outside of each sleeve. Ribbed collar, cuffs and hem. A relaxed, boxy short-sleeve shape.',
    details: ['Contrast shoulder and sleeve panels', 'Ribbed crew neck', 'Ribbed short-sleeve cuffs and hem', 'Relaxed, boxy shape'],
    fabric: null,
    care: null,
    fit: null,
    colourways: [
      { slug: 'cobalt-orange', name: 'Cobalt Blue & Orange', swatch: ['#1f3fa8', '#f0721f'], images: img('10'), photo: '10-colour-block-knit-tee-cobalt-orange.jpg', sizes: sizes(), sku: 'TY-CB-10', isNew: false },
    ],
  },
];

// ---------- helpers ----------
export type Variant = { style: Style; colour: Colourway };

export const allVariants: Variant[] = styles.flatMap((style) => style.colourways.map((colour) => ({ style, colour })));
/** Variants with a usable photo, in a pleasing editorial order for grids. */
export const ORDER = ['05', '07', '06', '03', '10', '11', '01', '04', '08', '02'];
export const shopVariants: Variant[] = [
  ...ORDER.map((n) => allVariants.find((v) => v.colour.images.packshot === `${n}-pack`)!),
  ...allVariants.filter((v) => !v.colour.images.packshot),
];

export const getStyle = (slug: string) => styles.find((s) => s.slug === slug);
export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const getVariant = (styleSlug: string, colourSlug?: string | null): Variant | undefined => {
  const style = getStyle(styleSlug);
  if (!style) return undefined;
  const colour = style.colourways.find((c) => c.slug === colourSlug) ?? style.colourways[0];
  return { style, colour };
};
export const productHref = (style: string, colour?: string) => `/products/${style}/${colour ? `?colour=${colour}` : ''}`;
export const isAvailable = (s: Size) => s.stock === null || s.stock > 0;

// ---------- store config (owner policies from the current site) ----------
export const STORE = {
  currency: 'INR',
  freeShippingOver: 999,
  shippingFee: 99,
  coupons: { WELCOME10: { type: 'percent' as const, value: 10 } } as Record<string, { type: 'percent'; value: number }>,
  dispatch: 'Dispatched in 1–2 working days',
  delivery: 'Delivered across India in 3–7 days',
  exchanges: 'Exchanges within 7 days of delivery',
  announcement: 'Free shipping above ₹999. Exchanges within 7 days.',
};

export const COLOUR_FAMILIES: { name: string; hex: string; match: string[] }[] = [
  { name: 'Cream', hex: '#ebe3d2', match: ['teal-coral', 'cream-peach-powder-blue', 'cream-sage-green', 'cream-brown', 'cream-bottle-green'] },
  { name: 'Green', hex: '#1f4430', match: ['forest-beige', 'forest-olive-black', 'cream-sage-green', 'cream-bottle-green'] },
  { name: 'Navy & blue', hex: '#1d2440', match: ['navy-ivory', 'cobalt-orange', 'cream-peach-powder-blue'] },
  { name: 'Black', hex: '#161412', match: ['black-tan-brown', 'forest-olive-black', 'black-white'] },
  { name: 'Brown & tan', hex: '#7a5230', match: ['cream-brown', 'black-tan-brown'] },
  { name: 'Coral & orange', hex: '#d8644b', match: ['teal-coral', 'cobalt-orange', 'cream-peach-powder-blue'] },
];
