export type FurnitureKind =
  | 'chair'
  | 'dining-chair'
  | 'sofa'
  | 'daybed'
  | 'dining-table'
  | 'side-table'
  | 'coffee-table'
  | 'desk'
  | 'lamp'
  | 'pendant'
  | 'credenza'
  | 'bookshelf';

export type FinishOption = {
  name: string;
  color: string;
  materialType: 'fabric' | 'boucle' | 'leather' | 'wood' | 'stone' | 'metal' | 'glass';
  priceDelta?: number;
};

export type SizeOption = {
  width: number;
  label: string;
  priceDelta: number;
  weightDelta?: number;
};

export type Review = {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
  helpful: number;
  finishPurchased?: string;
};

export type StockStatus = 'in' | 'low' | 'order' | 'out';

export type Product = {
  id: string;
  skuPrefix: string;
  name: string;
  category: 'Seating' | 'Sofas' | 'Tables' | 'Lighting' | 'Storage';
  collection: string;
  rooms: ('Living' | 'Dining' | 'Bedroom' | 'Study')[];
  designer: string;
  origin: string;
  basePrice: number;
  oldPrice?: number;
  material: string;
  primaryMaterial: string;
  description: string;
  story: string;
  care: string[];
  warrantyYears: number;
  tag?: string;
  image?: string;
  kind: FurnitureKind;
  stock: number;
  madeToOrder?: boolean;
  featured?: boolean;
  isNew?: boolean;
  depth: number;
  height: number;
  seatHeight?: number;
  weightKg: number;
  sizes: SizeOption[];
  defaultSizeIndex: number;
  finishes: FinishOption[];
  frameFinishes: FinishOption[];
  rating: number;
  reviewCount: number;
  reviews: Review[];
  pairWith: string[];
  footprintM: [number, number]; // default W x D in meters for Room Studio
};

