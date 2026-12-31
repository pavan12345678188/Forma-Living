export type Hotspot = {
  id: string;
  productId: string;
  x: number; // %
  y: number; // %
  label: string;
};

export const shopTheRoomHotspots: Hotspot[] = [
  { id: 'hs-lamp', productId: 'mira-lamp', x: 13.5, y: 39, label: 'Mira Floor Lamp' },
  { id: 'hs-sofa', productId: 'sunday-sofa', x: 34, y: 60, label: 'Sunday Modular Sofa' },
  { id: 'hs-side', productId: 'forma-side', x: 58.5, y: 74, label: 'Forma Stone Side Table' },
  { id: 'hs-chair', productId: 'rowan-chair', x: 83.5, y: 63, label: 'Rowan Lounge Chair' },
];

export type MaterialSwatch = {
  id: string;
  name: string;
  category: string;
  origin: string;
  swatch: string;
  accent: string;
  texture: 'wood' | 'boucle' | 'stone' | 'metal' | 'linen';
  description: string;
  specs: { label: string; value: string }[];
  featuredProductId: string;
};

export const materialLibrary: MaterialSwatch[] = [
  {
    id: 'walnut',
    name: 'Solid American Walnut',
    category: 'Hardwood',
    origin: 'FSC-certified forests · Kiln-dried to 8% moisture',
    swatch: '#6b4d35',
    accent: '#9c7856',
    texture: 'wood',
    description:
      'Chosen for its deep chocolate undertones, velvety open grain, and remarkable dimensional stability. Every timber board is hand-selected and oil-finished to deepen gracefully over decades.',
    specs: [
      { label: 'Finish', value: 'Zero-VOC Matte Hardwax Oil' },
      { label: 'Joinery', value: 'Mortise & Tenon' },
      { label: 'Renewal', value: 'Re-sandable & repairable' },
    ],
    featuredProductId: 'rowan-chair',
  },
  {
    id: 'boucle',
    name: 'Performance Bouclé',
    category: 'Upholstery',
    origin: 'Woven in Flanders, Belgium · OEKO-TEX® Standard 100',
    swatch: '#dfd6c8',
    accent: '#c8bcab',
    texture: 'boucle',
    description:
      'Looped yarns create a tactile, cloud-soft surface that holds generous architectural volume while offering stain-resistant everyday durability.',
    specs: [
      { label: 'Rub count', value: '65,000 Martindale' },
      { label: 'Composition', value: '62% Recycled Wool · 38% Linen' },
      { label: 'Treatment', value: 'PFAS-free spill guard' },
    ],
    featuredProductId: 'sunday-sofa',
  },
  {
    id: 'travertine',
    name: 'Honed Roman Travertine',
    category: 'Natural Stone',
    origin: 'Quarried in Tivoli & Rajasthan · Small-batch cut',
    swatch: '#cabaa2',
    accent: '#a9977d',
    texture: 'stone',
    description:
      'Sedimentary limestone formed by mineral springs. We preserve its calm horizontal veining and finish every edge with a velvety matte hone.',
    specs: [
      { label: 'Surface', value: 'Open-pore Matte Honed' },
      { label: 'Protection', value: 'Breathable mineral sealer' },
      { label: 'Character', value: 'No two slabs identical' },
    ],
    featuredProductId: 'terra-coffee',
  },
  {
    id: 'brass',
    name: 'Living Brushed Brass',
    category: 'Metalwork',
    origin: 'Hand-spun in Moradabad · Unlacquered satin brush',
    swatch: '#b4986c',
    accent: '#8d744d',
    texture: 'metal',
    description:
      'Deliberately left unlacquered so the warm metallic lustre softens into a quiet, individual patina that reflects the light and rhythm of your home.',
    specs: [
      { label: 'Finish', value: 'Directional Satin Brush' },
      { label: 'Gauge', value: 'Solid 2.2 mm spun brass' },
      { label: 'Evolution', value: 'Naturally patinates' },
    ],
    featuredProductId: 'mira-lamp',
  },
  {
    id: 'oak',
    name: 'European White Oak',
    category: 'Hardwood',
    origin: 'Sustainably harvested · Air & kiln seasoned',
    swatch: '#b89a74',
    accent: '#8f7250',
    texture: 'wood',
    description:
      'Pale, honeyed, and resilient. Quarter-sawn oak boards reveal straight architectural grain lines ideally suited to generous dining surfaces and open shelving.',
    specs: [
      { label: 'Finish', value: 'Natural Oil · Matte' },
      { label: 'Hardness', value: '1,360 lbf Janka' },
      { label: 'Certification', value: '100% FSC Mix' },
    ],
    featuredProductId: 'arlo-table',
  },
];

export type JournalArticle = {
  id: string;
  title: string;
  category: 'Spaces' | 'Craft' | 'Objects' | 'Architecture';
  readTime: string;
  date: string;
  image: string;
  excerpt: string;
  author: string;
  featuredProducts: string[];
  body: string[];
};

