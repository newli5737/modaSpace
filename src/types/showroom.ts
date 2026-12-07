export type ProductCategory =
  | 'Living Room'
  | 'Dining Room'
  | 'Bedroom'
  | 'Lighting'
  | 'Accessories';

export interface ProductTranslation {
  name: string;
  shortDescription: string;
  description: string;
  dimensions: string;
  materials: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  shortDescription: string;
  description: string;
  dimensions: string;
  materials: string;
  imageUrl: string;
  sceneId?: SceneId;
  vi: ProductTranslation;
}

export type SceneId = 'living-room' | 'dining-room' | 'bedroom' | 'showroom';

export interface ProductHotspot {
  id: string;
  type: 'product';
  productId: string;
  pitch: number;
  yaw: number;
  label: string;
  labelVi: string;
}

export interface SceneNavHotspot {
  id: string;
  type: 'scene';
  targetSceneId: SceneId;
  pitch: number;
  yaw: number;
  label: string;
  labelVi: string;
}

export type PanoramaHotspot = ProductHotspot | SceneNavHotspot;

export interface SceneView {
  pitch: number;
  yaw: number;
  hfov: number;
}

export interface PanoramaSceneTranslation {
  name: string;
  subtitle: string;
  description: string;
  sourceCredit: string;
}

export interface PanoramaScene {
  id: SceneId;
  name: string;
  subtitle: string;
  description: string;
  panoramaUrl: string;
  thumbnailUrl: string;
  initialView: SceneView;
  sourceCredit: string;
  hotspots: PanoramaHotspot[];
  vi: PanoramaSceneTranslation;
}
