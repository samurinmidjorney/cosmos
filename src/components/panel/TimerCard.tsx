import { Play, Pause, RotateCcw } from 'lucide-react';
import { useSessionStore, DURATIONS, SessionDuration, SessionMode } from '../../state/useSessionStore';
import { formatTime } from '../../lib/utils/formatTime';
import { useT } from '../../lib/i18n';

export function TimerCard() {
  const t = useT();
  const status = useSessionStore(s => s.status);
  const mode = useSessionStore(s => s.mode);
  const duration = useSessionStore(s => s.duration);
  const remainingSeconds = useSessionStore(s => s.remainingSeconds);
  const setMode = useSessionStore(s => s.setMode);
  const setDuration = useSessionStore(s => s.setDuration);
  const start = useSessionStore(s => s.start);
  const pause = useSessionStore(s => s.pause);
  const resume = useSessionStore(s => s.resume);
  const reset = useSessionStore(s => s.reset);

  const running = status === 'work' || status === 'break';
  const paused = status === 'paused';

  const onToggle = () => {
    if (status === 'idle') start();
    else if (running) pause();
    else if (paused) resume();
  };

  const opts: { key: SessionDuration; min: number }[] = [
    { key: 'standard', min: DURATIONS[mode].standard },
    { key: 'long', min: DURATIONS[mode].long },
    { key: 'extended', min: DURATIONS[mode].extended },
  ];

  return (
    <div className="card timer-card">
      <div className="mode-toggle">
        <button
          className="mode-btn"
          data-active={mode === 'work'}
          onClick={() => setMode('work' as SessionMode)}
          disabled={status !== 'idle'}
        >{t('timer.focus')}</button>
        <button
          className="mode-btn"
          data-active={mode === 'break'}
          onClick={() => setMode('break' as SessionMode)}
          disabled={status !== 'idle'}
        >{t('timer.orbit')}</button>
      </div>

      <div className="duration-pills">
        {opts.map(o => (
          <button
            key={o.key}
            className="btn-pill"
            aria-pressed={duration === o.key}
            onClick={() => setDuration(o.key)}
            disabled={status !== 'idle'}
          >
            {o.min}m
          </button>
        ))}
      </div>

      <div className="timer-display">{formatTime(remainingSeconds)}</div>

      <div className="timer-controls">
        <button className="btn-circle btn-primary" onClick={onToggle} aria-label={running ? 'Pause' : 'Start'}>
          {running ? <Pause size={20} /> : <Play size={20} />}
        </button>
        <button className="btn-circle" onClick={reset} aria-label="Reset" disabled={status === 'idle'}>
          <RotateCcw size={18} />
        </button>
      </div>

      <style>{`
        .timer-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          padding: 20px 24px 24px;
        }
        .mode-toggle {
          display: flex;
          gap: 4px;
          padding: 3px;
          background: rgba(255,255,255,0.04);
          border-radius: var(--radius-pill);
          border: 1px solid var(--border-soft);
        }
        .mode-btn {
          padding: 6px 16px;
          font-size: 11px;
          letter-spacing: 0.1em;
          border: none;
          background: transparent;
          color: var(--text-secondary);
          border-radius: var(--radius-pill);
          transition: all 0.2s;
        }
        .mode-btn[data-active="true"] {
          background: rgba(255,255,255,0.1);
          color: var(--text-primary);
        }
        .mode-btn:disabled { opacity: 0.5; cursor: not-allowed; }

        .duration-pills {
          display: flex;
          gap: 6px;
        }
        .duration-pills .btn-pill {
          padding: 6px 14px;
          font-size: 12px;
          font-family: var(--font-mono);
        }

        .timer-display {
          font-family: var(--font-mono);
          font-size: 64px;
          font-weight: 500;
          letter-spacing: 0.02em;
          line-height: 1;
          color: var(--text-primary);
          font-variant-numeric: tabular-nums;
          margin: 4px 0;
        }

        .timer-controls {
          display: flex;
          gap: 12px;
        }
        .timer-controls .btn-circle:disabled { opacity: 0.4; cursor: not-allowed; }
      `}</style>
    </div>
  );
}
