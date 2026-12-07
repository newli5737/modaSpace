export interface PannellumHotSpot {
  id?: string;
  pitch: number;
  yaw: number;
  type: 'info' | 'scene';
  text?: string;
  sceneId?: string;
  cssClass?: string;
  createTooltipFunc?: (hotSpotDiv: HTMLElement, args: unknown) => void;
  createTooltipArgs?: unknown;
  clickHandlerFunc?: (event: MouseEvent, args: unknown) => void;
  clickHandlerArgs?: unknown;
}

export interface PannellumSceneConfig {
  title?: string;
  type: 'equirectangular';
  panorama: string;
  pitch?: number;
  yaw?: number;
  hfov?: number;
  minHfov?: number;
  maxHfov?: number;
  autoLoad?: boolean;
  hotSpots?: PannellumHotSpot[];
}

export interface PannellumViewerConfig {
  default: {
    firstScene: string;
    sceneFadeDuration?: number;
    autoLoad?: boolean;
  };
  scenes: Record<string, PannellumSceneConfig>;
  showControls?: boolean;
  showFullscreenCtrl?: boolean;
  showZoomCtrl?: boolean;
  mouseZoom?: boolean;
  draggable?: boolean;
  compass?: boolean;
  hfov?: number;
  minHfov?: number;
  maxHfov?: number;
  autoLoad?: boolean;
}

export interface PannellumViewer {
  getScene: () => string;
  loadScene: (sceneId: string, pitch?: number, yaw?: number, hfov?: number) => void;
  getPitch: () => number;
  setPitch: (pitch: number, animated?: boolean | number) => void;
  getYaw: () => number;
  setYaw: (yaw: number, animated?: boolean | number) => void;
  getHfov: () => number;
  setHfov: (hfov: number, animated?: boolean | number) => void;
  lookAt: (pitch?: number, yaw?: number, hfov?: number, animated?: boolean | number) => void;
  resize: () => void;
  destroy: () => void;
  on: (event: 'load' | 'scenechange' | 'error' | 'animatefinished', callback: (arg?: unknown) => void) => void;
  off: (event: string, callback?: (arg?: unknown) => void) => void;
  isLoaded: () => boolean;
}

declare global {
  interface Window {
    pannellum?: {
      viewer: (container: HTMLElement | string, config: PannellumViewerConfig) => PannellumViewer;
    };
  }
}

export {};
