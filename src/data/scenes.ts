import { PanoramaScene, SceneId } from '../types/showroom';

export const DEFAULT_SCENE_ID: SceneId = 'living-room';

export const SCENES: PanoramaScene[] = [
  {
    id: 'living-room',
    name: 'Living Room',
    subtitle: 'Contemporary Living Lounge',
    description:
      'Warm timber architecture centered around deep modular seating, sculptural surfaces, and ambient lighting.',
    panoramaUrl: '/panoramas/living-room.jpg',
    thumbnailUrl: '/images/scenes/living-room.jpg',
    initialView: {
      pitch: -4,
      yaw: -12,
      hfov: 100,
    },
    sourceCredit: 'Poly Haven — Wooden Lounge (Greg Zaal, CC0)',
    hotspots: [
      {
        id: 'hs-living-sofa',
        type: 'product',
        productId: 'oslo-modular-sofa',
        pitch: -16,
        yaw: -15,
        label: 'Oslo Modular Sofa',
      },
      {
        id: 'hs-living-coffee-table',
        type: 'product',
        productId: 'forma-coffee-table',
        pitch: -14,
        yaw: 16,
        label: 'Forma Coffee Table',
      },
      {
        id: 'hs-living-floor-lamp',
        type: 'product',
        productId: 'arc-floor-lamp',
        pitch: 8,
        yaw: 86,
        label: 'Arc Floor Lamp',
      },
      {
        id: 'hs-living-to-dining',
        type: 'scene',
        targetSceneId: 'dining-room',
        pitch: 0,
        yaw: -4,
        label: 'Enter Dining Room',
      },
      {
        id: 'hs-living-to-showroom',
        type: 'scene',
        targetSceneId: 'showroom',
        pitch: 2,
        yaw: 138,
        label: 'Enter Main Showroom',
      },
    ],
  },
  {
    id: 'dining-room',
    name: 'Dining Room',
    subtitle: 'Modern Dining Space',
    description:
      'Sunlit dining room opening onto a terrace view, featuring solid timber dining pieces and stoneware accents.',
    panoramaUrl: '/panoramas/dining-room.jpg',
    thumbnailUrl: '/images/scenes/dining-room.jpg',
    initialView: {
      pitch: -4,
      yaw: -125,
      hfov: 100,
    },
    sourceCredit: 'Poly Haven — Cayley Interior (Greg Zaal, CC0)',
    hotspots: [
      {
        id: 'hs-dining-table',
        type: 'product',
        productId: 'kanso-oak-dining-table',
        pitch: -16,
        yaw: -128,
        label: 'Kanso Oak Dining Table',
      },
      {
        id: 'hs-dining-chair',
        type: 'product',
        productId: 'sora-dining-chair',
        pitch: -22,
        yaw: -102,
        label: 'Sora Dining Chair',
      },
      {
        id: 'hs-dining-vessel',
        type: 'product',
        productId: 'solis-ceramic-vessel',
        pitch: -10,
        yaw: -116,
        label: 'Solis Ceramic Vessel',
      },
      {
        id: 'hs-dining-to-bedroom',
        type: 'scene',
        targetSceneId: 'bedroom',
        pitch: 0,
        yaw: -148,
        label: 'Enter Master Bedroom',
      },
      {
        id: 'hs-dining-to-living',
        type: 'scene',
        targetSceneId: 'living-room',
        pitch: 0,
        yaw: 175,
        label: 'Return to Living Room',
      },
    ],
  },
  {
    id: 'bedroom',
    name: 'Master Bedroom',
    subtitle: 'Minimalist Bedroom Suite',
    description:
      'Calm sleeping quarters framed by sheer drapery, warm textiles, sculpted lounge seating, and pendant lighting.',
    panoramaUrl: '/panoramas/bedroom.jpg',
    thumbnailUrl: '/images/scenes/bedroom.jpg',
    initialView: {
      pitch: -6,
      yaw: 60,
      hfov: 100,
    },
    sourceCredit: 'Poly Haven — Hotel Room (Greg Zaal, CC0)',
    hotspots: [
      {
        id: 'hs-bedroom-bed',
        type: 'product',
        productId: 'atelier-platform-bed',
        pitch: -16,
        yaw: 112,
        label: 'Atelier Platform Bed',
      },
      {
        id: 'hs-bedroom-chair',
        type: 'product',
        productId: 'vero-lounge-chair',
        pitch: -26,
        yaw: -12,
        label: 'Vero Lounge Chair',
      },
      {
        id: 'hs-bedroom-pendant',
        type: 'product',
        productId: 'luma-pendant-light',
        pitch: 18,
        yaw: -15,
        label: 'Luma Pendant Light',
      },
      {
        id: 'hs-bedroom-throw',
        type: 'product',
        productId: 'tactile-wool-throw',
        pitch: -34,
        yaw: 96,
        label: 'Tactile Wool Throw',
      },
      {
        id: 'hs-bedroom-to-showroom',
        type: 'scene',
        targetSceneId: 'showroom',
        pitch: 0,
        yaw: -136,
        label: 'Enter Main Showroom',
      },
      {
        id: 'hs-bedroom-to-dining',
        type: 'scene',
        targetSceneId: 'dining-room',
        pitch: -2,
        yaw: 172,
        label: 'Enter Dining Room',
      },
    ],
  },
  {
    id: 'showroom',
    name: 'Main Showroom',
    subtitle: 'Main Furniture Exhibition Space',
    description:
      'Expansive multi-zone exhibition hall showcasing curated lounge groupings, natural upholstery, and stone tables.',
    panoramaUrl: '/panoramas/showroom.jpg',
    thumbnailUrl: '/images/scenes/showroom.jpg',
    initialView: {
      pitch: -5,
      yaw: 35,
      hfov: 100,
    },
    sourceCredit: 'Poly Haven — Lythwood Lounge (Greg Zaal, CC0)',
    hotspots: [
      {
        id: 'hs-showroom-armchair',
        type: 'product',
        productId: 'nordic-linen-armchair',
        pitch: -10,
        yaw: 116,
        label: 'Nordic Linen Armchair',
      },
      {
        id: 'hs-showroom-side-table',
        type: 'product',
        productId: 'travertine-side-table',
        pitch: -20,
        yaw: 108,
        label: 'Travertine Side Table',
      },
      {
        id: 'hs-showroom-sofa',
        type: 'product',
        productId: 'oslo-modular-sofa',
        pitch: -24,
        yaw: 96,
        label: 'Oslo Modular Sofa',
      },
      {
        id: 'hs-showroom-to-living',
        type: 'scene',
        targetSceneId: 'living-room',
        pitch: 0,
        yaw: -36,
        label: 'Enter Living Room',
      },
      {
        id: 'hs-showroom-to-bedroom',
        type: 'scene',
        targetSceneId: 'bedroom',
        pitch: 2,
        yaw: -115,
        label: 'Enter Master Bedroom',
      },
    ],
  },
];

export function isValidSceneId(id: string | null | undefined): id is SceneId {
  return SCENES.some((scene) => scene.id === id);
}

export function getSceneById(id: SceneId): PanoramaScene {
  return SCENES.find((scene) => scene.id === id) ?? SCENES[0];
}
