import { useCosmosStore } from '../../state/useCosmosStore';
import { useSessionStore } from '../../state/useSessionStore';
import { useT } from '../../lib/i18n';

export function Footer() {
  const stardust = useCosmosStore(s => s.currentSystem.stardust);
  const status = useSessionStore(s => s.status);
  const t = useT();
  const entropy = ((stardust * 0.0000037) % 1).toFixed(4);
  const left = status === 'idle'
    ? t('footer.dormant')
    : `${t('footer.session')} ${t(`session.${status}`)}`;
  return (
    <footer className="app-footer">
      <span>{left}</span>
      <span>{t('footer.entropy')}: {entropy}</span>
    </footer>
  );
}
