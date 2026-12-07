import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';
import 'pannellum/build/pannellum.css';
import 'pannellum/build/pannellum.js';
import {
  PanoramaHotspot,
  PanoramaScene,
  SceneId,
  SceneView,
} from '../../types/showroom';
import {
  PannellumHotSpot,
  PannellumSceneConfig,
  PannellumViewer,
} from '../../types/pannellum';
import { Language, TRANSLATIONS } from '../../i18n/translations';

export interface PanoramaViewerHandle {
  zoomIn: () => void;
  zoomOut: () => void;
  resetView: () => void;
  loadScene: (sceneId: SceneId) => void;
  retryCurrentScene: () => void;
  getViewState: () => SceneView | null;
}

interface PanoramaViewerProps {
  scenes: PanoramaScene[];
  activeSceneId: SceneId;
  activeProductId: string | null;
  lang: Language;
  onSelectProduct: (productId: string) => void;
  onSelectScene: (sceneId: SceneId) => void;
  onSceneLoaded: (sceneId: SceneId) => void;
  onSceneError: (message: string) => void;
}

const MIN_HFOV = 48;
const MAX_HFOV = 120;
const ZOOM_STEP = 14;

function getHotspotLabel(hotspot: PanoramaHotspot, lang: Language): string {
  return lang === 'vi' ? hotspot.labelVi : hotspot.label;
}

function buildHotspotConfig(
  hotspot: PanoramaHotspot,
  onProductClick: (productId: string) => void,
  onSceneClick: (sceneId: SceneId) => void,
  getActiveProductId: () => string | null,
  getLang: () => Language,
): PannellumHotSpot {
  const isNav = hotspot.type === 'scene';

  return {
    id: hotspot.id,
    pitch: hotspot.pitch,
    yaw: hotspot.yaw,
    type: isNav ? 'scene' : 'info',
    cssClass: 'moda-hotspot-anchor',
    createTooltipFunc: (hotSpotDiv: HTMLElement) => {
      hotSpotDiv.innerHTML = '';
      const currentLang = getLang();
      const labelText = getHotspotLabel(hotspot, currentLang);

      const button = document.createElement('button');
      button.type = 'button';
      button.className = `moda-hotspot-btn ${isNav ? 'moda-hotspot-nav' : ''}`;
      button.dataset.hotspotId = hotspot.id;
      if (hotspot.type === 'product') {
        button.dataset.productId = hotspot.productId;
        button.dataset.active = String(getActiveProductId() === hotspot.productId);
        button.setAttribute(
          'aria-label',
          `${TRANSLATIONS[currentLang].viewer.inspectProductPrefix} ${labelText}`,
        );
      } else {
        button.dataset.targetScene = hotspot.targetSceneId;
        button.setAttribute('aria-label', labelText);
      }

      const core = document.createElement('span');
      core.className = 'moda-hotspot-core';
      core.setAttribute('aria-hidden', 'true');
      core.innerHTML = isNav
        ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>'
        : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>';

      const label = document.createElement('span');
      label.className = 'moda-hotspot-label';
      label.textContent = labelText;

      button.appendChild(core);
      button.appendChild(label);
      hotSpotDiv.appendChild(button);
    },
    clickHandlerFunc: () => {
      if (hotspot.type === 'product') {
        onProductClick(hotspot.productId);
      } else {
        onSceneClick(hotspot.targetSceneId);
      }
    },
  };
}

