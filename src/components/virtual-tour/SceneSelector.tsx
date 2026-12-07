import { PanoramaScene, SceneId } from '../../types/showroom';
import { getLocalizedScene } from '../../data/scenes';
import { useLanguage } from '../../i18n/useLanguage';
import { SafeImage } from '../ui/SafeImage';

interface SceneSelectorProps {
  scenes: PanoramaScene[];
  activeSceneId: SceneId;
  isLoading: boolean;
  onSelectScene: (sceneId: SceneId) => void;
}

export function SceneSelector({
  scenes,
  activeSceneId,
  isLoading,
  onSelectScene,
}: SceneSelectorProps) {
  const { lang, t } = useLanguage();

  return (
    <div className="border-t border-border bg-canvas px-4 py-3 sm:px-6">
      <div className="mb-2 flex items-center justify-between gap-4">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
          {t.viewer.roomsHeading} ({scenes.length})
        </p>
        {isLoading && (
          <span className="text-xs text-accent" role="status" aria-live="polite">
            {t.viewer.loadingStatus}
          </span>
        )}
      </div>

      <div
        role="group"
        aria-label={t.viewer.selectRoomLabel}
        className="flex gap-3 overflow-x-auto pb-1"
      >
        {scenes.map((scene) => {
          const localized = getLocalizedScene(scene, lang);
          const isActive = scene.id === activeSceneId;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => onSelectScene(scene.id)}
              aria-pressed={isActive}
              className={`group flex min-w-[168px] shrink-0 items-center gap-3 border p-2 text-left transition-colors sm:min-w-[215px] ${
                isActive
                  ? 'border-dark-section bg-dark-section text-canvas'
                  : 'border-border bg-surface/60 text-ink hover:border-ink/40 hover:bg-surface'
              }`}
            >
              <div className="h-12 w-16 shrink-0 overflow-hidden bg-dark-section">
                <SafeImage
                  src={scene.thumbnailUrl}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  fallbackLabel={localized.name}
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{localized.name}</span>
                <span
                  className={`block truncate text-xs ${
                    isActive ? 'text-canvas/75' : 'text-muted'
                  }`}
                >
                  {isActive ? t.viewer.viewingNow : localized.subtitle}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
