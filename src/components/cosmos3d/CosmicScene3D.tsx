import { Suspense, lazy } from 'react';
import { useSessionStore } from '../../state/useSessionStore';
import { useT, useLang } from '../../lib/i18n';
import { Drop, dropLabel } from '../../lib/drops/randomDrop';

const Scene3D = lazy(() =>
  import('./Scene3D').then(m => ({ default: m.Scene3D }))
);

interface Props {
  drop: Drop | null;
}

export function CosmicScene3D({ drop }: Props) {
  const t = useT();
  const lang = useLang();
  const status = useSessionStore(s => s.status);

  return (
    <div className="cosmic-scene cosmic-scene-3d">
      <Suspense fallback={<div className="scene-loading">Loading 3D scene…</div>}>
        <Scene3D />
      </Suspense>

      <div className="scene-corner-status">
        {status === 'idle' && t('scene.dormant')}
        {status === 'work' && t('scene.aligned')}
        {status === 'break' && t('scene.coast')}
        {status === 'paused' && t('scene.paused')}
      </div>

      <div className="scene-3d-hint">
        <span>◐</span>
        <span>{t('scene.dragToOrbit')}</span>
      </div>

      {drop && (
        <div className="drop-banner" key={JSON.stringify(drop)}>
          <span>◇</span>
          <span>{dropLabel(drop, lang)}</span>
        </div>
      )}

      <style>{`
        .cosmic-scene-3d { background: #020207; }
        .scene-loading {
          position: absolute; inset: 0;
          display: flex; align-items: center; justify-content: center;
          color: var(--text-tertiary);
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .scene-3d-hint {
          position: absolute;
          bottom: 16px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 8px;
          align-items: center;
          padding: 8px 16px;
          background: rgba(0,0,0,0.5);
          border: 1px solid var(--border-soft);
          border-radius: var(--radius-pill);
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-tertiary);
          pointer-events: none;
          z-index: 5;
        }
      `}</style>
    </div>
  );
}
