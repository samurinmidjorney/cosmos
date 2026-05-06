import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useCosmosStore } from '../../state/useCosmosStore';
import { soundscape, PresetId } from '../../lib/soundscape/SoundscapeManager';
import { useT } from '../../lib/i18n';

const PRESET_IDS: PresetId[] = ['silent', 'cosmic-garden', 'stellar-rain', 'solar-wind', 'deep-space', 'stellar-chimes'];

export function SoundToggle() {
  const t = useT();
  const preset = useCosmosStore(s => s.soundPreset) as PresetId;
  const volume = useCosmosStore(s => s.soundVolume);
  const setPreset = useCosmosStore(s => s.setSoundPreset);
  const setVolume = useCosmosStore(s => s.setSoundVolume);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    soundscape.setVolume(volume);
  }, [volume]);

  useEffect(() => {
    soundscape.setPreset(preset);
  }, [preset]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    if (open) document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  return (
    <div className="sound-wrap" ref={ref}>
      <button className="btn-circle sound-btn" onClick={() => setOpen(o => !o)}>
        {preset === 'silent' ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
      {open && (
        <div className="sound-menu">
          <div className="sound-presets">
            {PRESET_IDS.map(id => (
              <button
                key={id}
                className="preset-card"
                data-active={preset === id}
                onClick={() => setPreset(id)}
              >
                <span className="preset-label">{t(`sound.preset.${id}`)}</span>
                <span className="preset-desc">{t(`sound.preset.${id}.desc`)}</span>
              </button>
            ))}
          </div>
          <div className="vol-row">
            <span className="vol-label">{t('sound.volume')}</span>
            <input
              type="range"
              min={0} max={100}
              value={volume}
              onChange={e => setVolume(Number(e.target.value))}
              className="vol-slider"
            />
            <span className="vol-value">{volume}</span>
          </div>
        </div>
      )}
      <style>{`
        .sound-wrap { position: relative; }
        .sound-btn { width: 40px; height: 40px; }
        .sound-menu {
          position: absolute;
          top: 48px; right: 0;
          width: 280px;
          background: var(--bg-elevated);
          border: 1px solid var(--border-medium);
          border-radius: var(--radius-md);
          padding: 14px;
          z-index: 10;
          display: flex; flex-direction: column; gap: 12px;
          box-shadow: 0 12px 40px rgba(0,0,0,0.6);
        }
        .sound-presets { display: flex; flex-direction: column; gap: 4px; }
        .preset-card {
          padding: 8px 10px;
          background: transparent;
          border: 1px solid var(--border-soft);
          border-radius: var(--radius-md);
          color: var(--text-primary);
          text-align: left;
          display: flex; flex-direction: column; gap: 2px;
          transition: all 0.2s;
        }
        .preset-card:hover { border-color: var(--border-medium); background: rgba(255,255,255,0.02); }
        .preset-card[data-active="true"] {
          background: rgba(255,255,255,0.08);
          border-color: var(--border-medium);
        }
        .preset-label { font-size: 12px; }
        .preset-desc { font-size: 10px; color: var(--text-tertiary); }
        .vol-row { display: flex; align-items: center; gap: 8px; padding-top: 4px; border-top: 1px solid var(--border-soft); }
        .vol-label { font-size: 9px; letter-spacing: 0.12em; color: var(--text-tertiary); }
        .vol-slider { flex: 1; accent-color: white; }
        .vol-value { font-family: var(--font-mono); font-size: 10px; color: var(--text-tertiary); width: 24px; text-align: right; }
      `}</style>
    </div>
  );
}