export const products: Product[] = [
  {
    id: 'rowan-chair',
    skuPrefix: 'RWN',
    name: 'Rowan Lounge Chair',
    category: 'Seating',
    collection: 'Atelier 01',
    rooms: ['Living', 'Bedroom', 'Study'],
    designer: 'Meera Nair',
    origin: 'Hand-joined in Mysuru, India',
    basePrice: 42000,
    oldPrice: 48000,
    material: 'Solid walnut · Natural linen',
    primaryMaterial: 'Solid walnut',
    description:
      'A quiet statement in solid walnut, shaped with a generous pitched seat, fluid sculpted arms, and softly tailored removable linen upholstery.',
    story:
      'Each Rowan frame passes through six stages of hand-sanding and mortise-and-tenon joinery before receiving two coats of matte plant-based oil. Cushions use high-resilience latex wrapped in down-alternative batting with concealed zips.',
    care: [
      'Dust timber weekly with a dry, lint-free cotton cloth.',
      'Dry clean removable linen covers or spot-clean with mild soap.',
      'Re-nourish solid walnut annually with clear beeswax oil.',
    ],
    warrantyYears: 10,
    tag: 'BESTSELLER',
    image: '/images/rowan-chair.jpg',
    kind: 'chair',
    stock: 6,
    featured: true,
    depth: 82,
    height: 78,
    seatHeight: 42,
    weightKg: 14,
    sizes: [
      { width: 76, label: 'Standard · 76 cm', priceDelta: 0 },
      { width: 88, label: 'Wide Lounge · 88 cm', priceDelta: 6500, weightDelta: 3 },
    ],
    defaultSizeIndex: 0,
    finishes: [
      { name: 'Natural linen', color: '#c8b8a2', materialType: 'fabric' },
      { name: 'Oatmeal weave', color: '#e1d7c6', materialType: 'fabric' },
      { name: 'Warm terracotta', color: '#9c6e54', materialType: 'fabric' },
      { name: 'Charcoal twill', color: '#47433d', materialType: 'fabric' },
      { name: 'Cognac saddle', color: '#8f5a36', materialType: 'leather', priceDelta: 8500 },
    ],
    frameFinishes: [
      { name: 'American walnut', color: '#6b4d35', materialType: 'wood' },
      { name: 'Natural oak', color: '#a88965', materialType: 'wood' },
      { name: 'Ebonised ash', color: '#332e29', materialType: 'wood' },
    ],
    rating: 4.9,
    reviewCount: 42,
    reviews: [
      {
        id: 'r1',
        author: 'Ananya Rao',
        city: 'Bengaluru',
        rating: 5,
        date: '2026-10-12',
        title: 'The anchor piece of our reading corner',
        body: 'The curve along the walnut armrest feels extraordinary in person. Generous pitch for long evenings with a book, and the linen weave hides dust effortlessly.',
        verified: true,
        helpful: 14,
        finishPurchased: 'Natural linen / American walnut',
      },
      {
        id: 'r2',
        author: 'Kabir Mehta',
        city: 'Mumbai',
        rating: 5,
        date: '2026-09-03',
        title: 'Museum-grade joinery',
        body: 'Delivered via white-glove team with zero plastic waste. Looks even warmer under afternoon light than in the photos.',
        verified: true,
        helpful: 9,
        finishPurchased: 'Oatmeal weave / American walnut',
      },
    ],
    pairWith: ['forma-side', 'mira-lamp', 'sunday-sofa'],
    footprintM: [0.76, 0.82],
  },
  {
    id: 'sunday-sofa',
    skuPrefix: 'SND',
    name: 'Sunday Modular Sofa',
    category: 'Sofas',
    collection: 'Slow Living',
    rooms: ['Living'],
    designer: 'Henrik Dalgaard & FORMA',
    origin: 'Made to order in Pune, India',
    basePrice: 128000,
    material: 'Performance bouclé · Modular',
    primaryMaterial: 'Performance bouclé',
    description:
      'Deep, cloud-like proportions and concealed interlocking brackets make this the natural centre of a living room—adaptable as your space evolves.',
    story:
      'Built on a kiln-dried FSC beech chassis with sinuous steel springs and feather-wrapped multi-density foam. Our Belgian-woven performance bouclé resists spills while preserving a tactile, hand-loomed look.',
    care: [
      'Vacuum weekly using a soft upholstery brush attachment.',
      'Blot liquid spills immediately with a clean absorbent cloth.',
      'Rotate seat and back cushions monthly for even settling.',
    ],
    warrantyYears: 12,
    tag: 'MADE TO ORDER',
    image: '/images/sunday-sofa.jpg',
    kind: 'sofa',
    stock: 0,
    madeToOrder: true,
    featured: true,
    depth: 105,
    height: 78,
    seatHeight: 40,
    weightKg: 78,
    sizes: [
      { width: 200, label: '2.5-Seater · 200 cm', priceDelta: -18000, weightDelta: -14 },
      { width: 240, label: '3-Seater · 240 cm', priceDelta: 0 },
      { width: 280, label: 'Grand · 280 cm', priceDelta: 24000, weightDelta: 18 },
      { width: 320, label: 'Atelier · 320 cm', priceDelta: 46000, weightDelta: 30 },
    ],
    defaultSizeIndex: 1,
    finishes: [
      { name: 'Sand bouclé', color: '#dfd6c8', materialType: 'boucle' },
      { name: 'Alabaster bouclé', color: '#ece7de', materialType: 'boucle' },
      { name: 'Cocoa bouclé', color: '#7d6754', materialType: 'boucle' },
      { name: 'Stone bouclé', color: '#b7b0a5', materialType: 'boucle' },
      { name: 'Moss velvet', color: '#616655', materialType: 'fabric', priceDelta: 9000 },
    ],
    frameFinishes: [
      { name: 'Smoked oak plinth', color: '#4d3e32', materialType: 'wood' },
      { name: 'Natural oak plinth', color: '#9c7e5d', materialType: 'wood' },
      { name: 'Matte bronze feet', color: '#5c4b3a', materialType: 'metal' },
    ],
    rating: 4.9,
    reviewCount: 29,
    reviews: [
      {
        id: 'r3',
        author: 'Rhea Kapoor',
        city: 'New Delhi',
        rating: 5,
        date: '2026-11-01',
        title: 'Worth every week of waiting',
        body: 'The 280 cm size transformed our entire living room. Deep enough to curl up completely, yet structured enough that it never looks sloppy.',
        verified: true,
        helpful: 18,
        finishPurchased: 'Sand bouclé / Smoked oak plinth',
      },
    ],
    pairWith: ['terra-coffee', 'mira-lamp', 'rowan-chair'],
    footprintM: [2.4, 1.05],
  },
  {
    id: 'arlo-table',
    skuPrefix: 'ARL',
    name: 'Arlo Dining Table',
    category: 'Tables',
    collection: 'Monolith',
    rooms: ['Dining'],
    designer: 'Vikramaditya Sen',
    origin: 'Crafted in Jodhpur, India',
    basePrice: 86000,
    material: 'European oak · Solid slab',
    primaryMaterial: 'European oak',
    description:
      'A grounded dining table carved from thick FSC European oak staves with softly chamfered underside edges and architectural slab legs.',
    story:
      'Designed around the rhythm of unhurried meals. The top is hand-finished with zero-VOC matte hardwax oil so the living grain remains warm to the touch and can be renewed for decades.',
    care: [
      'Wipe clean with a slightly damp cloth and dry promptly.',
      'Use coasters under hot cookware and acidic beverages.',
      'Light surface marks can be blended with our Oak Renewal Oil.',
    ],
    warrantyYears: 10,
    tag: 'NEW SIZE',
    kind: 'dining-table',
    stock: 3,
    featured: true,
    depth: 95,
    height: 75,
    weightKg: 64,
    sizes: [
      { width: 160, label: '4–6 Seats · 160 cm', priceDelta: -10000, weightDelta: -10 },
      { width: 180, label: '6 Seats · 180 cm', priceDelta: 0 },
      { width: 210, label: '6–8 Seats · 210 cm', priceDelta: 14000, weightDelta: 12 },
      { width: 240, label: '8–10 Seats · 240 cm', priceDelta: 26000, weightDelta: 22 },
    ],
    defaultSizeIndex: 1,
    finishes: [
      { name: 'Natural oak', color: '#b08e68', materialType: 'wood' },
      { name: 'Smoked oak', color: '#5f4936', materialType: 'wood' },
      { name: 'Bleached oak', color: '#d0c2ad', materialType: 'wood' },
      { name: 'Dark walnut', color: '#4d3a2c', materialType: 'wood', priceDelta: 12000 },
    ],
    frameFinishes: [
      { name: 'Matching timber', color: '#8a6b4d', materialType: 'wood' },
      { name: 'Brushed bronze inlay', color: '#786144', materialType: 'metal', priceDelta: 5500 },
    ],
    rating: 4.8,
    reviewCount: 19,
    reviews: [
      {
        id: 'r4',
        author: 'Dev & Priya Iyer',
        city: 'Chennai',
        rating: 5,
        date: '2026-08-22',
        title: 'Solid, sculptural, and serene',
        body: 'The beveled edge makes a massive solid slab feel weightless. Easily seats eight for Sunday dinners in the 210 cm version.',
        verified: true,
        helpful: 11,
      },
    ],
    pairWith: ['nook-chair', 'lume-pendant', 'kanso-credenza'],
    footprintM: [1.8, 0.95],
  },
  {
    id: 'forma-side',
    skuPrefix: 'FRM',
    name: 'Forma Stone Side Table',
    category: 'Tables',
    collection: 'Monolith',
    rooms: ['Living', 'Bedroom'],
    designer: 'FORMA Studio',
    origin: 'Quarried & carved in Rajasthan',
    basePrice: 24500,
    material: 'Cast stone · Sand travertine',
    primaryMaterial: 'Cast stone',
    description:
      'A monolithic accent plinth with interlocking sculptural planes and a velvety honed mineral finish that catches changing daylight.',
    story:
      'Cast in small numbered batches using crushed natural limestone and mineral pigments, then hand-honed by stone artisans so every edge carries subtle organic variation.',
    care: [
      'Sealed with breathable matte stone guard; wipe spills promptly.',
      'Avoid citrus, vinegar, or abrasive cleaners.',
      'Re-seal annually in high-use spaces.',
    ],
    warrantyYears: 5,
    image: '/images/forma-side.jpg',
    kind: 'side-table',
    stock: 2,
    featured: true,
    depth: 45,
    height: 48,
    weightKg: 28,
    sizes: [
      { width: 45, label: 'Compact · 45 cm', priceDelta: 0 },
      { width: 55, label: 'Wide · 55 cm', priceDelta: 5500, weightDelta: 9 },
    ],
    defaultSizeIndex: 0,
    finishes: [
      { name: 'Sand travertine', color: '#cabaa2', materialType: 'stone' },
      { name: 'Warm chalk', color: '#e2dcd2', materialType: 'stone' },
      { name: 'Graphite limestone', color: '#6b6761', materialType: 'stone' },
    ],
    frameFinishes: [
      { name: 'Monolithic stone', color: '#b7a68e', materialType: 'stone' },
    ],
    rating: 4.9,
    reviewCount: 31,
    reviews: [
      {
        id: 'r5',
        author: 'Nisha Verma',
        city: 'Hyderabad',
        rating: 5,
        date: '2026-10-28',
        title: 'Pure sculpture beside the sofa',
        body: 'Heavy, substantial, and unmistakably crafted. The honed sand finish feels like warm river stone.',
        verified: true,
        helpful: 7,
      },
    ],
    pairWith: ['sunday-sofa', 'rowan-chair', 'terra-coffee'],
    footprintM: [0.45, 0.45],
  },
  {
    id: 'mira-lamp',
    skuPrefix: 'MRA',
    name: 'Mira Floor Lamp',
    category: 'Lighting',
    collection: 'Luminance',
    rooms: ['Living', 'Bedroom', 'Study'],
    designer: 'Taro Watanabe',
    origin: 'Spun & assembled in Moradabad',
    basePrice: 18500,
    material: 'Brushed brass · Linen shade',
    primaryMaterial: 'Brushed brass',
    description:
      'Quiet ambient radiance balanced by a slender hand-brushed brass stem, weighted circular foot, and softly diffused Belgian linen drum shade.',
    story:
      'Fitted with a warm 2700K dimmable LED module and a fabric-braided silk cord with tactile foot dimmer. Living brass develops a graceful patina with age.',
    care: [
      'Dust shade gently with a soft brush or lint roller.',
      'Wipe brass stem with a dry microfibre cloth; avoid polish to preserve patina.',
    ],
    warrantyYears: 3,
    image: '/images/mira-lamp.jpg',
    kind: 'lamp',
    stock: 12,
    depth: 42,
    height: 165,
    weightKg: 7,
    sizes: [
      { width: 42, label: 'Floor · 165 cm H', priceDelta: 0 },
      { width: 48, label: 'Tall Atelier · 180 cm H', priceDelta: 4000, weightDelta: 1.5 },
    ],
    defaultSizeIndex: 0,
    finishes: [
      { name: 'Cream linen', color: '#efe6d6', materialType: 'fabric' },
      { name: 'Warm sand', color: '#dfd0ba', materialType: 'fabric' },
      { name: 'Oat silk', color: '#e6ded0', materialType: 'fabric' },
    ],
    frameFinishes: [
      { name: 'Brushed brass', color: '#b4986c', materialType: 'metal' },
      { name: 'Aged bronze', color: '#5b4a3a', materialType: 'metal' },
      { name: 'Blackened steel', color: '#2e2b27', materialType: 'metal' },
    ],
    rating: 4.8,
    reviewCount: 24,
    reviews: [
      {
        id: 'r6',
        author: 'Siddharth Rao',
        city: 'Bengaluru',
        rating: 5,
        date: '2026-09-19',
        title: 'The glow in the evening is unmatched',
        body: 'Weighted base feels rock solid, and the foot dimmer makes shifting from reading light to moody ambient glow effortless.',
        verified: true,
        helpful: 6,
      },
    ],
    pairWith: ['rowan-chair', 'sunday-sofa', 'solis-daybed'],
    footprintM: [0.42, 0.42],
  },
  {
    id: 'nook-chair',
    skuPrefix: 'NOK',
    name: 'Nook Dining Chair',
    category: 'Seating',
    collection: 'Atelier 01',
    rooms: ['Dining', 'Study'],
    designer: 'Meera Nair',
    origin: 'Steam-bent in Bengaluru',
    basePrice: 19500,
    material: 'Ash wood · Paper-cord seat',
    primaryMaterial: 'Ash wood',
    description:
      'A feather-light dining chair shaped by steam-bent ash curves and finished with a breathable hand-woven natural Danish paper-cord seat.',
    story:
      'Each seat requires 125 metres of twisted three-ply paper cord woven by hand over nearly two hours, creating enduring flexibility that conforms gently over time.',
    care: [
      'Avoid soaking the paper cord; blot spills immediately.',
      'Protect wood legs with felt glides on stone or timber floors.',
    ],
    warrantyYears: 8,
    image: '/images/nook-chair.jpg',
    kind: 'dining-chair',
    stock: 0,
    depth: 50,
    height: 80,
    seatHeight: 45,
    weightKg: 4.8,
    sizes: [
      { width: 48, label: 'Single Chair · 48 cm', priceDelta: 0 },
      { width: 48, label: 'Set of 2 · Value', priceDelta: 17500, weightDelta: 4.8 },
    ],
    defaultSizeIndex: 0,
    finishes: [
      { name: 'Natural paper cord', color: '#cfc0a6', materialType: 'fabric' },
      { name: 'Bleached cord', color: '#e2d9cb', materialType: 'fabric' },
      { name: 'Charcoal cord', color: '#4d4842', materialType: 'fabric' },
    ],
    frameFinishes: [
      { name: 'Natural ash', color: '#c2a684', materialType: 'wood' },
      { name: 'Smoked ash', color: '#614d3a', materialType: 'wood' },
      { name: 'Ebonised ash', color: '#38322c', materialType: 'wood' },
    ],
    rating: 4.7,
    reviewCount: 16,
    reviews: [
      {
        id: 'r7',
        author: 'Aarti Kulkarni',
        city: 'Pune',
        rating: 5,
        date: '2026-07-11',
        title: 'Surprisingly supportive for long dinners',
        body: 'I love how airy these feel around our oak table. Ordered four before they sold out and waiting on two more!',
        verified: true,
        helpful: 5,
      },
    ],
    pairWith: ['arlo-table', 'lume-pendant', 'kanso-credenza'],
    footprintM: [0.48, 0.5],
  },
  {
    id: 'terra-coffee',
    skuPrefix: 'TRR',
    name: 'Terra Oval Coffee Table',
    category: 'Tables',
    collection: 'Monolith',
    rooms: ['Living'],
    designer: 'FORMA Studio',
    origin: 'Honed in Jaipur & Mysuru',
    basePrice: 54000,
    oldPrice: 61000,
    material: 'Roman travertine · Walnut pillars',
    primaryMaterial: 'Roman travertine',
    description:
      'A low sculptural horizon combining a softly rounded honed Roman travertine slab with twin solid walnut cylindrical columns.',
    story:
      'Selected from open-pore travertine blocks with calm horizontal veining. The contrast of cool mineral stone against warm oiled walnut creates a quiet focal point.',
    care: [
      'Clean with a pH-neutral stone soap and soft cloth.',
      'Re-apply matte penetrating stone sealer every 12 months.',
    ],
    warrantyYears: 7,
    tag: 'STUDIO PICK',
    image: '/images/terra-coffee.jpg',
    kind: 'coffee-table',
    stock: 4,
    isNew: true,
    depth: 72,
    height: 36,
    weightKg: 44,
    sizes: [
      { width: 120, label: '120 cm Oval', priceDelta: 0 },
      { width: 145, label: '145 cm Grand Oval', priceDelta: 11000, weightDelta: 10 },
    ],
    defaultSizeIndex: 0,
    finishes: [
      { name: 'Roman travertine', color: '#d4c3aa', materialType: 'stone' },
      { name: 'Ivory limestone', color: '#e4ddd1', materialType: 'stone' },
      { name: 'Warm taupe marble', color: '#9c8e7d', materialType: 'stone', priceDelta: 9000 },
    ],
    frameFinishes: [
      { name: 'Solid walnut', color: '#6b4c33', materialType: 'wood' },
      { name: 'Smoked oak', color: '#4d3b2c', materialType: 'wood' },
      { name: 'Natural oak', color: '#ab8d68', materialType: 'wood' },
    ],
    rating: 5.0,
    reviewCount: 15,
    reviews: [
      {
        id: 'r8',
        author: 'Sana Merchant',
        city: 'Mumbai',
        rating: 5,
        date: '2026-11-18',
        title: 'Looks like a gallery sculpture',
        body: 'The oval silhouette softens the sharp corners of our modular sofa and gives easy walking flow around the rug.',
        verified: true,
        helpful: 12,
      },
    ],
    pairWith: ['sunday-sofa', 'rowan-chair', 'forma-side'],
    footprintM: [1.2, 0.72],
  },
  {
    id: 'kanso-credenza',
    skuPrefix: 'KNS',
    name: 'Kanso Fluted Credenza',
    category: 'Storage',
    collection: 'Slow Living',
    rooms: ['Living', 'Dining', 'Study'],
    designer: 'Vikramaditya Sen',
    origin: 'Cabinet-made in Kochi, India',
    basePrice: 94000,
    material: 'Smoked walnut · Fluted tambour',
    primaryMaterial: 'Smoked walnut',
    description:
      'Low architectural storage featuring softly rounded ends, whisper-quiet fluted sliding doors, concealed cable routing, and recessed brass pulls.',
    story:
      'Each vertical tambour slat is individually milled from solid timber and bonded onto heavy cotton canvas so the doors glide silently inside milled tracks.',
    care: [
      'Dust fluted channels with a soft natural-bristle brush.',
      'Adjustable interior shelves hold up to 30 kg evenly distributed.',
    ],
    warrantyYears: 10,
    tag: 'NEW',
    kind: 'credenza',
    stock: 2,
    isNew: true,
    depth: 45,
    height: 70,
    weightKg: 58,
    sizes: [
      { width: 160, label: 'Compact · 160 cm', priceDelta: -8000, weightDelta: -8 },
      { width: 195, label: 'Standard · 195 cm', priceDelta: 0 },
      { width: 230, label: 'Gallery · 230 cm', priceDelta: 18000, weightDelta: 12 },
    ],
    defaultSizeIndex: 1,
    finishes: [
      { name: 'Smoked walnut', color: '#5c4635', materialType: 'wood' },
      { name: 'Natural walnut', color: '#7d5f43', materialType: 'wood' },
      { name: 'White oak', color: '#bfa584', materialType: 'wood' },
    ],
    frameFinishes: [
      { name: 'Brushed brass pulls', color: '#b4986c', materialType: 'metal' },
      { name: 'Dark bronze pulls', color: '#4f4032', materialType: 'metal' },
    ],
    rating: 4.9,
    reviewCount: 11,
    reviews: [
      {
        id: 'r9',
        author: 'Rohan Desai',
        city: 'Ahmedabad',
        rating: 5,
        date: '2026-11-29',
        title: 'Flawless sliding mechanism',
        body: 'We use it in our dining room for stoneware and vinyl. The sound and feel of the fluted wood doors is pure luxury.',
        verified: true,
        helpful: 8,
      },
    ],
    pairWith: ['arlo-table', 'lume-pendant', 'mira-lamp'],
    footprintM: [1.95, 0.45],
  },
  {
    id: 'lume-pendant',
    skuPrefix: 'LUM',
    name: 'Lume Alabaster Pendant',
    category: 'Lighting',
    collection: 'Luminance',
    rooms: ['Dining', 'Living', 'Bedroom'],
    designer: 'Taro Watanabe',
    origin: 'Hand-turned stone & brass',
    basePrice: 28500,
    material: 'Opal glass · Brushed brass',
    primaryMaterial: 'Opal glass',
    description:
      'A serene ribbed dome suspended from a delicate solid brass rod, casting warm even pools of light across dining tables and kitchen islands.',
    story:
      'Inspired by paper lanterns and classical plaster cupolas. Supplied with modular drop rods (30–120 cm) for high or low ceilings.',
    care: [
      'Switch off power before wiping glass shade with a soft dry cloth.',
      'Compatible with standard E27 dimmable warm LED bulbs.',
    ],
    warrantyYears: 3,
    tag: 'NEW',
    kind: 'pendant',
    stock: 9,
    isNew: true,
    depth: 48,
    height: 32,
    weightKg: 3.8,
    sizes: [
      { width: 42, label: 'Medium · Ø 42 cm', priceDelta: 0 },
      { width: 58, label: 'Statement · Ø 58 cm', priceDelta: 8500, weightDelta: 1.4 },
    ],
    defaultSizeIndex: 0,
    finishes: [
      { name: 'Opal alabaster', color: '#f2ebde', materialType: 'glass' },
      { name: 'Warm amber glass', color: '#dfd0b4', materialType: 'glass' },
      { name: 'Smoked linen', color: '#c6bcb0', materialType: 'glass' },
    ],
    frameFinishes: [
      { name: 'Brushed brass', color: '#b4986c', materialType: 'metal' },
      { name: 'Dark bronze', color: '#514132', materialType: 'metal' },
    ],
    rating: 4.8,
    reviewCount: 14,
    reviews: [],
    pairWith: ['arlo-table', 'nook-chair', 'kanso-credenza'],
    footprintM: [0.48, 0.48],
  },
  {
    id: 'solis-daybed',
    skuPrefix: 'SLS',
    name: 'Solis Atelier Daybed',
    category: 'Sofas',
    collection: 'Slow Living',
    rooms: ['Living', 'Bedroom', 'Study'],
    designer: 'Henrik Dalgaard & FORMA',
    origin: 'Made to order in Pune, India',
    basePrice: 78000,
    material: 'Oat bouclé · Solid oak',
    primaryMaterial: 'Oat bouclé',
    description:
      'A low architectural resting bench with a crisp tufted mattress pad, movable bolster cushion, and sculpted oak trestle frame.',
    story:
      'Equally at home beneath a tall living room window, at the foot of a bed, or inside a serene private studio.',
    care: [
      'Brush bouclé lightly to preserve loop texture.',
      'Bolster cover zips off for dry cleaning.',
    ],
    warrantyYears: 10,
    tag: 'MADE TO ORDER',
    kind: 'daybed',
    stock: 0,
    madeToOrder: true,
    isNew: true,
    depth: 82,
    height: 44,
    seatHeight: 42,
    weightKg: 34,
    sizes: [
      { width: 175, label: 'Standard · 175 cm', priceDelta: 0 },
      { width: 205, label: 'Full Length · 205 cm', priceDelta: 12000, weightDelta: 6 },
    ],
    defaultSizeIndex: 0,
    finishes: [
      { name: 'Oat bouclé', color: '#ded5c6', materialType: 'boucle' },
      { name: 'Espresso linen', color: '#5b5046', materialType: 'fabric' },
      { name: 'Saddle leather', color: '#8f5a36', materialType: 'leather', priceDelta: 16000 },
    ],
    frameFinishes: [
      { name: 'Natural oak', color: '#b08e68', materialType: 'wood' },
      { name: 'American walnut', color: '#6b4c33', materialType: 'wood' },
    ],
    rating: 4.9,
    reviewCount: 8,
    reviews: [],
    pairWith: ['mira-lamp', 'forma-side', 'bren-bookshelf'],
    footprintM: [1.75, 0.82],
  },
  {
    id: 'vea-desk',
    skuPrefix: 'VEA',
    name: 'Vea Writing Desk',
    category: 'Tables',
    collection: 'Atelier 01',
    rooms: ['Study', 'Bedroom'],
    designer: 'Meera Nair',
    origin: 'Hand-finished in Mysuru, India',
    basePrice: 64000,
    material: 'Solid walnut · Concealed tray',
    primaryMaterial: 'Solid walnut',
    description:
      'A serene architectural desk with soft-close felt-lined stationery drawers, brass rear grommet, and slender tapered legs.',
    story:
      'Crafted to bring warmth and calm focus to modern home offices, free of bulky pedestals or visual clutter.',
    care: [
      'Use a leather blotter pad beneath frequent writing areas.',
      'Wipe clean with a dry cloth; re-oil annually if desired.',
    ],
    warrantyYears: 10,
    kind: 'desk',
    stock: 5,
    depth: 65,
    height: 75,
    weightKg: 32,
    sizes: [
      { width: 120, label: 'Compact · 120 cm', priceDelta: -6000, weightDelta: -4 },
      { width: 145, label: 'Studio · 145 cm', priceDelta: 0 },
      { width: 170, label: 'Architect · 170 cm', priceDelta: 9500, weightDelta: 6 },
    ],
    defaultSizeIndex: 1,
    finishes: [
      { name: 'Solid walnut', color: '#6b4c33', materialType: 'wood' },
      { name: 'Natural oak', color: '#b4926c', materialType: 'wood' },
      { name: 'Smoked ash', color: '#4c4138', materialType: 'wood' },
    ],
    frameFinishes: [
      { name: 'Solid timber legs', color: '#5c422d', materialType: 'wood' },
      { name: 'Brushed brass caps', color: '#b4986c', materialType: 'metal' },
    ],
    rating: 4.8,
    reviewCount: 13,
    reviews: [],
    pairWith: ['nook-chair', 'mira-lamp', 'bren-bookshelf'],
    footprintM: [1.45, 0.65],
  },
  {
    id: 'bren-bookshelf',
    skuPrefix: 'BRN',
    name: 'Bren Architectural Shelf',
    category: 'Storage',
    collection: 'Monolith',
    rooms: ['Living', 'Study', 'Dining'],
    designer: 'FORMA Studio',
    origin: 'Built in Jodhpur, India',
    basePrice: 72000,
    material: 'White oak · Asymmetric bays',
    primaryMaterial: 'White oak',
    description:
      'An open, gallery-grade shelving system balancing rhythmically staggered oak uprights with crisp cantilevered shelves.',
    story:
      'Functions equally beautifully flat against a limewash wall or as a light-filtering room divider between living and dining zones.',
    care: [
      'Includes discreet anti-tip wall anchors for plaster or masonry.',
      'Dust shelves softly with a dry microfibre cloth.',
    ],
    warrantyYears: 10,
    kind: 'bookshelf',
    stock: 3,
    depth: 36,
    height: 185,
    weightKg: 49,
    sizes: [
      { width: 110, label: 'Single Bay · 110 cm', priceDelta: -14000, weightDelta: -12 },
      { width: 150, label: 'Double Bay · 150 cm', priceDelta: 0 },
      { width: 190, label: 'Library · 190 cm', priceDelta: 18000, weightDelta: 14 },
    ],
    defaultSizeIndex: 1,
    finishes: [
      { name: 'Natural white oak', color: '#bfa584', materialType: 'wood' },
      { name: 'Smoked walnut', color: '#5c4635', materialType: 'wood' },
      { name: 'Ebonised oak', color: '#38322c', materialType: 'wood' },
    ],
    frameFinishes: [
      { name: 'Matching uprights', color: '#9c7e5d', materialType: 'wood' },
    ],
    rating: 4.9,
    reviewCount: 9,
    reviews: [],
    pairWith: ['rowan-chair', 'vea-desk', 'mira-lamp'],
    footprintM: [1.5, 0.36],
  },
];

