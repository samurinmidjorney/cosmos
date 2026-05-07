import { Archive, BookOpen, Info } from 'lucide-react';
import { SoundToggle } from '../sound/SoundToggle';
import { useCosmosStore } from '../../state/useCosmosStore';
import { useT } from '../../lib/i18n';

interface Props {
  onOpenArchive: () => void;
  onOpenRules: () => void;
  onOpenAbout: () => void;
}

export function Header({ onOpenArchive, onOpenRules, onOpenAbout }: Props) {
  const t = useT();
  const lang = useCosmosStore(s => s.language);
  const setLang = useCosmosStore(s => s.setLanguage);
  const viewMode = useCosmosStore(s => s.viewMode);
  const setViewMode = useCosmosStore(s => s.setViewMode);

  return (
    <header className="app-header">
      <h1 className="app-title">COSMOS</h1>
      <div className="header-actions">
        <button
          className="btn-circle header-btn header-mono"
          onClick={() => setViewMode(viewMode === '2d' ? '3d' : '2d')}
          aria-label={t('header.viewMode')}
          title={t('header.viewMode')}
        >
          {viewMode === '2d' ? '3D' : '2D'}
        </button>
        <button
          className="btn-circle header-btn header-mono"
          onClick={() => setLang(lang === 'en' ? 'ru' : 'en')}
          aria-label={t('header.lang')}
          title={t('header.lang')}
        >
          {lang === 'en' ? 'RU' : 'EN'}
        </button>
        <button className="btn-circle header-btn" onClick={onOpenRules} aria-label={t('header.rules')} title={t('header.rules')}>
          <BookOpen size={18} />
        </button>
        <button className="btn-circle header-btn" onClick={onOpenAbout} aria-label={t('header.about')} title={t('header.about')}>
          <Info size={18} />
        </button>
        <button className="btn-circle header-btn" onClick={onOpenArchive} aria-label={t('header.archive')} title={t('header.archive')}>
          <Archive size={18} />
        </button>
        <SoundToggle />
      </div>
      <style>{`
        .header-actions { display: flex; gap: 8px; align-items: center; }
        .header-btn { width: 40px; height: 40px; }
        .header-mono {
          font-family: var(--font-mono);
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.06em;
        }
      `}</style>
    </header>
  );
}
