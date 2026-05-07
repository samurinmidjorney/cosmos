import { Archive, BookOpen, Info, Settings } from 'lucide-react';
import { SoundToggle } from '../sound/SoundToggle';
import { useT } from '../../lib/i18n';

interface Props {
  onOpenArchive: () => void;
  onOpenRules: () => void;
  onOpenAbout: () => void;
  onOpenSettings: () => void;
}

export function Header({ onOpenArchive, onOpenRules, onOpenAbout, onOpenSettings }: Props) {
  const t = useT();
  return (
    <header className="app-header">
      <h1 className="app-title">Cosmodoro</h1>
      <div className="header-actions">
        <button className="btn-circle header-btn" onClick={onOpenRules} aria-label={t('header.rules')} title={t('header.rules')}>
          <BookOpen size={18} />
        </button>
        <button className="btn-circle header-btn" onClick={onOpenAbout} aria-label={t('header.about')} title={t('header.about')}>
          <Info size={18} />
        </button>
        <button className="btn-circle header-btn" onClick={onOpenArchive} aria-label={t('header.archive')} title={t('header.archive')}>
          <Archive size={18} />
        </button>
        <button className="btn-circle header-btn" onClick={onOpenSettings} aria-label={t('header.settings')} title={t('header.settings')}>
          <Settings size={18} />
        </button>
        <SoundToggle />
      </div>
      <style>{`
        .header-actions { display: flex; gap: 8px; align-items: center; }
        .header-btn { width: 40px; height: 40px; }
      `}</style>
    </header>
  );
}