export const categories = ['All', 'Seating', 'Sofas', 'Tables', 'Lighting', 'Storage'] as const;
export const rooms = ['All', 'Living', 'Dining', 'Bedroom', 'Study'] as const;
export const collections = ['All', 'Atelier 01', 'Slow Living', 'Monolith', 'Luminance'] as const;

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

export function statusOf(p: Product): StockStatus {
  if (p.madeToOrder) return 'order';
  if (p.stock === 0) return 'out';
  return p.stock <= 3 ? 'low' : 'in';
}

export const statusLabel: Record<StockStatus, string> = {
  in: 'In stock',
  low: 'Low stock',
  order: 'Made to order',
  out: 'Out of stock',
};

export function deliverySummary(status: StockStatus): string {
  if (status === 'order') return '8–10 weeks';
  if (status === 'out') return 'Restocking soon';
  if (status === 'low') return '5–10 days (limited)';
  return '7–14 days';
}

export function computeVariantPrice(
  p: Product,
  sizeIndex: number,
  finishIndex: number,
  frameIndex: number
): number {
  const size = p.sizes[sizeIndex] ?? p.sizes[p.defaultSizeIndex];
  const finish = p.finishes[finishIndex] ?? p.finishes[0];
  const frame = p.frameFinishes[frameIndex] ?? p.frameFinishes[0];
  return p.basePrice + (size?.priceDelta || 0) + (finish?.priceDelta || 0) + (frame?.priceDelta || 0);
}