export const PanoramaViewer = forwardRef<PanoramaViewerHandle, PanoramaViewerProps>(
  function PanoramaViewer(
    {
      scenes,
      activeSceneId,
      activeProductId,
      lang,
      onSelectProduct,
      onSelectScene,
      onSceneLoaded,
      onSceneError,
    },
    ref,
  ) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const viewerRef = useRef<PannellumViewer | null>(null);
    const resizeObserverRef = useRef<ResizeObserver | null>(null);
    const disposedRef = useRef(false);
    const loadedSceneRef = useRef<SceneId>(activeSceneId);

    const onSelectProductRef = useRef(onSelectProduct);
    const onSelectSceneRef = useRef(onSelectScene);
    const onSceneLoadedRef = useRef(onSceneLoaded);
    const onSceneErrorRef = useRef(onSceneError);
    const activeProductIdRef = useRef(activeProductId);
    const langRef = useRef<Language>(lang);
    const scenesRef = useRef(scenes);

    useEffect(() => {
      onSelectProductRef.current = onSelectProduct;
    }, [onSelectProduct]);

    useEffect(() => {
      onSelectSceneRef.current = onSelectScene;
    }, [onSelectScene]);

    useEffect(() => {
      onSceneLoadedRef.current = onSceneLoaded;
    }, [onSceneLoaded]);

    useEffect(() => {
      onSceneErrorRef.current = onSceneError;
    }, [onSceneError]);

    useEffect(() => {
      activeProductIdRef.current = activeProductId;
      if (!containerRef.current) return;
      const buttons = containerRef.current.querySelectorAll<HTMLButtonElement>('[data-product-id]');
      buttons.forEach((btn) => {
        btn.dataset.active = String(btn.dataset.productId === activeProductId);
      });
    }, [activeProductId]);

    useEffect(() => {
      langRef.current = lang;
      if (!containerRef.current) return;
      const scene = scenesRef.current.find((s) => s.id === activeSceneId);
      if (!scene) return;
      for (const hs of scene.hotspots) {
        const btn = containerRef.current.querySelector<HTMLButtonElement>(
          `[data-hotspot-id="${hs.id}"]`,
        );
        if (!btn) continue;
        const labelText = getHotspotLabel(hs, lang);
        const labelEl = btn.querySelector('.moda-hotspot-label');
        if (labelEl) {
          labelEl.textContent = labelText;
        }
        if (hs.type === 'product') {
          btn.setAttribute(
            'aria-label',
            `${TRANSLATIONS[lang].viewer.inspectProductPrefix} ${labelText}`,
          );
        } else {
          btn.setAttribute('aria-label', labelText);
        }
      }
    }, [lang, activeSceneId]);

    useEffect(() => {
      scenesRef.current = scenes;
    }, [scenes]);

    const destroyViewer = useCallback(() => {
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
        resizeObserverRef.current = null;
      }
      if (viewerRef.current) {
        try {
          viewerRef.current.off('load');
          viewerRef.current.off('error');
          viewerRef.current.destroy();
        } catch {
          // Ignore teardown errors if DOM already removed
        }
        viewerRef.current = null;
      }
    }, []);

    const initViewer = useCallback(
      (initialSceneId: SceneId) => {
        const container = containerRef.current;
        if (!container || !window.pannellum) {
          onSceneErrorRef.current(
            'The 360° viewer engine could not be initialized in this browser.',
          );
          return;
        }

        destroyViewer();
        loadedSceneRef.current = initialSceneId;

        const sceneConfigs: Record<string, PannellumSceneConfig> = {};
        for (const scene of scenesRef.current) {
          sceneConfigs[scene.id] = {
            title: scene.name,
            type: 'equirectangular',
            panorama: scene.panoramaUrl,
            pitch: scene.initialView.pitch,
            yaw: scene.initialView.yaw,
            hfov: scene.initialView.hfov,
            minHfov: MIN_HFOV,
            maxHfov: MAX_HFOV,
            autoLoad: true,
            hotSpots: scene.hotspots.map((hotspot) =>
              buildHotspotConfig(
                hotspot,
                (productId) => onSelectProductRef.current(productId),
                (targetId) => onSelectSceneRef.current(targetId),
                () => activeProductIdRef.current,
                () => langRef.current,
              ),
            ),
          };
        }

        const viewer = window.pannellum.viewer(container, {
          default: {
            firstScene: initialSceneId,
            sceneFadeDuration: 350,
            autoLoad: true,
          },
          scenes: sceneConfigs,
          showControls: false,
          showFullscreenCtrl: false,
          showZoomCtrl: false,
          mouseZoom: true,
          draggable: true,
          compass: false,
        });

        viewerRef.current = viewer;

        const handleLoad = () => {
          if (disposedRef.current || viewerRef.current !== viewer) return;
          const current = (viewer.getScene() as SceneId) || loadedSceneRef.current;
          loadedSceneRef.current = current;
          onSceneLoadedRef.current(current);
        };

        const handleError = (err?: unknown) => {
          if (disposedRef.current || viewerRef.current !== viewer) return;
          const detail =
            typeof err === 'string' && err.trim().length > 0
              ? err
              : 'Unable to load this 360° panorama asset.';
          onSceneErrorRef.current(detail);
        };

        viewer.on('load', handleLoad);
        viewer.on('error', handleError);

        const resizeObserver = new ResizeObserver(() => {
          if (!disposedRef.current && viewerRef.current === viewer) {
            viewer.resize();
          }
        });
        resizeObserver.observe(container);
        resizeObserverRef.current = resizeObserver;
      },
      [destroyViewer],
    );

    useEffect(() => {
      disposedRef.current = false;
      initViewer(loadedSceneRef.current);

      return () => {
        disposedRef.current = true;
        destroyViewer();
      };
    }, [initViewer, destroyViewer]);

    useEffect(() => {
      const viewer = viewerRef.current;
      if (!viewer) return;
      if (viewer.getScene() !== activeSceneId) {
        const target = scenesRef.current.find((s) => s.id === activeSceneId);
        loadedSceneRef.current = activeSceneId;
        if (viewer.isLoaded()) {
          if (target) {
            viewer.loadScene(
              target.id,
              target.initialView.pitch,
              target.initialView.yaw,
              target.initialView.hfov,
            );
          } else {
            viewer.loadScene(activeSceneId);
          }
        } else {
          initViewer(activeSceneId);
        }
      }
    }, [activeSceneId, initViewer]);

    useImperativeHandle(ref, () => ({
      zoomIn: () => {
        const viewer = viewerRef.current;
        if (!viewer) return;
        const next = Math.max(MIN_HFOV, viewer.getHfov() - ZOOM_STEP);
        viewer.setHfov(next, 220);
      },
      zoomOut: () => {
        const viewer = viewerRef.current;
        if (!viewer) return;
        const next = Math.min(MAX_HFOV, viewer.getHfov() + ZOOM_STEP);
        viewer.setHfov(next, 220);
      },
      resetView: () => {
        const viewer = viewerRef.current;
        if (!viewer) return;
        const currentId = (viewer.getScene() as SceneId) || activeSceneId;
        const scene = scenesRef.current.find((s) => s.id === currentId);
        if (!scene) return;
        viewer.lookAt(
          scene.initialView.pitch,
          scene.initialView.yaw,
          scene.initialView.hfov,
          350,
        );
      },
      loadScene: (sceneId: SceneId) => {
        const viewer = viewerRef.current;
        if (!viewer) {
          initViewer(sceneId);
          return;
        }
        const scene = scenesRef.current.find((s) => s.id === sceneId);
        loadedSceneRef.current = sceneId;
        if (viewer.isLoaded() && scene) {
          viewer.loadScene(
            scene.id,
            scene.initialView.pitch,
            scene.initialView.yaw,
            scene.initialView.hfov,
          );
        } else {
          initViewer(sceneId);
        }
      },
      retryCurrentScene: () => {
        initViewer(activeSceneId);
      },
      getViewState: () => {
        const viewer = viewerRef.current;
        if (!viewer) return null;
        return {
          pitch: viewer.getPitch(),
          yaw: viewer.getYaw(),
          hfov: viewer.getHfov(),
        };
      },
    }));

    return (
      <div
        ref={containerRef}
        className="h-full w-full select-none bg-dark-section"
        aria-label="Interactive 360-degree panorama canvas"
      />
    );
  },
);
