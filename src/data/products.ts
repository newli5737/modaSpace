import { Product, ProductCategory } from '../types/showroom';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Living Room',
  'Dining Room',
  'Bedroom',
  'Lighting',
  'Accessories',
];

export const PRODUCTS: Product[] = [
  {
    id: 'oslo-modular-sofa',
    name: 'Oslo Modular Sofa',
    category: 'Living Room',
    price: 1890,
    shortDescription: 'Low-profile modular seating in warm oatmeal bouclé with an oak plinth.',
    description:
      'Designed for relaxed living, featuring clean lines, premium upholstery and modular flexibility.',
    dimensions: '285 cm W × 104 cm D × 72 cm H',
    materials: 'Oatmeal bouclé upholstery, kiln-dried solid white oak base, high-resilience foam core',
    imageUrl: '/images/products/oslo-modular-sofa.jpg',
    sceneId: 'living-room',
  },
  {
    id: 'forma-coffee-table',
    name: 'Forma Coffee Table',
    category: 'Living Room',
    price: 590,
    shortDescription: 'Sculptural honed travertine table with softly beveled organic edges.',
    description:
      'A sculptural centerpiece crafted with natural materials and minimalist proportions.',
    dimensions: '130 cm W × 82 cm D × 34 cm H',
    materials: 'Natural ash wood top, honed matte mineral finish',
    imageUrl: '/images/products/forma-coffee-table.jpg',
    sceneId: 'living-room',
  },
  {
    id: 'nordic-linen-armchair',
    name: 'Nordic Linen Armchair',
    category: 'Living Room',
    price: 780,
    shortDescription: 'Tailored white oak frame paired with breathable Belgian linen cushions.',
    description:
      'An understated reading and conversation chair balancing crisp timber joinery with generous cushion depth.',
    dimensions: '76 cm W × 82 cm D × 74 cm H',
    materials: 'Solid European white oak, Belgian flax linen removable covers',
    imageUrl: '/images/products/nordic-linen-armchair.jpg',
    sceneId: 'showroom',
  },
  {
    id: 'kanso-oak-dining-table',
    name: 'Kanso Oak Dining Table',
    category: 'Dining Room',
    price: 1640,
    shortDescription: 'Architectural solid oak dining table designed for eight guests.',
    description:
      'Built from wide-plank European white oak with gently chamfered edges and recessed trestle supports for generous legroom.',
    dimensions: '240 cm W × 100 cm D × 75 cm H',
    materials: 'FSC-certified solid white oak, matte plant-oil finish',
    imageUrl: '/images/products/kanso-oak-dining-table.jpg',
    sceneId: 'dining-room',
  },
  {
    id: 'sora-dining-chair',
    name: 'Sora Dining Chair',
    category: 'Dining Room',
    price: 340,
    shortDescription: 'Steam-bent oak backrest with a hand-woven paper cord seat.',
    description:
      'Ergonomic curvature and tactile natural materials make Sora comfortable through long evening gatherings.',
    dimensions: '52 cm W × 50 cm D × 78 cm H',
    materials: 'Solid white oak, natural Danish paper cord seat',
    imageUrl: '/images/products/sora-dining-chair.jpg',
    sceneId: 'dining-room',
  },
  {
    id: 'atelier-platform-bed',
    name: 'Atelier Platform Bed',
    category: 'Bedroom',
    price: 2150,
    shortDescription: 'Low architectural timber bed with an integrated upholstered headboard.',
    description:
      'Calm proportions and warm natural textures anchor the bedroom with quiet visual weight and recessed floor clearance.',
    dimensions: '198 cm W × 222 cm D × 92 cm H (Queen)',
    materials: 'Smoked white oak frame, textured stone-washed linen headboard',
    imageUrl: '/images/products/atelier-platform-bed.jpg',
    sceneId: 'bedroom',
  },
  {
    id: 'vero-lounge-chair',
    name: 'Vero Lounge Chair',
    category: 'Bedroom',
    price: 920,
    shortDescription: 'Wide low-slung accent chair in saddle leather and smoked oak.',
    description:
      'Positioned beside sunlit windows or bedroom corners, Vero offers relaxed posture with vegetable-tanned leather that deepens over time.',
    dimensions: '79 cm W × 85 cm D × 71 cm H',
    materials: 'Full-grain cognac saddle leather, smoked oak frame',
    imageUrl: '/images/products/vero-lounge-chair.jpg',
    sceneId: 'bedroom',
  },
  {
    id: 'arc-floor-lamp',
    name: 'Arc Floor Lamp',
    category: 'Lighting',
    price: 320,
    shortDescription: 'Slender brushed bronze stem with a warm linen drum diffuser.',
    description:
      'Elegant ambient lighting designed to complement contemporary interiors.',
    dimensions: '42 cm Shade Ø × 168 cm H',
    materials: 'Brushed bronze steel stem, weighted travertine base, raw linen shade',
    imageUrl: '/images/products/arc-floor-lamp.jpg',
    sceneId: 'living-room',
  },
  {
    id: 'luma-pendant-light',
    name: 'Luma Pendant Light',
    category: 'Lighting',
    price: 410,
    shortDescription: 'Carved alabaster dome suspended from a slender brushed brass rod.',
    description:
      'Natural mineral veining filters light into a soft, glare-free downward wash ideal for dining tables and bedside alcoves.',
    dimensions: '36 cm Ø × 22 cm H',
    materials: 'Honed Spanish alabaster, aged brushed brass hardware',
    imageUrl: '/images/products/luma-pendant-light.jpg',
    sceneId: 'bedroom',
  },
  {
    id: 'solis-ceramic-vessel',
    name: 'Solis Ceramic Vessel',
    category: 'Accessories',
    price: 145,
    shortDescription: 'Hand-thrown stoneware architectural vessel in matte sandstone.',
    description:
      'Subtle horizontal wheel marks and an unglazed mineral exterior bring organic warmth to dining tables and credenzas.',
    dimensions: '24 cm Ø × 32 cm H',
    materials: 'High-fired raw stoneware ceramic',
    imageUrl: '/images/products/solis-ceramic-vessel.jpg',
    sceneId: 'dining-room',
  },
  {
    id: 'tactile-wool-throw',
    name: 'Tactile Wool Throw',
    category: 'Accessories',
    price: 165,
    shortDescription: 'Undyed merino and alpaca herringbone weave in warm ecru.',
    description:
      'Loomed without synthetic dyes to preserve the natural tonal depth of raw wool fibers.',
    dimensions: '140 cm × 200 cm',
    materials: '70% undyed merino wool, 30% alpaca',
    imageUrl: '/images/products/tactile-wool-throw.jpg',
    sceneId: 'bedroom',
  },
  {
    id: 'travertine-side-table',
    name: 'Travertine Side Table',
    category: 'Accessories',
    price: 460,
    shortDescription: 'Compact round oak side table supported by slender blackened steel legs.',
    description:
      'Compact architectural presence designed to sit effortlessly beside sofas, reading chairs, or platform beds.',
    dimensions: '46 cm Ø × 52 cm H',
    materials: 'Solid white oak top, matte blackened steel tripod base',
    imageUrl: '/images/products/travertine-side-table.jpg',
    sceneId: 'showroom',
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function formatDemoPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
}