export const journalArticles: JournalArticle[] = [
  {
    id: 'quiet-architecture-of-light',
    title: 'The Quiet Architecture of Morning Light',
    category: 'Spaces',
    readTime: '5 min read',
    date: 'November 2026',
    image: '/images/hero-living.jpg',
    excerpt:
      'How low-slung upholstery, limewash plaster, and unhurried negative space turn everyday sunlight into the primary ornament of a room.',
    author: 'Elena Vasudevan',
    featuredProducts: ['sunday-sofa', 'terra-coffee'],
    body: [
      'When we begin laying out a living room, our first sketch rarely involves furniture at all. It begins with where morning light touches the floor at 8:00 AM, and where afternoon warmth retreats across the wall.',
      'Tall, high-contrast pieces tend to interrupt that quiet movement. A low modular sofa upholstered in matte bouclé does the opposite: it lets the architecture breathe while grounding the room with tactile warmth.',
      'Pairing pale limewash plaster with honed travertine stone creates a soft acoustic and visual calm. Shadows become textured, subtle, and alive—changing gently from cool chalk at dawn to amber gold by dusk.',
    ],
  },
  {
    id: 'hands-behind-the-joinery',
    title: 'Inside the Atelier: Mortise, Tenon & Patience',
    category: 'Craft',
    readTime: '6 min read',
    date: 'October 2026',
    image: '/images/story-craft.jpg',
    excerpt:
      'A visit to our Mysuru woodworking bench where solid American walnut rests, breathes, and takes shape under hand planes and plant-based oil.',
    author: 'Raghav Menon',
    featuredProducts: ['rowan-chair', 'vea-desk'],
    body: [
      'Good timber remembers where it grew. Before a single board becomes the sculpted arm of a Rowan Lounge Chair, it spends weeks acclimating to workshop humidity so the finished frame stays true through monsoon and summer alike.',
      'Rather than concealing steel brackets beneath veneer, our makers rely on traditional mortise-and-tenon joints refined with modern precision jigs. The result is furniture that feels unmistakably solid the instant your hand rests upon it.',
      'We finish with matte hardwax oil instead of glossy polyurethane—so you touch real walnut grain, and so minor marks twenty years from now can be buffed back to life in minutes.',
    ],
  },
  {
    id: 'composing-a-serene-living-room',
    title: 'Composing a Room That Evolves With You',
    category: 'Architecture',
    readTime: '4 min read',
    date: 'September 2026',
    image: '/images/shop-the-room.jpg',
    excerpt:
      'Four foundational silhouettes—and why leaving 40% open floor space makes modest apartments feel remarkably generous.',
    author: 'Meera Nair',
    featuredProducts: ['sunday-sofa', 'rowan-chair', 'forma-side', 'mira-lamp'],
    body: [
      'A room rarely fails because it lacks furniture; it fails because every corner feels equally loud. We recommend anchoring a space with one calm horizontal form—such as the Sunday Modular Sofa—and balancing it with light-framed vertical silhouettes.',
      'Allow at least 75 cm of natural circulation around primary seating. Place an architectural stone side table slightly off-axis rather than dead-center, and use a single slender brass floor lamp to anchor the room vertically after sunset.',
      'Try our interactive Room Studio to test exact piece footprints inside your own dimensions before selecting finishes or scheduling white-glove delivery.',
    ],
  },
];

export type Showroom = {
  id: string;
  city: string;
  neighborhood: string;
  address: string;
  hours: string;
  phone: string;
  email: string;
  highlights: string[];
  image: string;
};

export const showrooms: Showroom[] = [
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    neighborhood: 'Indiranagar Flagship & 3D Atelier',
    address: '412, 12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
    hours: 'Tue – Sun · 10:30 AM – 7:30 PM',
    phone: '+91 80 4112 8890',
    email: 'bengaluru@formaliving.example',
    highlights: ['Full 12-piece collection', 'Private material library', 'In-person 3D room planning'],
    image: '/images/shop-the-room.jpg',
  },
  {
    id: 'mumbai',
    city: 'Mumbai',
    neighborhood: 'Kala Ghoda Gallery',
    address: '18 Rope Walk Lane, Heritage Precinct, Kala Ghoda, Mumbai 400001',
    hours: 'Daily · 11:00 AM – 8:00 PM',
    phone: '+91 22 4908 3310',
    email: 'mumbai@formaliving.example',
    highlights: ['Travertine & stone archive', 'Trade & architect lounge', 'Lighting dimming suite'],
    image: '/images/hero-living.jpg',
  },
  {
    id: 'delhi',
    city: 'New Delhi',
    neighborhood: 'Mehrauli Design District',
    address: 'Unit 4, One Style Mile, Kalka Das Marg, Mehrauli, New Delhi 110030',
    hours: 'Tue – Sun · 11:00 AM – 7:30 PM',
    phone: '+91 11 4056 7120',
    email: 'delhi@formaliving.example',
    highlights: ['Courtyard daylight pavilion', 'Made-to-order sofa studio', 'Complimentary espresso bar'],
    image: '/images/story-craft.jpg',
  },
];

export const pressQuotes = [
  {
    publication: 'ARCHITECTURAL DIGEST',
    quote: '“FORMA brings rare architectural discipline and tactile warmth to contemporary Indian living.”',
  },
  {
    publication: 'WALLPAPER*',
    quote: '“Quietly sculptural pieces backed by an unusually thoughtful digital 3D atelier.”',
  },
  {
    publication: 'ELLE DECOR',
    quote: '“The Sunday Modular Sofa proves that minimalism can feel deeply, effortlessly inviting.”',
  },
  {
    publication: 'MONOCLE',
    quote: '“Honest walnut, Belgian bouclé, and joinery built to outlast passing trends.”',
  },
];

export const promoCodes: Record<string, { type: 'percent' | 'flat'; value: number; label: string; minSubtotal?: number }> = {
  FORMA10: { type: 'percent', value: 10, label: '10% off your entire order' },
  WELCOME5000: { type: 'flat', value: 5000, label: '₹5,000 off orders above ₹40,000', minSubtotal: 40000 },
  TRADE15: { type: 'percent', value: 15, label: '15% Trade & Architect privilege' },
};
