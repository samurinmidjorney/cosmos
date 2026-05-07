import { useEffect, useState } from 'react';
import { listGalaxies, ArchivedGalaxy, saveGalaxy, deleteGalaxy } from '../../lib/storage/indexedDB';
import { X } from 'lucide-react';
import { useCosmosStore } from '../../state/useCosmosStore';
import { useT, useLang, getCatalogName } from '../../lib/i18n';

interface Props {
  open: boolean;
  onClose: () => void;
}

export function GalaxyArchive({ open, onClose }: Props) {
  const t = useT();
  const lang = useLang();
  const [galaxies, setGalaxies] = useState<ArchivedGalaxy[]>([]);
  const cs = useCosmosStore(s => s.currentSystem);
  const totalFlares = useCosmosStore(s => s.currentSystem.flaresWeathered);
  const reset = useCosmosStore(s => s.resetForNewGalaxy);
  const ach = useCosmosStore(s => s.unlockedAchievements);
  const unlockAch = useCosmosStore(s => s.unlockAchievement);

  useEffect(() => {
    if (open) listGalaxies().then(setGalaxies);
  }, [open]);

  const canPreserve = cs.stage >= 6;

  const onPreserve = async () => {
    const canvas = document.querySelector<HTMLCanvasElement>('.cosmic-scene-3d canvas');
    const png = canvas?.toDataURL('image/png');
    const g: ArchivedGalaxy = {
      id: `g-${Date.now()}`,
      starType: cs.starType,
      startedAt: cs.startedAt,
      completedAt: Date.now(),
      stats: {
        sessions: cs.sessionsCount,
        minutes: 0,
        flares: totalFlares,
        bodiesLost: cs.bodiesLostThisSystem,
      },
      pngSnapshot: png,
    };
    await saveGalaxy(g);
    reset();
    const list = await listGalaxies();
    setGalaxies(list);
    if (list.length >= 3 && !ach.includes('multi-system')) unlockAch('multi-system');
    if (list.length >= 7 && !ach.includes('cartographer')) unlockAch('cartographer');
    if (list.length >= 12 && !ach.includes('universe-builder')) unlockAch('universe-builder');
  };

  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <h2>{t('archive.title')}</h2>
          <button className="btn-circle" onClick={onClose}>✕</button>
        </div>
        {canPreserve && (
          <div className="preserve-row">
            <span>{t('archive.preserveText')}</span>
            <button className="btn-pill" onClick={onPreserve}>{t('archive.preserveBtn')}</button>
          </div>
        )}
        <div className="archive-list">
          {galaxies.length === 0 && <p className="archive-empty">{t('archive.empty')}</p>}
          {galaxies.map(g => (
            <div key={g.id} className="archive-card">
              <button
                className="archive-delete"
                onClick={async () => {
                  if (!confirm(t('archive.confirmDelete'))) return;
                  await deleteGalaxy(g.id);
                  setGalaxies(await listGalaxies());
                }}
                aria-label={t('archive.delete')}
                title={t('archive.delete')}
              >
                <X size={14} />
              </button>
              {g.pngSnapshot ? (
                <div className="archive-thumb">
                  <img src={g.pngSnapshot} alt="" />
                </div>
              ) : g.svgSnapshot ? (
                <div
                  className="archive-thumb"
                  dangerouslySetInnerHTML={{ __html: g.svgSnapshot }}
                />
              ) : null}
              <div className="archive-name">{getCatalogName(lang, 'starType', g.starType, g.starType)}</div>
              <div className="archive-meta">
                <span>{new Date(g.completedAt).toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'en-US')}</span>
                <span>{g.stats.sessions} {t('archive.sessions')}</span>
                <span>{g.stats.flares} {t('archive.flares')}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .modal-backdrop {
          position: fixed; inset: 0; background: rgba(0,0,0,0.85); z-index: 50;
          display: flex; align-items: center; justify-content: center; padding: 24px;
        }
        .modal {
          width: 100%; max-width: 600px; max-height: 80vh; overflow-y: auto;
          background: var(--bg-elevated); border: 1px solid var(--border-medium);
          border-radius: var(--radius-lg); padding: 24px;
          display: flex; flex-direction: column; gap: 16px;
        }
        .modal-head { display: flex; justify-content: space-between; align-items: center; }
        .modal-head h2 { font-size: 18px; }
        .preserve-row {
          padding: 16px;
          border: 1px solid var(--border-medium);
          border-radius: var(--radius-md);
          display: flex; flex-direction: column; gap: 8px; align-items: flex-start;
        }
        .archive-list { display: flex; flex-direction: column; gap: 8px; }
        .archive-empty { color: var(--text-tertiary); font-size: 12px; }
        .archive-card {
          padding: 16px; border: 1px solid var(--border-soft); border-radius: var(--radius-md);
          display: flex; flex-direction: column; gap: 8px;
          position: relative;
        }
        .archive-delete {
          position: absolute;
          top: 8px;
          right: 8px;
          width: 24px;
          height: 24px;
          display: flex; align-items: center; justify-content: center;
          border: 1px solid var(--border-soft);
          background: rgba(0,0,0,0.5);
          color: var(--text-tertiary);
          border-radius: 999px;
          cursor: pointer;
          transition: color 0.2s, border-color 0.2s, background 0.2s;
          z-index: 1;
        }
        .archive-delete:hover {
          color: var(--accent-flare);
          border-color: var(--accent-flare);
          background: rgba(0,0,0,0.7);
        }
        .archive-thumb {
          aspect-ratio: 10 / 7;
          background: black;
          border-radius: var(--radius-sm);
          overflow: hidden;
          margin-bottom: 8px;
        }
        .archive-thumb svg, .archive-thumb img { width: 100%; height: 100%; display: block; object-fit: cover; }
        .archive-name { font-size: 13px; }
        .archive-meta { display: flex; gap: 16px; font-family: var(--font-mono); font-size: 10px; color: var(--text-tertiary); }
      `}</style>
    </div>
  );
}
