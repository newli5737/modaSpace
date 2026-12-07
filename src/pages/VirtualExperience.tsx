import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertTriangle, ChevronRight, RefreshCw } from 'lucide-react';
import { DEFAULT_SCENE_ID, getSceneById, isValidSceneId, SCENES } from '../data/scenes';
import { getProductById } from '../data/products';
import { SceneId } from '../types/showroom';
import { PanoramaViewer, PanoramaViewerHandle } from '../components/virtual-tour/PanoramaViewer';
import { ViewerControls } from '../components/virtual-tour/ViewerControls';
import { SceneSelector } from '../components/virtual-tour/SceneSelector';
import { ProductPanel } from '../components/virtual-tour/ProductPanel';
import { ViewerHelp } from '../components/virtual-tour/ViewerHelp';

export function VirtualExperience() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedScene = searchParams.get('scene');
  const initialScene: SceneId = isValidSceneId(requestedScene) ? requestedScene : DEFAULT_SCENE_ID;

  const [activeSceneId, setActiveSceneId] = useState<SceneId>(initialScene);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const viewerRef = useRef<PanoramaViewerHandle | null>(null);

  const activeScene = getSceneById(activeSceneId);
  const selectedProduct = selectedProductId ? getProductById(selectedProductId) ?? null : null;

  useEffect(() => {
    const paramScene = searchParams.get('scene');
    if (isValidSceneId(paramScene) && paramScene !== activeSceneId) {
      setIsLoading(true);
      setErrorMessage(null);
      setSelectedProductId(null);
      setActiveSceneId(paramScene);
    }
  }, [searchParams, activeSceneId]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const handleSelectScene = useCallback(
    (sceneId: SceneId) => {
      if (sceneId === activeSceneId && !errorMessage) return;
      setIsLoading(true);
      setErrorMessage(null);
      setSelectedProductId(null);
      setActiveSceneId(sceneId);
      setSearchParams({ scene: sceneId }, { replace: true });
    },
    [activeSceneId, errorMessage, setSearchParams],
  );

  const handleSceneLoaded = useCallback((loadedId: SceneId) => {
    setActiveSceneId(loadedId);
    setIsLoading(false);
    setErrorMessage(null);
  }, []);

  const handleSceneError = useCallback((message: string) => {
    setIsLoading(false);
    setErrorMessage(message);
  }, []);

  const handleSelectProduct = useCallback((productId: string) => {
    setIsHelpOpen(false);
    setSelectedProductId(productId);
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    const el = stageRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial on restricted browsers
    }
  }, []);

  const handleRetry = useCallback(() => {
    setIsLoading(true);
    setErrorMessage(null);
    viewerRef.current?.retryCurrentScene();
  }, []);

  return (
    <div className="bg-canvas pb-10">
      {/* Compact top intro & breadcrumb */}
      <div className="border-b border-border bg-canvas">
        <div className="mx-auto max-w-[1360px] px-5 py-5 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted">
            <Link to="/" className="hover:text-ink transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-ink font-medium" aria-current="page">
              Virtual Experience
            </span>
          </nav>

          <div className="mt-2 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-serif text-3xl text-ink sm:text-4xl">
                360° Virtual Showroom
              </h1>
              <p className="mt-1 text-sm text-muted">
                Drag to look around, zoom in on materials, and select markers to inspect pieces or
                move between rooms.
              </p>
            </div>

            <div className="text-xs uppercase tracking-[0.14em] text-muted">
              Current room: <span className="font-medium text-ink">{activeScene.name}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main interactive stage */}
      <div className="mx-auto max-w-[1360px] px-0 sm:px-8 sm:pt-6 lg:px-12">
        <div
          ref={stageRef}
          className="flex flex-col border-y border-border bg-dark-section sm:border"
        >
          <div className="relative h-[62vh] min-h-[420px] max-h-[760px] w-full overflow-hidden">
            <PanoramaViewer
              ref={viewerRef}
              scenes={SCENES}
              activeSceneId={activeSceneId}
              activeProductId={selectedProductId}
              onSelectProduct={handleSelectProduct}
              onSelectScene={handleSelectScene}
              onSceneLoaded={handleSceneLoaded}
              onSceneError={handleSceneError}
            />

            {/* Room badge top-left */}
            <div className="pointer-events-none absolute left-4 top-4 z-10 max-w-[calc(100%-5rem)] border border-canvas/20 bg-dark-section/85 px-3.5 py-2 text-canvas">
              <p className="text-[11px] uppercase tracking-[0.16em] text-accent">
                {activeScene.subtitle}
              </p>
              <p className="font-serif text-lg leading-snug">{activeScene.name}</p>
            </div>

            {/* Viewer controls */}
            <div className="absolute bottom-4 left-4 z-20 sm:bottom-auto sm:left-auto sm:right-4 sm:top-4">
              <ViewerControls
                isFullscreen={isFullscreen}
                isHelpOpen={isHelpOpen}
                disabled={isLoading || Boolean(errorMessage)}
                onZoomIn={() => viewerRef.current?.zoomIn()}
                onZoomOut={() => viewerRef.current?.zoomOut()}
                onResetView={() => viewerRef.current?.resetView()}
                onToggleFullscreen={handleToggleFullscreen}
                onToggleHelp={() => setIsHelpOpen((prev) => !prev)}
              />
            </div>

            {/* Loading overlay */}
            {isLoading && !errorMessage && (
              <div
                role="status"
                aria-live="polite"
                className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-dark-section/80 text-canvas"
              >
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-canvas/30 border-t-accent" />
                <p className="mt-4 text-xs uppercase tracking-[0.16em] text-canvas/90">
                  Loading {activeScene.name}…
                </p>
              </div>
            )}

            {/* Error recovery overlay */}
            {errorMessage && (
              <div
                role="alert"
                className="absolute inset-0 z-30 flex items-center justify-center bg-dark-section/90 p-6 text-canvas"
              >
                <div className="max-w-md border border-canvas/20 bg-dark-section p-6 text-center">
                  <AlertTriangle className="mx-auto h-7 w-7 text-accent" aria-hidden="true" />
                  <h2 className="mt-3 font-serif text-2xl text-canvas">
                    Unable to Load Room Panorama
                  </h2>
                  <p className="mt-2 text-sm text-canvas/80">{errorMessage}</p>
                  <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={handleRetry}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-accent px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-dark-section transition-colors hover:bg-canvas"
                    >
                      <RefreshCw className="h-4 w-4" aria-hidden="true" />
                      <span>Retry Scene</span>
                    </button>
                    {activeSceneId !== DEFAULT_SCENE_ID && (
                      <button
                        type="button"
                        onClick={() => handleSelectScene(DEFAULT_SCENE_ID)}
                        className="inline-flex min-h-[44px] items-center justify-center border border-canvas/30 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-canvas/10"
                      >
                        Return to Living Room
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Product information panel */}
            <ProductPanel
              product={selectedProduct}
              onClose={() => setSelectedProductId(null)}
            />

            {/* Help modal */}
            <ViewerHelp isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
          </div>

          <SceneSelector
            scenes={SCENES}
            activeSceneId={activeSceneId}
            isLoading={isLoading}
            onSelectScene={handleSelectScene}
          />
        </div>

        {/* Scene summary & asset attribution line */}
        <div className="mt-4 flex flex-col justify-between gap-2 px-5 text-xs text-muted sm:flex-row sm:items-center sm:px-0">
          <p>{activeScene.description}</p>
          <p className="shrink-0">Panorama source: {activeScene.sourceCredit}</p>
        </div>
      </div>
    </div>
  );
}
